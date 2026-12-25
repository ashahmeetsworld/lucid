# Player scripts that can see the arena: Easy and Normal in every arena (26 Dec 2026, ~06:25 AEDT)

Why: the player scripts lost most of their lives in the three main arenas with nobody hitting them. They couldn't see the tower's floors, the cracks, or the split in the street, which a person would. So the old main-arena numbers measured the scripts, not the game.

What the scripts see now (tests/feel-lib.js, through a read-only hook FF.sense that the game never uses):
- Coming back: they head for the nearest ground a person can see (the stage, the far lip of the split, the floor above once the ground is gone), not just "toward the middle".
- They don't walk into a hole they can see: a step toward open air stops at the edge.
- When the floor under them is cracking open, they climb (jump and head in, now and then, not instantly).

Build: shipped 0.2.71 defaults (way home on, gentler Normal off). 0.2.72 adds only the hook; the same bot fights on 0.2.71 and 0.2.72 match exactly. Script: tests/normal1v1.js (each of 8 fighters v a bot of another, 4 seeds = 32 one-on-ones a cell).

## Player wins (of 32)
| | careful | masher | edge | first-timer | first-timer lives lost with nobody hitting them |
|---|---|---|---|---|---|
| Easy · hall | 32 | 30 | 32 | 24 | 1 of 27 |
| Easy · breaks | 29 | 31 | 29 | 23 | 20 of 52 |
| Easy · sinks | 28 | 29 | 30 | 25 | 9 of 44 |
| Easy · splits | 32 | 32 | 31 | 27 | 3 of 18 |
| Normal · hall | 25 | 25 | 18 | 6 | 5 of 79 |
| Normal · breaks | 17 | 20 | 7 | 5 | 27 of 87 |
| Normal · sinks | 20 | 18 | 7 | 8 | 15 of 84 |
| Normal · splits | 28 | 19 | 15 | 11 | 19 of 73 |

## What it means
- The main arenas are NOT too hard for a newcomer on Easy: a first-timer wins 23 to 27 of 32 there, the same as the hall (24). The old 6 to 48% was the blind scripts.
- On Normal the arenas are about as hard as the hall for a first-timer (5 to 11 of 32 against 6). The careful player finds breaks the hardest (17 of 32 against 25 in the hall).
- Breaks still takes lives on its own: a fifth to a third of a first-timer's lost lives there come with nobody hitting them (the floor goes). That's the arena doing its job, and the one place a person might feel it's unfair. Ashah's call.
- Wide playtest with the seeing scripts (qa/wide-0.2.72): Easy 88%, Normal 48%, Hard 17% (old blind scripts: 73 / 19 / 10). The step from Easy to Normal is smaller than it looked, and the gentler Normal draft matters less than we thought.
