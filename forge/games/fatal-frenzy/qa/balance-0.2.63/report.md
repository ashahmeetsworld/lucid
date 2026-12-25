# Balance pass, toy 0.2.63 (26 Dec 2026, ~04:35 AEDT)

Hard bots, 1v1, all 28 pairings, 10 seeds each (5 from each side) = 280 matches, full 5:00 clock plus sudden death. Script: toy/v0.2/tests/rr2.js. Raw: matches.json.

| Fighter | Won | Lost | Drawn | Win % |
|---|---|---|---|---|
| Bouncer | 42 | 27 | 1 | 60 |
| Rushdown | 40 | 30 | 0 | 57 |
| Anchor | 36 | 34 | 0 | 51 |
| Hexer | 36 | 34 | 0 | 51 |
| Warden | 33 | 37 | 0 | 47 |
| Grappler | 32 | 38 | 0 | 46 |
| Echo | 31 | 38 | 1 | 44 |
| Assassin | 29 | 41 | 0 | 41 |

- Draws: 1 in 280. The earlier "ahead in 3 to 8 of 28" counts were an artefact: the feel scripts stop at 233 s, before the 5:00 bell, so 60% of matches were cut off mid-fight. Draws were never the game's problem.
- Spread 41 to 60%. With 70 matches each, about plus or minus 12 points is noise, so only Assassin (low) and Bouncer (high) are near the edge. No tuning on these numbers alone.
- Length: median about 4 min; 28% reach the bell, 9% go to sudden death (26 matches), 13% end before 2:30.
- Bots only: these numbers say how the bots play each kit, not how a person would.
