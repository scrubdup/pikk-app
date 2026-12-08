// PIKK Sentinel: deterministic internal API firewall. No AI, credentials or database access.
// Independent of Shield moderation and Cloudflare's external WAF.
import { ApiError } from './http.js';

export const SENTINEL_VERSION = '1.0.0';
const METHODS = new Set(['GET','HEAD','POST','PUT','PATCH','DELETE','OPTIONS']);
const LIMITS = Object.freeze({url:16384,path:2048,authorization:4096,cookie:16384,origin:2048});
const denied = (status, code, message) => { throw new ApiError(status, code, message); };

export function sentinelFirewall(req) {
  if (!METHODS.has(req.method)) denied(405,'method_not_allowed','Request method not allowed');
  if (req.url.length > LIMITS.url) denied(414,'uri_too_long','Request URL too long');
  const url = new URL(req.url);
  if (url.pathname.length > LIMITS.path) denied(414,'uri_too_long','Request path too long');
  let path;
  try { path = decodeURIComponent(url.pathname); }
  catch { denied(400,'invalid_path','Malformed request path'); }
  if (/[\x00-\x1f\x7f]/.test(path)) denied(400,'invalid_path','Invalid request path');
  for (const [name, max] of Object.entries(LIMITS)) {
    if (name === 'url' || name === 'path') continue;
    if ((req.headers.get(name) || '').length > max) denied(431,'header_too_large','Request header too large');
  }
  const length = req.headers.get('Content-Length');
  if (length !== null && (!/^\d+$/.test(length) || !Number.isSafeInteger(Number(length)))) denied(400,'invalid_length','Invalid content length');
}

export function sentinelPanel(now = Date.now()) {
  // This panel is called only after the request has passed Sentinel's actual firewall.
  return {status:'healthy',source:'PIKK Sentinel internal API firewall',checkedAt:new Date(now).toISOString(),freshnessLimitSec:60,
    detail:{version:SENTINEL_VERSION,mode:'deterministic request enforcement',limits:LIMITS,
      note:'This request passed the internal firewall. External WAF, 24/7 patrol and alert delivery are not verified by this check.'}};
}
