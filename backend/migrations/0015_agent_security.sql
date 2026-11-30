-- PIKK Phase 1 Security: Agent identities, isolation, owner shutoff
-- Migration 0015

CREATE TABLE IF NOT EXISTS agents (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active',
  credentials_revoked_at TEXT,
  disabled_by TEXT,
  disabled_reason TEXT,
  last_activity_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

-- Activity log written by trusted backend code.
CREATE TABLE IF NOT EXISTS agent_activity_log (
  id TEXT PRIMARY KEY,
  agent_id TEXT NOT NULL,
  action TEXT NOT NULL,
  target_type TEXT,
  target_id TEXT,
  details TEXT,
  ip TEXT,
  created_at TEXT NOT NULL,
  FOREIGN KEY (agent_id) REFERENCES agents(id)
);

CREATE INDEX IF NOT EXISTS idx_agent_activity_agent ON agent_activity_log(agent_id);
CREATE INDEX IF NOT EXISTS idx_agent_activity_created ON agent_activity_log(created_at);

-- Owner hard shutoff, separate from Master Mind.
CREATE TABLE IF NOT EXISTS owner_controls (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  updated_by TEXT
);

INSERT OR IGNORE INTO owner_controls (key, value, updated_at, updated_by)
VALUES ('global_agent_kill', 'false', datetime('now'), 'system');

INSERT OR IGNORE INTO agents (id, name, role, status, created_at, updated_at) VALUES
  ('agent-master-mind', 'Master Mind', 'admin', 'active', datetime('now'), datetime('now')),
  ('agent-supervisor', 'PIKK Supervisor', 'admin', 'active', datetime('now'), datetime('now')),
  ('agent-shield', 'Shield', 'moderator', 'active', datetime('now'), datetime('now')),
  ('agent-vault', 'Vault', 'system', 'active', datetime('now'), datetime('now')),
  ('agent-broadcast', 'Broadcast / AI Supervisor', 'system', 'active', datetime('now'), datetime('now')),
  ('agent-ai-support', 'AI Support', 'support', 'active', datetime('now'), datetime('now')),
  ('agent-payments', 'Payments & Payouts', 'finance', 'active', datetime('now'), datetime('now')),
  ('agent-revenue', 'Revenue Dashboard', 'finance', 'active', datetime('now'), datetime('now')),
  ('agent-engine', 'PIKK Engine', 'system', 'active', datetime('now'), datetime('now')),
  ('agent-trust-safety', 'Trust & Safety', 'moderator', 'active', datetime('now'), datetime('now')),
  ('agent-bugfix', 'Bug-Fixing Agent', 'system', 'active', datetime('now'), datetime('now'));
