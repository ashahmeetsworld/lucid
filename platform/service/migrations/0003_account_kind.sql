-- Catalyst v0.3.4: every account is a real player or a test account (his 21 Dec: test accounts can stay,
-- but are marked so they never show in Community). Our own checks always sign up with @example.com.
ALTER TABLE users ADD COLUMN kind TEXT NOT NULL DEFAULT 'player';
UPDATE users SET kind='test' WHERE lower(email) LIKE '%@example.com';
