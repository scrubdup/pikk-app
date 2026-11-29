CREATE TABLE agent_accounts (
  id TEXT PRIMARY KEY,
  credential_hash TEXT UNIQUE,
  disabled_at TEXT
);

INSERT INTO agent_accounts(id) VALUES
  ('master-mind'), ('pikk-supervisor'), ('broadcast-ai-supervisor'),
  ('vault'), ('shield'), ('ai-support'), ('payments-payouts'),
  ('revenue-dashboard'), ('engine'), ('trust-safety'), ('bug-fixing');

CREATE TABLE owner_alerts (
  id TEXT PRIMARY KEY,
  agent_id TEXT NOT NULL REFERENCES agent_accounts(id),
  created_at TEXT NOT NULL
);
