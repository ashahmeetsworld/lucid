# Wind-up silhouette check · toy 0.2.35 (25 Dec 2026)

A check from the playlist study: put every fighter's wind-ups in one row in silhouette, and see if any match.

Rows: the eight fighters. Columns: light, heavy and special, each at wind-up, hit and after. Made by `wind.js` (needs the `FF.dbg` hook from 0.2.35), thresholded to black.

## What it shows

- **Body shapes differ; poses do not.** Each fighter is a different silhouette, but every fighter strikes with the same forward lunge: the heavy hit, the special hit and the light hit are one pose, leaned further or less.
- **The special wind-up is the light wind-up** with a ring added. Nothing in the body says "something big is coming".
- **After a hit, everyone holds the same lean.** Recovery has no character.
- This is his note "all the attacks feel the same", measured. The fix is per-fighter poses per move class (wind-up, strike, follow-through), which waits for the fighter brief (essence v2.0).

## Use

Run it again on every build that touches fighter animation. A pass: no two fighters share a strike pose, and each move class reads apart in silhouette.
