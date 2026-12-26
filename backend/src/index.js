import { pikkAiRoute } from './pikk-ai.js';
import { publisherFeed, refreshPublishers } from './daily-publishers.js';
import {testRoomsRoute} from './test-rooms.js';
import { ApiError, json, errorResponse, corsHeaders, readJson, clientIp } from './http.js';
import { signup, login, logout, verifyEmail, resendVerification, requestPasswordReset, resetPassword, sessionOverview, revokeOtherSessions, loadSession, requireAuth, requireVerified, requireActive } from './auth.js';
import { requirePermission, GRANTABLE_ROLES, OWNER_ROLE } from './permissions.js';
import { pollsRoute } from './polls.js';
import { rightsIntakeRoute } from './rights-intake.js';
import { agentSecurityRoute, rejectAgentOnHumanRoute } from './agent-security.js';
import { opsSummary } from './ops.js';
import { bootstrapOwner } from './bootstrap.js';
import { sentinelFirewall } from './sentinel.js';
import { runSecurityPatrolScheduled, SECURITY_PATROL_CRON } from './security-patrol.js';
import { runMasterMindScheduled } from './heartbeat.js';
import { assertNotBlocked, NOT_BLOCKED_SQL } from './blocks.js';
import { safetyRoute, ageVerificationWebhook } from './safety.js';
import { requireString, requirePositiveInt, validateSignupRoles } from './validate.js';
import { rateLimit } from './ratelimit.js';
import { balance, transfer } from './ledger.js';
import { stripeWebhook } from './webhook.js';
import { membershipMe, rejectClientMembershipGrant, createMembershipCheckout, resyncMemberships, retryNeedsReview } from './memberships.js';
import { billingSummary } from './membership-config.js';
import { activationReadiness, emailDeliveryConfigured, mediaStorageConfigured, paymentsWebhookConfigured } from './readiness-config.js';
import { newId } from './crypto.js';
import { audit, auditStmt } from './audit.js';
import { mediaRoute } from './media.js';
import { withVaultCron } from './vault-cron.js';
import { musicUploadRoute } from './music-upload.js';
import { messagesRoute } from './messages.js';
import { supportRoute } from './tickets.js';
import { idvStatus, startIdv, idvWebhook } from './idv/index.js';
import { getConsent, postConsent } from './idv/consent.js';
import { contestRoute } from './contests.js';
import { interestRoute } from './interests.js';
import { girlTalkRoute } from './girl-talk.js';
import { mensRoomRoute } from './mens-room.js';
import { TOPICS, findInterestTopic } from './interest-topics.js';

const HANDLE = /^[a-zA-Z0-9_]{3,30}$/;

async function userByHandle(env, handle) {
  const u = await env.DB.prepare(`SELECT id, handle FROM users WHERE handle = ? AND disabled_at IS NULL`).bind(handle).first();
  if (!u) throw new ApiError(404, 'not_found', 'User not found');
  return u;
}

async function postForEngagement(env, id) {
  const post = await env.DB.prepare(
    `SELECT p.id,p.author_id,p.deleted_at,u.banned_at
       FROM posts p JOIN users u ON u.id=p.author_id
      WHERE p.id=?`
  ).bind(id).first();
  if (!post || post.deleted_at || post.banned_at) throw new ApiError(404, 'not_found', 'Post not found');
  return post;
}

async function route(req, env, ctx) {
  const url = new URL(req.url);
  const { pathname: p } = url; const m = req.method;
  const ip = clientIp(req);

  if (m === 'POST' && p === '/webhooks/stripe') {
    if (env.STRIPE_WEBHOOK_SECRET) await rateLimit(env, `sentinel:stripe:${ip}`,300,60);
    return stripeWebhook(env, req);
  }
  if (m === 'POST' && p === '/webhooks/age-verification') {
    if (env.AGE_VERIFY_WEBHOOK_SECRET) await rateLimit(env, `sentinel:age:${ip}`,300,60);
    return ageVerificationWebhook(env, req);
  }
  { const w = m === 'POST' && p.match(/^\/webhooks\/idv\/([a-z]{2,20})$/); if (w) return idvWebhook(env, req, w[1], ip); }

  // CSRF: every state-changing browser request must come from the allowed origin.
  if (m !== 'GET' && m !== 'HEAD' && req.headers.get('Origin') !== env.ALLOWED_ORIGIN)
    throw new ApiError(403, 'bad_origin', 'Origin not allowed');

  await rateLimit(env, `ip:${ip}`, 120, 60);
  ctx.session = await loadSession(env, req);
  if (p.startsWith('/agent/capabilities/') || p.startsWith('/agent/jobs')) return agentSecurityRoute(env, req, ctx, m, p);
  await rejectAgentOnHumanRoute(env, req);
  if (p.startsWith('/admin/agents')) return agentSecurityRoute(env, req, ctx, m, p);
  if (m === 'POST' && p === '/pikk-ai/chat') return pikkAiRoute(env, req, ctx);
  if (m==='GET' && p==='/daily-publishers') return json(200,await publisherFeed(env));
  if (p==='/test-rooms' || p.startsWith('/test-rooms/')) return testRoomsRoute(env,req,ctx,m,url);
  if (p.startsWith('/rights/intakes') || p.startsWith('/admin/rights-intakes')) return rightsIntakeRoute(env,req,ctx,m,p);
  if (p.startsWith('/polls')) return pollsRoute(env,req,ctx,m,p);
  if (m === 'GET' && p === '/interests/topics') return json(200,{topics:TOPICS});
  if (p.startsWith('/mens-room/') || p.startsWith('/api/mens-room/')) { const r=await mensRoomRoute(env,ctx,m,p); if (r) return r; }
  if (p.startsWith('/girl-talk/') || p.startsWith('/api/girl-talk/')) { const r=await girlTalkRoute(env,ctx,m,p); if (r) return r; }
  if (p.startsWith('/interests/')) { const r=await interestRoute(env,req,ctx,m,p); if (r) return r; }

  const withCookie = (r) => json(r.status, r.body, { 'Set-Cookie': r.cookie });

  if (m === 'GET' && p === '/health') { const mb = await billingSummary(env); return json(200, {
    ok: true,
    service: 'pikk-api',
    capabilities: {
      database: !!env.DB,
      auth: !!env.DB,
      email_verification: !!env.DB,
      email_delivery: emailDeliveryConfigured(env),
      media_storage: mediaStorageConfigured(env),
      payments_webhook: paymentsWebhookConfigured(env),
      membership_status: !!env.DB,
      membership_billing: mb.configured,
    },
    // Non-secret reason code, e.g. billing_disabled / schema_missing / catalog_invalid.
    membership_billing_reason: mb.reason,
    // Requirement presence only (public codes). Not provider-availability or live checks.
    activation_readiness: activationReadiness(env, mb),
  }); }

  if (m === 'GET' && p === '/verification/age') return idvStatus(env, ctx);
  if (m === 'POST' && p === '/verification/age/start') return startIdv(env, req, ctx);
  if (m === 'GET' && p === '/verification/age/consent') return getConsent(env, ctx);
  if (m === 'POST' && p === '/verification/age/consent') return postConsent(env, req, ctx);
  if (p.startsWith('/contests/') || p === '/account/gender' || p === '/admin/account/gender') { const r = await contestRoute(env, req, ctx, m, p); if (r) return r; }

  // Session restoration is read-only and must not exhaust the credential-attempt budget.
  // The global IP cap above still applies; all other auth routes retain the original stricter cap.
  if (m === 'GET' && p === '/auth/me') await rateLimit(env, `auth-session-read:${ip}`, 60, 60);
  else if (p.startsWith('/auth/')) await rateLimit(env, `auth:${ip}`, 10, 60);
  if (m === 'POST' && p === '/auth/signup') return withCookie(await signup(env, req, await readJson(req)));
  if (m === 'POST' && p === '/auth/login') return withCookie(await login(env, req, await readJson(req)));
  if (m === 'POST' && p === '/auth/logout') return withCookie(await logout(env, req, ctx));
  if (m === 'POST' && p === '/auth/verify') return json(200, await verifyEmail(env, req, await readJson(req)));
  if (m === 'POST' && p === '/auth/resend-verification') {
    const s = requireActive(ctx);
    await rateLimit(env, `verify-email:${s.user.id}`, 3, 3600);
    return json(200, await resendVerification(env, req, s));
  }
  if (m === 'POST' && p === '/auth/forgot-password') {
    await rateLimit(env, `pwreset-ip:${ip}`, 5, 3600);
    const b = await readJson(req);
    // Per-email bucket removed: it let third parties suppress a victim's resets (sec review A7).
    return json(200, (await requestPasswordReset(env, req, b, ctx)).body);
  }
  if (m === 'POST' && p === '/auth/reset-password') {
    await rateLimit(env, `pwreset-consume:${ip}`, 10, 3600);
    return withCookie(await resetPassword(env, req, await readJson(req)));
  }
  if (m === 'GET' && p === '/auth/sessions') return json(200,await sessionOverview(env,ctx));
  if (m === 'POST' && p === '/auth/sessions/revoke-others') {
    const s=requireAuth(ctx);
    await rateLimit(env,`session-revoke:${s.user.id}`,5,60);
    return json(200,await revokeOtherSessions(env,req,ctx,await readJson(req)));
  }
  if (m === 'GET' && p === '/auth/me') { const s = requireAuth(ctx); return json(200, { user: s.user, roles: s.roles, signup_roles: s.signupRoles }); }
  if (m === 'POST' && p === '/account/profile') {
    const s = requireActive(ctx);
    const b = await readJson(req);
    const displayName = b.display_name === undefined ? s.user.display_name : requireString(b, 'display_name', { min: 1, max: 60 });
    const bio = b.bio === undefined ? (s.user.bio || '') : requireString({ bio: String(b.bio ?? '') }, 'bio', { min: 0, max: 280 });
    const avatarUrl = b.avatar_url === undefined ? (s.user.avatar_url || '') : String(b.avatar_url ?? '').trim();
    if (avatarUrl.length > 500) throw new ApiError(422, 'validation_failed', 'Invalid input', { avatar_url: 'up to 500 characters' });
    if (avatarUrl && !/^https:\/\//i.test(avatarUrl) && !avatarUrl.startsWith('/')) {
      throw new ApiError(422, 'validation_failed', 'Invalid input', { avatar_url: 'https URL or app-relative path' });
    }
    await env.DB.prepare(`UPDATE users SET display_name=?, bio=?, avatar_url=? WHERE id=?`)
      .bind(displayName, bio, avatarUrl, s.user.id).run();
    await audit(env, { actor: s.user.id, action: 'account.profile_updated', target: s.user.id, ip });
    return json(200, { user: { ...s.user, display_name: displayName, bio, avatar_url: avatarUrl } });
  }

  if (m === 'POST' && p === '/account/signup-roles') {
    // PR #110: roles can be added or changed later. Declarations only; approval/monetization handled separately.
    const s = requireActive(ctx); const b = await readJson(req);
    const wanted = validateSignupRoles(b.signup_roles, { required: true });
    const t = new Date().toISOString();
    const placeholders = wanted.map(() => '?').join(',');
    await env.DB.batch([
      env.DB.prepare(`DELETE FROM user_signup_roles WHERE user_id = ? AND role NOT IN (${placeholders})`).bind(s.user.id, ...wanted),
      ...wanted.map(r => env.DB.prepare(`INSERT OR IGNORE INTO user_signup_roles(user_id,role,declared_at) VALUES (?,?,?)`).bind(s.user.id, r, t)),
      auditStmt(env, { actor: s.user.id, action: 'account.signup_roles', target: s.user.id, ip, meta: { signup_roles: wanted } }),
    ]);
    return json(200, { signup_roles: wanted });
  }

  if (m === 'GET' && p === '/posts') {
    const s = requireAuth(ctx);
    const rawArtistFeed = url.searchParams.get('artists');
    const artists = rawArtistFeed === '1';
    const rawTopic = url.searchParams.get('topic');
    const rawInterestFeed = url.searchParams.get('interests');
    const personalized = rawInterestFeed === '1';
    const rawBookmarks = url.searchParams.get('bookmarks');
    const bookmarks = rawBookmarks === '1';
    if ((rawInterestFeed !== null && (!personalized || rawTopic !== null || rawBookmarks !== null)) || (rawBookmarks !== null && (!bookmarks || rawTopic !== null))) throw new ApiError(422,'invalid_feed','Choose one feed');
    if (rawArtistFeed !== null && (!artists || rawTopic !== null || rawInterestFeed !== null || rawBookmarks !== null)) throw new ApiError(422,'invalid_feed','Choose one feed');
    if (personalized || bookmarks) requireActive(ctx);
    const topic = rawTopic === null ? null : findInterestTopic(rawTopic);
    if (rawTopic !== null && !topic) throw new ApiError(422, 'invalid_topic', 'Unknown interest topic');
    const topicSql = artists ? " AND EXISTS (SELECT 1 FROM user_signup_roles sr WHERE sr.user_id=p.author_id AND sr.role='artist')" : bookmarks ? ' AND EXISTS (SELECT 1 FROM post_bookmarks bm WHERE bm.post_id=p.id AND bm.user_id=?1)' : personalized ? ` AND EXISTS (
      SELECT 1 FROM post_interest_topics it JOIN user_interest_preferences pref ON pref.user_id=?1
      JOIN json_each(pref.interests_json) selected
      WHERE it.post_id=p.id AND (it.topic_id=selected.value OR it.topic_id LIKE selected.value || '-%')
    )` : topic ? (topic.parent === null ? ' AND EXISTS (SELECT 1 FROM post_interest_topics it WHERE it.post_id=p.id AND (it.topic_id=?2 OR it.topic_id LIKE ?3))' : ' AND EXISTS (SELECT 1 FROM post_interest_topics it WHERE it.post_id=p.id AND it.topic_id=?2)') : '';
    const bookmarkSql = (bookmarks || personalized || topic) ? ', EXISTS(SELECT 1 FROM post_bookmarks bm WHERE bm.post_id=p.id AND bm.user_id=?1) AS bookmarked_by_me' : '';
    const args=topic ? (topic.parent === null ? [s.user.id,topic.id,topic.id+'-%'] : [s.user.id,topic.id]) : [s.user.id];
    const r = await env.DB.prepare(
      `SELECT p.id, p.kind, p.body, p.created_at, p.author_id, u.handle AS author, u.display_name,
              (SELECT COUNT(*) FROM post_likes pl WHERE pl.post_id=p.id) AS like_count,
              (SELECT COUNT(*) FROM post_comments pc WHERE pc.post_id=p.id AND pc.deleted_at IS NULL) AS comment_count,
              EXISTS(SELECT 1 FROM post_likes mine WHERE mine.post_id=p.id AND mine.user_id=?1) AS liked_by_me${bookmarkSql}
         FROM posts p JOIN users u ON u.id = p.author_id
        WHERE p.deleted_at IS NULL AND u.banned_at IS NULL
          AND ${NOT_BLOCKED_SQL('p.author_id')}${topicSql}
        ORDER BY p.created_at DESC, p.id DESC LIMIT 100`
    ).bind(...args).all();
    return json(200, { posts: r.results });
  }

  if (m === 'POST' && p === '/posts') {
    const s = requireVerified(ctx);
    if (s.status.muted_until) throw new ApiError(403, 'account_muted', 'Account is muted', { until: s.status.muted_until });
    await rateLimit(env, `post:${s.user.id}`, 30, 3600);
    const b = await readJson(req);
    const kind = b.kind === undefined ? 'text' : b.kind;
    if (!['text', 'link'].includes(kind)) throw new ApiError(422, 'validation_failed', 'Invalid input', { kind: 'text or link (media upload not yet supported)' });
    const body = requireString(b, 'body', { max: 5000 });
    const id = newId('pst');
    const topic = b.topic === undefined ? null : findInterestTopic(b.topic);
    if (b.topic !== undefined && (!topic || kind !== 'text')) throw new ApiError(422,'invalid_topic','Select a valid topic for a text post');
    const insert = env.DB.prepare(`INSERT INTO posts(id,author_id,kind,body,created_at) VALUES (?,?,?,?,?)`).bind(id, s.user.id, kind, body, new Date().toISOString());
    if (topic) await env.DB.batch([insert,env.DB.prepare('INSERT INTO post_interest_topics(post_id,topic_id) VALUES (?,?)').bind(id,topic.id)]);
    else await insert.run();
    return json(201, { post: { id, kind, body, author: s.user.handle, ...(topic?{topic:topic.id}:{}) } });
  }

  if (m === 'POST' && (p === '/follows' || p === '/blocks')) {
    const s = requireVerified(ctx); const b = await readJson(req);
    const target = await userByHandle(env, requireString(b, 'handle', { max: 30, pattern: HANDLE }));
    if (target.id === s.user.id) throw new ApiError(422, 'validation_failed', 'Cannot target yourself');
    const t = new Date().toISOString();
    if (p === '/follows') {
      await assertNotBlocked(env, s.user.id, target.id);
      await env.DB.prepare(`INSERT OR IGNORE INTO follows(follower_id,followee_id,created_at) VALUES (?,?,?)`).bind(s.user.id, target.id, t).run();
    } else {
      await env.DB.batch([
        env.DB.prepare(`INSERT OR IGNORE INTO blocks(blocker_id,blocked_id,created_at) VALUES (?,?,?)`).bind(s.user.id, target.id, t),
        env.DB.prepare(`DELETE FROM follows WHERE (follower_id=?1 AND followee_id=?2) OR (follower_id=?2 AND followee_id=?1)`).bind(s.user.id, target.id),
      ]);
      await audit(env, { actor: s.user.id, action: 'social.block', target: target.id, ip });
    }
    return json(200, { ok: true });
  }

  if (m === 'GET' && p === '/feed') {
    const s = requireAuth(ctx);
    const r = await env.DB.prepare(
      `SELECT p.id, p.kind, p.body, p.created_at, u.handle AS author,u.display_name,
              (SELECT COUNT(*) FROM post_likes pl WHERE pl.post_id=p.id) AS like_count,
              (SELECT COUNT(*) FROM post_comments pc WHERE pc.post_id=p.id AND pc.deleted_at IS NULL) AS comment_count,
              EXISTS(SELECT 1 FROM post_likes mine WHERE mine.post_id=p.id AND mine.user_id=?1) AS liked_by_me
         FROM posts p JOIN users u ON u.id = p.author_id
        WHERE p.deleted_at IS NULL AND u.banned_at IS NULL
          AND (p.author_id = ?1 OR p.author_id IN (SELECT followee_id FROM follows WHERE follower_id = ?1))
          AND ${NOT_BLOCKED_SQL('p.author_id')}
        ORDER BY p.created_at DESC LIMIT 50`).bind(s.user.id).all();
    return json(200, { posts: r.results });
  }
  let mm;
  if ((m === 'POST' || m === 'DELETE') && (mm = p.match(/^\/posts\/([\w-]{1,64})\/bookmark$/))) {
    const s = requireActive(ctx);
    const id = mm[1];
    if (m === 'POST') {
      const post = await postForEngagement(env,id);
      await assertNotBlocked(env,s.user.id,post.author_id);
      await rateLimit(env,`post-bookmark:${s.user.id}`,300,3600);
      await env.DB.prepare('INSERT OR IGNORE INTO post_bookmarks(user_id,post_id,created_at) VALUES(?,?,?)').bind(s.user.id,id,new Date().toISOString()).run();
    } else await env.DB.prepare('DELETE FROM post_bookmarks WHERE user_id=? AND post_id=?').bind(s.user.id,id).run();
    return json(200,{bookmarked:m==='POST'});
  }
  if ((m === 'POST' || m === 'DELETE') && (mm = p.match(/^\/posts\/([\w-]{1,64})\/like$/))) {
    const s = requireVerified(ctx);
    const post = await postForEngagement(env, mm[1]);
    await assertNotBlocked(env, s.user.id, post.author_id);
    if (m === 'POST') {
      await rateLimit(env, `post-like:${s.user.id}`, 300, 3600);
      await env.DB.prepare(`INSERT OR IGNORE INTO post_likes(post_id,user_id,created_at) VALUES (?,?,?)`)
        .bind(post.id, s.user.id, new Date().toISOString()).run();
    } else {
      await env.DB.prepare(`DELETE FROM post_likes WHERE post_id=? AND user_id=?`).bind(post.id, s.user.id).run();
    }
    const count = await env.DB.prepare(`SELECT COUNT(*) AS n FROM post_likes WHERE post_id=?`).bind(post.id).first();
    return json(200, { liked: m === 'POST', like_count: Number(count?.n || 0) });
  }

  if (m === 'GET' && (mm = p.match(/^\/posts\/([\w-]{1,64})\/comments$/))) {
    const s = requireAuth(ctx);
    const post = await postForEngagement(env, mm[1]);
    await assertNotBlocked(env, s.user.id, post.author_id, { silent: true });
    const r = await env.DB.prepare(
      `SELECT pc.id,pc.body,pc.created_at,u.handle AS author,u.display_name
         FROM post_comments pc JOIN users u ON u.id=pc.author_id
        WHERE pc.post_id=?1 AND pc.deleted_at IS NULL
          AND NOT EXISTS (
            SELECT 1 FROM blocks b
             WHERE (b.blocker_id=?2 AND b.blocked_id=pc.author_id)
                OR (b.blocker_id=pc.author_id AND b.blocked_id=?2)
          )
        ORDER BY pc.created_at ASC,pc.id ASC LIMIT 200`
    ).bind(post.id, s.user.id).all();
    return json(200, { comments: r.results });
  }

  if (m === 'POST' && (mm = p.match(/^\/posts\/([\w-]{1,64})\/comments$/))) {
    const s = requireVerified(ctx);
    if (s.status.muted_until) throw new ApiError(403, 'account_muted', 'Account is muted', { until: s.status.muted_until });
    const post = await postForEngagement(env, mm[1]);
    await assertNotBlocked(env, s.user.id, post.author_id);
    await rateLimit(env, `post-comment:${s.user.id}`, 100, 3600);
    const b = await readJson(req);
    const body = requireString(b, 'body', { max: 2000 });
    const id = newId('cmt');
    const createdAt = new Date().toISOString();
    await env.DB.prepare(`INSERT INTO post_comments(id,post_id,author_id,body,created_at) VALUES (?,?,?,?,?)`)
      .bind(id, post.id, s.user.id, body, createdAt).run();
    const count = await env.DB.prepare(`SELECT COUNT(*) AS n FROM post_comments WHERE post_id=? AND deleted_at IS NULL`).bind(post.id).first();
    return json(201, { comment: { id, post_id: post.id, body, author: s.user.handle, created_at: createdAt }, comment_count: Number(count?.n || 0) });
  }

  if (m === 'GET' && (mm = p.match(/^\/posts\/([\w-]{1,64})$/))) {
    const s = requireAuth(ctx);
    const post = await env.DB.prepare(
      `SELECT p.id,p.kind,p.body,p.created_at,p.author_id,u.handle AS author,u.display_name,
              (SELECT COUNT(*) FROM post_likes pl WHERE pl.post_id=p.id) AS like_count,
              (SELECT COUNT(*) FROM post_comments pc WHERE pc.post_id=p.id AND pc.deleted_at IS NULL) AS comment_count,
              EXISTS(SELECT 1 FROM post_likes mine WHERE mine.post_id=p.id AND mine.user_id=?2) AS liked_by_me
         FROM posts p JOIN users u ON u.id=p.author_id
        WHERE p.id=?1 AND p.deleted_at IS NULL`
    ).bind(mm[1], s.user.id).first();
    if (!post) throw new ApiError(404, 'not_found', 'Not found');
    await assertNotBlocked(env, s.user.id, post.author_id, { silent: true });
    const { author_id, ...pub } = post;
    return json(200, { post: pub });
  }
  if (m === 'GET' && (mm = p.match(/^\/users\/([a-zA-Z0-9_]{3,30})$/))) {
    const s = requireAuth(ctx);
    const u = await env.DB.prepare(`SELECT id, handle, display_name, bio, avatar_url, created_at FROM users WHERE handle = ? AND banned_at IS NULL AND disabled_at IS NULL`).bind(mm[1]).first();
    if (!u) throw new ApiError(404, 'not_found', 'Not found');
    await assertNotBlocked(env, s.user.id, u.id, { silent: true });
    return json(200, { user: { handle: u.handle, display_name: u.display_name, bio: u.bio || '', avatar_url: u.avatar_url || '', created_at: u.created_at } });
  }

  if (m === 'GET' && p === '/memberships/me') {
    const s = requireAuth(ctx);
    return json(200, { membership: await membershipMe(env, s) });
  }
  if (m === 'POST' && (p === '/admin/memberships/resync' || p === '/admin/memberships/needs-review/retry')) {
    const s = requirePermission(ctx, 'membership.resync');
    await rateLimit(env, `mbr-resync:${s.user.id}`, 10, 600); // one shared owner budget for both operator actions
    const isRetry = p !== '/admin/memberships/resync';
    const body = isRetry ? await readJson(req) : null;
    const tryAudit = async (e) => { try { await audit(env, e); return true; } catch { return false; } };
    let out;
    try { out = isRetry ? await retryNeedsReview(env, body) : await resyncMemberships(env); } catch (e) {
      if (e instanceof ApiError && e.status === 503) await tryAudit({ actor: s.user.id, action: isRetry ? 'membership.needs_review_retry_refused' : 'membership.resync_refused', meta: { reason: e.details && e.details.reason || e.code } });
      throw e;
    }
    // The state change above is already committed: an audit write failure must not turn it into a 500.
    const meta = isRetry ? { subscriptions: out.subscriptions, checkouts: out.checkouts, all: out.all, subscription_ids: out.subscription_ids, checkout_ids: out.checkout_ids }
      : { errors: out.errors, complete: out.complete, pending: out.pending, needs_review: out.needs_review, deferred_resolved: out.deferred_resolved, aborted: out.aborted, account_verified: out.account_verified, unverified_not_found: out.unverified_not_found };
    const audited = await tryAudit({ actor: s.user.id, action: isRetry ? 'membership.needs_review_retry' : 'membership.resync', meta });
    const res = isRetry ? { retry: out } : { resync: out };
    if (!audited) { res.audit_failed = true; console.error('membership operator audit write failed', p); }
    return json(200, res);
  }
  if (m === 'POST' && p === '/memberships/checkout') {
    const s = requireVerified(ctx);
    await rateLimit(env, `mbr-checkout:${s.user.id}`, 20, 600);
    return json(200, await createMembershipCheckout(env, s, await readJson(req)));
  }
  if (m === 'POST' && (p === '/memberships/join' || p === '/memberships/activate' || p === '/memberships/grant')) {
    requireAuth(ctx);
    rejectClientMembershipGrant();
  }
  if (m === 'GET' && p === '/ledger/balance') { const s = requireAuth(ctx); return json(200, { balance: await balance(env, s.user.id), currency: 'pikk_coin' }); }
  if (m === 'POST' && p === '/ledger/transfer') {
    const s = requireVerified(ctx); const b = await readJson(req);
    await rateLimit(env, `xfer:${s.user.id}`, 20, 60);
    const to = requireString(b, 'to_handle', { max: 30, pattern: HANDLE });
    const amount = requirePositiveInt(b, 'amount');
    const memo = b.memo === undefined ? null : requireString(b, 'memo', { max: 200 });
    return json(200, await transfer(env, req, s.user, to, amount, memo));
  }

  if ((m === 'POST' || m === 'DELETE') && p === '/admin/roles') {
    const s = requirePermission(ctx, 'roles.grant'); const b = await readJson(req);
    const target = await userByHandle(env, requireString(b, 'handle', { max: 30, pattern: HANDLE }));
    const role = requireString(b, 'role', { max: 20 });
    if (role === OWNER_ROLE) throw new ApiError(403, 'forbidden', 'The owner role can only be assigned by the one-time server bootstrap');
    if (!GRANTABLE_ROLES.includes(role)) throw new ApiError(422, 'validation_failed', 'Invalid role');
    const reason = requireString(b, 'reason', { min: 3, max: 500 });
    const targetIsOwner = await env.DB.prepare(`SELECT 1 AS x FROM user_roles WHERE user_id = ? AND role = ?`).bind(target.id, OWNER_ROLE).first();
    if (targetIsOwner && !s.roles.includes(OWNER_ROLE)) throw new ApiError(403, 'forbidden', 'Only the owner can change the owner\'s roles');
    if (m === 'DELETE' && role === 'admin' && target.id === s.user.id) throw new ApiError(422, 'validation_failed', 'Cannot revoke your own admin role');
    const stmt = m === 'POST'
      ? env.DB.prepare(`INSERT OR IGNORE INTO user_roles(user_id,role,granted_by,granted_at) VALUES (?,?,?,?)`).bind(target.id, role, s.user.id, new Date().toISOString())
      : env.DB.prepare(`DELETE FROM user_roles WHERE user_id = ? AND role = ?`).bind(target.id, role);
    await env.DB.batch([stmt, auditStmt(env, { actor: s.user.id, action: m === 'POST' ? 'admin.grant_role' : 'admin.revoke_role', target: target.id, ip, meta: { role, reason } })]);
    return json(200, { ok: true });
  }
  if (m === 'GET' && p === '/admin/signup-roles') {
    requirePermission(ctx, 'roles.grant');
    const status = url.searchParams.get('status');
    const allowed = ['declared','pending_review','approved','rejected'];
    if (status && !allowed.includes(status)) throw new ApiError(422, 'validation_failed', 'Invalid role status');
    const sql = `SELECT sr.user_id,u.handle,u.display_name,c.email,sr.role,sr.status,sr.declared_at
                   FROM user_signup_roles sr
                   JOIN users u ON u.id=sr.user_id
                   JOIN credentials c ON c.user_id=sr.user_id
                  WHERE sr.role<>'member' ${status ? 'AND sr.status=?' : ''}
                  ORDER BY CASE sr.status WHEN 'pending_review' THEN 0 WHEN 'declared' THEN 1 WHEN 'approved' THEN 2 ELSE 3 END,
                           sr.declared_at ASC
                  LIMIT 300`;
    const r = status ? await env.DB.prepare(sql).bind(status).all() : await env.DB.prepare(sql).all();
    return json(200, { roles: r.results });
  }

  if (m === 'POST' && p === '/admin/signup-roles/review') {
    const admin = requirePermission(ctx, 'roles.grant');
    const b = await readJson(req);
    const handle = requireString(b, 'handle', { max: 30, pattern: HANDLE });
    const role = requireString(b, 'role', { max: 30 });
    const status = requireString(b, 'status', { max: 30 });
    const reason = requireString(b, 'reason', { min: 3, max: 500 });
    const allowedRoles = ['creator','artist','streamer','publisher','producer','seller','advertiser','clipper'];
    const allowedStatuses = ['pending_review','approved','rejected'];
    if (!allowedRoles.includes(role)) throw new ApiError(422, 'validation_failed', 'Invalid creator role');
    if (!allowedStatuses.includes(status)) throw new ApiError(422, 'validation_failed', 'Invalid review status');
    const target = await userByHandle(env, handle);
    const row = await env.DB.prepare(`SELECT status FROM user_signup_roles WHERE user_id=? AND role=?`).bind(target.id, role).first();
    if (!row) throw new ApiError(404, 'not_found', 'Role declaration not found');
    const changedAt = new Date().toISOString();
    await env.DB.prepare(`UPDATE user_signup_roles SET status=? WHERE user_id=? AND role=?`).bind(status, target.id, role).run();
    await audit(env, {
      actor: admin.user.id,
      action: 'admin.signup_role_review',
      target: target.id,
      ip,
      meta: { role, from: row.status, to: status, reason, changed_at: changedAt },
    });
    return json(200, { role: { handle, role, status } });
  }

  if (m === 'POST' && p === '/bootstrap/owner') return json(200, await bootstrapOwner(env, req, ip));
  if (m === 'GET' && p === '/admin/ops/summary') { requirePermission(ctx, 'ops.view'); 
    // In-process owner-authorized read only; opsSummary strips media and backup identifiers.
    return json(200, await opsSummary(env, { vaultHealth: () => mediaRoute(env, req, ctx, 'GET', '/vault/health') })); }
  if (m === 'GET' && p === '/admin/audit') {
    requirePermission(ctx, 'admin.access');
    const r = await env.DB.prepare(`SELECT id, actor_id, action, target, created_at FROM audit_log ORDER BY created_at DESC LIMIT 100`).all();
    return json(200, { entries: r.results });
  }

  const media = await mediaRoute(env, req, ctx, m, p);
  if (media) return media;
  const support = await supportRoute(env, req, ctx, m, p);
  if (support) return json(support.status, support.body);

  const messages = await messagesRoute(env, req, ctx, m, p);
  if (messages) return json(messages.status, messages.body);

  const musicUpload = await musicUploadRoute(env, req, ctx, m, p);
  if (musicUpload instanceof Response) return musicUpload;
  if (musicUpload) return json(musicUpload.status, musicUpload.body);

  const safety = await safetyRoute(env, req, ctx, m, p);
  if (safety) return safety;

  throw new ApiError(404, 'not_found', 'Route not found');
}

const worker = {
  async fetch(req, env, ectx) {
    const requestId = crypto.randomUUID();
    const cors = corsHeaders(env, req);
    let res;
    try {
      sentinelFirewall(req);
      if (req.method === 'OPTIONS') return new Response(null, { status: cors['Access-Control-Allow-Origin'] ? 204 : 403, headers: cors });
      res = await route(req, env, { waitUntil: ectx && typeof ectx.waitUntil === 'function' ? (p) => ectx.waitUntil(p) : undefined });
    } catch (e) { res = errorResponse(e, requestId); }
    for (const [k, v] of Object.entries(cors)) res.headers.set(k, v);
    res.headers.set('X-Request-Id', requestId);
    return res;
  },
  // Thin cron dispatcher: each subsystem exports one function; failures are isolated by allSettled.
  // The dedicated five-minute Security Patrol trigger never runs Master Mind jobs.
  async scheduled(event, env, ctx) {
    const now = Date.now();
    if (event?.cron === '*/15 * * * *' && env.DAILY_PUBLISHERS_ENABLED === 'true') ctx.waitUntil(refreshPublishers(env, now));
    ctx.waitUntil(Promise.allSettled([
      event?.cron === SECURITY_PATROL_CRON
        ? runSecurityPatrolScheduled(env, event, now)
        : runMasterMindScheduled(env, event, now),
    ]).then(rs => rs.forEach(r => r.status === 'rejected' && console.error('scheduled task failed', r.reason && r.reason.message))));
  },
};

// PIKK Vault cron is composed onto the worker's own cron handler (e.g. #336's dispatcher) by withVaultCron
// in vault-cron.js, so index.js never needs a Vault line in its dispatcher.
export default withVaultCron(worker);
