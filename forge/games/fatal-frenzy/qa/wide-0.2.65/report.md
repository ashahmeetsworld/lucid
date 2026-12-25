# Wide playtest and Easy 1v1 pass, toy 0.2.65 (26 Dec 2026, ~05:40 AEDT)

Script: toy/v0.2/tests/wide.js. 144 matches: hall, breaks, sinks, splits x 1/2/3 bots x Easy/Normal/Hard x player script (masher, careful, runner, first-timer), each fighter under every script, full 5:00 clock. Easy pass: /tmp-style script in the BUILD-LOG row (each fighter's Easy bot v a first-timer Rushdown, 8 seeds).

## What broke
- Nothing crashed: 0 page errors in 144 matches; 1 match still going at 6:40 (sudden death).
- Settings: up/down stopped at row 12, so CONTROLS and BACK could only be reached with the mouse (rows were added without the count). Fixed in 0.2.66.

## How a player script fares (wins)
| | 1 bot | 2 bots | 3 bots |
|---|---|---|---|
| Easy | 12/16 | 9/16 | 8/16 |
| Normal | 5/16 | 2/16 | 1/16 |
| Hard | 1/16 | 0/16 | 0/16 |
By script: masher 33%, careful 33%, runner 28%, first-timer 11% (Easy 25%, Normal 8%).

## Easy one-on-one
- Easy bots do show their new moves: Rushdown gears up (25 a match), Grappler holds and headbutts (11 holds), Anchor hooks (8) and yanks, Bouncer tips (2) and sits deep (10), Warden smashes walls, Hexer curses and flips. Echo's split never fires (needs a block).
- A first-timer loses about 7 in 10 (44 of 64 in 0.2.65). 80% of their lives go the same way: knocked off at full health and not making it back (the first-timer script never uses its recovery move). Bouncer, Warden and Hexer win 7 or 8 of 8.
- Tried and removed: Easy bots doing 20% less damage and 25% less knockback to a person. No change in the result (47 of 64), matches just ran longer.
- Kept: on Easy the Grappler's hold does one headbutt, then throws.
- First turning point in an Easy 1v1: 19 s (Bouncer) to 65 s (Grappler). That and the knock-offs are the two things to talk about for "insanely boring": a slow start, then losing a life without seeing why.
