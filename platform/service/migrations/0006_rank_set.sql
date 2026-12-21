-- his 21 Dec: the Moderator sets each player's spot by hand in the Players room (Bot, Unverified, Verified, VIP).
-- NULL = automatic (verification decides); 1 = set Verified; 0 = set Unverified. Adds one column, deletes nothing.
ALTER TABLE users ADD COLUMN verified_set INTEGER;
