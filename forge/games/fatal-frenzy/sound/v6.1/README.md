# Sound v6.1 · THE CRACK, crunchier (26 Dec 2026)
An alternative to v6.0, so Ashah can choose between two directions. v6.0 is unchanged. **Not heard by him yet. Nothing in the game or on Catalyst.**

Videos (project files): `fatal-frenzy/sound-v6.1/`, the heavy hit and the same ten second fight, both with glow.

## What changed
v6.0 starts each hit with short single snaps, slowed down. Slowed snaps turn into knocks, which is where the thwack came from. v6.1 starts with one longer real crunch played closer to its own speed: a snapping stick, a dry bone-style break, crushed ice and frozen celery. The breath, glow and timing are the same; the fight's crackle sits 3 dB lower.

## Measured, v6.0 to v6.1 (separate reviewer, final files)
| | Fight | Heavy hit |
|---|---|---|
| Crunch | .08 to .18 | .13 to .19 |
| Thwack | .24 to .17 | .21 to .13 |
| Energy above 5 kHz | 0.8% to 3.1% | 1.0% to 3.0% |

Every hit still peaks within 5 ms of its flash. Passed on the third check.

## Not right yet
- Nobody has heard it. The scores come from a sound classifier and are a guide only.
- It is brighter than v6.0. The three middle hits are the brightest and may sound a little sharp.
- The middle hit at 3.7 seconds has a faint second beat.
- The light hit at 7.9 seconds scored slightly like a rude noise in its tail.

## Lesson
Test a recording inside the whole hit, not alone. The best crunches on their own turned to mush or knocks once layered. One good long crunch beat four stacked ones.

## Rebuild
`tools/engine.py` (`crumble` is the new attack), `hits.py`, `fight.py`, `ship.sh`. `scan.py` and `ctx.py` choose the recordings, `sweep.py` compares settings. Paths point at the working machine. Every recording is CC0 with its page read (`sources.csv`).
