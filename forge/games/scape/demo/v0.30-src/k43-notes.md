# k43.js · Ep 16 "The Old One" (helper notes)

Load after k38 (and after k42 once it exists): add `src/k43.js` to build21.sh cp list and `'k43.js'` to make_r21.py V17_FILES.

## Flags
- Start: `on43()` = `S17().e42.done && !S17().e43.done`. End: `S17().e43 = {done: 1, at}` and `S17().old26 = true` (papermaker gate in k26 still works).
- Quest: on43 -> "Up the fells, to the thing against the sky. Sit with it at dusk." / "...Come back at dusk."; done -> "Under the square. That's where it looked." (until `S17().e44.done`).

## What it does
- Replaces k26's `old26Draw`: a vast ghostly sea-thing (~310 x 110 px, whale-like, head + flipper resting in the lake at the west), painted once per night level into canvases (ART43), drawn in 2-px strips with a shimmer and banded alpha (light through water), bottom fades into the grass, motes lift off its back. Barely there by day, most there at dusk, pale glow at night. Hero drawn at .5 through it when behind it.
- Replaces k26's INTERACT act/label at OLD26 (moved to y+30, r36): 'to sit' only when on43 and 16.5-20.6; otherwise 'to look' lines. k26's worded sit cut is no longer reachable.
- The sit (`sit43`, 50 s cut, no words): HUD hidden (body.sit43), thin bars, camera framed on it, hour runs to 21.4, hero + Ranger sat in grass tufts. Pictures (PIC43, screen-space, dithered feather): tide, something huge under green water, far shore with lights, hands setting the last stone in a ring, grass bending away fast. Eye opens on the boy at ~18 s (soft breath of light on him, one blink). At ~41 s the head turns down-left (towards Kindlewick), then a last picture: the town's lights, the square's going out, grey rising up out of the middle.
- Wraps: old26Draw (replaced), storyOverlay, camT, wlBlock (footprint ellipse 142x24 + flipper), v17WildItems (tufts during sit), story13After, questText. `window.__k43.ev`.

## Test
`NODE_PATH=/opt/node22/lib/node_modules node t16.js [PAGE] [jumps.json]` (defaults /tmp/ep16). Jump 15, sets e42 done, real ArrowUp/Enter. Result: 0 words during the sit, e43.done, old26 true, quest set, free to walk after, north side reachable round the tail end and visible through it, 0 page errors. Shots: /mnt/project-files/scape/qa/m6-ep16/ (hero shots: 01-dusk-arrive, 03-eye-shore, 04-hands, 06-head-down-town; plus 00, 00b north side, 02, 05, 07; ep16-run.txt).

## For the welder
- At night after the sit, 'to make camp' wins the prompt at the sit spot (step closer for 'to look'). Camp's Ranger line "That hum. You hear it?" (haven17 CAMPQ) contains a sense word; not mine.
- k42 not in my sandbox; e42 is set directly in the test.
