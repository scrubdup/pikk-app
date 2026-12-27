import { ApiError, clientIp } from './http.js';
import { requireBetaInvitation } from './beta-registration.js';
import { hashPassword, verifyPassword, randomToken, sha256Hex, newId } from './crypto.js';
import { validateSignup, validateLogin, requireString, validateSignupRoles, validatePasswordResetRequest, validatePasswordReset } from './validate.js';
import { audit } from './audit.js';
import { GENDERS } from './genders.js';
import { sendVerificationEmail, sendPasswordResetEmail } from './email.js';

export const SESSION_COOKIE = '__Host-pikk_session';
const nowIso = () => new Date().toISOString();
const DUMMY = { password_salt: 'AAAAAAAAAAAAAAAAAAAAAA==', password_iterations: 100000, password_hash: 'x' };

function sessionCookie(env, token, maxAgeSec) {
  const sameSite = ['Strict', 'Lax', 'None'].includes(env.COOKIE_SAMESITE) ? env.COOKIE_SAMESITE : 'Strict';
  const partitioned = sameSite === 'None' ? '; Partitioned' : '';
  return `${SESSION_COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=${sameSite}; Max-Age=${maxAgeSec}${partitioned}`;
}

function readCookie(req, name) {
  const raw = req.headers.get('Cookie') || '';
  for (const part of raw.split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === name) return v.join('=');
  }
  return null;
}

/**
 * Create a session cookie. When expectedPasswordHash is set (login), the INSERT is
 * conditioned on credentials.password_hash still matching the hash that was verified —
 * so a concurrent password reset either revokes a pre-reset session or prevents insert.
 * Signup omits expectedPasswordHash (plain insert).
 */
async function createSession(env, req, userId, { expectedPasswordHash } = {}) {
  const token = randomToken(32);
  // Keep session lifetime finite and bounded even when deployment configuration is malformed.
  const configuredHours = Number(env.SESSION_TTL_HOURS ?? 720);
  const hours = Number.isFinite(configuredHours) ? Math.min(720, Math.max(1, configuredHours)) : 720;
  const ttl = Math.floor(hours * 3600);
  const idHash = await sha256Hex(token);
  const created = nowIso();
  const expires = new Date(Date.now() + ttl * 1000).toISOString();
  const ip = clientIp(req);
  const ua = (req.headers.get('User-Agent') || '').slice(0, 200);

  if (expectedPasswordHash != null) {
    const result = await env.DB.prepare(
      `INSERT INTO sessions(id_hash,user_id,created_at,expires_at,ip,user_agent)
       SELECT ?,?,?,?,?,?
        WHERE EXISTS (SELECT 1 FROM credentials WHERE user_id = ? AND password_hash = ?)`
    ).bind(idHash, userId, created, expires, ip, ua, userId, expectedPasswordHash).run();
    if ((result?.meta?.changes ?? 0) !== 1) {
      throw new ApiError(401, 'invalid_credentials', 'Email or password is incorrect');
    }
  } else {
    await env.DB.prepare(
      `INSERT INTO sessions(id_hash,user_id,created_at,expires_at,ip,user_agent) VALUES (?,?,?,?,?,?)`
    ).bind(idHash, userId, created, expires, ip, ua).run();
  }
  return sessionCookie(env, token, ttl);
}

/** Loads the session user + roles from D1. Returns null when absent/expired/revoked/disabled. */
export async function loadSession(env, req) {
  const token = readCookie(req, SESSION_COOKIE);
  if (!token || token.length > 100) return null;
  const idHash = await sha256Hex(token);
  const row = await env.DB.prepare(
    `SELECT s.id_hash, u.id, u.handle, u.display_name, u.bio, u.avatar_url, u.disabled_at, u.muted_until, u.suspended_until, u.banned_at,
            u.age_verified_18, u.age_verification_method, u.age_verified_at, c.email, c.email_verified_at
       FROM sessions s JOIN users u ON u.id = s.user_id JOIN credentials c ON c.user_id = u.id
      WHERE s.id_hash = ? AND s.revoked_at IS NULL AND s.expires_at > ?`).bind(idHash, nowIso()).first();
  if (!row || row.disabled_at) return null;
  const [roles, sroles] = await env.DB.batch([
    env.DB.prepare(`SELECT role FROM user_roles WHERE user_id = ? ORDER BY role`).bind(row.id),
    env.DB.prepare(`SELECT role, status FROM user_signup_roles WHERE user_id = ? ORDER BY role`).bind(row.id),
  ]);
  return {
    sessionIdHash: idHash,
    user: { id: row.id, handle: row.handle, display_name: row.display_name, bio: row.bio || '', avatar_url: row.avatar_url || '', email: row.email, email_verified: !!row.email_verified_at,
      age_verified_18: row.age_verified_18 === 1, age_verified_at: row.age_verified_at, age_verification_method: row.age_verification_method },
    status: accountStatus(row),
    roles: roles.results.map(r => r.role),
    signupRoles: sroles.results,
  };
}

function accountStatus(row) {
  const now = nowIso();
  return {
    banned: !!row.banned_at,
    suspended_until: row.suspended_until && row.suspended_until > now ? row.suspended_until : null,
    muted_until: row.muted_until && row.muted_until > now ? row.muted_until : null,
  };
}

/** Signed in AND not banned/suspended. Appeals and /auth/me use requireAuth so restricted users can still appeal. */
export function requireActive(ctx) {
  const s = requireAuth(ctx);
  if (s.status.banned) throw new ApiError(403, 'account_banned', 'Account is banned');
  if (s.status.suspended_until) throw new ApiError(403, 'account_suspended', 'Account is suspended', { until: s.status.suspended_until });
  return s;
}

export function requireAuth(ctx) {
  if (!ctx.session) throw new ApiError(401, 'unauthenticated', 'Sign in required');
  return ctx.session;
}
export function requireVerified(ctx) {
  const s = requireActive(ctx);
  if (!s.user.email_verified) throw new ApiError(403, 'email_unverified', 'Verify your email first');
  return s;
}
export function requireRole(ctx, ...roles) {
  const s = requireAuth(ctx);
  if (!roles.some(r => s.roles.includes(r))) throw new ApiError(403, 'forbidden', 'Insufficient role');
  return s;
}

export async function signup(env, req, body) {
  const v = validateSignup(body);
  // Gate new registrations before duplicate-account lookup, password hashing or database writes.
  await requireBetaInvitation(env, v.email, body.invite_code);
  // Only whitelisted fields are read; client-supplied roles/email_verified/age_verified_18/session flags are ignored (cf. PR #29).
  const signupRoles = validateSignupRoles(body.signup_roles);
  // Owner rule: gender is chosen at signup and can never be self-changed afterwards.
  if (!GENDERS.includes(body.gender))
    throw new ApiError(422, 'validation_failed', 'Invalid input', { gender: `required: one of ${GENDERS.join(', ')}` });
  const gender = body.gender;
  const exists = await env.DB.prepare(`SELECT 1 FROM credentials WHERE email = ? UNION ALL SELECT 1 FROM users WHERE handle = ?`).bind(v.email, v.handle).first();
  if (exists) throw new ApiError(409, 'account_exists', 'Email or handle already registered');
  const id = newId('usr');
  const pw = await hashPassword(v.password);
  const verifyToken = randomToken(32);
  const verifyTokenHash = await sha256Hex(verifyToken);
  const t = nowIso();
  try {
    await env.DB.batch([
      env.DB.prepare(`INSERT INTO users(id,auth_subject,handle,display_name,account_type,created_at,gender,gender_set_at) VALUES (?,?,?,?, 'member', ?,?,?)`).bind(id, `local:${id}`, v.handle, v.display_name, t, gender, t),
      env.DB.prepare(`INSERT INTO credentials(user_id,email,password_hash,password_salt,password_iterations,updated_at) VALUES (?,?,?,?,?,?)`).bind(id, v.email, pw.hash, pw.salt, pw.iterations, t),
      env.DB.prepare(`INSERT INTO user_roles(user_id,role,granted_at) VALUES (?, 'user', ?)`).bind(id, t),
      ...signupRoles.map(r => env.DB.prepare(`INSERT INTO user_signup_roles(user_id,role,declared_at) VALUES (?,?,?)`).bind(id, r, t)),
      env.DB.prepare(`INSERT INTO ledger_accounts(id,kind,user_id,created_at) VALUES (?, 'user', ?, ?)`).bind(`acct_${id}`, id, t),
      env.DB.prepare(`INSERT INTO email_verifications(token_hash,user_id,expires_at) VALUES (?,?,?)`).bind(verifyTokenHash, id, new Date(Date.now() + 86400_000).toISOString()),
    ]);
  } catch (e) {
    if (String(e.message).includes('UNIQUE')) throw new ApiError(409, 'account_exists', 'Email or handle already registered');
    throw e;
  }
  await audit(env, { actor: id, action: 'auth.signup', target: id, ip: clientIp(req) });
  const cookie = await createSession(env, req, id);
  const verification = await sendVerificationEmail(env, { to: v.email, token: verifyToken, userId: id, tokenHash: verifyTokenHash });
  return { status: 201, cookie, body: { user: { id, handle: v.handle, display_name: v.display_name, email: v.email, email_verified: false }, roles: ['user'], signup_roles: signupRoles, gender, verification } };
}

export async function login(env, req, body) {
  const v = validateLogin(body);
  const rec = await env.DB.prepare(
    `SELECT c.*, u.disabled_at FROM credentials c JOIN users u ON u.id = c.user_id WHERE c.email = ?`).bind(v.email).first();
  const ok = await verifyPassword(v.password, rec || DUMMY); // constant work either way
  if (!rec || !ok || rec.disabled_at) {
    await audit(env, { actor: rec ? rec.user_id : null, action: 'auth.login_failed', ip: clientIp(req) });
    throw new ApiError(401, 'invalid_credentials', 'Email or password is incorrect');
  }
  // Bind the password_hash that just verified so a concurrent reset cannot mint a live session.
  const cookie = await createSession(env, req, rec.user_id, { expectedPasswordHash: rec.password_hash });
  await audit(env, { actor: rec.user_id, action: 'auth.login', ip: clientIp(req) });
  return { status: 200, cookie, body: { ok: true } };
}

export async function logout(env, req, ctx) {
  if (ctx.session) {
    await env.DB.prepare(`UPDATE sessions SET revoked_at = ? WHERE id_hash = ?`).bind(nowIso(), ctx.session.sessionIdHash).run();
    await audit(env, { actor: ctx.session.user.id, action: 'auth.logout', ip: clientIp(req) });
  }
  return { status: 200, cookie: sessionCookie(env, '', 0), body: { ok: true } };
}

// Session management exposes only counts (never cookie hashes, IP or device fingerprints).
export async function sessionOverview(env,ctx) {
  const s=requireAuth(ctx),t=nowIso();
  const row=await env.DB.prepare(`SELECT COUNT(*) AS n FROM sessions WHERE user_id=? AND id_hash<>? AND revoked_at IS NULL AND expires_at>?`).bind(s.user.id,s.sessionIdHash,t).first();
  return {other_active_sessions:Number(row?.n??0)};
}
export async function revokeOtherSessions(env,req,ctx,body) {
  const s=requireAuth(ctx);
  if(typeof body.password!=='string'||!body.password.length||body.password.length>256)throw new ApiError(422,'validation_failed','Current password required');
  const rec=await env.DB.prepare(`SELECT password_hash,password_salt,password_iterations FROM credentials WHERE user_id=?`).bind(s.user.id).first();
  if(!await verifyPassword(body.password,rec||DUMMY)||!rec)throw new ApiError(401,'invalid_credentials','Current password is incorrect');
  const t=nowIso();
  // Revalidate the verified password and current active session within one D1 transaction.
  const guard=`EXISTS(SELECT 1 FROM sessions current WHERE current.id_hash=? AND current.user_id=? AND current.revoked_at IS NULL AND current.expires_at>?)
    AND EXISTS(SELECT 1 FROM credentials WHERE user_id=? AND password_hash=?)`;
  const args=[s.sessionIdHash,s.user.id,t,s.user.id,rec.password_hash];
  const [valid,result]=await env.DB.batch([
    env.DB.prepare(`SELECT CASE WHEN ${guard} THEN 1 ELSE 0 END AS valid`).bind(...args),
    env.DB.prepare(`UPDATE sessions SET revoked_at=? WHERE user_id=? AND id_hash<>? AND revoked_at IS NULL AND expires_at>? AND ${guard}`).bind(t,s.user.id,s.sessionIdHash,t,...args),
  ]);
  if(valid.results?.[0]?.valid!==1)throw new ApiError(401,'unauthenticated','Session changed. Sign in again.');
  const revoked=Number(result.meta?.changes??0);
  await audit(env,{actor:s.user.id,action:'auth.sessions_revoked',ip:clientIp(req),meta:{revoked}});
  return {ok:true,revoked};
}

export async function verifyEmail(env, req, body) {
  const token = requireString(body, 'token', { min: 20, max: 100 });
  const h = await sha256Hex(token);
  const t = nowIso();
  // Claim the token atomically. A prior SELECT followed by UPDATE could let
  // concurrent requests both report successful verification for one token.
  const claimed = await env.DB.prepare(
    `UPDATE email_verifications SET used_at = ?1
       WHERE token_hash = ?2 AND used_at IS NULL AND expires_at > ?1
       RETURNING user_id`
  ).bind(t, h).first();
  if (!claimed?.user_id) throw new ApiError(400, 'invalid_token', 'Verification link is invalid or expired');
  await env.DB.prepare(
    `UPDATE credentials SET email_verified_at = COALESCE(email_verified_at, ?), updated_at = ? WHERE user_id = ?`
  ).bind(t, t, claimed.user_id).run();
  await audit(env, { actor: claimed.user_id, action: 'auth.email_verified', ip: clientIp(req) });
  return { ok: true };
}


export async function resendVerification(env, req, session) {
  if (session.user.email_verified) {
    return { ok: true, verification: { delivery: 'already_verified' } };
  }
  const token = randomToken(32);
  const tokenHash = await sha256Hex(token);
  const t = nowIso();
  await env.DB.batch([
    env.DB.prepare(`UPDATE email_verifications SET used_at = ? WHERE user_id = ? AND used_at IS NULL`).bind(t, session.user.id),
    env.DB.prepare(`INSERT INTO email_verifications(token_hash,user_id,expires_at) VALUES (?,?,?)`)
      .bind(tokenHash, session.user.id, new Date(Date.now() + 86400_000).toISOString()),
  ]);
  const verification = await sendVerificationEmail(env, {
    to: session.user.email,
    token,
    userId: session.user.id,
    tokenHash,
  });
  await audit(env, {
    actor: session.user.id,
    action: 'auth.verification_resent',
    target: session.user.id,
    ip: clientIp(req),
    meta: { delivery: verification.delivery },
  });
  return { ok: true, verification };
}

const RESET_TTL_MS = 60 * 60 * 1000; // 1 hour
const GENERIC_RESET_MSG = 'If an account exists for that email, password reset instructions were sent.';

function genericForgotBody() {
  return { ok: true, message: GENERIC_RESET_MSG };
}

async function hashRequestedIp(env, ip) {
  // No fixed salt fallback: without IP_HASH_SALT store null (never raw IP).
  if (!env.IP_HASH_SALT) return null;
  return sha256Hex(`${env.IP_HASH_SALT}:${ip || ''}`);
}

function isMissingResetTable(err) {
  const msg = String(err && (err.message || err) || '');
  return /no such table/i.test(msg) && /password_reset_tokens/i.test(msg);
}

/**
 * Deliver a reset email without invalidating prior working links until send succeeds.
 * On failure, delete the newly inserted unused token so older links remain valid.
 */
async function deliverPasswordReset(env, { email, ip }) {
  const rec = await env.DB.prepare(`SELECT user_id, email FROM credentials WHERE email = ?`).bind(email).first();
  if (!rec) {
    await verifyPassword('timing-pad-not-a-password', DUMMY).catch(() => {});
    await audit(env, { actor: null, action: 'auth.password_reset_requested', ip, meta: { found: false } });
    return null;
  }
  const user = await env.DB.prepare(`SELECT id, banned_at, disabled_at FROM users WHERE id = ?`).bind(rec.user_id).first();
  if (!user || user.banned_at || user.disabled_at) {
    await audit(env, { actor: rec.user_id, action: 'auth.password_reset_requested', ip, meta: { found: true, blocked: true } });
    return null;
  }

  const token = randomToken(32);
  const tokenHash = await sha256Hex(token);
  const t = nowIso();
  const expires = new Date(Date.now() + RESET_TTL_MS).toISOString();
  const ipHash = await hashRequestedIp(env, ip);
  // Insert ONLY — do not invalidate prior tokens until delivery succeeds.
  await env.DB.prepare(
    `INSERT INTO password_reset_tokens(token_hash,user_id,created_at,expires_at,requested_ip) VALUES (?,?,?,?,?)`
  ).bind(tokenHash, rec.user_id, t, expires, ipHash).run();

  const recovery = await sendPasswordResetEmail(env, { to: rec.email, token, tokenHash });
  if (recovery.delivery === 'email_sent' || recovery.delivery === 'exposed_for_local_testing') {
    await env.DB.prepare(
      `UPDATE password_reset_tokens SET used_at = ? WHERE user_id = ? AND used_at IS NULL AND token_hash != ?`
    ).bind(t, rec.user_id, tokenHash).run();
    await audit(env, {
      actor: rec.user_id,
      action: 'auth.password_reset_requested',
      target: rec.user_id,
      ip,
      meta: { found: true, delivery: recovery.delivery },
    });
    return { token, tokenHash, delivery: recovery.delivery };
  }

  // Failed / not configured: remove the unused new row; keep any prior live link.
  await env.DB.prepare(
    `DELETE FROM password_reset_tokens WHERE token_hash = ? AND used_at IS NULL`
  ).bind(tokenHash).run();
  await audit(env, {
    actor: rec.user_id,
    action: 'auth.password_reset_requested',
    target: rec.user_id,
    ip,
    meta: { found: true, delivery: recovery.delivery, kept_prior_tokens: true },
  });
  return null;
}

/**
 * Always returns the same generic JSON body (no account enumeration).
 * Provider work runs in the background via waitUntil when available; response timing
 * does not await Resend. EXPOSE_VERIFY_TOKEN=true runs sync and may include recovery.token only.
 */
export async function requestPasswordReset(env, req, body, ctx) {
  const { email } = validatePasswordResetRequest(body);
  const ip = clientIp(req);
  const expose = env.EXPOSE_VERIFY_TOKEN === 'true';

  const run = async () => {
    try {
      return await deliverPasswordReset(env, { email, ip });
    } catch (err) {
      if (isMissingResetTable(err)) {
        await audit(env, { actor: null, action: 'auth.password_reset_requested', ip, meta: { found: null, migration_missing: true } }).catch(() => {});
        return null;
      }
      await audit(env, { actor: null, action: 'auth.password_reset_requested', ip, meta: { error: 'delivery_failed' } }).catch(() => {});
      return null;
    }
  };

  if (expose) {
    const result = await run();
    const out = genericForgotBody();
    if (result?.token) out.recovery = { token: result.token };
    return { status: 200, body: out };
  }

  const bg = run().catch(() => null);
  if (ctx && typeof ctx.waitUntil === 'function') ctx.waitUntil(bg);
  // Do not await provider; response is immediate and identical for known/unknown.
  return { status: 200, body: genericForgotBody() };
}

/**
 * Atomically claim a reset token (UPDATE…RETURNING), then update password and revoke sessions.
 * Concurrent consumers of the same token: exactly one succeeds.
 */
export async function resetPassword(env, req, body) {
  const { token, password } = validatePasswordReset(body);
  const h = await sha256Hex(token);
  const pw = await hashPassword(password);
  const t = nowIso();

  let claimed;
  try {
    claimed = await env.DB.prepare(
      `UPDATE password_reset_tokens SET used_at = ?1
         WHERE token_hash = ?2 AND used_at IS NULL AND expires_at > ?1
           AND user_id IN (SELECT id FROM users WHERE banned_at IS NULL AND disabled_at IS NULL)
       RETURNING user_id`
    ).bind(t, h).first();
  } catch (err) {
    if (isMissingResetTable(err)) throw new ApiError(400, 'invalid_token', 'Reset link is invalid or expired');
    throw err;
  }
  if (!claimed?.user_id) {
    throw new ApiError(400, 'invalid_token', 'Reset link is invalid or expired');
  }

  await env.DB.batch([
    env.DB.prepare(
      `UPDATE credentials SET password_hash=?, password_salt=?, password_iterations=?, updated_at=? WHERE user_id=?`
    ).bind(pw.hash, pw.salt, pw.iterations, t, claimed.user_id),
    env.DB.prepare(`UPDATE password_reset_tokens SET used_at = ? WHERE user_id = ? AND used_at IS NULL`).bind(t, claimed.user_id),
    env.DB.prepare(`UPDATE sessions SET revoked_at = ? WHERE user_id = ? AND revoked_at IS NULL`).bind(t, claimed.user_id),
  ]);
  await audit(env, {
    actor: claimed.user_id,
    action: 'auth.password_reset_completed',
    target: claimed.user_id,
    ip: clientIp(req),
  });
  return { status: 200, cookie: sessionCookie(env, '', 0), body: { ok: true, message: 'Password updated. Sign in with your new password.' } };
}
