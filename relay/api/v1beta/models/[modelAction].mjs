import crypto from 'node:crypto';
import { Readable } from 'node:stream';

// Disable Vercel's default body parser so we enforce the exact 128KB raw byte limit
export const config = {
  api: {
    bodyParser: false,
  },
};

const GEMINI_ORIGIN = 'https://generativelanguage.googleapis.com';
const MODEL_ACTION_RE = /^([a-zA-Z0-9._-]+):(generateContent|streamGenerateContent)$/;
const PATH_MODEL_ACTION_RE = /\/(?:api\/)?v1beta\/models\/([^/?#]+)$/;

function getEnvConfig() {
  return {
    relayToken: (process.env.RELAY_TOKEN || '').trim(),
    fallbackGeminiKey: (process.env.GEMINI_API_KEY || '').trim(),
    allowedOrigins: (process.env.ALLOWED_ORIGIN || 'https://leuyvu123456.github.io')
      .split(',')
      .map((s) => s.trim().replace(/\/+$/, ''))
      .filter(Boolean),
    maxBodyBytes: Number(process.env.MAX_BODY_BYTES || 128 * 1024),
    upstreamTimeoutMs: Number(process.env.UPSTREAM_TIMEOUT_MS || 30_000),
  };
}

function sha256(value) {
  return crypto.createHash('sha256').update(value, 'utf8').digest();
}

function timingSafeBearerMatch(authHeader, expectedToken) {
  if (!expectedToken || typeof authHeader !== 'string') return false;
  const match = /^Bearer\s+(.+)$/i.exec(authHeader.trim());
  if (!match) return false;
  const provided = match[1].trim();
  if (!provided) return false;
  return crypto.timingSafeEqual(sha256(provided), sha256(expectedToken));
}

function resolveAllowedOrigin(req, allowedOrigins) {
  const origin = req.headers.origin;
  if (!origin || typeof origin !== 'string') return null;
  const normalized = origin.replace(/\/+$/, '');
  return allowedOrigins.includes(normalized) ? origin : null;
}

function setCorsHeaders(res, allowedOrigin) {
  if (allowedOrigin) {
    res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, x-goog-api-key');
  res.setHeader(
    'Access-Control-Expose-Headers',
    'X-Model-Used, Retry-After, X-Worker-Colo, X-Error-Reason, Server-Timing'
  );
  res.setHeader('Access-Control-Max-Age', '86400');
}

function sendJsonError(res, status, message, reason, allowedOrigin, extraHeaders = {}) {
  if (res.headersSent) {
    res.end();
    return;
  }
  setCorsHeaders(res, allowedOrigin);
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  if (reason) {
    res.setHeader('X-Error-Reason', reason);
  }
  for (const [k, v] of Object.entries(extraHeaders)) {
    res.setHeader(k, v);
  }
  res.end(
    JSON.stringify({
      error: {
        code: status,
        status:
          status === 429
            ? 'RESOURCE_EXHAUSTED'
            : status === 401 || status === 403
            ? 'PERMISSION_DENIED'
            : status === 404
            ? 'NOT_FOUND'
            : 'ERROR',
        ...(reason ? { reason } : {}),
        message,
      },
    })
  );
}

function extractModelAction(req, parsedUrl) {
  const queryVal = req.query?.modelAction;
  const rawCandidate = Array.isArray(queryVal) ? queryVal[0] : queryVal;
  if (typeof rawCandidate === 'string' && rawCandidate.trim()) {
    try {
      return decodeURIComponent(rawCandidate.trim());
    } catch {
      return rawCandidate.trim();
    }
  }
  const pathMatch = PATH_MODEL_ACTION_RE.exec(parsedUrl.pathname);
  if (!pathMatch) return '';
  try {
    return decodeURIComponent(pathMatch[1]);
  } catch {
    return pathMatch[1];
  }
}

function readLimitedBody(req, maxBytes) {
  return new Promise((resolve, reject) => {
    const contentLength = Number(req.headers['content-length']);
    if (Number.isFinite(contentLength) && contentLength > maxBytes) {
      reject(Object.assign(new Error('Body too large'), { code: 'PAYLOAD_TOO_LARGE' }));
      req.resume();
      return;
    }

    const chunks = [];
    let total = 0;
    let settled = false;

    req.on('data', (chunk) => {
      if (settled) return;
      total += chunk.length;
      if (total > maxBytes) {
        settled = true;
        reject(Object.assign(new Error('Body too large'), { code: 'PAYLOAD_TOO_LARGE' }));
        req.resume();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      if (settled) return;
      settled = true;
      resolve(Buffer.concat(chunks));
    });

    req.on('error', (err) => {
      if (settled) return;
      settled = true;
      reject(err);
    });
  });
}

async function readUpstreamErrorMessage(upstream) {
  const fallback = `Upstream error ${upstream.status}`;
  const raw = await upstream.text().catch(() => '');
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    if (typeof parsed?.error?.message === 'string' && parsed.error.message.trim()) {
      return parsed.error.message.trim();
    }
  } catch {
    // Non-JSON upstream response
  }
  return raw.slice(0, 240).trim() || fallback;
}

export default async function handler(req, res) {
  const startedAt = Date.now();
  const { relayToken, fallbackGeminiKey, allowedOrigins, maxBodyBytes, upstreamTimeoutMs } =
    getEnvConfig();
  const method = (req.method || '').toUpperCase();
  const allowedOrigin = resolveAllowedOrigin(req, allowedOrigins);

  if (method === 'OPTIONS') {
    if (req.headers.origin && !allowedOrigin) {
      res.statusCode = 403;
      res.end('Forbidden');
      return;
    }
    setCorsHeaders(res, allowedOrigin);
    res.statusCode = 204;
    res.end();
    return;
  }

  if (method !== 'POST') {
    sendJsonError(res, 405, 'Method Not Allowed', 'METHOD_NOT_ALLOWED', allowedOrigin, {
      Allow: 'POST, OPTIONS',
    });
    return;
  }

  if (req.headers.origin && !allowedOrigin) {
    sendJsonError(res, 403, 'Origin không được phép truy cập relay.', 'CORS_FORBIDDEN', null);
    return;
  }

  if (!relayToken) {
    sendJsonError(
      res,
      500,
      'Relay chưa cấu hình RELAY_TOKEN.',
      'RELAY_MISCONFIGURED',
      allowedOrigin
    );
    return;
  }

  if (!timingSafeBearerMatch(req.headers.authorization, relayToken)) {
    sendJsonError(res, 401, 'Thiếu hoặc sai Bearer RELAY_TOKEN.', 'UNAUTHORIZED', allowedOrigin);
    return;
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(req.url || '/', 'http://localhost');
  } catch {
    sendJsonError(res, 400, 'URL yêu cầu không hợp lệ.', 'INVALID_URL', allowedOrigin);
    return;
  }

  const rawModelAction = extractModelAction(req, parsedUrl);
  const actionMatch = MODEL_ACTION_RE.exec(rawModelAction);
  if (!actionMatch) {
    sendJsonError(
      res,
      404,
      'Endpoint không hợp lệ. Chỉ hỗ trợ POST /v1beta/models/:modelAction.',
      'NOT_FOUND',
      allowedOrigin
    );
    return;
  }

  const [, model, action] = actionMatch;
  // Chặn model preview hoặc gemma-3-* phát sinh qua relay
  if (/-preview\b/i.test(model) || /^gemma-3-/i.test(model)) {
    sendJsonError(res, 400, 'Model không được hỗ trợ.', 'MODEL_NOT_ALLOWED', allowedOrigin);
    return;
  }
  const isStream = action === 'streamGenerateContent';
  const wantSse = isStream && parsedUrl.searchParams.get('alt') === 'sse';
  const upstreamUrl = `${GEMINI_ORIGIN}/v1beta/models/${model}:${action}${wantSse ? '?alt=sse' : ''}`;

  const headerKey =
    typeof req.headers['x-goog-api-key'] === 'string' ? req.headers['x-goog-api-key'].trim() : '';
  const apiKey = headerKey || fallbackGeminiKey;
  if (!apiKey) {
    sendJsonError(
      res,
      401,
      'Thiếu x-goog-api-key và GEMINI_API_KEY dự phòng.',
      'MISSING_API_KEY',
      allowedOrigin
    );
    return;
  }

  let bodyBuffer;
  try {
    bodyBuffer = await readLimitedBody(req, maxBodyBytes);
  } catch (err) {
    if (err && err.code === 'PAYLOAD_TOO_LARGE') {
      sendJsonError(
        res,
        413,
        `Kích thước body vượt quá ${maxBodyBytes} bytes.`,
        'PAYLOAD_TOO_LARGE',
        allowedOrigin
      );
      return;
    }
    sendJsonError(res, 400, 'Không thể đọc body yêu cầu.', 'BAD_BODY', allowedOrigin);
    return;
  }

  if (bodyBuffer.length === 0) {
    sendJsonError(res, 400, 'Body rỗng.', 'EMPTY_BODY', allowedOrigin);
    return;
  }

  const contentType =
    typeof req.headers['content-type'] === 'string' && req.headers['content-type'].trim()
      ? req.headers['content-type']
      : 'application/json';

  const controller = new AbortController();
  let timedOut = false;
  let activeStream = null;
  const timeoutTimer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, upstreamTimeoutMs);

  const onClientClose = () => {
    if (!res.writableEnded) {
      controller.abort();
      if (activeStream && !activeStream.destroyed) {
        activeStream.destroy();
      }
    }
  };
  res.on('close', onClientClose);
  res.once('finish', () => {
    res.off('close', onClientClose);
  });

  try {
    const upstreamStart = Date.now();
    const upstream = await fetch(upstreamUrl, {
      method: 'POST',
      headers: {
        'Content-Type': contentType,
        'x-goog-api-key': apiKey,
      },
      body: bodyBuffer,
      signal: controller.signal,
    });
    const upstreamMs = Math.max(0, Date.now() - upstreamStart);
    const relayTtfbMs = Math.max(0, Date.now() - startedAt);
    const serverTiming = `relay_ttfb;dur=${relayTtfbMs}, upstream;dur=${upstreamMs}`;

    if (wantSse) {
      clearTimeout(timeoutTimer);
    }

    if (!upstream.ok) {
      clearTimeout(timeoutTimer);
      const errMsg = await readUpstreamErrorMessage(upstream);
      const extraHeaders = { 'Server-Timing': serverTiming };
      const retryAfter = upstream.headers.get('retry-after');
      if (retryAfter) {
        extraHeaders['Retry-After'] = retryAfter;
      }
      const reason =
        upstream.status === 400 && /user location is not supported/i.test(errMsg)
          ? 'LOCATION_NOT_SUPPORTED'
          : upstream.status === 429
          ? 'RATE_LIMITED'
          : upstream.status === 404
          ? 'MODEL_NOT_FOUND'
          : 'UPSTREAM_ERROR';

      sendJsonError(res, upstream.status, errMsg, reason, allowedOrigin, extraHeaders);
      console.log(`${method} ${model}:${action} -> ${upstream.status} (${Date.now() - startedAt}ms)`);
      return;
    }

    setCorsHeaders(res, allowedOrigin);
    res.statusCode = upstream.status;
    res.setHeader('X-Model-Used', model);
    res.setHeader('Server-Timing', serverTiming);

    const upstreamContentType = upstream.headers.get('content-type');
    if (wantSse || (upstreamContentType && upstreamContentType.includes('text/event-stream'))) {
      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store, no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');
      res.setHeader('X-Accel-Buffering', 'no');
    } else {
      res.setHeader('Cache-Control', 'no-store');
      if (upstreamContentType) {
        res.setHeader('Content-Type', upstreamContentType);
      }
    }

    res.flushHeaders();

    if (!upstream.body) {
      clearTimeout(timeoutTimer);
      res.end();
      return;
    }

    await new Promise((resolve) => {
      const nodeStream = Readable.fromWeb(upstream.body);
      activeStream = nodeStream;
      nodeStream.on('error', () => {
        clearTimeout(timeoutTimer);
        if (!res.writableEnded) res.end();
        resolve();
      });
      nodeStream.on('end', () => {
        clearTimeout(timeoutTimer);
        console.log(`${method} ${model}:${action} -> ${upstream.status} (${Date.now() - startedAt}ms)`);
        resolve();
      });
      nodeStream.on('close', () => {
        clearTimeout(timeoutTimer);
        resolve();
      });
      nodeStream.pipe(res);
    });
  } catch {
    clearTimeout(timeoutTimer);
    if (timedOut) {
      sendJsonError(
        res,
        504,
        `Upstream Gemini timeout sau ${upstreamTimeoutMs}ms.`,
        'UPSTREAM_TIMEOUT',
        allowedOrigin
      );
      console.log(`${method} ${model}:${action} -> 504 (${Date.now() - startedAt}ms)`);
      return;
    }
    if (res.writableEnded || res.destroyed) {
      return;
    }
    sendJsonError(
      res,
      502,
      'Không thể kết nối tới Gemini API.',
      'UPSTREAM_NETWORK_ERROR',
      allowedOrigin
    );
    console.log(`${method} ${model}:${action} -> 502 (${Date.now() - startedAt}ms)`);
  }
}
