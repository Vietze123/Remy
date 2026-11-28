CREATE TABLE IF NOT EXISTS remy_users (
  username TEXT PRIMARY KEY NOT NULL,
  salt TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  recovery_hash TEXT NOT NULL,
  snapshot TEXT,
  revision INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS remy_sessions (
  token_hash TEXT PRIMARY KEY NOT NULL,
  username TEXT NOT NULL REFERENCES remy_users(username) ON DELETE CASCADE,
  expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS remy_sessions_user ON remy_sessions(username);
CREATE INDEX IF NOT EXISTS remy_sessions_expiry ON remy_sessions(expires);
