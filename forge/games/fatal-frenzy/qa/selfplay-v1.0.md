# Fatal Frenzy · self-play QA v1.0 (13 Dec 2026, toy 0.2.9 → 0.2.10)

His ask (02:52): play matches as both fighters, across the 3 difficulties and bot counts, and judge feel, difference, fluidity, mash-friendliness on easy and depth on hard.

## How
- Harness: toy/v0.2/tests/selfplay.js. Two scripted players drive P1 frame by frame:
  - **Masher:** walks in, spams Space, with the odd E, Q and jump.
  - **Tactician:** spaces, blocks start-ups, runs route strings (late route, launch + air chase, low route), dashes in, pops frenzy.
- Matrix: 2 fighters × 2 players × easy/normal/hard × 1–3 bots = 36 matches per build, plus 20 bot-vs-bot (Assassin vs Rushdown). Raw data: selfplay-v0.2.9.json, selfplay-v0.2.10.json.

## What 0.2.9 showed
1. **Rushdown lock (S2):** mashing Space trapped victims in strings of 43–46 hits with no way out.
2. **Hard bots didn't punish:** a masher beat hard bots in 4 of 6 matches.
3. **Tornado dominance:** Rushdown's tornado was his most-used move for both players.
4. **Assassin lunge spam:** forward + Space was safe enough to spam.
5. **X-ray overuse:** it fired on nearly every Rushdown jab against a hurt target.
6. **Rhythm is distinct (good):** Assassin's median gap between hits is 13–27 frames at ~5 damage a hit. Rushdown's is 5–7 frames at ~2.5. Two different fights.
7. **Skill pays on the Assassin (good):** the tactician lands about twice as many hits per press as the masher.

## Changes in 0.2.10
- **Combo decay:** hit-stun fades after hit 4 of a string, and damage fades after the third move (a multi-hit counts a third). Hit 16 is a **breakout**: the victim is knocked clear with a short shield.
- **Rushdown:** the flurry is shorter (48 active frames), and the flurry ender hits harder (6 dmg, kb 9). The tornado has a longer recovery (24) so it can be punished. Jabs do 1.2.
- **Assassin:** the lunge recovers in 18 frames (was 12).
- **Bots:** they punish whiffs (normal 35%, hard 85%) and slip out right after hit-stun (normal 25%, hard 70%). Rushdown bots mash their flurry.
- **X-ray:** light hits trigger it at most once every 40 ticks per victim. Heavies, launches, frenzy and the finisher always do.

## Before → after (wins out of 3 per cell)
| Fighter · player | easy | normal | hard |
|---|---|---|---|
| Assassin · masher | 3 → 3 | 3 → 2 | 2 → 1 |
| Assassin · tactician | 3 → 3 | 3 → 3 | 2 → 0 |
| Rushdown · masher | 2 → 3 | 2 → 1 | 2 → 2 |
| Rushdown · tactician | 3 → 3 | 3 → 3 | 3 → 1 |

Easy stays winnable for anyone, and hard now pushes back. Longest string: 46 → 28 hits, including restarts after a breakout.

## Still open (next pass)
- **Bot-hands balance:** on hard, Assassin beats Rushdown 10–0. Part of it is that each fighter needs its own bot brain (Rushdown's kit is barely used by bots). Part may be real tuning. Needs his play notes on the pair.
- **The tactician script is crude for Rushdown:** a real skilled player will do better. His hands are the real test.
- **Run the ChatGPT 100-question framework** against the build once he sends it back.
