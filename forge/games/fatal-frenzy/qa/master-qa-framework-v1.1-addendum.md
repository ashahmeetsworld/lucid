# Master QA framework · v1.1 addendum (25 Dec 2026)
Read with qa/master-qa-framework-v1.0.md (his framework, names stripped). This addendum brings it in line with his later locks. It changes how some questions are read; it does not rewrite his questions.

## 1 · His 18 Dec rules change these questions
| Q | Read it now as |
|---|---|
| 7 (knockback proportional to damage) | Knockback is proportional to the attack and the victim's state (broken = x2.5), NOT to accumulated damage (his 18 Dec: no "the more u hit them the more they fly off"). |
| 19 (edge-guard, intercept recovery) | Only the abyss below kills; the sides and top are walls. Edge play = sending someone down past the lip and stopping them climbing back (mantle, jumps, up special). |
| 57 (bots aware of edges) | Also: bots recover with every jump, mantle at the lip, and don't fight with their back to the abyss. |
| 65 (damage %, starbursts) | Damage numbers show damage dealt; they never imply launch distance any more. |
| Standard conditions "3 min, 3 lives" | 5:00 clock, 3 lives; a four-way should last 3-5 min (his 18 Dec). |
Also new: getting hit fills your frenzy (more in a pile-up). Any frenzy question checks both directions.

## 2 · The six ideals (his 18 Dec ask: "incorporate the six ideals as a part of our quality assessments and how we brief and build")
Text twin: forge/house/science/six-ideals-v2.0.md. Every report ends with a six-ideals score out of 10, each naming the science it leans on:
| Ideal | What we check in a fight | Science named in the text |
|---|---|---|
| I · Style, allure, sex appeal | does a still pull you closer before you read a word | wanting vs liking |
| II · Immersive, experiential, sensory | do sight, sound and hands agree on every hit | multisensory binding |
| III · Hypnotic, infectious, state-inducing | does the match pull you into flow and "one more go" | flow, variable reward |
| IV · Meaning, depth, rich subtext | does each fighter's kit say who they are; does the world show through the arena | |
| V · Imaginative, soulful | is there something here no other fighter has | |
| VI · Elegance through essence | could anything be removed; one grammar for all nine | |
(Where a row's science cell is empty, the scorer names it from the text twin at scoring time.)

## 3 · The vision lens (cult classic vision v1.1)
Every report also checks the three dangers: spectacle never hurts readability; mashing is never optimal at any level; content never substitutes for quality. And the five-minute test: an incredible time in the first five minutes, then five hours of getting better.

## 4 · Balance numbers (new, 25 Dec)
tests/rr.js round robin (all nine, both sides, Hard and Normal): no fighter outside 35-65% is the target; outside 30-70% fails. Bucket triangle Hunters > Twisters > Holders > Hunters is checked on Hard. tests/mash.js: a masher must not beat Hard bots (open: fails on 0.2.15, see BUILD-LOG).
