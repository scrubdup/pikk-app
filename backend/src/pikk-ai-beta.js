// Closed beta invitation gate. Identity comes only from the server-loaded session.
// The list is managed by the owner via a Worker runtime setting, not client input.
import { ApiError } from './http.js';
import { OWNER_ROLE } from './permissions.js';
const ID = /^usr_[A-Za-z0-9_-]{22}$/;
const MAX_INVITES = 50;
const badConfig = () => new ApiError(503,'pikk_ai_beta_config','PIKK AI beta is temporarily unavailable.');
export function betaIds(raw) {
  if (raw === undefined || raw === '') return new Set();
  if (typeof raw !== 'string' || raw.length > 2048) throw badConfig();
  let entries;
  try { entries = JSON.parse(raw); } catch { throw badConfig(); }
  if (!Array.isArray(entries) || entries.length > MAX_INVITES ||
      entries.some(id => typeof id !== 'string' || !ID.test(id)) ||
      new Set(entries).size !== entries.length) throw badConfig();
  return new Set(entries);
}
export function requirePikkAiBeta(env, session) {
  // requireVerified must already have checked active status and session validity.
  // Keep a second check here to avoid accidental use with an unverified session.
  if (!session?.user || session.user.email_verified !== true ||
      !session.status || session.status.banned !== false || session.status.suspended_until ||
      typeof session.user.id !== 'string' || !ID.test(session.user.id) ||
      !Array.isArray(session.roles)) {
    throw new ApiError(403,'pikk_ai_beta_required','PIKK AI is currently invitation-only.');
  }
  const invited = betaIds(env.PIKK_AI_BETA_USER_IDS);
  if (!session.roles.includes(OWNER_ROLE) && !invited.has(session.user.id))
    throw new ApiError(403,'pikk_ai_beta_required','PIKK AI is currently invitation-only.');
}
