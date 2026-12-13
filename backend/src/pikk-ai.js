import { requireVerified } from './auth.js';
import { ApiError, json, readJson } from './http.js';
import { rateLimit } from './ratelimit.js';
import { requireString } from './validate.js';

export async function pikkAiRoute(env, req, ctx) {
  if (env.PIKK_AI_ENABLED !== 'true' || !env.AI) {
    throw new ApiError(503, 'pikk_ai_disabled', 'Hosted PIKK AI is awaiting activation.');
  }
  const session = requireVerified(ctx);
  const body = await readJson(req);
  const prompt = requireString(body, 'prompt', { max: 2000 });
  const history = body.history ?? [];
  if (!Array.isArray(history) || history.length > 4 || history.length % 2 !== 0) {
    throw new ApiError(422, 'invalid_history', 'Chat history must contain up to two recent exchanges.');
  }
  const context = history.map((message, index) => {
    const role = index % 2 === 0 ? 'user' : 'assistant';
    if (message?.role !== role) throw new ApiError(422, 'invalid_history', 'Chat history is out of order.');
    return { role, content: requireString(message, 'content', { max: 2000 }) };
  });
  await rateLimit(env, 'pikk-ai:user:' + session.user.id, 10, 86400);
  await rateLimit(env, 'pikk-ai:platform', 100, 86400);

  let response;
  try {
    const result = await env.AI.run('@cf/meta/llama-3.1-8b-instruct-fast', {
      messages: [
        { role: 'system', content: 'You are PIKK AI. Help with general questions and creator drafts. Be clear about uncertainty. You do not have web, account, or file access.' },
        ...context,
        { role: 'user', content: prompt },
      ],
      max_tokens: 384,
    });
    response = typeof result?.response === 'string' ? result.response.trim() : '';
  } catch {
    throw new ApiError(503, 'pikk_ai_unavailable', 'PIKK AI could not respond. Try again later.');
  }
  if (!response) throw new ApiError(503, 'pikk_ai_unavailable', 'PIKK AI could not respond. Try again later.');
  return json(200, { response });
}
