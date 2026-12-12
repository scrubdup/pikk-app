CREATE TABLE test_rooms (
 id TEXT PRIMARY KEY, owner TEXT NOT NULL REFERENCES users(id),
 title TEXT NOT NULL, category TEXT NOT NULL COLLATE NOCASE, kind TEXT NOT NULL CHECK(kind IN ('room','topic')),
 price INTEGER NOT NULL CHECK(price BETWEEN 0 AND 100), created TEXT NOT NULL, starts_at TEXT
);
CREATE INDEX test_rooms_category ON test_rooms(category, created);
CREATE TABLE test_room_receipts (
 room TEXT NOT NULL REFERENCES test_rooms(id), buyer TEXT NOT NULL REFERENCES users(id),
 seller TEXT NOT NULL REFERENCES users(id), amount INTEGER NOT NULL CHECK(amount BETWEEN 1 AND 100),
 created TEXT NOT NULL, PRIMARY KEY(room,buyer)
);
CREATE INDEX test_room_buyer ON test_room_receipts(buyer);
CREATE INDEX test_room_seller ON test_room_receipts(seller);
CREATE TABLE test_room_messages (
 id INTEGER PRIMARY KEY, room TEXT NOT NULL REFERENCES test_rooms(id), author TEXT NOT NULL REFERENCES users(id),
 body TEXT NOT NULL, created TEXT NOT NULL, reply_to INTEGER REFERENCES test_room_messages(id)
);
CREATE INDEX test_room_messages_room ON test_room_messages(room,id);
CREATE TABLE test_lounge_messages (
 id INTEGER PRIMARY KEY, channel TEXT NOT NULL, author TEXT NOT NULL REFERENCES users(id),
 body TEXT NOT NULL, reply_to INTEGER REFERENCES test_lounge_messages(id)
);
CREATE INDEX test_lounge_channel ON test_lounge_messages(channel,id);

CREATE TABLE test_category_posts (
 id TEXT PRIMARY KEY, category TEXT NOT NULL COLLATE NOCASE, author TEXT NOT NULL REFERENCES users(id),
 kind TEXT NOT NULL CHECK(kind IN ('post','video','short','photo')), title TEXT NOT NULL, url TEXT, created TEXT NOT NULL
);
CREATE INDEX test_category_feed ON test_category_posts(category,created);
