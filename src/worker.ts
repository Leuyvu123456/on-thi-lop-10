// Cloudflare Worker API proxy for on-thi-lop-10 (no external dependencies, pure Web APIs)
// Secrets:
//   npx wrangler secret put GEMINI_KEYS  -> JSON array e.g. ["key1","key2"]
//   npx wrangler secret put RELAY_TOKEN  -> (optional) Bearer token sent only to RELAY_BASE_URL

const MODELS = [
  'gemini-3.5-flash',
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite',
  'gemini-flash-latest',
  'gemini-flash-lite-latest',
  'gemma-4-31b-it',
  'gemma-4-26b-a4b-it',
] as const;

const GEMINI_API_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';
const MAX_PROMPT_CHARS = 32_000;
const MAX_BODY_CHARS = 96_000;
const MAX_OUTPUT_TOKENS = 8192;
const DEFAULT_OUTPUT_TOKENS = 4096;
const COOLDOWN_429_DEFAULT_MS = 60_000;
const COOLDOWN_429_MIN_MS = 1_000;
const COOLDOWN_404_MS = 10 * 60_000;
const COOLDOWN_KEY_ERR_MS = 10 * 60_000;
const COOLDOWN_5XX_MS = 20_000;
const COOLDOWN_MAX_MS = 5 * 60_000;

const MODEL_ID_RE = /^[a-zA-Z0-9._-]+$/;
const LOCATION_BLOCKED_RE = /user location is not supported/i;

type CooldownReason = '429' | '404' | '5xx' | 'auth';

interface CooldownEntry {
  until: number;
  reason: CooldownReason;
}

interface Env {
  GEMINI_KEYS: string;
  ALLOWED_ORIGIN?: string;
  MODELS?: string;
  RELAY_BASE_URL?: string;
  RELAY_TOKEN?: string;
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

interface UpstreamTarget {
  baseUrl: string;
  usingRelay: boolean;
  relayToken: string;
}

// Per-isolate round-robin cursor & cooldown keyed by `${keyIndex}:${model}`
let keyCursor = 0;
const cooldownUntil = new Map<string, CooldownEntry>();

function getWorkerColo(request: Request): string {
  const cf = (request as Request & { cf?: { colo?: unknown } }).cf;
  return typeof cf?.colo === 'string' && cf.colo.trim().length > 0 ? cf.colo.trim() : 'unknown';
}

function isLocationBlockedError(status: number, message: string): boolean {
  return status === 400 && LOCATION_BLOCKED_RE.test(message);
}

function resolveUpstreamTarget(env: Env): UpstreamTarget {
  const raw = env.RELAY_BASE_URL?.trim();
  if (!raw) {
    return { baseUrl: GEMINI_API_BASE, usingRelay: false, relayToken: '' };
  }

  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    return { baseUrl: GEMINI_API_BASE, usingRelay: false, relayToken: '' };
  }

  const isLocalHttp =
    parsed.protocol === 'http:' &&
    (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1');
  if (parsed.protocol !== 'https:' && !isLocalHttp) {
    return { baseUrl: GEMINI_API_BASE, usingRelay: false, relayToken: '' };
  }

  const cleanPath = parsed.pathname.replace(/\/+$/, '');
  const normalizedPath = cleanPath ? cleanPath : '/v1beta/models';
  const baseUrl = `${parsed.origin}${normalizedPath}`;
  const relayToken = env.RELAY_TOKEN?.trim() ?? '';

  return {
    baseUrl,
    usingRelay: true,
    relayToken,
  };
}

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
    // Không cho phép cấu hình env làm phát sinh model preview hoặc gemma-3-*
    if (/-preview\b/i.test(trimmed) || /^gemma-3-/i.test(trimmed)) continue;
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

function corsHeaders(
  allowedOrigin: string | null,
  workerColo: string,
  extra?: Record<string, string>
): Headers {
  const headers = new Headers(extra);
  if (allowedOrigin) {
    headers.set('Access-Control-Allow-Origin', allowedOrigin);
    headers.set('Vary', 'Origin');
  }
  headers.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
  headers.set('Access-Control-Allow-Headers', 'Content-Type');
  headers.set(
    'Access-Control-Expose-Headers',
    'X-Model-Used, Retry-After, X-Worker-Colo, X-Error-Reason, Server-Timing'
  );
  headers.set('Access-Control-Max-Age', '86400');
  headers.set('X-Worker-Colo', workerColo);
  return headers;
}

function buildServerTiming(parts: {
  workerStart: number;
  upstreamMs?: number;
  relayTtfbMs?: number;
  upstreamServerTiming?: string | null;
}): string {
  const entries: string[] = [];
  const totalMs = Math.max(0, Date.now() - parts.workerStart);
  entries.push(`worker_total;dur=${totalMs}`);
  if (typeof parts.relayTtfbMs === 'number') {
    entries.push(`relay_ttfb;dur=${Math.max(0, parts.relayTtfbMs)}`);
  }
  if (typeof parts.upstreamMs === 'number') {
    entries.push(`upstream;dur=${Math.max(0, parts.upstreamMs)}`);
  }
  if (parts.upstreamServerTiming?.trim()) {
    const clean = parts.upstreamServerTiming.trim().slice(0, 120);
    // Tránh trùng khóa nếu relay đã gửi sẵn upstream/relay_ttfb
    for (const seg of clean.split(',')) {
      const token = seg.trim();
      if (!token) continue;
      if (/^(worker_total|relay_ttfb|upstream)\b/i.test(token)) continue;
      entries.push(token);
    }
  }
  return entries.join(', ');
}

function defaultErrorStatus(status: number): string {
  if (status === 429) return 'RESOURCE_EXHAUSTED';
  if (status === 403 || status === 401) return 'PERMISSION_DENIED';
  if (status === 404) return 'NOT_FOUND';
  return 'ERROR';
}

function jsonError(
  status: number,
  message: string,
  allowedOrigin: string | null,
  workerColo: string,
  options?: {
    errorStatus?: string;
    reason?: string;
    extraHeaders?: Record<string, string>;
  }
): Response {
  const extraHeaders: Record<string, string> = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...(options?.extraHeaders ?? {}),
  };
  if (options?.reason) {
    extraHeaders['X-Error-Reason'] = options.reason;
  }
  const headers = corsHeaders(allowedOrigin, workerColo, extraHeaders);
  return new Response(
    JSON.stringify({
      error: {
        code: status,
        status: options?.errorStatus ?? defaultErrorStatus(status),
        ...(options?.reason ? { reason: options.reason } : {}),
        colo: workerColo,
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

function isGemmaModel(model: string): boolean {
  return /^gemma-/i.test(model);
}

function buildModelBody(payload: WorkerRequestPayload, model: string): Record<string, unknown> {
  const isGemma = isGemmaModel(model);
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
    delete baseGenConfig.thinkingLevel;
    delete baseGenConfig.thinkingBudget;

    const mergedParts: string[] = [];
    if (systemText) {
      mergedParts.push(`[HƯỚNG DẪN HỆ THỐNG]\n${systemText}`);
    }
    const userText = extractUserTextFromContents(normalizedContents);
    if (userText) {
      mergedParts.push(userText);
    }
    if (schema) {
      mergedParts.push(
        `CHỈ TRẢ VỀ DUY NHẤT 1 đối tượng JSON hợp lệ khớp cấu trúc sau (không thêm lời dẫn, không bọc markdown \`\`\`):\n${JSON.stringify(schema)}`
      );
    }
    return {
      contents: [{ role: 'user', parts: [{ text: mergedParts.join('\n\n') }] }],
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

function getActiveCooldown(keyIndex: number, model: string, now: number): CooldownEntry | null {
  const key = pairKey(keyIndex, model);
  const entry = cooldownUntil.get(key);
  if (!entry) return null;
  if (entry.until <= now) {
    cooldownUntil.delete(key);
    return null;
  }
  return entry;
}

function setCooldown(
  keyIndex: number,
  model: string,
  durationMs: number,
  reason: CooldownReason
): void {
  const minMs = reason === '429' ? COOLDOWN_429_MIN_MS : 5_000;
  const maxMs = reason === '404' || reason === 'auth' ? COOLDOWN_KEY_ERR_MS : COOLDOWN_MAX_MS;
  const clamped = Math.min(maxMs, Math.max(minMs, durationMs));
  cooldownUntil.set(pairKey(keyIndex, model), {
    until: Date.now() + clamped,
    reason,
  });
}

function setKeyWideCooldown(keyIndex: number, models: string[], durationMs: number): void {
  const until = Date.now() + durationMs;
  for (const m of models) {
    cooldownUntil.set(pairKey(keyIndex, m), { until, reason: 'auth' });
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

function earliest429CooldownRemainingSec(keyCount: number, models: string[]): number {
  const now = Date.now();
  let minRemaining = Infinity;
  for (let i = 0; i < keyCount; i += 1) {
    for (const m of models) {
      const entry = cooldownUntil.get(pairKey(i, m));
      if (entry && entry.reason === '429' && entry.until > now) {
        minRemaining = Math.min(minRemaining, entry.until - now);
      }
    }
  }
  return Number.isFinite(minRemaining) ? Math.max(1, Math.ceil(minRemaining / 1000)) : 5;
}

function orderModels(models: string[], requested?: string): string[] {
  if (!requested) return models;
  if (!models.includes(requested)) return models;
  return [requested, ...models.filter((m) => m !== requested)];
}

async function readUpstreamErrorMessage(upstream: Response): Promise<string> {
  const fallback = `Upstream error ${upstream.status}`;
  const raw = await upstream.text().catch(() => '');
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw) as { error?: { message?: string } };
    if (typeof parsed?.error?.message === 'string' && parsed.error.message.trim().length > 0) {
      return parsed.error.message.trim();
    }
  } catch {
    // Non-JSON response (e.g. HTML error page)
  }
  return raw.slice(0, 240).trim() || fallback;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const workerStart = Date.now();
    const workerColo = getWorkerColo(request);
    const allowedOrigin = resolveCorsOrigin(request, env);

    if (request.method === 'OPTIONS') {
      if (request.headers.get('Origin') && !allowedOrigin) {
        return new Response('Forbidden', {
          status: 403,
          headers: { 'X-Worker-Colo': workerColo },
        });
      }
      return new Response(null, {
        status: 204,
        headers: corsHeaders(allowedOrigin, workerColo),
      });
    }

    if (request.method !== 'POST') {
      return jsonError(405, 'Method Not Allowed', allowedOrigin, workerColo, {
        extraHeaders: { 'Server-Timing': buildServerTiming({ workerStart }) },
      });
    }

    if (request.headers.get('Origin') && !allowedOrigin) {
      return jsonError(403, 'Origin không được phép truy cập proxy.', null, workerColo, {
        reason: 'CORS_FORBIDDEN',
      });
    }

    const keys = parseKeys(env.GEMINI_KEYS);
    if (keys.length === 0) {
      return jsonError(500, 'Chưa cấu hình secret GEMINI_KEYS trên Worker.', allowedOrigin, workerColo, {
        reason: 'MISSING_KEYS',
      });
    }

    const rawText = await request.text();
    if (!rawText || rawText.length > MAX_BODY_CHARS) {
      return jsonError(413, 'Nội dung yêu cầu vượt quá giới hạn cho phép.', allowedOrigin, workerColo, {
        reason: 'PAYLOAD_TOO_LARGE',
      });
    }

    let payload: WorkerRequestPayload;
    try {
      payload = JSON.parse(rawText) as WorkerRequestPayload;
    } catch {
      return jsonError(400, 'Payload JSON không hợp lệ.', allowedOrigin, workerColo, {
        reason: 'INVALID_JSON',
      });
    }

    const promptText =
      typeof payload.prompt === 'string' && payload.prompt.trim().length > 0
        ? payload.prompt.trim()
        : extractUserTextFromContents(payload.contents);

    if (!promptText) {
      return jsonError(400, 'Thiếu nội dung prompt/contents.', allowedOrigin, workerColo, {
        reason: 'EMPTY_PROMPT',
      });
    }
    if (promptText.length > MAX_PROMPT_CHARS) {
      return jsonError(
        400,
        `Độ dài prompt vượt quá ${MAX_PROMPT_CHARS} ký tự.`,
        allowedOrigin,
        workerColo,
        { reason: 'PROMPT_TOO_LONG' }
      );
    }

    const wantStream = Boolean(payload.stream);
    const activeModels = orderModels(resolveModels(env), payload.model);
    const upstreamTarget = resolveUpstreamTarget(env);
    const now = Date.now();
    const startCursor = keyCursor % keys.length;
    keyCursor = (keyCursor + 1) % keys.length;

    let saw429 = false;
    let saw404 = false;
    let lastStatus = 503;
    let lastMessage = 'Tất cả model và API key đều đang tạm bận.';
    let lastUpstreamMs: number | undefined;
    let lastRelayTtfbMs: number | undefined;
    let lastUpstreamTiming: string | null = null;

    for (const model of activeModels) {
      const requestBody = JSON.stringify(buildModelBody(payload, model));
      const endpoint = wantStream
        ? `${upstreamTarget.baseUrl}/${model}:streamGenerateContent?alt=sse`
        : `${upstreamTarget.baseUrl}/${model}:generateContent`;

      for (let offset = 0; offset < keys.length; offset += 1) {
        const keyIndex = (startCursor + offset) % keys.length;
        const activeCooldown = getActiveCooldown(keyIndex, model, now);
        if (activeCooldown) {
          if (activeCooldown.reason === '429') saw429 = true;
          if (activeCooldown.reason === '404') saw404 = true;
          continue;
        }

        const apiKey = keys[keyIndex];
        const upstreamHeaders: Record<string, string> = {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        };
        if (upstreamTarget.usingRelay && upstreamTarget.relayToken) {
          upstreamHeaders.Authorization = `Bearer ${upstreamTarget.relayToken}`;
        }

        let upstream: Response;
        const attemptStart = Date.now();

        try {
          upstream = await fetch(endpoint, {
            method: 'POST',
            headers: upstreamHeaders,
            body: requestBody,
          });
        } catch {
          lastUpstreamMs = Math.max(0, Date.now() - attemptStart);
          if (upstreamTarget.usingRelay) lastRelayTtfbMs = lastUpstreamMs;
          setCooldown(keyIndex, model, COOLDOWN_5XX_MS, '5xx');
          lastStatus = 503;
          lastMessage = `Lỗi kết nối tới model ${model}.`;
          continue;
        }

        const attemptMs = Math.max(0, Date.now() - attemptStart);
        lastUpstreamMs = attemptMs;
        lastRelayTtfbMs = upstreamTarget.usingRelay ? attemptMs : undefined;
        lastUpstreamTiming = upstream.headers.get('Server-Timing');

        if (upstream.ok) {
          const serverTiming = buildServerTiming({
            workerStart,
            upstreamMs: attemptMs,
            relayTtfbMs: lastRelayTtfbMs,
            upstreamServerTiming: lastUpstreamTiming,
          });
          if (wantStream) {
            const headers = corsHeaders(allowedOrigin, workerColo, {
              'Content-Type': 'text/event-stream; charset=utf-8',
              'Cache-Control': 'no-store, no-cache, no-transform',
              Connection: 'keep-alive',
              'X-Model-Used': model,
              'Server-Timing': serverTiming,
            });
            return new Response(upstream.body, { status: 200, headers });
          }

          const headers = corsHeaders(allowedOrigin, workerColo, {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'no-store',
            'X-Model-Used': model,
            'Server-Timing': serverTiming,
          });
          return new Response(upstream.body, { status: 200, headers });
        }

        const errMsg = await readUpstreamErrorMessage(upstream);

        // Fast-fail cho lỗi vùng egress: KHÔNG xoay key/model, KHÔNG đặt cooldown
        if (isLocationBlockedError(upstream.status, errMsg)) {
          return jsonError(400, errMsg, allowedOrigin, workerColo, {
            errorStatus: 'FAILED_PRECONDITION',
            reason: 'LOCATION_NOT_SUPPORTED',
            extraHeaders: {
              'Server-Timing': buildServerTiming({
                workerStart,
                upstreamMs: lastUpstreamMs,
                relayTtfbMs: lastRelayTtfbMs,
                upstreamServerTiming: lastUpstreamTiming,
              }),
            },
          });
        }

        lastStatus = upstream.status;
        lastMessage = errMsg;

        if (upstream.status === 429) {
          saw429 = true;
          const retryMs = parseRetryAfterMs(
            upstream.headers.get('Retry-After'),
            COOLDOWN_429_DEFAULT_MS
          );
          setCooldown(keyIndex, model, retryMs, '429');
          continue;
        }

        if (upstream.status === 401 || upstream.status === 403) {
          setKeyWideCooldown(keyIndex, activeModels, COOLDOWN_KEY_ERR_MS);
          continue;
        }

        if (upstream.status === 404) {
          saw404 = true;
          setCooldown(keyIndex, model, COOLDOWN_404_MS, '404');
          continue;
        }

        if (upstream.status >= 500) {
          setCooldown(keyIndex, model, COOLDOWN_5XX_MS, '5xx');
          continue;
        }

        // Lỗi 400 khác (ví dụ thinkingConfig/schema không tương thích model) -> chuyển model kế tiếp
        break;
      }
    }

    const finalTimingHeader = buildServerTiming({
      workerStart,
      upstreamMs: lastUpstreamMs,
      relayTtfbMs: lastRelayTtfbMs,
      upstreamServerTiming: lastUpstreamTiming,
    });

    if (saw429) {
      const retryAfterSec = earliest429CooldownRemainingSec(keys.length, activeModels);
      return jsonError(
        429,
        'Đã chạm giới hạn lượt gọi miễn phí trên proxy (429).',
        allowedOrigin,
        workerColo,
        {
          reason: 'RATE_LIMITED',
          extraHeaders: {
            'Retry-After': String(retryAfterSec),
            'Server-Timing': finalTimingHeader,
          },
        }
      );
    }

    if (saw404 && lastStatus === 503) {
      return jsonError(
        404,
        'Không có model khả dụng trong cấu hình proxy (404).',
        allowedOrigin,
        workerColo,
        {
          reason: 'MODEL_NOT_FOUND',
          extraHeaders: { 'Server-Timing': finalTimingHeader },
        }
      );
    }

    return jsonError(lastStatus, lastMessage, allowedOrigin, workerColo, {
      reason: lastStatus === 404 ? 'MODEL_NOT_FOUND' : 'UPSTREAM_ERROR',
      extraHeaders: { 'Server-Timing': finalTimingHeader },
    });
  },
};
