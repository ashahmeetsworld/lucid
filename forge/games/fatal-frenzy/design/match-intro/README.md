# Match intro v0.2

Every match opens in the Fault Line look. His calls, 26 Dec 2026: "do fault line for 1v1, and match up 3 and 4 players"; after the first clip, "looks fkn dope af".

- **1v1, Fault Line:** the rock splits, both fighters collide in one cracked frame, a huge VS lands, the frame snaps in two and the arena is behind it.
- **3 and 4, Match-up:** one band each in the fighter's own colour, a crack and a VS between them, then the bands tear away.
- Full version about 1.7 to 2.1 seconds. Rematch about 1.1. Any key, button or click skips to the tear. Silent.

## Put it in a build

    python3 add_intro.py <build index.html> <out index.html>

It checks every anchor and writes nothing if one has moved. Made on toy 0.2.48. `intro.js` is the drawing and goes inside the menu block (FL).

What it changes in the build:
- `goFight` runs `startMatch()` then `beginIntro(false)`. The three rematch buttons run `rematch()`, which plays the short one.
- New screen name `'intro'`. The fight's own clock does not move until the tear, so seeds, replays and an online room see the same match.
- Keys held at the tear are treated as already down, so the skip key never throws an attack.
- The word FIGHT waits until the last piece has cleared.
- Tutorial, training, `FF.start` and autostart go straight in with no intro, so test scripts are not touched.
- Fighters come from `S.F` in slot order. A missing sprite sheet skips the intro.
- Flashes, shake and motion follow the Flash and Screen shake settings and the system's reduced motion.
- `tests/mouse.js` clicks FIGHT and expects the fight 400 ms later. Raise that wait to 3000.

## If sound comes later
`FL.introTimes(n, short)` gives the moments in seconds: `on[]` each arrival, `hit` the VS, `tear` the opening. Nothing is wired.
