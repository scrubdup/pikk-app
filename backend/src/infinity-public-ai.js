// PIKK-public INFINITY service client. Never send cookies, account identity,
// owner memory, private credentials, agent permissions or user-selected addresses.
import { ApiError, readBoundedText } from './http.js';

const ENDPOINT = 'https://infinity-public.internal/v1/pikk/assist';
const MODES = new Set(['general','web','creator','summary','rewrite','coding','image']);
export function infinityConfigured(env) {
  return typeof env?.INFINITY_PUBLIC_AI?.fetch === 'function';
}

export async function askInfinityPublic(env, { mode, messages }) {
  if (!infinityConfigured(env)) throw new ApiError(503, 'infinity_not_connected', 'PIKK AI is awaiting its INFINITY connection.');
  if (!MODES.has(mode) || !Array.isArray(messages) || messages.length > 6) throw new ApiError(500, 'pikk_ai_invalid_request', 'PIKK AI could not prepare the request.');
  // Construct a new request using allowlisted fields instead of forwarding the incoming Request.
  const payload = {
    version: 1, scope: 'pikk-public', mode,
    messages: messages.map(({role, content}) => ({role, content})),
    max_tokens: 384,
    allow_tools: false,
    allow_owner_memory: false
  };
  try {
    const request = new Request(ENDPOINT, {
      method: 'POST', headers: {'Content-Type': 'application/json', Accept: 'application/json'},
      body: JSON.stringify(payload), redirect: 'error', signal: AbortSignal.timeout(20000)
    });
    const result = await env.INFINITY_PUBLIC_AI.fetch(request);
    if (!result.ok || result.redirected || !/application\/json/i.test(result.headers.get('content-type') || '')) throw new Error();
    const data = JSON.parse(await readBoundedText(result, mode === 'image' ? 4_001_000 : 32_768));
    if (data?.version !== 1 || data?.scope !== 'pikk-public') throw new Error();
    if (mode === 'image') {
      if (typeof data.image !== 'string' || data.image.length > 4_000_000 || !/^\/9j[A-Za-z0-9+/]*={0,2}$/.test(data.image)) throw new Error();
      return {image:data.image};
    }
    const response = typeof data.response === 'string' ? data.response.trim() : '';
    if (!response || response.length > 8000) throw new Error();
    return {response};
  } catch {
    // Never expose private service errors, unexpected payload properties or internals.
    throw new ApiError(503, 'pikk_ai_unavailable', 'PIKK AI could not respond. Try again later.');
  }
}
