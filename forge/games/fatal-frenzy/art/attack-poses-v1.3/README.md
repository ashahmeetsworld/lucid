# Attack poses v1.3 (26 Dec 2026) · DRAFT until Ashah has seen them
The last old frames: E on every direction (so also E after a low Space), E in the air, Q on every direction, and the dash, for all eight fighters. Same approved rigs, costumes, palettes and size. **v1.0 to v1.2 are untouched**: `out/poses.json` holds all four, so one weld gives you everything.

**Not on Catalyst until he has seen them.** Only the build thread edits the toy. Pictures: `before-after-v1.3.jpg` (old above new, same tick), `in-game-moves-v1.3.jpg` (every pose in the game).

## What each one does
| Fighter | E down | E forward | E up | Dash |
|---|---|---|---|---|
| Echo | drops into the splits | one open palm, copy left behind | handstand kick | long lunge, a step ahead of the copy |
| Rushdown | spins on one hand, legs out | punch, punch, on one leg | jumps, fist after fist | flat to the ground |
| Assassin | low kick with the blade behind, then a thrust | under you, blade rising | high kick, blade straight up | flat, blade trailing |
| Grappler | drops both fists into the floor | a tackle, both arms out | throws his arms open over his head | shoulder first |
| Warden | kneels, plants the barrier | runs behind it | roofs it over his head | crouched behind it |
| Anchor | slams it down in front | full-length harpoon | whirls it over his head, back to front | drags it behind him |
| Bouncer | one low palm | one straight palm, coat flying | palm up under the chin | walks at you, leaning |
| Hexer | crook along the floor | levels the staff at you | crook up and over | gliding |

| Fighter | Air E | Air E + up | Air E + down | Q forward | Q up | Q down |
|---|---|---|---|---|---|---|
| Echo | flying splits | upside down, legs open | one-foot dive | swaps places with the copy | knee and arm up | pulls the copy back in |
| Rushdown | flying punch | lies back and kicks up | punches straight down | charge, fist out | jumping fist | slide |
| Assassin | flat dive, blade first | blade to the sky | blade straight down | throws, side on | leaps away, blade back | crouches into the smoke |
| Grappler | clothesline | one huge fist up | both fists down | reaching grab | flies in, arms wide | belly to the floor |
| Warden | dives behind the barrier | barrier thrown up | drops the barrier edge first | shield bash | steps up, barrier on his back | sends the cage out flat |
| Anchor | throws himself after it | swings it up | drops it like a plumb | hauls back on the chain | hangs from it | sets it down |
| Bouncer | straight kick, hands behind his back | hails a cab | one polished shoe, down | shoulder barge | leaves on the rope | hand up: wait |
| Hexer | hooks forward | crook up | crook down | hooks you by the neck | floats, arms open | touches the floor |

Also: Assassin's E after a low Space (a_stake), E after a lunge (a_pass), Space out of a dash (a_dashx) and plain Q (a_blink); Warden's Q (w_wall) and Anchor's Q (n_anchor). Grappler's plain Q uses v1.1's hold. `a_cdel`, `b_cdel`, `n_c2` and `n_c3` are pointed at drawings that already existed.

## Put it in a build
`python3 tools/weld.py in.html out.html [on|off]`, behind `TUNE.poses` (0 old frames, 1 new). It takes a clean toy or one with v1.0, v1.1 or v1.2 in it, and gives the same file each time.
- New in the weld: `dashPose` (each fighter's own dash; rolls and air dodges keep the old frame), and a fourth frame name in `moves.json` for a second strike frame.
- Two v1.2 lines change: Echo's Q forward and Q down now have their own drawings. Echo's air down Space is redrawn here.
- Wind-ups and strikes are new; recoveries reuse v1.2's low, forward, up and air ones.

## Tools
`film_moves.js build.html out.jpg e13,q13,a13,d13 moves.json` · `before_after_v13.py moves.json out.jpg` · `sheets.py folder mno|pqvki|AD seed ["grap:ls,af;echo:ad"]` blind sheets, with single extra poses · the rest as in v1.2.

## Checks
A new separate reviewer each time: black shapes, names hidden, shuffled, whole cast's strikes on one sheet.
- All eight fighters named on every sheet, in all three rounds and the two smaller checks after them.
- Round 1: about 20 poses redrawn. Round 2: 15. Round 3: 5 faults, plus 6 changed to pull fighters apart. The first check after that passed those and found four more in the air set; the last check passed three of the four.
- **One pose has not been seen by a reviewer in its final form:** Bouncer's air E + down (`Ad`), redrawn after the last check so the leg clears his coat.
- The six v1.2 poses no reviewer had seen: five passed as they were (Grappler low and air forward, Rushdown and Bouncer air up, Warden air down). Echo's air down failed, was redrawn, and passed.
- Toy 0.2.67 with everything on: rules 17/17, look 19/19, keys 27/28. The one that fails is the four-fighter frame rate, which gives the same 54 a second on the untouched toy in this machine.
- The same bot fight on and off matches tick for tick.
- Every attack a direction key can give now has its own drawing for every fighter (each one pressed in the game and listed).

## Known
- Closest pairs left (7 out of 10 alike): Hexer's and Anchor's hooks straight down in the air; Grappler's and Bouncer's rising air punches; Echo's and Bouncer's level air kicks; Echo's and Rushdown's Q up. Heads, coats and weapons separate them.
- Each fighter's three air E strikes share one wind-up.
- Rolls and air dodges are still the old frame.
- The swing crescents are left alone. That choice is Ashah's.
