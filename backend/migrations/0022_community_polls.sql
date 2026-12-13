CREATE TABLE IF NOT EXISTS community_polls(post_id TEXT PRIMARY KEY REFERENCES posts(id) ON DELETE CASCADE,closed_at TEXT);
CREATE TABLE IF NOT EXISTS community_poll_options(post_id TEXT NOT NULL REFERENCES community_polls(post_id) ON DELETE CASCADE,option_id INTEGER NOT NULL CHECK(option_id BETWEEN 0 AND 5),label TEXT NOT NULL CHECK(length(label) BETWEEN 1 AND 120),PRIMARY KEY(post_id,option_id));
CREATE TABLE IF NOT EXISTS community_poll_votes(post_id TEXT NOT NULL,user_id TEXT NOT NULL REFERENCES users(id),option_id INTEGER NOT NULL,created_at TEXT NOT NULL,PRIMARY KEY(post_id,user_id),FOREIGN KEY(post_id,option_id) REFERENCES community_poll_options(post_id,option_id));
CREATE INDEX IF NOT EXISTS community_poll_option_votes ON community_poll_votes(post_id,option_id);
