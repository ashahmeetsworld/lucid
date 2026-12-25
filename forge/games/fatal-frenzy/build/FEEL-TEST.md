# Fatal Frenzy · the feel test · v1.1 (25 Dec 2026)
The METHOD lives in the store: forge/studio/FEEL-TEST.md (marks 0-3, how a run works, the honest line). Read it first. This file holds only what is Fatal Frenzy's own: its wanted feelings, how the shared unwanted ones show up in a fight, its players and its stages.
Ask (Ashah, 25 Dec 2026): do a feel test, say exactly what it covers, keep it in the store so every window sees it.
Status: approved by him 25 Dec 2026 12:09pm ("Run it"). First run = baseline on toy 0.2.11: qa/feel-test-0.2.11/report-v1.0.md. Scripts: toy/v0.2/tests/feel.js (groups), feel-newcomer.js (real keys), feel-shots.js (stills).

## Wanted: ADRENALINE, in eight feelings
The eight are his own list (vision v1.1, section 02). The signs are drafts.
| Feeling | Where it belongs | Signs we log |
|---|---|---|
| EXCITEMENT | whole match, climbing | time to first hit; hits and big moments per 10 s rise from start to end |
| TENSION | low health, the edge, last life | close health bars late on; edge saves; time spent one hit from out |
| SURPRISE | any time | third-party interrupts; a leader dropped; two moves meeting in a way not seen earlier in the match |
| SATISFACTION | every hit, most on heavies and finishers | press answered at once; light, heavy and finisher look clearly different in weight; combo ends on a bigger beat |
| COMPETITIVE OBSESSION | after a loss | the loss has a readable reason; better play gets a clearly better result; short path to a rematch |
| SOCIAL ENERGY | 3-4 players | everyone in the action; time a knocked-out player spends only watching; revenge hits |
| UNPREDICTABILITY | across matches | lead changes; different winners and different endings from the same cast. From player choices, never arbitrary |
| SPECTACLE | frenzy, x-ray, finisher | a still from the moment is recognisably this game, and you can still tell who hit whom |
STATE CHANGE (from the store) is checked at three turns: frenzy popping, a fighter breaking, the finisher.

## Unwanted: the store's four, as they look in a fight (target 0; 2+ is fixed before polish)
- BOREDOM: a flat stretch of 20+ s with no frenzy, broken guard, finisher or life lost (tests/turns.js; v1.1, from his "goes nowhere"; the 20 is a guess until he marks it); 5+ s with no contact or threat; the same move over and over; matches that end the same way.
- CONFUSION: can't find your fighter in a still within a second; can't say what hit you; can't tell what wins the match.
- FRUSTRATION: long stretches with no control (stuck in a string); presses that do nothing; deaths with no visible cause; bots that never miss.
- DRIFT: the fight comes apart: fighters on opposite sides, chasing or running, nobody engaging for 8+ s.
The second counts are starting guesses. Adjust them against his own play notes.

## Players
| Player | Plays like | Tests |
|---|---|---|
| Newcomer | first time, reads the screen, arrows and Space only, starts at the title | confusion, first five minutes |
| Village child | never seen a game, can't read it, every word hidden, pokes and repeats what answers (feel-child.js) | whether the game explains itself: who am I, what can I do, what just happened |
| Masher | Space nonstop, odd heavy | satisfaction on easy; whether mashing gets stale or wins too much |
| Competitor | spaces, blocks, punishes, runs routes, hard bots | depth, tension, obsession |
| Edge player | lives at the sides, knocks people off, recovers late | tension, cheap deaths, drift |
| Experimenter (the store's wanderer) | every button, every fighter | boredom, whether each fighter gives its own satisfaction |
| Feeler | watches the big moments | spectacle, whether the turns land, a clip with no logo |
| Couch group | four different players at once | social energy, surprise, readability in full chaos |
The store's story follower joins when the campaign exists.

## Stages (each marked)
1 title to first control · 2 fighter select · 3 first 30 s · 4 the middle · 5 frenzy · 6 broken and finisher · 7 knocked out or losing · 8 results to rematch

## The run (lean, his 13 Dec: "dont do too many playtests")
18 matches: newcomer 1 (from the title, tutorial included) · masher 2 and competitor 2 and edge player 2 (Assassin, Rushdown) · experimenter 7 (one per basic-kit fighter) · feeler 1 · couch group 3 (four-way).
- Newcomer runs on real key presses in real time from the title. The rest run as scripted players frame by frame, with stills of the big moments looked at.
- Every mark carries its evidence (number, still) and is tagged measured or guess.
- Output: a stage × feeling board, one honest line per player, the arc of the match, the three fixes that matter most.
- First run = the baseline. Same 18 again after each round of the build.

## Limits, said out loud
- Claude can't feel controller latency, laughter in a room or the wish for one more go. Those need his hands or his mates; marks there are guesses.
- Sound is not marked until his picks are in the build.
- Toy 0.2.11 predates his 18 Dec rules (longer rounds, falls only below, no scaling knockback, frenzy from being hit). Marks caused by the old rules are labelled so, not reported as new problems.
- Locks stand: the x-ray stays as it is. It is never marked down for how often it shows.
