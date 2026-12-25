# The step from Easy to Normal, toy 0.2.70 defaults (26 Dec 2026, ~06:10 AEDT)

Why: the wide playtest had players winning 69 to 73% on Easy and 15 to 19% on Normal. Script: toy/v0.2/tests/normal1v1.js (each of 8 fighters under a player script v a bot of another fighter, 4 seeds = 32 one-on-ones per row; full 5:00 clock).

## Hall, one-on-one
| player script | Easy | Normal |
|---|---|---|
| careful (comp) | 31 of 32 | 30 of 32 |
| masher | 32 | 21 |
| edge player | 30 | 20 |
| first-timer | 24 | 5 |

In the hall, Normal is not a cliff for a player who can fight: the careful script still wins 30 of 32. It is a cliff for a first-timer: 75% to 16%. Where the first-timer's lives go on Normal: 47 of 80 knocked off and not getting back (hit 1.5 to 4 s before), 13 hit just before, 11 finishers, 9 with nobody hitting them.

## Main arenas, Normal one-on-one
| arena | careful | masher | first-timer |
|---|---|---|---|
| breaks | 6 of 32 | 6 | 0 |
| sinks | 11 | 16 | 3 |
| splits | 14 | 10 | 0 |

Plainly: here the scripts are too weak to stand for a person. Most of their lost lives come with nobody hitting them (breaks 46 of 85 for the careful script, off the side; splits 46 of 74, into the gap). The scripts don't see the tower's floors or the split in the street, which a person would. The bots do have arena sense. So the main-arena Normal numbers mostly measure the scripts, not the game.

## Draft: a gentler Normal (off; Settings row 7 > ALL THREE ON)
RULES.mid = 9: Normal bots react a bit slower (14 frames, Normal 10, Easy 18), block less (0.18), punish less (0.2), let a string go after 3 hits, and botch their own way home 1 in 7 (Normal 1 in 25, Easy 4 in 10). The person gets Easy's "hit-stun lets go past the edge" (not the held swings). Bots still swing as often as on Normal.
| | Normal | gentler Normal | Easy |
|---|---|---|---|
| first-timer, hall 1v1 | 5 of 32 (16%) | 13 of 32 (41%) | 24 of 32 (75%) |
| careful, hall 1v1 | 30 | 30 | 31 |
| wide playtest, all Normal fights | 19% | 35% | 73% |
| hits a minute (first-timer 1v1) | 114 | 116 | 106 |
Tried: gentle bots alone (first-timer 11 of 32), and with Easy's ledge catch and extra jump too (17 of 32, too close to Easy).
