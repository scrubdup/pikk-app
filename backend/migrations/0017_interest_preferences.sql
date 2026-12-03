-- Private per-user discovery preferences. No public profile fields or inferred traits.
CREATE TABLE IF NOT EXISTS user_interest_preferences (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  interests_json TEXT NOT NULL CHECK (length(interests_json) <= 4096 AND json_valid(interests_json) AND json_type(interests_json) = 'array'),
  updated_at TEXT NOT NULL
);
