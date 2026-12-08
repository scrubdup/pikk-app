export class ApiError extends Error {
  constructor(status, code, message, details) {
    super(message);
    this.status = status; this.code = code; this.details = details;
  }
}

export function corsHeaders(env, req) {
  const origin = req.headers.get('Origin');
  const h = { Vary: 'Origin' };
  if (origin && origin === env.ALLOWED_ORIGIN) {
    h['Access-Control-Allow-Origin'] = origin;
    h['Access-Control-Allow-Credentials'] = 'true';
    h['Access-Control-Allow-Methods'] = 'GET,POST,PUT,DELETE,OPTIONS';
    h['Access-Control-Allow-Headers'] = 'Content-Type, Content-Length';
    h['Access-Control-Max-Age'] = '600';
    h['Access-Control-Expose-Headers'] = 'Retry-After, X-Request-Id';
  }
  return h;
}

const SECURITY_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
};

export function json(status, body, extra = {}) {
  const headers = new Headers({ ...SECURITY_HEADERS, ...extra });
  return new Response(JSON.stringify(body), { status, headers });
}

export function errorResponse(err, requestId) {
  if (err instanceof ApiError) {
    const retry=err.details?.retry_after_seconds;
    const extra=err.status===429 && Number.isSafeInteger(retry) && retry>0 ? {'Retry-After':String(retry)} : {};
    return json(err.status, { error: { code: err.code, message: err.message, ...(err.details ? { details: err.details } : {}) }, request_id: requestId }, extra);
  }
  // Unknown exception strings and stack traces can contain credentials or PII.
  // Preserve a correlation identifier without copying attacker-controlled or private text to logs.
  console.error('unhandled', requestId, 'internal_error');
  return json(500, { error: { code: 'internal', message: 'Internal server error' }, request_id: requestId });
}

// Bound network input before buffering; Content-Length is only an early rejection hint.
export async function readBoundedText(req, maxBytes) {
  if (!Number.isSafeInteger(maxBytes) || maxBytes < 1) throw new Error('Invalid body limit');
  const tooLarge = () => new ApiError(413, 'payload_too_large', 'Request body too large');
  const length = req.headers.get('Content-Length');
  if (length !== null && /^\d+$/.test(length) && Number(length) > maxBytes) throw tooLarge();
  if (!req.body) return '';
  const reader = req.body.getReader();
  const decoder = new TextDecoder();
  const parts = [];
  let bytes = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBytes) {
        // Do not wait for an untrusted upstream to acknowledge cancellation.
        void reader.cancel().catch(() => {});
        throw tooLarge();
      }
      parts.push(decoder.decode(value, { stream: true }));
    }
    parts.push(decoder.decode());
    return parts.join('');
  } finally {
    reader.releaseLock();
  }
}

export async function readJson(req, maxBytes = 16 * 1024) {
  const ct = req.headers.get('Content-Type') || '';
  if (ct.split(';', 1)[0].trim().toLowerCase() !== 'application/json') throw new ApiError(415, 'unsupported_media_type', 'Content-Type must be application/json');
  const text = await readBoundedText(req, maxBytes);
  try {
    const v = JSON.parse(text);
    if (!v || typeof v !== 'object' || Array.isArray(v)) throw new Error();
    return v;
  } catch { throw new ApiError(400, 'invalid_json', 'Body must be a JSON object'); }
}

export function clientIp(req) {
  return req.headers.get('CF-Connecting-IP') || 'unknown';
}
