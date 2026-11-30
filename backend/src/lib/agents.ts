import { createMiddleware } from 'hono/factory'

export type AgentRow = { id: string; name: string; role: string; status: string }
declare module 'hono' {
  interface ContextVariableMap { agent: AgentRow }
}

const permissions: Record<string, string[]> = {
  moderator: ['shield.flag', 'shield.review', 'moderation.act', 'users.restrict'],
  support: ['support.ticket', 'support.reply', 'users.read_public'],
  system: ['engine.health', 'vault.read', 'broadcast.status', 'jobs.run'],
  finance: ['payments.read'],
}

export function agentCan(agent: AgentRow, permission: string) {
  if (permission.startsWith('owner.')) return false
  if (permission.startsWith('payouts.') || permission === 'payments.deposit_test')
    return agent.id === 'agent-payments' && ['payouts.request','payments.deposit_test'].includes(permission)
  return agent.role === 'admin' || permissions[agent.role]?.includes(permission) === true
}

export function requireActiveAgent(permission?: string) {
  return createMiddleware(async (c, next) => {
    const token = c.req.header('Authorization')?.match(/^Bearer ([a-f0-9]{64})$/)?.[1]
    if (!token) return c.json({ error: 'agent credential required' }, 401)
    const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token))
    const hash = Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2,'0')).join('')
    const db: D1Database = c.env.DB
    const agent = await db.prepare('SELECT a.* FROM agents a JOIN agent_credentials k ON k.agent_id=a.id WHERE k.token_hash=?').bind(hash).first<AgentRow>()
    if (!agent || agent.status !== 'active') return c.json({error:'agent access denied'},403)
    const control = await db.prepare("SELECT value FROM owner_controls WHERE key='global_agent_kill'").first()
    if (control?.value !== 'false') return c.json({error:'agent execution suspended'},503)
    if (permission && !agentCan(agent, permission)) return c.json({error:'permission denied'},403)
    await db.batch([
      db.prepare("UPDATE agents SET last_activity_at=datetime('now') WHERE id=?").bind(agent.id),
      db.prepare("INSERT INTO agent_activity_log(id,agent_id,action,created_at) VALUES(?,?,?,datetime('now'))").bind(crypto.randomUUID(),agent.id,permission || 'agent.me')
    ])
    c.set('agent',agent)
    await next()
  })
}
