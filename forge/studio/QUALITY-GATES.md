# Lucid Studio Book · QUALITY GATES · v1.5 (25 Dec 2026; v1.4 18 Dec 2026)

Every build, fix, art round or ship in every Lucid game runs through three gates: **Start · Middle · End**. Scape wrote it; Fatal Frenzy and every new game use it as is, swapping in their own refs, vision and locks.

His words (13 Dec 2026, Scape): "things should start right just as much as they end right." "Design urself a way to stop fucking up and being more efficient with my usage to get the actual desired result I expect and ask for." The goal is the game's vision (Scape: `forge/games/scape/vision/cult-classic-vision-v1.0.md` + `Cult Classic Guide v1.0.pdf`; bar: "the player should leave feeling like they've lived a little life").

It's built on the nine ways we miss (section 0), not on single bugs, so it also catches kinds of miss we haven't hit yet. It learns: every new miss changes a check the same day (section 7). And it looks ahead: the risks in the next jobs are pre-empted before they start (section 8).

Most failures are decided before the first line is built. So the Start gate is the heaviest, the Middle is short and cheap, and the End only confirms.

---

## 0 · THE NINE WAYS WE MISS · the gates are built on these, not on single bugs

Every miss so far (13 Dec and the whole ledger since 29 Nov) is one of these nine. Each class has a question asked at the start and a check that runs on every job. If a new problem doesn't fit cleanly, don't force it: it's a new class (section 7).

| # | How we miss | Ask at the start | Check that stops it |
|---|---|---|---|
| 1 | **Built from memory, not his sources** (art without pins, an invented key, invented story detail) | Where does each choice come from: his words, his pins, the vision? | Card line 2 · pin filenames pasted · "his words / draft / open" marks |
| 2 | **Checked the wrong thing, or kindly** (story-only scores, the maker checking itself) | Who checks it, against what, from the player's side? | Card check · blind end reviewer · caps · every question set that applies |
| 3 | **Didn't follow the ripple** (old jump menu, retired neighbour still talking, old saves, walls next to new art) | What else shows, uses or depends on this? | Ripple map · card line 4 · ripple proof at the end |
| 4 | **Tested by shortcut, not as a player** (flags, dev knowledge, local not live, one fast machine) | How will HE first meet this, on his PC, from his save? | Play it like him · clarity check · played on live · speed and sound checked on the live build |
| 5 | **Broke what worked** (locked dam fight, a "fixed" note back again) | What's locked or already fixed that this could touch, even through shared code? | Card lines 1 and 3 · before-numbers · locks check · old notes re-played |
| 6 | **Works but feels wrong** (day 3 drags and confuses, a fight without punch, a dense page) | What should he FEEL, and how will we know? | Done-lines say the feeling · question sets · "would a first-time player smile, get lost, or get bored here?" |
| 7 | **Lost his words or our work** (notes missed in the project chat, a later note ignored, a restart redone silently) | Have I read every place he wrote? Is the work checkpointed? | Card line 1 (all notes, all places) · 20-minute checkpoints · tell him at once if work is lost |
| 8 | **Spent his time and usage badly** (he waited behind long steps, extra pages, loops, asking twice) | What's the smallest round that gets him playing? | Card line 7 · usage rules · stop rules · his pick is the go |
| 9 | **Decided his call for him** (a story detail invented, a cut made quietly, a design call he should have made) | Does this change the vision, story, a character, a mechanic's feel, the tone, the scope or anything public? | Card line 1 "His calls" · one sharp question with 2-3 options and a pick, before building that part; build the rest meanwhile. Internal calls he's handed over (layouts, water, roads) stay ours |

---

## 1 · START GATE · nothing is built until the job card is filled

Write the job card at the top of the brief (thread or helper). If a line can't be filled, the job isn't ready: find it in his notes, the ledger or memory first. Ask him only if it's truly his call.

```
JOB CARD · <game> <version> · <one-line job>
1. His ask:      his exact words + date + where. Plus every LATER note on the same topic (the later note wins).
   Open notes:   every note he has made on this stretch that he hasn't confirmed fixed by playing it,
                 quoted in his words (ledger + misses log + notes files + threads + project chat).
                 Each one is re-played and passes before the ship.
   His calls:    anything in this job that is his to decide (class 9). Ask before building that part.
2. Sources:      the pin files that match THIS place/scene (Scape: /mnt/project-files/scape/art/refs-all/,
                 big-picture board in forge/games/scape/art/; can't find the folder is not "no pins") ·
                 his notes/ledger rows · vision lines that apply · the approved bars.
                 ANY job that adds or changes pixels is also an art job, whatever its type (a story
                 episode that makes a new place IS an art job). Paste each pin's filename + one line on
                 what you took from it. No matching pins = stop and say so; don't build from memory.
3. Locks touched: nearby places AND anything that uses the same code (fight, prompts, layering,
                 followers), e.g. the dam fight, eps 1-3, house interior. BEFORE capture from the version
                 he approved: a frame strip plus the numbers (hit-stop, shake, timings, enemy count).
4. Ripple list:  everything this change touches (use the ripple map below). Each gets updated in the same ship.
5. Done means:   2-4 things he would see or do when he plays it. Concrete and checkable,
                 e.g. "a first-time player finds the bucket in under a minute with no guide".
                 Plus the 2-3 vision questions that matter most here (section 3).
5b. Science:    the essence of this job in one line · one line per ideal (how allure, immersion, state,
                 meaning, imaginative and soulful, elegance through essence apply HERE) · the cult classic
                 topics it leans on. All from `forge/house/science-library.md`. Stuck later = its symptom
                 table, then the topic's page; fix the cause the science names.
6. Checks:       EVERY question set that applies (section 3; a story episode that adds a place and a quest
                 = story + art + quest + menus) and how it will be played (path from the title screen).
7. Budget:      smallest round that reaches "done" · max rounds (3) · model + effort ·
                 helpers: how many and why (only if they save wall time) · what ships first for him to play ·
                 speed target if the job adds load (big scenes, effects, many sprites).
8. Pre-mortem:   for only the classes in section 0 that could plausibly hit THIS job, one line each: how it
                 would happen here and which check stops it. No check for it = add one to this card now.
```

### Ripple map (Scape; each game keeps its own)
A change to the story, map, quests or a beat ripples to: the **jump-to-beat menu** and its saves · the **save slots** (kslot.js weld rule) · old saves loading (drop him at the start of a reworked beat, items kept) · the **story booklet as a step-by-step walkthrough** · the **progress page** and **mini tracker** · the **reset ledger** row · `forge/status/scape.md` · the platform ship (`forge/platform/ship.py`) · the bot tests for that stretch.
A change to art ripples to: the neighbouring places (walls, edges, roads must match the new standard) · layering/depth around it · the side-by-side sheet for the reviewer.
A retired or moved character ripples to: every talk spot, quest hook and prompt of theirs removed (search the code for them).
Jump menu = the current beat list, count matched, each entry played to the right beat.
Scape's locks (his words in memory and the ledger): eps 1-3 · the dam fight and the night danger after it · the house interior · the first haven · the keycap prompt · the round-one ground. Add each new lock here the day he makes it.
A change to save data, key bindings or shared engine code ripples to: saves from the last 3 shipped versions still load · no key does two jobs · every module that uses it.
Working alongside other threads: pull forge before starting and before every checkpoint. One owner per module (named in the status file); never overwrite a module you don't own, hand the change to its owner.
Rule: if you changed it, you own everything it touches. Don't wait to be asked.

**Card check (two minutes, before building):** a fresh reviewer, or the lead for a helper's card, reads the card against his notes and the ripple map and names anything missing. A maker never passes its own card.

---

## 2 · MIDDLE · short steps, each checked the moment it lands

**Step size:** one place, one episode, one quest chain or one fix per step. About 20 minutes of work, then a checkpoint commit to forge. Long builds and bot runs run in the background so he gets answers within minutes. Read his thread (`read_thread`) between every step; if he's talking, stop and talk.

**Fix lane (a quick fix, a menu, a save bug):** card lines 1, 3, 4, 5 and a pre-mortem on misses 3, 4 and 5 only, no card reviewer. Pass = his note re-played on his path, locks unchanged, ripple list ticked, done-lines met, played on live. No 9/10 vision score.

**Which checks run:** a step that only changes code or data runs 1, 2 and 7. Steps 3-6 run whenever the step touches what the player sees or plays, a quest, or a lock.

**Every step, in this order (cheap checks before expensive ones):**
1. **Diff check:** did anything outside the job card change? Anything locked? Did anyone else change these files since I started (pull first)? If yes, revert or merge it properly.
2. **Side by side:** render the step next to its matching pins and the approved bar (art), or next to the done-line (everything else).
3. **Play it like him:** on the built file the platform will ship. Mid-build, the jump-menu save for that beat is fine; New Game from the title screen and his real save are required at the End. Real key presses. No teleports, no flag-setting, no dev shortcuts. Walk it as a first-time player.
4. **Clarity check** at every quest step: is there a line telling me what to do next? Is the target visible on screen, not under a canopy or behind a wall? Can I reach it? Is the RIGHT prompt the one that shows, with no other prompt on top? Is there anyone or anything invisible I can talk to? If any answer is no, it fails.
5. **Glitch, speed and sound check:** frame rate in the busiest spot meets the target on the card (Scape: smooth 60 on his PC; measure, don't guess) · no sound clips, stacks or drowns speech; new sounds match the mix (measure with the ear) · cutscenes and timed beats played at real speed · sprite order (walking on top of trees, behind things they should be in front of), overlaps, followers jittering or stuck, things inside walls, seams where the art standard changes, text cut off.
6. **Locks check:** play the BEFORE capture and the new build side by side for every lock on card line 3 (nearby or sharing code); compare the numbers too. Any difference = revert, unless he asked for it.
7. **Quick score** with every question set on card line 6 (section 3). Write it down with one line on what's missing.

**Stop rules (no perfectionism loops, no half-done loops):**
- Max 3 rounds on one thing. A round must lift the score by 0.5 or more (10-point scale).
- The same failure twice in a row = the approach is wrong. Change the approach (new refs, different method, ask him one sharp question), don't try a third time the same way.
- After 3 rounds below the bar: stop and tell him what's stuck, with the screenshot and the score. Don't ship it as passed.

---

## 3 · QUESTION SETS · ask only the ones that fit the job

Don't run all ~100 questions every time. Pick by job type. Always add the 2-3 vision questions named on the job card.

| Job type | Questions | Source |
|---|---|---|
| **Art** (place, prop, creature, character) | The 6-line scorecard (detail, craft, cohesion, depth, charm, commercial feel) against the matching pins and the first haven / house interior bars · the glitch check · vision 2, 7, 10 | `forge/games/scape/qa/art-qa-pipeline-v0.1.md` |
| **Story / episode** | The episode filter (feeling + lesson + image, a standalone fable within the arc) · reveal order: nothing named or hinted before its beat, no dialogue shown to him · the narrative checker's relevant dimensions (not all ten) · the world memory test · vision 3, 5, 8 | `forge/games/scape/qa/narrative-qa-v0.1.md` |
| **Quest / gameplay / fight** | The clarity check (Middle step 4) on every step · does it feel good to play, not just work? · the fight's punch compared with the version he approved · vision 6, 9 | this file |
| **Public text** (deck, store page, dev log, title text) | The brand rules in forge/SYNC.md: no person names, never name his reference games or films, Australian spelling, house style · slideshow rules for slides | `forge/SYNC.md`, `slideshow-rules.md` |
| **Menus, saves, UI** | Round trip: save, reload, update the build, Continue · every jump entry lands at the right beat with the right party and items · old saves still load | this file |
| **Fix** | Reproduce it from **his original note's words**, on HIS path (his save, his steps) · fixed on that path · the steps around it still work · nothing locked changed. "Fixed" means passed against his words, not against the bug as we understood it | Playbook: never ship an untested fix |

Scale: everything is scored out of 10. The art scorecard's 1-5 lines count x2 (so its 4+ pass = 8+).

Vision questions (Cult Classic Vision section 10): 1 identity · 2 alive and believable · 3 meaningful experience · 4 land, mind and dream · 5 emotional journey · 6 rewards curiosity · 7 memorable · 8 warmth, whimsy, depth · 9 better without added complexity · 10 only in Scape.

---

## 4 · END GATE · confirm, then show him

1. **Separate reviewer.** A fresh agent that didn't make it. It gets the job card, the matching pins, the vision, the BEFORE clips and the build. It scores the **whole experience** for every job type the card names, never story-only or art-only when both changed. It plays every quest from the title screen **without reading the code or the walkthrough**: getting lost once fails it. It also checks the card against his notes for anything missed.
1b. **Six ideals, with the science.** The reviewer also scores each of the six ideals 1-10, every score with a one-line reason naming its science (`forge/house/science-library.md`), and checks the cult classic topics on the card. It also gives the **lasting treasures** mark (`forge/house/hard-rules-card.md`, Before you start): nothing unneeded, nothing missed, never "good enough", with the one thing that would lift it. It sits beside the cult classic mark, never in place of it (his 24 Dec 2026: "its the same when we use tnhe cult classic standard to mark fatal frenzy and scape against"). Under 8 = the fix names the topic it comes from. When a principle changes a call, the message to him says why in one line, with its science (his 17 Dec 2026 ask: he wants to learn it by seeing it used).
2. **Honest scale.** 9 = 90% of the way to the finished game in the vision, not "good for a demo". Anchors: the first haven and the house interior are the bar for art; for play, a first-time player who never gets lost. The reviewer lists the top 3 gaps between the build and a 10. **A failed clarity, lock or ripple check caps the score at 6.** Under 9 = more work, not a ship (build jobs; the fix lane passes on its own checks). If he asked to play what exists, ship it labelled with its honest score and what's missing.
3. **Ripple list ticked,** each line with proof (menu screenshot against the current beat list, save round trip, walkthrough page updated, ledger row, tracker, status line).
4. **Played on the live URL after the ship,** version string checked, from New Game AND from his real save. Every open note from the card re-played there. A fail on live = roll back to the last version that passed, then tell him.
5. **Done-lines met,** each with proof.
6. **Show him:** one short message. Version, what changed, a clip or screenshot of it (next to the pin for art), the score, and what he should do (New Game, Continue, jump to a beat).

---

## 5 · USAGE RULES · his usage is the budget

- **Fill the job card before spending anything.** Five minutes of reading his notes and pins beats an hour of building the wrong thing.
- **Helpers only with a full job card.** Every helper brief carries the pins, notes, locks, ripple list and done-lines. No card, no helper. Fan out only when parts are truly separate and it saves wall time. **Helper output goes through Middle steps 1-6 before it's merged.**
- **Cheap checks first.** Diff, screenshot and side-by-side before a long bot run. Bot runs only for the stretch that changed, then one full run before the ship.
- **Small rounds that land.** One place or one episode at a time, shipped when it passes, so he plays while the next one builds. Ship first what he needs to keep playing (what blocks him).
- **Quick fixes go to a side thread** while the main build runs. Never make him wait behind a long step. Side-thread fixes are merged into the main build's base, and their tests re-run at its next ship.
- **Model and effort:** flagship + high effort for design calls, art direction and hard bugs; faster model and lower effort for tidy-up, menu lists, file moves and repeat runs.
- **Stop when it's done.** Once the done-lines and the bar are met, ship. Don't polish further on his usage.
- **No surprise extras.** No new pages, files or versions he didn't ask for, unless the ripple list needs them.

---

## 6 · OWN THE NEXT STEP

Before you say "done", ask: what will he hit next? A menu that's now out of date, a save that won't load, a walkthrough page that's wrong, a neighbouring place that now looks worse. Fix it in the same ship, or say in one line that it's next. He should never be the one who finds it.

---

## 7 · WHEN SOMETHING STILL GETS THROUGH · the gates learn

Gates written once go stale. So every miss makes them stronger, the same day, without asking him.

1. **Same turn he finds it** (or we find it late): say so plainly, fix it through the fix lane.
2. **Name its class** (section 0). If it fits none, it's a new class: add it to section 0 with its start question and its check.
3. **Find the hole:** which gate should have caught it, and why didn't it? (Not asked, asked but skipped, or checked but too kindly.)
4. **Close the hole:** change that check or add one, in this file. Add the miss to the table at the bottom. Bump the version, add a CHANGELOG line, log it in the game's status file.
5. **Move it earlier:** a class that gets a second miss moves one gate earlier (end check becomes a middle check; middle becomes a start question).
6. **Every reset** (usage reset or a new main thread): read the misses log and the risks ahead first, then the job.

## 8 · RISKS AHEAD · pre-empt, don't wait

Don't wait for a miss. At the start of every work session, and every new milestone, update this list for the jobs coming next. A **first time** is the riskiest kind of job (first cutscene, first new act, first new system, first change to the platform or saves), so a first-time job gets a full pre-mortem and a reviewer on its card.

### Scape · Saturday 19 Dec 2026 onwards (pre-mortem written 13 Dec)
| Job coming | Likely miss (class) | Pre-empted by |
|---|---|---|
| Read his notes doc + everything sent while paused | A note in the project chat or a side thread missed; an older note overriding a later one (7) | Ledger first, every place read, the later note wins, count read back to him before building |
| Dam and day 3 complaints | "Fixing" what was really stale jump saves; he said v0.35.2 "everything is feeling right again" (9, 5) | Re-check with him and on v0.35.2 from New Game before touching anything. Dam stays locked |
| Jump menu eps 9-21 | Entries land in the wrong state, party or items; old saves break (3, 4) | Play every entry to its beat; save round trip; saves from v0.33 to v0.35.2 load |
| Weld art round 4 + kfolk.js + kd3-draft.js | One module drops another (the save slots, the folk fix, the day 3 fix); helpers' files clash (5, 3) | Weld checklist in the round 4 README; run tslot, then the day 3 chain, then the phantom-prompt search after the weld |
| Art rounds continuing (Kindlewick 6.5, port 6.5, outlands 6, dungeons 5) | Same failure again, polished not fixed; scores inflate; neighbouring walls left behind (2, 1, 3) | Pins per place pasted; after 2 rounds with no lift, change the approach; neighbours on the ripple list |
| Booklet as a real walkthrough | Steps written from the code, not from play; it drifts out of date at the next ship (4, 3) | Write it while playing from New Game; it's on the ripple map for every story or map change |
| Spirit embrace cutscene (Act 2, first cutscene) | Designed without him; dialogue shown to him; timing off; it doesn't "feel real af" (9, 6) | His calls on the card; no lines in chat; frame-timed playback at real speed; reviewer on the feeling |
| Act 2 start (first new act) | Art standard drifts from Act 1's best; Act 1 saves don't carry over; new keys clash (1, 3, 4) | The first haven as the bar; save carry-over on the ripple map; key map check |
| Pinterest board rework (pins sorted by place) | Pins misplaced by reading symbols, not scenes; new pins at the top missed (1) | Read as scenes (Playbook); re-read the whole board, newest first |
| Speed as Act 1 fills up | Lag on his PC in busy havens (4) | Frame-rate target on cards that add load; measured in the busiest spot on the live build |

## Misses log · what got through, and the line that now stops it

Started 13 Dec 2026 (Scape). Add a row for every new miss (section 7).

### 13 Dec 2026 (Scape)

| What went wrong | The line that stops it |
|---|---|
| Eps 4-21 art built without his Pinterest refs | Card line 2: pixels = art job, pin filenames pasted |
| 9/10 scores checked the story only | Card line 6: every set that applies · End 2: gaps listed, caps |
| Jump menu still held the old v0.27 list | Ripple map: jump menu count matched, each entry played |
| Phantom "Enter to talk" from a retired neighbour | Ripple map: retired character, code searched |
| Day 3 too confusing to finish (his first note, "fixed" unchecked) | Card line 1: open notes re-played · Fix: passed against his words · End 1: reviewer plays blind |
| Locked dam fight lost its punch | Card line 3: shared code counts, BEFORE numbers compared |
| Fixes waited behind long build steps | Middle: 20-minute steps, read his thread between steps · side thread |
| 80% of his weekly usage in a day on rework | Card check before building · usage rules · 3-round cap |

## Reviewer rule: stay in the game view (Ashah, 24 Dec 2026)
Any close-up, full-screen picture or first-person shot fails, however readable it is. If a small act cannot be read, the reviewer asks for better staging or play inside the game view, never a close-up. Art-style unity is scored: anything that looks pasted in from another style fails. The one exception is a cutscene the person asked for themselves.
