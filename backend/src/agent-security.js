// Owner-only inventory and test-only agent work controls. No external bot execution or private-data access.
import { ApiError, json, readJson } from './http.js';
import { requireVerified } from './auth.js';
import { requirePermission } from './permissions.js';
import { randomToken, sha256Hex, newId } from './crypto.js';

export async function agentSecurityRoute(env, req, ctx, method, path) {
  if (!path.startsWith('/admin/agents') && !path.startsWith('/agent/capabilities/') && !path.startsWith('/agent/jobs')) return null;
  const enabled=env.AGENT_SECURITY_ENABLED==='true';
  const ownerRead=method==='GET' && ['/admin/agents','/admin/agents/audit','/admin/agents/jobs'].includes(path);
  if (!enabled && !ownerRead) throw new ApiError(503,'agent_security_disabled','Agent execution and controls are disabled');
  const db=env.DB;
  if (path.startsWith('/admin/agents')) {
    requireVerified(ctx);
    const owner=requirePermission(ctx,'ops.view');
    if (!enabled) {
      // Only a verified owner can inspect installed schema; do not expose credentials or customer data.
      const present=await db.prepare("SELECT COUNT(*) AS n FROM sqlite_master WHERE type='table' AND name IN ('agent_identities','agent_owner_controls','agent_security_audit','agent_work')").first();
      if (present?.n!==4) throw new ApiError(503,'agent_security_disabled','Agent security schema is not installed');
    }
    if (method==='GET' && path==='/admin/agents') {
      const agents=await db.prepare('SELECT id,capability,enabled,expires_at FROM agent_identities ORDER BY id').all();
      const control=await db.prepare('SELECT kill_switch FROM agent_owner_controls WHERE id=1').first();
      return json(200,{agents:agents.results,kill_switch:!!control.kill_switch,mode:enabled?'test-work-control-only':'read-only'});
    }
    if (method==='GET' && path==='/admin/agents/audit') {
      const audit=await db.prepare('SELECT id,agent_id,action,at FROM agent_security_audit ORDER BY id DESC LIMIT 100').all();
      return json(200,{entries:audit.results});
    }
    if(method==='GET' && path==='/admin/agents/jobs') {
      const work=await db.prepare('SELECT id,agent_id,capability,state,created_at,updated_at FROM agent_work ORDER BY created_at DESC LIMIT 100').all();
      return json(200,{jobs:work.results});
    }
    const enq=method==='POST' && path.match(/^\/admin\/agents\/([a-z-]+)\/enqueue$/);
    if(enq) {
      const agent=enq[1], id=newId('aw');
      const updated=await db.prepare(`INSERT INTO agent_work(id,agent_id,capability)
        SELECT ?,id,capability FROM agent_identities
        WHERE id=? AND enabled=1 AND expires_at>? AND (SELECT kill_switch FROM agent_owner_controls WHERE id=1)=0
        AND (SELECT COUNT(*) FROM agent_work WHERE agent_id=? AND state IN('queued','running'))<100`)
        .bind(id,agent,Math.floor(Date.now()/1000),agent).run();
      if(!updated.meta.changes) throw new ApiError(409,'agent_unavailable','Agent disabled, expired, stopped or queue full');
      return json(201,{job_id:id});
    }
    if(method==='POST' && path==='/admin/agents/kill') {
      const b=await readJson(req);
      if(typeof b.enabled!=='boolean') throw new ApiError(400,'invalid_state','Boolean enabled required');
      await db.prepare('UPDATE agent_owner_controls SET kill_switch=?,changed_by=? WHERE id=1').bind(+b.enabled,owner.user.id).run();
      return json(200,{kill_switch:b.enabled});
    }
    const match=path.match(/^\/admin\/agents\/([a-z-]+)\/(issue|disable)$/);
    if(method==='POST' && match) {
      const [,id,action]=match;
      const agent=await db.prepare('SELECT id FROM agent_identities WHERE id=?').bind(id).first();
      if(!agent) throw new ApiError(404,'not_found','Unknown agent');
      if(action==='disable') {
        await db.prepare('UPDATE agent_identities SET enabled=0,credential_hash=NULL,expires_at=NULL,changed_by=? WHERE id=?').bind(owner.user.id,id).run();
        return json(200,{disabled:true});
      }
      const token=randomToken(), expires=Math.floor(Date.now()/1000)+3600;
      const result=await db.prepare('UPDATE agent_identities SET enabled=1,credential_hash=?,expires_at=?,changed_by=? WHERE id=? AND (SELECT kill_switch FROM agent_owner_controls WHERE id=1)=0').bind(await sha256Hex(token),expires,owner.user.id,id).run();
      if(!result.meta.changes) throw new ApiError(409,'kill_switch_active','Agent emergency stop is active');
      return json(200,{token,expires_at:expires,agent_id:id});
    }
    throw new ApiError(404,'not_found','Unknown agent control');
  }
  const match=method==='GET' && path.match(/^\/agent\/capabilities\/([a-z.]{1,40})$/);
  const workAction=method==='POST' && path.match(/^\/agent\/jobs\/([A-Za-z0-9_-]{1,80})\/(claim|complete)$/);
  const workList=method==='GET' && path==='/agent/jobs';
  if(!match && !workAction && !workList) throw new ApiError(404,'not_found','Unknown agent route');
  if(ctx.session) throw new ApiError(403,'agent_only','Agent authentication only');
  const auth=req.headers.get('Authorization')?.match(/^Bearer ([A-Za-z0-9_-]{43})$/);
  if(!auth) throw new ApiError(401,'invalid_agent_token','Valid agent token required');
  const hash=await sha256Hex(auth[1]);
  const a=await db.prepare('SELECT id,capability FROM agent_identities WHERE credential_hash=? AND enabled=1 AND expires_at>? AND (SELECT kill_switch FROM agent_owner_controls WHERE id=1)=0').bind(hash,Math.floor(Date.now()/1000)).first();
  if(!a) throw new ApiError(401,'invalid_agent_token','Valid agent token required');
  if(workList) {
    const rows=await db.prepare(`SELECT id,capability,state FROM agent_work WHERE agent_id=? AND state IN('queued','running')
      AND EXISTS(SELECT 1 FROM agent_identities WHERE id=? AND enabled=1 AND credential_hash=? AND expires_at>?)
      AND (SELECT kill_switch FROM agent_owner_controls WHERE id=1)=0 ORDER BY created_at LIMIT 50`)
      .bind(a.id,a.id,hash,Math.floor(Date.now()/1000)).all();
    return json(200,{jobs:rows.results,mode:'test-work-control-only'});
  }
  if(workAction) {
    const [_,id,action]=workAction;
    const from=action==='claim'?'queued':'running',to=action==='claim'?'running':'succeeded';
    // Re-check identity and emergency state atomically at the transition; stale workers cannot complete.
    const job=await db.prepare(`UPDATE agent_work SET state=?,updated_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
      WHERE id=? AND agent_id=? AND capability=? AND state=?
      AND EXISTS(SELECT 1 FROM agent_identities WHERE id=? AND enabled=1 AND credential_hash=? AND expires_at>?)
      AND (SELECT kill_switch FROM agent_owner_controls WHERE id=1)=0 RETURNING id,state`)
      .bind(to,id,a.id,a.capability,from,a.id,hash,Math.floor(Date.now()/1000)).first();
    if(!job) {
      await db.prepare("INSERT INTO agent_security_audit(agent_id,action) VALUES(?,'work_denied')").bind(a.id).run();
      throw new ApiError(409,'work_unavailable','Work not available for this credential or state');
    }
    return json(200,{job,mode:'test-work-control-only'});
  }
  if(a.capability!==match[1]) {
    await db.prepare("INSERT INTO agent_security_audit(agent_id,action) VALUES(?,'capability_denied')").bind(a.id).run();
    throw new ApiError(403,'agent_forbidden','Capability not granted');
  }
  return json(200,{agent_id:a.id,capability:a.capability,mode:'probe-only'});
}

// A recognized bot credential may not fall through to human-account routes, even with a cookie.
// Existing unrecognized bearer formats (e.g. deployment/webhook tokens) retain their own verification.
export async function rejectAgentOnHumanRoute(env,req) {
  if(env.AGENT_SECURITY_ENABLED!=='true') return;
  const token=req.headers.get('Authorization')?.match(/^Bearer ([A-Za-z0-9_-]{43})$/);
  if(!token) return;
  const agent=await env.DB.prepare('SELECT id FROM agent_identities WHERE credential_hash=?').bind(await sha256Hex(token[1])).first();
  if(!agent) return;
  await env.DB.prepare("INSERT INTO agent_security_audit(agent_id,action) VALUES(?,'human_route_denied')").bind(agent.id).run();
  throw new ApiError(403,'agent_human_route_forbidden','Agent credentials cannot access user, owner or payment routes');
}
