-- Catalyst v0.3.7: wishlist (his 21 Dec). One list on the Lucid ID, shared by the Lucid site button and Catalyst.
-- email_ok = the player's own explicit choice to get emails about that world (launch + news); never pre-ticked.
CREATE TABLE IF NOT EXISTS wishlist (
  user_id TEXT NOT NULL, game_id TEXT NOT NULL, created_at INTEGER NOT NULL, email_ok INTEGER NOT NULL DEFAULT 0, email_at INTEGER,
  PRIMARY KEY (user_id, game_id)
);
CREATE INDEX IF NOT EXISTS wishlist_game ON wishlist (game_id);
-- release: 'upcoming' worlds carry the Wishlist (his 21 Dec: Scape is upcoming; Fatal Frenzy comes out first). Separate from status,
-- so an upcoming world can still have test builds playable for the team.
ALTER TABLE games ADD COLUMN release TEXT NOT NULL DEFAULT 'out';
