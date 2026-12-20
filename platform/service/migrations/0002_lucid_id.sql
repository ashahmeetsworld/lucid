-- Catalyst · schema v2: Lucid ID (one account for every Lucid / Zeitgeist app), sign-in doors,
-- achievements (never deleted), public profiles, early store.

-- Profile + presence on the account itself
ALTER TABLE users ADD COLUMN avatar TEXT NOT NULL DEFAULT '';
ALTER TABLE users ADD COLUMN profile_public INTEGER NOT NULL DEFAULT 0;
ALTER TABLE users ADD COLUMN presence_game TEXT NOT NULL DEFAULT '';
ALTER TABLE users ADD COLUMN presence_at INTEGER NOT NULL DEFAULT 0;
ALTER TABLE users ADD COLUMN email_verified INTEGER NOT NULL DEFAULT 0;

-- Sign-in doors: Google, Discord (email + password stays on users). One account, many doors.
CREATE TABLE IF NOT EXISTS auth_links (
  provider TEXT NOT NULL,          -- google | discord
  subject TEXT NOT NULL,           -- the provider's stable user id
  user_id TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  name TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL,
  last_used INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (provider, subject)
);
CREATE INDEX IF NOT EXISTS auth_links_user ON auth_links(user_id);

-- Short-lived one-time codes: OAuth state, OAuth finish, app sign-in hand-offs
CREATE TABLE IF NOT EXISTS one_time (
  code_hash TEXT PRIMARY KEY,
  kind TEXT NOT NULL,              -- oauth_state | oauth_done | app_code
  user_id TEXT NOT NULL DEFAULT '',
  app TEXT NOT NULL DEFAULT '',
  data TEXT NOT NULL DEFAULT '{}',
  expires_at INTEGER NOT NULL
);

-- Apps that trust the Lucid ID (Catalyst itself, Zeitgeist Hub, future Lucid hub)
CREATE TABLE IF NOT EXISTS apps (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  return_urls TEXT NOT NULL DEFAULT '[]',   -- exact return URLs allowed after sign-in
  secret_hash TEXT NOT NULL DEFAULT '',     -- sha256 of the app's server secret
  created_at INTEGER NOT NULL
);
INSERT OR IGNORE INTO apps (id, name, return_urls, secret_hash, created_at) VALUES ('catalyst', 'Catalyst', '[]', '', 0);

-- Per-app roles held by the ID. owner can grant/revoke others in that app.
CREATE TABLE IF NOT EXISTS app_roles (
  user_id TEXT NOT NULL,
  app TEXT NOT NULL,
  role TEXT NOT NULL,              -- owner | admin | member | store (catalyst early store) ...
  granted_by TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, app, role)
);
CREATE TABLE IF NOT EXISTS role_log (
  at INTEGER NOT NULL, actor TEXT NOT NULL, user_id TEXT NOT NULL, app TEXT NOT NULL, role TEXT NOT NULL, action TEXT NOT NULL
);

-- Achievements. Definitions come from the forge catalogue (games) and the service (platform + cross-game).
CREATE TABLE IF NOT EXISTS achievements (
  id TEXT PRIMARY KEY,             -- <scope>:<slug>, scope = platform | cross | <game id>
  scope TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  tier TEXT NOT NULL DEFAULT 'common',   -- common | rare | epic | legendary
  secret INTEGER NOT NULL DEFAULT 0,
  requires TEXT NOT NULL DEFAULT '[]',   -- cross-game: ids (or "any:<game>") that must all be earned
  sort INTEGER NOT NULL DEFAULT 100,
  retired INTEGER NOT NULL DEFAULT 0,    -- never deleted; retired ones stay on profiles that earned them
  updated_at INTEGER NOT NULL
);
-- Earned medals: append-only. No route deletes a row. Restorable from the nightly backups.
CREATE TABLE IF NOT EXISTS earned (
  user_id TEXT NOT NULL,
  achievement_id TEXT NOT NULL,
  earned_at INTEGER NOT NULL,
  source TEXT NOT NULL DEFAULT '',       -- game | platform | cross | restore
  device_id TEXT NOT NULL DEFAULT '',
  PRIMARY KEY (user_id, achievement_id)
);
CREATE INDEX IF NOT EXISTS earned_ach ON earned(achievement_id);

-- Early store (not public): items from the forge shelf, and who wants what
CREATE TABLE IF NOT EXISTS store_items (
  id TEXT PRIMARY KEY,
  data TEXT NOT NULL,
  sort INTEGER NOT NULL DEFAULT 100,
  updated_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS store_interest (
  user_id TEXT NOT NULL, item_id TEXT NOT NULL, created_at INTEGER NOT NULL, PRIMARY KEY (user_id, item_id)
);
