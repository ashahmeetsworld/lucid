-- Catalyst v0.3.8 (his 21 Dec): when a wishlisted world comes out, the next time you open Catalyst you get one
-- "<WORLD> OUT NOW" pop-up with Play. release_seen marks that you've had it, so it shows once.
ALTER TABLE wishlist ADD COLUMN release_seen INTEGER NOT NULL DEFAULT 0;
