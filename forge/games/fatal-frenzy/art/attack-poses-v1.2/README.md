# Attack poses v1.2 (26 Dec 2026) · DRAFT until Ashah has seen them
Signatures, every direction on Space, and the air hits, for all eight fighters. Same approved rigs, costumes, palettes and size. **v1.0 and v1.1 are untouched**: this folder adds to them, and `out/poses.json` holds all three, so one weld gives you everything.

**Not on Catalyst until he has seen them.** Only the build thread edits the toy. Pictures: `before-after-v1.2.jpg` (old above new, same tick), `in-game-moves-v1.2.jpg` (every pose in the game).

## Signatures
| Fighter | Moment | What you see |
|---|---|---|
| Assassin | E after a cut (a_fin) | Past you on one knee, blade already behind her, then it goes away with her head down |
| Warden | E next to his own wall | Barrier swung behind him, bare gauntlet straight through it |
| Grappler | E while he holds you | Turns his whole back into it and lets go |
| Grappler | Q on a charged rival (g_magnet) | Opens wide, then both fists shut |
| Hexer | Holding Space on herself | Turns the crook in, takes it bent backwards, then stands hunched while it's inside her |
| Anchor | You ran and he came with you | Off his feet, face first, on the end of his own chain |
| Anchor | E while you run (n_ride) | Skis in on his heels |
| Anchor | Q on a hooked rival (n_drag) | Turns his back on you, chain over the shoulder, and walks |
| Rushdown | Q (r_tornado) | Spins, a fist out each time round |
| Bouncer | Q (b_whip) | A deep bow, and the rope comes round with his arm |
| Echo | Q (e_place, e_swap, e_recall) | Steps out and leaves the copy standing |

## Every direction
| Fighter | Space + down | Space + forward | Space + up |
|---|---|---|---|
| Echo | lies back, slides a foot under you | lunges past, copy left behind | one leg straight up |
| Rushdown | sits down and kicks | flat out, fist first | jumps with one fist up (also E after the first hit) |
| Assassin | under you on her knees | a fencer's lunge | v1.1's leap |
| Grappler | both fists into the floor | double axe handle | hoists you over his head |
| Warden | rides the barrier | snow plough | a tower, straight up |
| Anchor | skims it along the floor | harpoon | casts it over his head |
| Bouncer | one shoe out for you to trip on | one step, one palm | hails a cab |
| Hexer | palm flat to the floor | a golf swing | staff to the sky |

Air: each fighter has a tuck, a strike for plain, forward, up and down, and a landing pose. The Assassin's three-hit air string has a strike each.

## Put it in a build
`python3 tools/weld.py in.html out.html [on|off]`, behind `TUNE.poses` (0 old frames, 1 new). It takes a clean toy or one with v1.0 or v1.1 in it, and gives the same file each time.
- `tools/moves.json`: move -> [pose set, or its own three frame names; ticks the strike is held; ticks between two strike frames].
- Four of these moments aren't moves of their own: the wall smash, the throw, the self-curse and the Anchor's stumble. The weld remembers them from the fight's own events, for drawing only (`poseEv`, `holdPose`, `hurtPose`). The fight never reads any of it.

## Tools
`film_moves.js` every move in the game, and the old drawing of the same tick · `before_after_moves.py` · `clips.js` the eight films · `sheets.py folder lfu|xyz|a` blind sheets · the rest as in v1.1.

## Checks
A new separate reviewer each round: black shapes, names hidden, shuffled, whole cast's strikes on one sheet.
- All eight fighters named in all three rounds, on all three sheets.
- Round 1: about 15 poses to fix. Round 2: six fighters with one or two each. Round 3: Rushdown, Assassin, Warden, Bouncer, Anchor and Hexer pass; Grappler had two poses left and Echo one.
- **After round 3 six air and low poses were redrawn and no reviewer has seen them:** Grappler low and air forward, Echo air down, Rushdown air up, Bouncer air up, Warden air down.
- Toy 0.2.65 with everything on: rules 17/17, look 19/19, keys 27/28. The one that fails is the four-fighter frame rate, which fails the same way on the untouched 0.2.65 in this machine (54 a second clean, 52 with the poses).
- The same bot fight on and off matches tick for tick.

- Fixed after hand-over (18:40 UTC, before any build used it): a throw at the end of one match could flash its pose early in the next. The weld now forgets moments when a new match starts.

## Known
- Closest pairs left: Echo's and Bouncer's forward lunges (7 out of 10 alike), Assassin's and Rushdown's flat air dives (7), Hexer's and Bouncer's air dives (7). Costume and weapon separate them.
- Each fighter's four air strikes share one tuck and one landing pose.
- Still old frames: E after a low Space, E in the air, the Assassin's E after a lunge, dashes, and specials on a direction.
- The swing crescents are left alone. That choice is Ashah's.
