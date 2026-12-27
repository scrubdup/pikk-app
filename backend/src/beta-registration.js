import { sha256Hex, timingSafeEqual } from './crypto.js';
import { ApiError } from './http.js';

const INVITE = /^[A-Za-z0-9_-]{43}$/;
const DIGEST = /^[a-f0-9]{64}$/;
const MAX_INVITES = 50;

export const betaInviteDigest = (email, code) =>
  sha256Hex('pikk-beta-signup:v1\n' + email.trim().toLowerCase() + '\n' + code);

function unavailable() {
  return new ApiError(503, 'signup_unavailable', 'Account registration is temporarily unavailable. Contact PIKK Support.');
}
function denied() {
  return new ApiError(403, 'beta_invite_required', 'Use your PIKK beta invitation code and the email it was issued for.');
}

/** New registration only. Existing account login, recovery and verification are unchanged. */
export async function requireBetaInvitation(env, email, code, now = Date.now()) {
  const mode = env.PIKK_SIGNUP_INVITES_REQUIRED;
  if (mode === undefined || mode === 'false') return;
  // A typo, missing or malformed manifest must never accidentally open registration.
  if (mode !== 'true') throw unavailable();
  const raw = env.PIKK_SIGNUP_INVITE_MANIFEST;
  if (typeof raw !== 'string' || raw.length > 12000) throw unavailable();
  let entries;
  try { entries = JSON.parse(raw); } catch { throw unavailable(); }
  if (!Array.isArray(entries) || entries.length > MAX_INVITES || entries.some(e =>
    !e || typeof e !== 'object' || Array.isArray(e) ||
    Object.keys(e).length !== 2 || typeof e.digest !== 'string' || !DIGEST.test(e.digest) ||
    !Number.isSafeInteger(e.expiresAt) || e.expiresAt <= 0
  ) || new Set(entries.map(e => e.digest)).size !== entries.length) throw unavailable();
  if (typeof code !== 'string' || !INVITE.test(code)) throw denied();
  const digest = await betaInviteDigest(email, code);
  // Evaluate the entire configured list; never reveal matching records or invite codes.
  let match = false;
  for (const entry of entries) {
    const same = timingSafeEqual(digest, entry.digest);
    match = match || (same && entry.expiresAt > now);
  }
  if (!match) throw denied();
}
