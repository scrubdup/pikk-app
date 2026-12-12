CREATE TABLE daily_publishers (
 source TEXT PRIMARY KEY,
 next_check INTEGER NOT NULL,
 refreshed INTEGER,
 items TEXT NOT NULL DEFAULT '[]'
);
