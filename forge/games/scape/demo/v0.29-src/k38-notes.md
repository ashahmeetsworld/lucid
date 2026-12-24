# k38.js · Ep 12 "The Lighthouse" (helper notes)

Load after k34, k36, k37 (add 'k38.js' to build21.sh cp list and make_r21.py V17_FILES). Needs k36 (sheet36 folk trick, FOLKIMG36) and r24.

## Flags
- Start: `on38()` = `S17().e37.done && !S17().e38.done`.
- `S17().e38`: met, n (night 1|2), can, lit, w (fills this night), low, kdown, climbs, fills, dawn1, daySaid, day, dawn2, endSaid, measure, **done**.
- Reuses r24's `S17().lh24` for the beam/lightAt/lh24Flee: true while lit; set false at dawn 1 (dark again until relit); true for good at the end.
- Item: `measure38` (key: "A measure of oil"). Also adds `oil17` if the boy carries `lantern17` and has none.
- For ep 21's payoff (ferry hand: "we steered by a light inland"): `S17().e38.done`.

## Flow
Keeper talk (passes the afternoon to 18:95 by card) -> fill the can at the drum -> "to climb" at the door (card: 112 steps) -> lamp room `lamp38`
-> light the lamp (night 1 the keeper came up with him, then goes down) -> card skips hours, flame goes low -> down (hatch) -> drum -> climb -> fill...
Night 1 = 3 fills (19:xx -> 23:06 -> 02:12 -> dawn 06:06, nothing out there). At the foot by day: knees done, the Ranger says it's pointless,
card sleeps the day to 18:57. Night 2 = 2 fills alone (-> 00:36 -> dawn): lights on the fells east (Kindlewick) in the right panes. Down: the keeper gives
one measure "for your own light". e38.done; quest: "Kindlewick's lights, far off on the fells. East." (until s.roadhouse / s.kwGate).
While a night is on and lit, the clock is held at 05:00 till the last fill. The foot (r96 round the door) is a light night things won't enter;
a ring of pale eyes (eyes38Draw) waits past it, closer when the flame's low, gone where the beam passes.

## Wraps / changes to old content
- wraps: sceneEntered (Ranger out of party in lamp38, back at the foot), roomOver17 (panes: sky, beam sweep, stars, dawn, Kindlewick lights),
  items13 (the lamp, y-sorted), v17WildItems (drum+can, logbook, eyes), story13After (clock hold, auto beats at the foot), questText,
  lightAt (foot), n18Lights (the lamp-room glow at the top of the tower is now dark until lh24: it was always on), lh24Beam (dimmed when low).
- r24: removed INTERACT 'to carry the oil up' and 'to read the logbook' (replaced). keeper24's talk act replaced (keeperTalk38; pre-episode it
  no longer hints at the crew/oil). keeper24 re-dressed as folk-m4 row 4 (sheet36), moved to (4740,2134).
- WL_PLACES: the rummage barrel that stood in the lighthouse doorway (4708,2133) moved to (4652,2122). Camp prompt off within 150 of the tower in/after ep 12.
- New room scene `lamp38` (r17Make, ROOMS17, SCENES.lamp38, INTERACT.lamp38); keeper38 npc there night 1 only.

## Coords
Foot: door (4704,2124) [act at y+8, r15], drum (4672,2132), logbook (4688,2124), keeper (4740,2134). Lamp room: lamp (160,116), hatch act (138,146), entry (184,146).

## Test
`node t12.js [PAGE] [jumps.json]` (defaults /tmp/ep12/...). Real Enter for every talk/act, short teleports only. Loads jump 13, sets e36 done and e37 = {done:1}.
Result: full run to e38.done, 0 page errors. Screenshots: /mnt/project-files/scape/qa/m4-ep12/ (01-20 + ep12-run.txt with all captions).

## Not done / for the welder
- The keeper stands by the door on day 2 / night 2; text says he's in his chair (no seated pose drawn).
- If k37 also paints `oildrum` or puts a drum at the lighthouse, drop one (mine draws at FOOT38.drum only while on38()/done38()).
- Didn't re-run t10 (ep 10) on this build; pre-ep-12 changes there are only the dark tower top and the keeper's look/lines.
