DROP TABLE IF EXISTS contact_messages;
CREATE TABLE IF NOT EXISTS shipsite_contact_messages (
  id TEXT PRIMARY KEY,
  path TEXT,
  payload TEXT,
  created_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_shipsite_contact_messages_created_at ON shipsite_contact_messages (created_at);
