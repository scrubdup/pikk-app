-- Owner approved 2026-12-05: additive security schema. All agent identities seeded disabled; agent execution remains off.
CREATE TABLE agent_owner_controls (
  id INTEGER PRIMARY KEY CHECK(id=1),
  kill_switch INTEGER NOT NULL DEFAULT 0 CHECK(kill_switch IN (0,1)),
  changed_by TEXT
);
INSERT INTO agent_owner_controls(id) VALUES(1);
CREATE TABLE agent_identities (
  id TEXT PRIMARY KEY,
  capability TEXT NOT NULL UNIQUE,
  enabled INTEGER NOT NULL DEFAULT 0 CHECK(enabled IN(0,1)),
  credential_hash TEXT UNIQUE,
  expires_at INTEGER,
  changed_by TEXT,
  CHECK((enabled=0 AND credential_hash IS NULL AND expires_at IS NULL) OR
        (enabled=1 AND credential_hash IS NOT NULL AND expires_at IS NOT NULL))
);
INSERT INTO agent_identities(id,capability) VALUES
('master-mind','ops.monitor'),('pikk-supervisor','jobs.monitor'),
('broadcast','broadcast.monitor'),('vault','vault.monitor'),('shield','shield.monitor'),
('ai-support','support.monitor'),('payments','payments.monitor'),
('revenue','revenue.monitor'),('engine','engine.monitor'),
('trust-safety','safety.monitor'),('bug-fix','bugs.monitor');
CREATE TABLE agent_security_audit (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  agent_id TEXT,
  actor_id TEXT,
  action TEXT NOT NULL,
  at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE TRIGGER agent_audit_no_update BEFORE UPDATE ON agent_security_audit
BEGIN SELECT RAISE(ABORT,'Agent audit is append-only'); END;
CREATE TRIGGER agent_audit_no_delete BEFORE DELETE ON agent_security_audit
BEGIN SELECT RAISE(ABORT,'Agent audit is append-only'); END;
CREATE TRIGGER agent_enable_guard BEFORE UPDATE OF enabled,credential_hash ON agent_identities
WHEN NEW.enabled=1 AND (SELECT kill_switch FROM agent_owner_controls WHERE id=1)=1
BEGIN SELECT RAISE(ABORT,'Agent kill switch active'); END;
CREATE TRIGGER agent_change_audit AFTER UPDATE ON agent_identities
BEGIN INSERT INTO agent_security_audit(agent_id,actor_id,action)
VALUES(NEW.id,NEW.changed_by,CASE WHEN NEW.enabled=1 THEN 'credential_issued' ELSE 'disabled' END); END;
CREATE TRIGGER agent_kill_audit AFTER UPDATE OF kill_switch ON agent_owner_controls
WHEN NEW.kill_switch IS NOT OLD.kill_switch
BEGIN
 INSERT INTO agent_security_audit(actor_id,action) VALUES(NEW.changed_by,CASE WHEN NEW.kill_switch=1 THEN 'global_kill' ELSE 'global_reset' END);
 UPDATE agent_identities SET enabled=0, credential_hash=NULL, expires_at=NULL,changed_by=NEW.changed_by WHERE NEW.kill_switch=1 AND enabled=1;
END;

-- Test-only agent work records. No payloads, financial actions, private data or external execution.
CREATE TABLE agent_work (
  id TEXT PRIMARY KEY,
  agent_id TEXT NOT NULL REFERENCES agent_identities(id),
  capability TEXT NOT NULL,
  state TEXT NOT NULL DEFAULT 'queued' CHECK(state IN('queued','running','succeeded','cancelled')),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE INDEX agent_work_agent_state ON agent_work(agent_id,state,created_at);
CREATE TRIGGER agent_work_audit_new AFTER INSERT ON agent_work
BEGIN INSERT INTO agent_security_audit(agent_id,action) VALUES(NEW.agent_id,'work_queued'); END;
CREATE TRIGGER agent_work_audit_state AFTER UPDATE OF state ON agent_work
WHEN NEW.state IS NOT OLD.state
BEGIN INSERT INTO agent_security_audit(agent_id,action) VALUES(NEW.agent_id,'work_'||NEW.state); END;
CREATE TRIGGER agent_cancel_work AFTER UPDATE OF credential_hash,enabled ON agent_identities
WHEN NEW.enabled=0 OR NEW.credential_hash IS NOT OLD.credential_hash
BEGIN UPDATE agent_work SET state='cancelled',updated_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
WHERE agent_id=NEW.id AND state IN('queued','running'); END;
