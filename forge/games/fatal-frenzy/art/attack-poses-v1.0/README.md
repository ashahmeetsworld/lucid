# Attack poses v1.0 (26 Dec 2026) · DRAFT until Ashah has seen them
New poses only, for the eight approved fighters: wind-up, strike, recover. Same rigs, costumes, palettes, size and rim light. The pose tool calls each fighter's approved builder with new joints; with the approved joints it gives back the approved sheets pixel for pixel.

**Not on Catalyst until he has seen them.** Only the build thread edits the toy.

| Fighter | First Space | The body says |
|---|---|---|
| Grappler | g_c1n | arms wide open like a hug, jaws shut, hauls you into his chest |
| Warden | w_c1n | barrier overhead in both hands, comes down like a slab, stuck in the floor |
| Rushdown | r_c1n | up on the toes, flat-out dart, the other fist is already out |
| Assassin | a_c1n | hand on the hilt, one rising draw cut, down on a knee |
| Bouncer | b_c1 | palm up, one dead-straight arm, left out too long |
| Anchor | n_hook | anchor swung up behind, slung, then holding the chain |
| Hexer | h_bolt | staff up high, thrown level off the end, doubled over it |
| Echo | e_c1 | knee up, lazy high kick, already done while the shadow kicks |

## Put it in a build
`python3 tools/weld.py in.html out.html [on|off]` adds `out/poses.json` behind `TUNE.poses` (0 = old frames, 1 = these). Running it again replaces the block. Drawing only: `tools/same_fight.js` plays the same bot matches with it on and off and they match tick for tick.
- `tools/moves.json`: move -> [pose set, ticks the strike is held after the active frames].
- The body swing (TUNE.swing) is cut to 35% on these frames, because the poses already carry it.
- The x-ray joints come with each pose.

## Tools
`tools/poses.py` the poses · `poselib.py` the rig · `look.py grap ward` big preview · `sheets.py folder` blind check sheets · `export.py` strips and poses.json (reads the toy's own sheets to line up) · `film.js build.html out.jpg LIGHT|HEAVY` in-game frames.

## Checks
Separate reviewer, black shapes, names hidden, shuffled: 8 of 8 named, twice. Round 2 asked for two repairs (Warden's wind-up, Anchor's chain) and a wider Grappler grab; all three are done since. Toy 0.2.63 with poses on: rules 17/17, keys 28/28, look 19/19.

## Known
- The swing crescent the toy draws on every attack is the same arc for most fighters and covers part of the strike. Left alone: the effects are locked.
- Rushdown's following jabs, and every other move, still use the old frames.
