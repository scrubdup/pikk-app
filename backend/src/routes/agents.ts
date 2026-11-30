import { Hono } from 'hono'
import { requireAdmin, requireAuth } from '../lib/middleware'
import { requireActiveAgent } from '../lib/agents'

type Env = { Bindings: { DB: D1Database; PIKK_OWNER_USER_ID?: string } }
export const agents = new Hono<Env>()
export const owner = new Hono<Env>()
export const service = new Hono<Env>()
service.get('/me',requireActiveAgent(), c => c.json({agent:c.get('agent')}))
agents.use('*',requireAuth,requireAdmin)
owner.use('*',requireAuth,requireAdmin,async (c,next) => {
  if (String(c.get('user').id) !== c.env.PIKK_OWNER_USER_ID) return c.json({error:'owner required'},403)
  await next()
})
const control = "SELECT value FROM owner_controls WHERE key='global_agent_kill'"
agents.get('/',async c => c.json({
  agents:(await c.env.DB.prepare('SELECT * FROM agents ORDER BY name').all()).results,
  ownerKillSwitch:(await c.env.DB.prepare(control).first())?.value !== 'false'
}))
agents.get('/:id',async c => {
  const id=c.req.param('id')
  const agent=await c.env.DB.prepare('SELECT * FROM agents WHERE id=?').bind(id).first()
  if (!agent) return c.json({error:'agent not found'},404)
  const activity=await c.env.DB.prepare('SELECT * FROM agent_activity_log WHERE agent_id=? ORDER BY created_at DESC,rowid DESC LIMIT 50').bind(id).all()
  return c.json({agent,activity:activity.results})
})
for (const action of ['disable','enable'] as const) {
  agents.post('/:id/'+action,async c => {
    const db=c.env.DB, id=c.req.param('id'), by=String(c.get('user').id)
    const body=await c.req.json().catch(()=>({}))
    const enabling=action==='enable'
    const status=enabling?'active':body?.mode==='isolated'?'isolated':'disabled'
    const reason=String(body?.reason || 'manual '+action).slice(0,500)
    const condition=enabling ? "status!='active' AND ("+control+")='false'" : "status='active'"
    const now=new Date().toISOString()
    const [result]=await db.batch([
      db.prepare('UPDATE agents SET status=?,disabled_by=?,disabled_reason=?,credentials_revoked_at=CASE WHEN ? THEN credentials_revoked_at ELSE ? END,updated_at=? WHERE id=? AND '+condition)
        .bind(status,enabling?null:by,enabling?null:reason,Number(enabling),now,now,id),
      db.prepare('INSERT INTO agent_activity_log(id,agent_id,action,details,created_at) SELECT ?,?,?,?,? WHERE changes()=1').bind(crypto.randomUUID(),id,status,JSON.stringify({by,reason}),now)
    ])
    if (!result.meta.changes) return c.json({error:'agent unavailable for transition'},409)
    return c.json({ok:true,agent:await db.prepare('SELECT * FROM agents WHERE id=?').bind(id).first()})
  })
}
owner.get('/kill-switch',async c => c.json({global_agent_kill:(await c.env.DB.prepare(control).first())?.value !== 'false'}))
owner.post('/kill-switch',async c => {
  const body=await c.req.json().catch(()=>null)
  if (typeof body?.enable !== 'boolean' || c.req.header('X-Owner-Confirm') !== 'I_UNDERSTAND_THIS_FREEZES_ALL_AGENTS')
    return c.json({error:'boolean enable and owner confirmation required'},400)
  const db=c.env.DB, by=String(c.get('user').id), now=new Date().toISOString()
  const statements=[db.prepare("UPDATE owner_controls SET value=?,updated_by=?,updated_at=? WHERE key='global_agent_kill'").bind(String(body.enable),by,now)]
  if (body.enable) statements.push(
    db.prepare("INSERT INTO agent_activity_log(id,agent_id,action,details,created_at) SELECT lower(hex(randomblob(16))),id,'isolated',?,? FROM agents WHERE status='active'").bind('owner shutoff by '+by,now),
    db.prepare("UPDATE agents SET status='isolated',disabled_by=?,disabled_reason='owner_hard_shutoff',credentials_revoked_at=?,updated_at=? WHERE status='active'").bind(by,now,now),
    db.prepare("UPDATE supervisor_jobs SET status='cancelled',updated_at=? WHERE status IN ('queued','running')").bind(now)
  )
  await db.batch(statements)
  return c.json({ok:true,global_agent_kill:body.enable})
})

owner.post('/agents/:id/credential',async c => {
  const id=c.req.param('id')
  const token=Array.from(crypto.getRandomValues(new Uint8Array(32)), b=>b.toString(16).padStart(2,'0')).join('')
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token))
  const hash=Array.from(new Uint8Array(digest), b=>b.toString(16).padStart(2,'0')).join('')
  const db=c.env.DB
  const [result]=await db.batch([
    db.prepare("INSERT INTO agent_credentials(agent_id,token_hash) SELECT id,? FROM agents WHERE id=? AND status='active' AND ("+control+")='false' ON CONFLICT(agent_id) DO UPDATE SET token_hash=excluded.token_hash").bind(hash,id),
    db.prepare("INSERT INTO agent_activity_log(id,agent_id,action,details,created_at) SELECT ?,?,'credential rotated',?,datetime('now') WHERE changes()=1").bind(crypto.randomUUID(),id,String(c.get('user').id))
  ])
  if (!result.meta.changes) return c.json({error:'agent unavailable'},409)
  c.header('Cache-Control','no-store')
  return c.json({agentId:id,token})
})
