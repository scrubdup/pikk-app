CREATE TABLE agent_credentials (
  token_hash TEXT PRIMARY KEY,
  agent_id TEXT NOT NULL UNIQUE REFERENCES agents(id)
);
CREATE TRIGGER agent_status_revocation AFTER UPDATE OF status ON agents
WHEN NEW.status != 'active' BEGIN
  DELETE FROM agent_credentials WHERE agent_id = NEW.id;
  UPDATE supervisor_jobs SET status = 'cancelled', updated_at = NEW.updated_at
    WHERE status IN ('queued','running') AND
    (CASE WHEN json_valid(payload) THEN json_extract(payload,'$.agentId') END) = NEW.id;
END;
CREATE TRIGGER agent_log_no_update BEFORE UPDATE ON agent_activity_log BEGIN
  SELECT RAISE(ABORT,'activity log is append-only');
END;
CREATE TRIGGER agent_log_no_delete BEFORE DELETE ON agent_activity_log BEGIN
  SELECT RAISE(ABORT,'activity log is append-only');
END;
CREATE TRIGGER guard_job_insert BEFORE INSERT ON supervisor_jobs
WHEN NEW.status != 'cancelled' AND (
  (SELECT value FROM owner_controls WHERE key='global_agent_kill') != 'false'
  OR EXISTS (SELECT 1 FROM agents WHERE status != 'active' AND id =
    CASE WHEN json_valid(NEW.payload) THEN json_extract(NEW.payload,'$.agentId') END)
) BEGIN
  SELECT RAISE(ABORT,'agent execution suspended');
END;
CREATE TRIGGER guard_job_update BEFORE UPDATE ON supervisor_jobs
WHEN NEW.status != 'cancelled' AND (
  (SELECT value FROM owner_controls WHERE key='global_agent_kill') != 'false'
  OR EXISTS (SELECT 1 FROM agents WHERE status != 'active' AND id =
    CASE WHEN json_valid(NEW.payload) THEN json_extract(NEW.payload,'$.agentId') END)
) BEGIN
  SELECT RAISE(ABORT,'agent execution suspended');
END;
