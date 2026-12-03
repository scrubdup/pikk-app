-- LOCAL ONLY until the owner approves the exact production database and migration.
-- Link to the canonical posts table: never duplicate content, likes, comments or moderation.
CREATE TABLE IF NOT EXISTS post_interest_topics (
  post_id TEXT PRIMARY KEY REFERENCES posts(id) ON DELETE CASCADE,
  topic_id TEXT NOT NULL CHECK(length(topic_id) BETWEEN 1 AND 100)
);
CREATE INDEX IF NOT EXISTS idx_post_interest_topic ON post_interest_topics(topic_id,post_id);
