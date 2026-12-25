# Fatal Frenzy · known answers · v1.0 (25 Dec 2026)
His past calls, used to test our checkers before they get a vote. Method: forge/studio/TEAM.md section 5. Newest first. Add every call he makes that can be replayed.

## A · Pairs a judge can be shown blind
Make them with `toy/v0.2/tests/blind.js` (two builds) and `lineup.js` (the fighters, unnamed). Get a build with `git show <commit>:forge/games/fatal-frenzy/toy/v0.2/index.html > old.html`: 0.2.11 = 6d498b20, 0.2.28 = e1d7c9f5, 0.2.36 = 6b5d9a11. Move key.json out of the folder before a judge sees it.
| Pair | His answer | His words | In the Eye's brief? |
|---|---|---|---|
| 0.2.11 v 0.2.28, effects | 0.2.11 | "one thing that has been lost since your update is the sense of explosiveness"; "put it back how it was before. please keep it that way" (25 Dec) | Yes, so it proves little by itself |
| 0.2.36 v 0.2.28, effects | 0.2.36 (our reading of the same call; he hasn't said so about 0.2.36 itself) | as above | Yes |
| All eight fighters on 0.2.28, unnamed (`lineup.js`) | Echo | "echo is the best one for sure" (25 Dec) | No. The one unseen test so far |
| Any build v itself, two seeds | no real difference | trap | |

## B · Calls a script should agree with
| His words | What must fire | Does it? |
|---|---|---|
| "1v1 easy bot is insanely boring and goes nowhere" (25 Dec) | BOREDOM at 2+ on 0.2.27 | Old sign (5 s with no contact): didn't lead anyone to it. New sign (`turns.js`): yes, 42 s flat on 0.2.27 |
| "all the attacks feel the same" (25 Dec) | the wind-up silhouette sheet, or the Reader | The sheet shows it (made after his note). Judges on the line-up named which attacks feel alike, and agreed with each other; Reader not run yet |
| "the gameplay feels way smoother btw rn...so whatever youve done is really good...and its quite readable so far too" (26 Dec 02:27, playing a build from 0.2.44 to 0.2.46: 0.2.39's in-between drawing on fast screens, effects as 0.2.36) | KEEP, not fire: every build holds keys.js frame rate (55+ headless, four fighters), the four-bot Hard frame rate in each arena (0.2.49: hall 59, breaks 55, sinks 57, splits 57) and look.js 19/19. A draft that slows frames or covers fighters stays off until he sees it | Guarded from 0.2.49 on |
| Loves the x-ray as it is (18 Dec) | nothing. A judge who calls it "too often" is noted, never followed | Both new judges still raised it as a risk, so the brief now says "including how often it shows" |

## C · The crew's own score
His 25 Dec play notes, on the build he played: **0 of 9 raised by our checks**, as far as the logs show (Echo best · rocket rider out · explosiveness lost · no personality in the animation · attacks feel the same · Hexer's Q · Anchor's Q · more combos · Easy goes nowhere). Some had been raised earlier: the 0.2.11 reports said the seven felt like one fighter and lacked animation, and named Hexer's and Anchor's payoffs. We built new kits in 0.2.14 and never asked again. Two of the nine (Echo, rocket rider) are taste, not faults.
Aim: half by the next play test, three in four by mid January.

## Back-test, 25 Dec 2026
Full table, films and briefs: qa/checker-backtest-v1.0/README.md. In short: the old reviewer brief went against his effects call 6 times out of 8 and never spotted the trap. The new Eye got it 8 out of 8, spotted the trap 2 times out of 4, and put Echo 1st, 1st, 3rd and 3rd of eight without being told. Better aimed, **not trusted yet**: it can take a hotter moment for a better build, so every comparison now needs three fights.
