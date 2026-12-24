# Pass 2 · dungeon notes (v1.0, 24 Dec 2026, from round 9)
Pass 1 left both dungeons playable from entrance to way out, in Dungeon Mode and the story (Catalyst v0.49).
Start pass 2 by PLAYING them, as Ashah asked, before changing anything (READINESS section 3).

## Not built yet (his order: pass 2 only)
- Hearing: the great choir (second mini-boss, locked) and the rooms between. A dungeon is 7 to 9 rooms, never fewer than 5; the mine has 4.
- Smell: the second mini-boss (pick from the six r5 options, all still swappable) and the rooms between.

## Never checked by a person
- Sound: nobody has heard any of it by ear. Do this first: the mine is about hearing.
- How hard each fight feels to a real player. The test player presses keys perfectly.

## Honest scores (reviewer finish / potential). Most had fixes after that were not re-scored
bell 6.5 · thunderhead 6.5 · hanging one 6.5 (/9) · witch 5.5 / 8 · skeleton king 5.5 / 8.5 · Ranger's Q 6 / 8.5

## Drafts waiting on Ashah
How each boss fights, the witch's meeting, the king's ending, and the whole of the Ranger's Q. All listed in as-built-R9-dungeon-keys.md.

## First things to try
1. Ranger's Q: hammering the button is still nearly as quick as listening (28 s against 30 s).
2. Ranger's Q: the drop still reads as black more than as a hole. A plank now falls into it; see if that's enough.
3. Check the Arena in Dungeon Mode for the old Ranger with no wrapped eye. Only the dungeon rooms were changed.
4. Room 1 of the shrine: a lit bowl beside the way out can catch you as you leave. You can walk round it.

## How to work on them
- Source: dungeon/keys/kcore.js (shared), d2-hearing/keys, d3-smell/keys. Join with demo/v0.44-src/weld.py, always from 0.43.
- Tests: qa/allrooms.sh (every room opens), bot3.js / bots.js with `all` (whole dungeon, one run), qa/trap.js (winning from awkward spots).
