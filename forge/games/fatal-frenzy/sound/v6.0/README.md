# Sound v6.0 · THE CRACK (26 Dec 2026)
Something solid breaks under weight and warm light leaks out. Ashah on v5.0: "less of a thwakc and more crunchy, warm crackles", "all part of the same family and frequency range", "not distractign but noticeable", then "other light special effects on the clasisc raw cracks". On this direction: "that sounds great". **Not heard by him yet. Nothing in the game or on Catalyst.**

Videos (project files): `fatal-frenzy/sound-v6.0/`. Light, heavy and finisher from real play, each three times with a second between, plus the same ten second fight as v5.0. Every one comes raw and with the glow.

## The recipe, four parts to every hit
| Part | Made from | When |
|---|---|---|
| Breath | a heavy stick through air, plus a soft flame on the big ones, played inward | stops as the flash lands |
| Crunch | celery, tree bark, packed snow, crushed cabbage, a little low weight | first break on the flash frame, smaller breaks after it |
| Crackle | wood fire pops, icicles, walnut, crumbling stone, sugar | fills the freeze, thins out after the launch |
| Glow | bowed glass and singing bowls, tuned to F# minor | barely there on lights, opens at the launch on heavies, blooms on the finisher |

One room for everything. Louder hits are longer hits: more small breaks, more crackle, more glow.

## Why v5.0 felt out of sync
The video and the page were fine: no added delay. The sound was the wrong shape. The picture goes flash, freeze (8 or 9 frames on a heavy), launch. The swing was heard about 50 ms before the flash, heavies peaked about 24 ms after it, and the sound was over before the freeze ended. So now the crunch sits on the flash, the crackle lasts as long as the freeze, and the glow opens at the launch.

## Measured in the finished videos
- Every hit starts within 1 ms of its flash frame and is loudest within about 10 ms.
- About 63% of the energy sits in 150 to 900 Hz, 5% below 150 (left for the music), 5% in 2.5 to 5 kHz.
- In the fight: light about -26, solid about -19, heavy -14 to -16. The finisher clip is about 4 dB over the heavy clip.
- Two rounds with a separate reviewer. The glow versions passed.

## Not right yet
- No one has heard it. All checks are measurements and a sound classifier.
- The classifier still hears more thwack than crunch on most hits, though less than in v5.0 (thwack .42 to about .30, muffled boom 32% to 5%).
- Without the glow, some hits lean towards a firecracker. Softer pops were added after the second review and helped only a little.
- The last small polish has now been checked separately and passes. The fight lost a little crunch in the swapped takes.
- The finisher's second loop sounds slightly watery to the classifier.
- A crunchier alternative is in `../v6.1/`.

## Rebuild
`tools/engine.py` cuts and layers the recordings, `k.json` holds the balance, `hits.py` and `fight.py` are the maps, `ship.sh` joins sound to picture. `look.py` checks sync, `size.py` loudness order, `ear6.py` crunch against thwack. Paths point at the working machine (`~/v6`, `/tmp/v5`, `/tmp/v6`). The finisher is toy 0.2.54, seed 6, Grappler v Bouncer. Every recording is CC0 with its page read (`sources.csv`).
