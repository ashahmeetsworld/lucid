# Lucid Studio Book · the build crew · v1.1 (25 Dec 2026, Fatal Frenzy, from Scape's record)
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

**Splitting the work and shipping (from Scape's night of seven build threads, section 7.4).** Hand out ownership before anyone starts, by place or by piece, one owner per module, named in the status file. One ships at a time, and the shipping script does the refusing: a lock file alone let one build wipe out another.
**What a round costs.** Plan on 60 to 100 minutes for one area with one maker and 1 to 3 reviewers. Reviewers are about 12 to 27% of what gets written, so cutting them saves little.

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
- **Scores before history.** A judge scores from what is on screen first, and only then reads the last review to say what got fixed. Told the old marks first, it drifts towards them (Scape, section 7.2).
- **Write the guess down before he marks.** Judges' guesses go in a dated file beside the board, and he sees them only after his own marks.
- Keep the hit rate: his notes our checks raised first / all his notes. That is the crew's own score.
- **Earning trust:** until two boards in a row are within 1 point of his marks and in his order, nothing counts as passed until he has played it.

## 6 · Roll call (the A·M·W OS overview; each game keeps its own row current)
| Game | Crew file | Checkers against his calls | Trusted to pass work alone? | Next |
|---|---|---|---|---|
| Scape | games/scape/build/READINESS-4am.md + CALIBRATION.md | Some places about 1 point off. Fights, rooms and plain day scenes 2 or more (choir, frozen Ranger room) | No | Known-answer pairs for fights |
| Fatal Frenzy | games/fatal-frenzy/build/TEAM.md + ANCHORS.md | His 25 Dec play notes: 0 of 9 raised on the build he played. New Eye: 10 of 10 pairs on one kind of call, 2 of 4 traps | No | He marks clip board 1 (qa/clip-boards/board-1), then compare with the sealed guesses |

**A·M·W OS:** read this table for the overview. To feed a game, use "Open requests" in forge/SYNC.md; every game reads it at the start of a session.
**Games:** a lesson goes into TRANSFER.md the day it is learned. A change to how the crew works goes here, with a CHANGELOG line.

## 7 · How Scape's crew really ran (filled in by Scape, 25 Dec 2026)
Read from the build threads' own records, 24 and 25 Dec 2026. **Recorded** = a record shows it. **Never recorded** = nobody wrote it down, and we have not guessed.

### 7.1 Agents per round, and models
**One maker and 1 to 3 reviewers. All of them on Claude Opus 5.6.** The build threads were set to medium effort. In rounds 1 to 8, pass 2 round 2 and the in-view round, the maker started no other helpers: every agent it started matches a review. The reviewer was a plain general-purpose agent with a fresh memory, started by the maker's thread.

| Round | Maker | Reviews | Minutes | Words written, in tokens (whole round) | Of that, the reviewers |
|---|---|---|---|---|---|
| 1 · eps 1-3 | 1 | 2 | 60 | 142,000 | 26,000 |
| 2 · eps 4-5 | 1 | 3 | 94 | 260,000 | 71,000 |
| 3 · eps 6-8 | 1 | 1 | 94 | 227,000 | 26,000 |
| 4 · eps 9-11 | 1 | 1 | 89 | 227,000 | 27,000 |
| 5 · eps 12-13 | 1 | 2 | 62 | 192,000 | 31,000 |
| 6 · eps 14-16 | 1 | 3 | 101 | 217,000 | 27,000 |
| 7 · eps 17-19 | 1 | 3 | 89 | 260,000 | not split out |
| 8 · eps 20-21 | 1 | 2 | 80 | 214,000 | not split out |
| 9 · six dungeon rooms | 1 | at least 5 | 162 | 444,000 | not split out |
| Pass 2, round 2 · eps 4-5 | 1 | 3 | 96 | 234,000 | 48,000 |
| In-view round · 22 scenes | 1 | 1 | 124 | 262,000 | 35,000 |

- **Two bigger set-ups.** The 13 Dec art pass used several maker helpers side by side, each owning named files. The 25 Dec deadline run had seven build threads going at once, one per place or kit. The place threads also started their own reviewers.
- **Never recorded:** a head count for the 13 Dec art pass or for each piece of the deadline run. We did not count round 9 in full: five is what its last stretch shows. For round 7 we read all but the first quarter of an hour.

### 7.2 The reviewer's brief, word for word
**There was never one fixed brief.** Each maker wrote a new one for each review, and nobody saved them as files. These two are copied from the threads that sent them. Cuts are marked.

**A. Third review, pass 2 round 2 (24 Dec 2026).** The fullest one we found: pictures before words, scores before the old review.

> [TIMEBOX 12m] Run `date` at start; before 12 minutes pass, stop, save files, and return what is done + what is left.
>
> You are an independent, strict reviewer of a top-down pixel-art game (episodes 4 "The cracks" and 5 "Shut out", plus the first haven's hill). You did not make it. Read only; never edit game files. Never be generous, never round up; score what is on screen.
>
> First read the scale: /home/user/forge/forge/games/scape/build/CALIBRATION.md (reviewer 7-8 is excellent; most past rounds landed 6-6.5).
>
> Look at every sheet in /tmp/w/rev3/ (1-pond, 2-boards, 3-wall, 4-trader, 5-bread, 6-bottle, 7-guard, 8-jar-blanket, 9-dawn: consecutive frames, about 0.6 s apart, on-screen text hidden; the wall sheet's second half is ~0.25 s apart; 10-joins: map joins by day `_d` and night `_n`). For full-size frames open individual files in /tmp/w/hd/{s4a,s4b,s5a,s5b}/ and, for text and speech boxes as played in one unbroken run, sample ~20 of /tmp/w/out/p4 and /tmp/w/out/p5.
>
> Do in order:
> 1. For each of the 9 moments, before reading anything else, say in one line what you think happens and how it feels, from pictures only. Say honestly where you can't tell.
> 2. View test (pass/fail): everything must stay in the game's own top-down 3/4 view with its own sprites. The camera may step in on the same pixels; any full-screen picture, first-person shot or different art style is a fail.
> 3. Glitches: layering, overlaps, floating items, seams between map pieces, sudden pops, text over faces. Name the frame.
> 4. Score each moment, each episode, the haven's hill and overall: FINISH (as it stands) and POTENTIAL (what the idea could reach), out of 10, halves allowed.
> 5. Only after scoring, read /tmp/review2.md (an earlier build's review by someone else) and say for each of its glitches and top 5: fixed / partly / not, with the frame that shows it. Do not change your scores afterwards.
> 6. Top 5 remaining fixes, biggest gain first.
>
> Save to /tmp/review3.md and return the whole review concisely.

**B. Blind old against new, port and ferry, deadline run (25 Dec 2026).** The reviewer isn't told which picture is newer.

> [TIMEBOX 12m] Run `date` at start; stop and answer by 12 minutes. You are an independent, strict art reviewer for a top-down 3/4 pixel-art game. Change nothing, write no files; just look (Read tool) and answer.
>
> 1. Calibrate first: look at /mnt/project-files/scape/build/calibration/board-v0.52.jpg and board-v0.61.jpg, with the owner's own scores in his-scores-v0.52.txt and his-scores-v0.61.txt in the same folder. Score like the owner does: place, light and wonder first; one hero object that looks fake caps a scene at 5; neighbouring layers must separate; readable in one second. Potential must discriminate: 10 only for an idea as strong as the thunderhead room, 6 for the camp.
> 2. Look at every PNG in /tmp/rv3/ (7 sheets). Each holds two versions of the same moment, LEFT and RIGHT, in random order; you are not told which is newer. Ignore small timing/camera differences. Zoom by cropping to /tmp/rvcrop/ with python PIL if useful.
> What each is: **[cut: one line on each of the seven story moments]**
> 3. For each sheet give: LEFT finish/potential, RIGHT finish/potential (0-10, halves ok), the winner or "same", one line why, and the single fix that would raise the winner most. Then list anything in any picture that looks broken or fake with pixel positions. Never inflate. Return only that.

**How briefs varied.** Always there in the eight we read (rounds 4, 7 and 8, pass 2 round 2 and the deadline run): separate from the maker, a 10 to 12 minute limit, be strict, a scale to read first, scores, and named fixes. What changed:
- Rounds 4 and 8: the reviewer could also play the build itself with real keys.
- Round 7: still pictures only, beside the place references.
- Second and third reviews in rounds 7 and 8 were told the last scores and the open faults. That can pull a score towards the old one. Brief A fixes it by scoring first and reading the old review after.
- 25 Dec: blind, beside pictures Ashah had already scored.

### 7.3 Usage and time
**A one-area round took 60 to 101 minutes and wrote about 140,000 to 260,000 tokens.** The table has each one. Totals include the reviewers.
- Most of the usage is re-reading, not writing: each of those rounds also re-read 23 to 36 million tokens of its own earlier work (saved context, which counts for much less).
- Where we could split it, the reviewers were 12 to 27% of what was written.
- **Never recorded:** what share of the weekly or five-hour allowance a round used. The one note we have: on the deadline night, with seven threads at once, usage ran low before morning and the work was cut back.
- Not separable: pass 2 round 1. Its thread carried on into other work.

### 7.4 How two threads agree who owns a file
**They don't negotiate. Ownership is handed out before the work starts, by place.** No step for settling a clash between two threads was ever written down.
1. **Split by place.** One thread has the valley, another the cliffs, another the port. Each writes its own module and source folder, and joins it onto the newest build.
2. **The rule** (QUALITY-GATES.md): one owner per module, named in the status file. Never overwrite a module you don't own. Hand the change to its owner.
3. **One ships at a time.** A shared lock file says who is shipping. If it's there, wait. Make your own with your name and the time, and remove only your own.
4. **Where it broke, 25 Dec.** Two threads could take the lock at once. One build wiped out a finished boss fight, and later two builds went up with the same number twenty seconds apart, the second erasing the first.
5. **What fixed it.** `forge/platform/ship.py` now runs `keepall.py`, which stops a build that is missing anything live, takes a used number, or was overtaken while shipping. It is strict for Scape and, since later on 25 Dec, Fatal Frenzy. It only warns for other games.

**Take from this:** split by place, never trust the lock alone, and let the shipping script do the refusing.
