# Easy "way home" trial, toy 0.2.67 (26 Dec 2026, ~06:20 AEDT)

Why: on Easy a first-timer lost about 7 in 10 one-on-ones, and 80% of their lives went the same way: knocked off near full health and never getting back. That also runs against his 18 Dec rule "less knock-off". The cause, measured: they came out of hit-stun already 40 to 450 px below the lip, falling at full speed, with one jump left.

Script: toy/v0.2/tests/easyhome.js. A first-timer Rushdown (arrows and Space, slow eyes, never blocks, jumps once to get back, never uses the up special) against each Easy bot, 8 seeds each = 64 full-clock fights per row. "hits a min" = both fighters' hits per minute (how lively). "first big moment" = seconds to the first frenzy, break, finisher or fall.

What each piece is (RULES.home bits, Easy only, people only; bots, Normal and Hard unchanged):
- 1 The bot doesn't swing at you while you climb back, or for 2/3 s after you land.
- 2 A wider ledge catch (44 px out, 48 px below the lip), one extra jump while you're off the stage, and an arrow over you with the key that brings you back.
- 4 The first knock of a life that would carry you off near full health stops at the edge.
- 8 Once you're past the edge, hit-stun lets go after 8 frames, so you can steer and jump while you're still near the lip.

## Hall (the measuring stick the 7-in-10 finding came from)
| RULES.home | first-timer wins | fight length | hits a min | first big moment |
|---|---|---|---|---|
| off (0.2.66) | 19 of 64 (30%), second seed set 18 | 190 s | 113 | 49 s |
| 1 old version (bot walks away) | 10 | 297 s | 82 | 75 s |
| 2 alone | 12 | 185 s | 112 | 45 s |
| 4 alone | 18 | 193 s | 112 | 47 s |
| 8 alone | 23 | 214 s | 113 | 54 s |
| 2+8 | 30 | 204 s | 116 | 51 s |
| 2+4+8 | 33 | 225 s | 118 | 53 s |
| 1+2+8 | 36, second set 35 (55%) | 222 s | 112 | 54 s |
| **1+2+4+8 (shipped)** | **41, second set 37 (61%)** | 231 s | 114 | 52 s |

The first version of piece 1 (the bot walks away from you) killed the fight: Easy bots mostly lose lives by chasing you off the edge and botching their own way back, so fights ran to the clock. Replaced with "doesn't swing at you".

## The three main arenas (pieces 1+2+4+8)
| arena | off | on |
|---|---|---|
| breaks | 7 of 64 (11%) | 17 to 21 (27 to 33%) |
| sinks | 6 (9%) | 19 to 23 (30 to 36%) |
| splits | 4 (6%) | 31 (48%) |

The main arenas are far harder on a first-timer than the hall (fights last about 2 minutes). In breaks about a third of their lost lives come with nobody hitting them: the floor goes and the script doesn't climb. That's arena design, so it's a question for him, not a fix.

## Our call (for him to confirm)
Shipped ON for Easy, with a Settings switch: row 7 now reads "BOTS EASE OFF WHEN WINNING · EASY LETS YOU HOME" and cycles BOTH ON / WAY HOME ONLY / EASE OFF ONLY / BOTH OFF. 1+2+8 alone already reaches the target on the hall; piece 4 is kept because it helps most in the main arenas.
