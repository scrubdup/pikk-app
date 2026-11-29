import { audit, auditStmt } from './audit.js';
import { newId, randomToken, sha256Hex } from './crypto.js';
import { ApiError, clientIp, json } from './http.js';
import { requirePermission } from './permissions.js';

export async function agentDisabled(env, id) {
  const account = await env.DB.prepare('SELECT disabled_at FROM agent_accounts WHERE id=?').bind(id).first();
  return !account || Boolean(account.disabled_at);
}

// Service credentials never enter the human session or role system.
export async function agentRequest(env, req, path, token) {
  const account = await env.DB.prepare(
    'SELECT id FROM agent_accounts WHERE credential_hash=? AND disabled_at IS NULL',
  ).bind(await sha256Hex(token)).first();
  if (!account) throw new ApiError(401, 'unauthenticated', 'Invalid agent credential');

  if (req.method === 'POST' && path === '/agents/heartbeat') {
    await audit(env, { action: 'agent.heartbeat', target: account.id, ip: clientIp(req) });
    return json(200, { ok: true });
  }

  await audit(env, { action: 'agent.denied', target: account.id, ip: clientIp(req), meta: { method: req.method } });
  throw new ApiError(403, 'forbidden', 'Agent permission denied');
}

export async function agentControls(env, req, ctx, path) {
  const emergency = path.startsWith('/owner/emergency/');
  const match = path.match(/^\/(?:admin\/ops|owner\/emergency)\/agents\/([a-z-]+)\/(disable|credential)$/);
  const list = req.method === 'GET' && path === '/admin/ops/agents';
  const alerts = req.method === 'GET' && path === '/owner/emergency/alerts';
  if (!list && !alerts && !(match && req.method === 'POST')) return null;

  const owner = requirePermission(ctx, 'ops.view');
  if (alerts) {
    const rows = await env.DB.prepare('SELECT * FROM owner_alerts ORDER BY created_at DESC, id DESC LIMIT 100').all();
    const agents = await env.DB.prepare("SELECT id, disabled_at FROM agent_accounts WHERE id IN ('master-mind','pikk-supervisor') ORDER BY id").all();
    return json(200, { alerts: rows.results, agents: agents.results });
  }
  if (!emergency && await agentDisabled(env, 'master-mind')) {
    throw new ApiError(409, 'master_mind_disabled', 'Master Mind is disabled');
  }
  if (list) {
    const rows = await env.DB.prepare('SELECT id, disabled_at, credential_hash IS NOT NULL AS provisioned FROM agent_accounts ORDER BY id').all();
    return json(200, { agents: rows.results });
  }

  const [, id, operation] = match;
  const account = await env.DB.prepare('SELECT disabled_at FROM agent_accounts WHERE id=?').bind(id).first();
  if (!account) throw new ApiError(404, 'not_found', 'Agent not found');
  const event = { actor: owner.user.id, target: id, ip: clientIp(req) };
  if (operation === 'credential') {
    if (emergency || account.disabled_at) throw new ApiError(403, 'forbidden', 'Credential issuance unavailable');
    const token = 'pikk_agent_' + randomToken();
    const result = await env.DB.prepare(
      'UPDATE agent_accounts SET credential_hash=? WHERE id=? AND disabled_at IS NULL',
    ).bind(await sha256Hex(token), id).run();
    if (!result.meta.changes) throw new ApiError(409, 'agent_disabled', 'Agent is disabled');
    await audit(env, { ...event, action: 'agent.credential_rotated' });
    return json(201, { token }, { 'Cache-Control': 'no-store' });
  }

  if (account.disabled_at) return json(200, { disabled: true });
  const at = new Date().toISOString();
  const alertId = newId('alert');
  await env.DB.batch([
    env.DB.prepare('UPDATE agent_accounts SET disabled_at=?, credential_hash=NULL WHERE id=? AND disabled_at IS NULL').bind(at, id),
    env.DB.prepare('INSERT INTO owner_alerts(id,agent_id,created_at) SELECT ?,?,? WHERE changes()=1').bind(alertId, id, at),
    env.DB.prepare(`UPDATE jobs SET state='dead', last_error_code='agent_disabled', updated_at=?
      WHERE ?='master-mind' AND kind='db-check' AND state IN ('queued','failed','running')`).bind(at, id),
    auditStmt(env, { ...event, action: emergency ? 'agent.emergency_disabled' : 'agent.disabled' }),
  ]);
  return json(200, { disabled: true });
}
