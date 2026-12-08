-- LOCAL ONLY pending approval; no production rights claims or external enforcement.
CREATE TABLE rights_intakes (
 id TEXT PRIMARY KEY,
 submitter_id TEXT NOT NULL REFERENCES users(id),
 title TEXT NOT NULL CHECK(length(title) BETWEEN 1 AND 160),
 rights_holder TEXT NOT NULL CHECK(length(rights_holder) BETWEEN 1 AND 160),
 work_type TEXT NOT NULL CHECK(work_type IN('composition','recording')),
 rights_basis TEXT NOT NULL CHECK(rights_basis IN('original','exclusive_license','nonexclusive_license','representative','assignment')),
 territories_json TEXT NOT NULL,
 rights_notes TEXT NOT NULL CHECK(length(rights_notes) BETWEEN 5 AND 2000),
 third_party_material INTEGER NOT NULL CHECK(third_party_material IN(0,1)),
 evidence_ids_json TEXT NOT NULL,
 attested INTEGER NOT NULL CHECK(attested=1),
 status TEXT NOT NULL DEFAULT 'submitted' CHECK(status IN('submitted','needs_evidence','rejected','withdrawn')),
 review_reason TEXT,
 reviewed_by TEXT REFERENCES users(id),
 created_at TEXT NOT NULL,
 updated_at TEXT NOT NULL
);
CREATE INDEX rights_intakes_owner ON rights_intakes(submitter_id,created_at);
CREATE INDEX rights_intakes_queue ON rights_intakes(status,created_at);
CREATE TABLE rights_intake_events (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 intake_id TEXT NOT NULL REFERENCES rights_intakes(id),
 actor_id TEXT NOT NULL REFERENCES users(id),
 state TEXT NOT NULL,
 at TEXT NOT NULL
);
CREATE TRIGGER rights_intake_new AFTER INSERT ON rights_intakes
BEGIN INSERT INTO rights_intake_events(intake_id,actor_id,state,at) VALUES(NEW.id,NEW.submitter_id,NEW.status,NEW.created_at); END;
CREATE TRIGGER rights_intake_state AFTER UPDATE OF status ON rights_intakes WHEN OLD.status IS NOT NEW.status
BEGIN INSERT INTO rights_intake_events(intake_id,actor_id,state,at) VALUES(NEW.id,CASE WHEN NEW.status='withdrawn' THEN NEW.submitter_id ELSE NEW.reviewed_by END,NEW.status,NEW.updated_at); END;
CREATE TRIGGER rights_intake_events_no_update BEFORE UPDATE ON rights_intake_events BEGIN SELECT RAISE(ABORT,'Rights events are append-only'); END;
CREATE TRIGGER rights_intake_events_no_delete BEFORE DELETE ON rights_intake_events BEGIN SELECT RAISE(ABORT,'Rights events are append-only'); END;
