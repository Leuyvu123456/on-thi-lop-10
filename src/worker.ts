// Cloudflare Worker API proxy for on-thi-lop-10 (no external dependencies, pure Web APIs)
// Secrets: npx wrangler secret put GEMINI_KEYS  -> JSON array e.g. ["key1","key2"]

const MODELS = [
  'gemini-3-flash-preview',
  'gemini-3.1-flash-lite-preview',
  'gemma-3-27b-it',
  'gemma-3-12b-it',
] as const;

const GEMINI_API_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';
const MAX_PROMPT_CHARS = 32_000;
const MAX_BODY_CHARS = 96_000;
const MAX_OUTPUT_TOKENS = 8192;
const DEFAULT_OUTPUT_TOKENS = 4096;
const COOLDOWN_429_MS = 60_000;
const COOLDOWN_KEY_ERR_MS = 10 * 60_000;
const COOLDOWN_5XX_MS = 20_000;
const COOLDOWN_MAX_MS = 5 * 60_000;

interface Env {
  GEMINI_KEYS: string;
  ALLOWED_ORIGIN?: string;
  MODELS?: string;
}

interface WorkerRequestPayload {
  prompt?: string;
  systemInstruction?: string | { parts?: Array<{ text?: string }> };
  contents?: Array<{ role?: string; parts?: Array<{ text?: string }> }>;
  generationConfig?: Record<string, unknown>;
  maxOutputTokens?: number;
  temperature?: number;
  model?: string;
  stream?: boolean;
}

// Per-isolate round-robin cursor & cooldown keyed by `${keyIndex}:${model}`
let keyCursor = 0;
const cooldownUntil = new Map<string, number>();

function parseKeys(raw: string | undefined): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      return parsed
        .filter((k): k is string => typeof k === 'string' && k.trim().length > 0)
        .map((k) => k.trim());
    }
  } catch {
    // Allow fallback comma-separated format if secret was entered without JSON brackets
  }
  return raw
    .split(',')
    .map((k) => k.trim())
    .filter(Boolean);
}

const MODEL_ID_RE = /^[a-zA-Z0-9._-]+$/;

function resolveModels(env: Env): string[] {
  if (!env.MODELS?.trim()) return [...MODELS];
  const raw = env.MODELS.trim();
  let list: string[] = [];
  if (raw.startsWith('[')) {
    try {
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed)) {
        list = parsed.filter((m): m is string => typeof m === 'string' && m.trim().length > 0);
      }
    } catch {
      list = [];
    }
  } else {
    list = raw.split(',');
  }
  const seen = new Set<string>();
  const sanitized: string[] = [];
  for (const item of list) {
    const trimmed = item.trim();
    if (!trimmed || seen.has(trimmed) || !MODEL_ID_RE.test(trimmed)) continue;
    seen.add(trimmed);
    sanitized.push(trimmed);
  }
  return sanitized.length > 0 ? sanitized : [...MODELS];
}

function resolveCorsOrigin(request: Request, env: Env): string | null {
  const origin = request.headers.get('Origin');
  if (!origin) return null;
  const allowList = (env.ALLOWED_ORIGIN || 'https://leuyvu123456.github.io')
    .split(',')
    .map((s) => s.trim().replace(/\/+$/, ''))
    .filter(Boolean);
  const normalized = origin.replace(/\/+$/, '');
  return allowList.includes(normalized) ? origin : null;
}

function corsHeaders(allowedOrigin: string | null, extra?: Record<string, string>): Headers {
  const headers = new Headers(extra);
  if (allowedOrigin) {
    headers.set('Access-Control-Allow-Origin', allowedOrigin);
    headers.set('Vary', 'Origin');
  }
  headers.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
  headers.set('Access-Control-Allow-Headers', 'Content-Type');
  headers.set('Access-Control-Expose-Headers', 'X-Model-Used, Retry-After');
  headers.set('Access-Control-Max-Age', '86400');
  return headers;
}

function jsonError(
  status: number,
  message: string,
  allowedOrigin: string | null,
  extraHeaders?: Record<string, string>
): Response {
  const headers = corsHeaders(allowedOrigin, {
    'Content-Type': 'application/json; charset=utf-8',
    ...extraHeaders,
  });
  return new Response(
    JSON.stringify({
      error: {
        code: status,
        status: status === 429 ? 'RESOURCE_EXHAUSTED' : status === 403 ? 'PERMISSION_DENIED' : 'ERROR',
        message,
      },
    }),
    { status, headers }
  );
}

function extractSystemText(raw: WorkerRequestPayload['systemInstruction']): string {
  if (typeof raw === 'string') return raw.trim();
  const parts = raw?.parts;
  if (!Array.isArray(parts)) return '';
  return parts
    .map((p) => (typeof p?.text === 'string' ? p.text : ''))
    .join('\n')
    .trim();
}

function extractUserTextFromContents(contents: WorkerRequestPayload['contents']): string {
  if (!Array.isArray(contents)) return '';
  return contents
    .flatMap((c) => (Array.isArray(c.parts) ? c.parts : []))
    .map((p) => (typeof p?.text === 'string' ? p.text : ''))
    .join('\n\n')
    .trim();
}

function clampMaxTokens(raw: unknown): number {
  const n = typeof raw === 'number' && Number.isFinite(raw) ? Math.floor(raw) : DEFAULT_OUTPUT_TOKENS;
  return Math.min(MAX_OUTPUT_TOKENS, Math.max(1, n));
}

function buildModelBody(payload: WorkerRequestPayload, model: string): Record<string, unknown> {
  const isGemma = model.startsWith('gemma-3-');
  const systemText = extractSystemText(payload.systemInstruction);
  const baseGenConfig: Record<string, unknown> = {
    ...(payload.generationConfig ?? {}),
  };

  const maxTokensRaw = baseGenConfig.maxOutputTokens ?? payload.maxOutputTokens;
  baseGenConfig.maxOutputTokens = clampMaxTokens(maxTokensRaw);

  if (typeof payload.temperature === 'number' && Number.isFinite(payload.temperature)) {
    baseGenConfig.temperature = payload.temperature;
  }

  const normalizedContents =
    Array.isArray(payload.contents) && payload.contents.length > 0
      ? payload.contents
      : [{ role: 'user', parts: [{ text: (payload.prompt ?? '').trim() }] }];

  if (isGemma) {
    const schema = baseGenConfig.responseSchema;
    delete baseGenConfig.responseSchema;
    delete baseGenConfig.responseMimeType;
    delete baseGenConfig.thinkingConfig;

    const mergedParts: string[] = [];
    if (systemText) {
      mergedParts.push(`[HƯỚNG DẪN HỆ THỐNG]\n${systemText}`);
    }
    mergedParts.push(extractUserTextFromContents(normalizedContents));
    if (schema) {
      mergedParts.push(
        `CHỈ TRẢ VỀ DUY NHẤT 1 đối tượng JSON hợp lệ khớp cấu trúc sau (không thêm lời dẫn, không bọc markdown \`\`\`):\n${JSON.stringify(schema)}`
      );
    }
    return {
      contents: [{ role: 'user', parts: [{ text: mergedParts.filter(Boolean).join('\n\n') }] }],
      generationConfig: baseGenConfig,
    };
  }

  const body: Record<string, unknown> = {
    contents: normalizedContents,
    generationConfig: baseGenConfig,
  };
  if (systemText) {
    body.systemInstruction = { parts: [{ text: systemText }] };
  }
  return body;
}

function pairKey(keyIndex: number, model: string): string {
  return `${keyIndex}:${model}`;
}

function isCoolingDown(keyIndex: number, model: string, now: number): boolean {
  const until = cooldownUntil.get(pairKey(keyIndex, model));
  if (until === undefined) return false;
  if (until <= now) {
    cooldownUntil.delete(pairKey(keyIndex, model));
    return false;
  }
  return true;
}

function setCooldown(keyIndex: number, model: string, durationMs: number): void {
  const clamped = Math.min(COOLDOWN_MAX_MS, Math.max(5_000, durationMs));
  cooldownUntil.set(pairKey(keyIndex, model), Date.now() + clamped);
}

function setKeyWideCooldown(keyIndex: number, models: string[], durationMs: number): void {
  const until = Date.now() + durationMs;
  for (const m of models) {
    cooldownUntil.set(pairKey(keyIndex, m), until);
  }
}

function parseRetryAfterMs(headerVal: string | null, fallbackMs: number): number {
  const trimmed = headerVal?.trim();
  if (!trimmed) return fallbackMs;
  const secs = Number(trimmed);
  if (Number.isFinite(secs) && secs >= 0) return secs * 1000;
  const targetMs = Date.parse(trimmed);
  if (Number.isFinite(targetMs)) return Math.max(0, targetMs - Date.now());
  return fallbackMs;
}

function earliestCooldownRemainingSec(keyCount: number, models: string[]): number {
  const now = Date.now();
  let minRemaining = Infinity;
  for (let i = 0; i < keyCount; i += 1) {
    for (const m of models) {
      const until = cooldownUntil.get(pairKey(i, m));
      if (until && until > now) {
        minRemaining = Math.min(minRemaining, until - now);
      }
    }
  }
  return Number.isFinite(minRemaining) ? Math.max(1, Math.ceil(minRemaining / 1000)) : 60;
}

function orderModels(models: string[], requested?: string): string[] {
  if (!requested) return models;
  if (!models.includes(requested)) return models;
  return [requested, ...models.filter((m) => m !== requested)];
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const allowedOrigin = resolveCorsOrigin(request, env);

    if (request.method === 'OPTIONS') {
      if (request.headers.get('Origin') && !allowedOrigin) {
        return new Response('Forbidden', { status: 403 });
      }
      return new Response(null, { status: 204, headers: corsHeaders(allowedOrigin) });
    }

    if (request.method !== 'POST') {
      return jsonError(405, 'Method Not Allowed', allowedOrigin);
    }

    if (request.headers.get('Origin') && !allowedOrigin) {
      return jsonError(403, 'Origin không được phép truy cập proxy.', null);
    }

    const keys = parseKeys(env.GEMINI_KEYS);
    if (keys.length === 0) {
      return jsonError(500, 'Chưa cấu hình secret GEMINI_KEYS trên Worker.', allowedOrigin);
    }

    const rawText = await request.text();
    if (!rawText || rawText.length > MAX_BODY_CHARS) {
      return jsonError(413, 'Nội dung yêu cầu vượt quá giới hạn cho phép.', allowedOrigin);
    }

    let payload: WorkerRequestPayload;
    try {
      payload = JSON.parse(rawText) as WorkerRequestPayload;
    } catch {
      return jsonError(400, 'Payload JSON không hợp lệ.', allowedOrigin);
    }

    const promptText =
      typeof payload.prompt === 'string' && payload.prompt.trim().length > 0
        ? payload.prompt.trim()
        : extractUserTextFromContents(payload.contents);

    if (!promptText) {
      return jsonError(400, 'Thiếu nội dung prompt/contents.', allowedOrigin);
    }
    if (promptText.length > MAX_PROMPT_CHARS) {
      return jsonError(400, `Độ dài prompt vượt quá ${MAX_PROMPT_CHARS} ký tự.`, allowedOrigin);
    }

    const wantStream = Boolean(payload.stream);
    const activeModels = orderModels(resolveModels(env), payload.model);
    const now = Date.now();
    const startCursor = keyCursor % keys.length;
    keyCursor = (keyCursor + 1) % keys.length;

    let saw429 = false;
    let lastStatus = 503;
    let lastMessage = 'Tất cả model và API key đều đang tạm bận.';

    for (const model of activeModels) {
      const requestBody = JSON.stringify(buildModelBody(payload, model));
      const endpoint = wantStream
        ? `${GEMINI_API_BASE}/${model}:streamGenerateContent?alt=sse`
        : `${GEMINI_API_BASE}/${model}:generateContent`;

      for (let offset = 0; offset < keys.length; offset += 1) {
        const keyIndex = (startCursor + offset) % keys.length;
        if (isCoolingDown(keyIndex, model, now)) {
          saw429 = true;
          continue;
        }

        const apiKey = keys[keyIndex];
        let upstream: Response;

        try {
          upstream = await fetch(endpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'x-goog-api-key': apiKey,
            },
            body: requestBody,
          });
        } catch {
          setCooldown(keyIndex, model, COOLDOWN_5XX_MS);
          lastStatus = 503;
          lastMessage = `Lỗi kết nối tới model ${model}.`;
          continue;
        }

        if (upstream.ok) {
          if (wantStream) {
            const headers = corsHeaders(allowedOrigin, {
              'Content-Type': 'text/event-stream; charset=utf-8',
              'Cache-Control': 'no-cache, no-transform',
              Connection: 'keep-alive',
              'X-Model-Used': model,
            });
            return new Response(upstream.body, { status: 200, headers });
          }

          const headers = corsHeaders(allowedOrigin, {
            'Content-Type': 'application/json; charset=utf-8',
            'X-Model-Used': model,
          });
          return new Response(upstream.body, { status: 200, headers });
        }

        const errData = (await upstream.json().catch(() => ({}))) as {
          error?: { message?: string };
        };
        const errMsg = errData.error?.message ?? `Upstream error ${upstream.status}`;
        lastStatus = upstream.status;
        lastMessage = errMsg;

        if (upstream.status === 429) {
          saw429 = true;
          const retryMs = parseRetryAfterMs(upstream.headers.get('Retry-After'), COOLDOWN_429_MS);
          setCooldown(keyIndex, model, retryMs);
          continue;
        }

        if (upstream.status === 401 || upstream.status === 403) {
          setKeyWideCooldown(keyIndex, activeModels, COOLDOWN_KEY_ERR_MS);
          continue;
        }

        if (upstream.status >= 500 || upstream.status === 404) {
          setCooldown(keyIndex, model, COOLDOWN_5XX_MS);
          continue;
        }

        // Lỗi 400 không do key (ví dụ thinkingConfig/schema) -> thử model kế tiếp
        break;
      }
    }

    if (saw429) {
      const retryAfterSec = earliestCooldownRemainingSec(keys.length, activeModels);
      return jsonError(
        429,
        'Đã chạm giới hạn lượt gọi miễn phí trên proxy (429).',
        allowedOrigin,
        { 'Retry-After': String(retryAfterSec) }
      );
    }

    return jsonError(lastStatus, lastMessage, allowedOrigin);
  },
};
