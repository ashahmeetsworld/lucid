# Lucid Studio Book · the build crew · v1.0 (25 Dec 2026, Fatal Frenzy, from Scape's record)
How a Lucid game uses agents to build, judge and quality check. Every game reads it. Paste-ready briefs: `team/BRIEFS.md`. Job card and gates: `QUALITY-GATES.md`. Play tests: `FEEL-TEST.md`.
His ask (Ashah, 25 Dec 2026): "we need to build that kind of workforce for our build ... this information should remain in the shared storage for all windows to see into ... AMW OS always have an overview of it".

## 1 · The one idea
**A checker's job is to say what Ashah will feel before he plays. So check the checkers against what he has already said.** A checker that gets his past calls wrong has no vote.
Why, in numbers:
- Scape, two boards of ten pictures: the reviewer was off by 1.6 points on average and did not rank them the way he did (link about -0.2, where 1 is perfect and 0 is none). Later, judged beside pictures he had already marked, some places came within about 1 point; fights and plain day scenes stayed 2 or more out.
- Fatal Frenzy, 25 Dec: a "polish and readability" reviewer, shown two builds blind, chose the one he had rejected 6 times out of 8. Judges briefed with his own words got 8 out of 8, but still called the same build filmed twice "different" half the time. Small test, one kind of call: `games/fatal-frenzy/qa/checker-backtest-v1.0/README.md`.

## 2 · Who is on the crew
| Role | Does | Never |
|---|---|---|
| **Lead** (the thread he talks to) | Job card, order of work, joins the pieces, ships, reports | Marks its own work |
| **Maker** (one per truly separate piece) | Builds one piece from his pictures and words | Touches another piece, judges |
| **Players** (scripts and real keys, one per kind of player) | Numbers: bored, stuck, lost, unfair, too slow. Also play it WRONG on purpose | Overrule taste |
| **Eye** (two fresh judges, blind, old against new) | Says which one he would pick and why | Sees version numbers, or what the maker was trying to do |
| **Reader** (fresh) | Is each character, place or episode still itself with its name hidden? | Accepts an explanation in place of the thing on screen |
| **Breaker** | Bugs S1 to S4, old saves, odd routes, one unbroken run | Fixes things |
| **Keeper** | His locks, stale sources, everything a change touches, lessons into the store | Invents a rule |

Small job: lead, maker, one checker. Bring in the rest by job type (section 4). More agents is not better: each one costs usage and loses detail in the handover.

## 3 · How a piece moves
1. **Card.** His words, his pictures, the locks, what he should feel, and a written guess of the marks he will give (potential and execution).
2. **Make.** 12-minute steps, saved each time.
3. **Players and Breaker.** Cheap and fast, so they go first. Broken goes straight back.
4. **Eye and Reader.** Blind. Only work that passed step 3.
5. **Fix, then judge again.** Scape often fixed after the last score and never re-scored, so its last numbers were about a build that no longer existed. Max 3 rounds. The same failure twice means change the approach.
6. **He plays.** His marks go beside the guess.
7. **Learn the same day.** Each miss gets a cause and one changed check, then the changed check is run on the old build to prove it now catches it.

**When checkers disagree:** his newest words > his locks > the Eye and Reader > the numbers. Numbers can stop a build that is broken, unfair or empty. They can never turn down something he loves.

**With QUALITY-GATES.md:** the gates still run every job, and its End reviewer still sees the card. The Eye is an extra judge who must not. Where they differ, the lower answer holds, and in both he is the last gate. Steps: 12 minutes of work inside a piece, a saved checkpoint at least every 20.

## 4 · Who checks what
| Job | Players | Breaker | Eye | Reader | Keeper |
|---|---|---|---|---|---|
| Look, effects, menu | | quick | yes | if it carries identity | yes |
| Fighter, enemy, boss | yes | yes | yes | yes | yes |
| Rules, balance, bots | yes | yes | yes: a rule can shrink a look nobody touched | | yes |
| Place or story beat | yes | yes | yes | yes | yes |
| Bug fix | the broken path only | yes | | | locks only |

Pictures can be judged from frames. **Play can't.** Scape's reviewer put the choir fight above the bell from stills; he played both and said the opposite. For a fight, judge what the player does each second.

## 5 · Testing the checkers (known answers)
Keep a list of his past calls that can be replayed: two builds, or two pictures, and which one he chose. Each game keeps its own in `forge/games/<game>/build/ANCHORS.md`.
- Mix old pairs into what a judge sees, without saying so, plus one trap: the same build twice. It must get the old ones right and call the trap "no real difference". Few old pairs yet? Use what there is and say so beside the verdict.
- One film is luck. Compare builds over three different fights or scenes, everything that gives the version away hidden. A verdict needs the same winner in all three.
- Write its brief from his words. Then test it on calls that are NOT quoted in the brief. Passing on the call the brief quotes only proves it can read.
- Keep the hit rate: his notes our checks raised first / all his notes. That is the crew's own score.
- **Earning trust:** until two boards in a row are within 1 point of his marks and in his order, nothing counts as passed until he has played it.

## 6 · Roll call (the A·M·W OS overview; each game keeps its own row current)
| Game | Crew file | Checkers against his calls | Trusted to pass work alone? | Next |
|---|---|---|---|---|
| Scape | games/scape/build/READINESS-4am.md + CALIBRATION.md | Some places about 1 point off. Fights, rooms and plain day scenes 2 or more (choir, frozen Ranger room) | No | Known-answer pairs for fights |
| Fatal Frenzy | games/fatal-frenzy/build/TEAM.md + ANCHORS.md | His 25 Dec play notes: 0 of 9 raised on the build he played. New Eye: 10 of 10 pairs on one kind of call, 2 of 4 traps | No | First clip board for him to mark |

**A·M·W OS:** read this table for the overview. To feed a game, use "Open requests" in forge/SYNC.md; every game reads it at the start of a session.
**Games:** a lesson goes into TRANSFER.md the day it is learned. A change to how the crew works goes here, with a CHANGELOG line.

## 7 · Not written down anywhere yet (Scape, please fill in)
How many agents a round used and on which model · the reviewer's exact brief, word for word · usage and time per round · how two lanes agree who owns a file. What is known: separate build threads, 12-minute steps, one separate reviewer, up to 3 rounds, and a shipping script that refuses a build that lost something.
