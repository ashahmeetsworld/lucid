# Attack poses v1.1 (26 Dec 2026) · DRAFT until Ashah has seen them
The rest of each fighter's Space string, in the same style as v1.0 and on the same approved rigs, costumes, palettes and size. **v1.0 is untouched**: this folder reads its poses from there and adds to them. `out/poses.json` holds both, so one weld gives you everything.

**Not on Catalyst until he has seen them.** Only the build thread edits the toy.

| Fighter | Second hit | Third hit | Fourth |
|---|---|---|---|
| Echo | e_c2n: leans out of it, heel along the floor, while the copy is still kicking | e_c3n: rising knee, one fist straight up, then a shrug | |
| Rushdown | r_jabs: one fist high, one fist low, over and over | r_jabend: flying knee, then he skids to a stop | |
| Assassin | a_c2: a long cut on her way out | a_c3: turns right through you, blade in front then behind | a_c4: straight up, blade first |
| Grappler | g_c2: headbutt with his arms still shut | g_clutch: dives through your middle, then keeps hold of you | |
| Warden | w_c2: the barrier laid flat, edge first | w_c3: puts his boot behind it | |
| Anchor | n_yank: sits right down on the chain | n_whirl (E while you're hooked): hammer throw, front then behind | |
| Bouncer | b_c2: a backhand up across the face, other hand behind his back | b_c3: both palms, out | |
| Hexer | h_c1: nails | h_c2: the crook over your neck, and in | h_c3: the staff once round her head |

- **Grappler's hold:** while he had someone he was drawn standing idle. He now has both arms on them, and each headbutt shows (`holdPose` in the weld).
- **Anchor's chain has no anchor on these hits**, because it is hooked in the rival. His plain Space string only has two hits, so the third drawn is E.
- **Hexer's string** only follows a curse that is already out. If every Space can throw a new curse, you only see the throw.
- **Two v1.0 recovers are replaced here** (Hexer's heavy, Bouncer's first Space): a reviewer still questioned them. v1.0 keeps its own.

## Put it in a build
`python3 tools/weld.py in.html out.html [on|off]` behind `TUNE.poses` (0 old frames, 1 new). It works on a clean toy, on one with v1.0 already in it, and on one with v1.1, and gives the same build each time.
- `tools/moves.json`: move -> [pose set, ticks the strike is held after the active frames, ticks between the two strike frames].

## Tools
`poses.py` the new poses (b = second, c = third, d = fourth) · `look.py bcd echo` big preview · `sheets.py folder bcd` blind sheets, and `strikes.png`, every strike in the cast mixed up, for look-alikes · `export.py` · `film.js build.html out.jpg [strikes.json]` the whole string in the game · `before_after.py old.json new.json out.jpg`.

## Checks
A new separate reviewer each round: black shapes, names hidden, shuffled.
- 8 of 8 named in all three rounds. Round 1: four to fix. Round 2: one. Round 3: all eight pass.
- Look-alikes across all the strikes: round 1 found one clash (Echo and Anchor both kicking low), fixed. Rounds 2 and 3 found none. The closest pair left is Echo's and Rushdown's rising knees; Echo's raised fist keeps them apart.
- The three late v1.0 repairs: Rushdown's boot passed. Hexer's heavy recover failed and Bouncer's recover was marginal, so both were redrawn here and passed in round 2.
- After round 3, three touch-ups no reviewer has seen: Grappler's holding arm bent, Warden's hand closed onto the barrier, Rushdown's skidding foot put flat.
- Toy 0.2.63 with everything on, final version: rules 17/17, keys 28/28, look 19/19. The same bot fight on and off matches tick for tick.

## Known
- Low, forward and up Space, the air hits, dashes and specials still use the old frames.
- The Anchor's n_c2 and n_c3 (after a low or forward Space) also still use them.
- The swing crescent is left alone. That choice is Ashah's.
