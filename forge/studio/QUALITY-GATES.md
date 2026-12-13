# Lucid Studio Book · QUALITY GATES · v1.0 (13 Dec 2026)

Every build, fix, art round or ship in every Lucid game runs through three gates: **Start · Middle · End**. Scape wrote it; Fatal Frenzy and every new game use it as is, swapping in their own refs, vision and locks.

His words (13 Dec 2026, Scape): "things should start right just as much as they end right." "Design urself a way to stop fucking up and being more efficient with my usage to get the actual desired result I expect and ask for." The goal is the game's vision (Scape: `forge/games/scape/vision/cult-classic-vision-v1.0.md` + `Cult Classic Guide v1.0.pdf`; bar: "the player should leave feeling like they've lived a little life").

Most failures are decided before the first line is built. So the Start gate is the heaviest, the Middle is short and cheap, and the End only confirms.

---

## 1 · START GATE · nothing is built until the job card is filled

Write the job card at the top of the brief (thread or helper). If a line can't be filled, the job isn't ready: find it in his notes, the ledger or memory first. Ask him only if it's truly his call.

```
JOB CARD · <game> <version> · <one-line job>
1. His ask:      his exact words + date + where. Plus every LATER note on the same topic (the later note wins).
   Open notes:   every note he has EVER made on this stretch, fixed or not, quoted in his words
                 (ledger + notes files + threads + project chat). Each one is re-played and passes before the ship.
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
6. Checks:       EVERY question set that applies (section 3; a story episode that adds a place and a quest
                 = story + art + quest + menus) and how it will be played (path from the title screen).
7. Budget:       smallest round that reaches "done" · max rounds (3) · model + effort ·
                 helpers: how many and why (only if they save wall time) · what ships first for him to play.
```

### Ripple map (Scape; each game keeps its own)
A change to the story, map, quests or a beat ripples to: the **jump-to-beat menu** and its saves · the **save slots** (kslot.js weld rule) · old saves loading (drop him at the start of a reworked beat, items kept) · the **story booklet as a step-by-step walkthrough** · the **progress page** and **mini tracker** · the **reset ledger** row · `forge/status/scape.md` · the platform ship (`forge/platform/ship.py`) · the bot tests for that stretch.
A change to art ripples to: the neighbouring places (walls, edges, roads must match the new standard) · layering/depth around it · the side-by-side sheet for the reviewer.
A retired or moved character ripples to: every talk spot, quest hook and prompt of theirs removed (search the code for them).
Jump menu = the current beat list, count matched, each entry played to the right beat.
Scape's locks (his words in memory and the ledger): eps 1-3 · the dam fight and the night danger after it · the house interior · the first haven · the keycap prompt · the round-one ground. Add each new lock here the day he makes it.
Rule: if you changed it, you own everything it touches. Don't wait to be asked.

**Card check (two minutes, before building):** a fresh reviewer, or the lead for a helper's card, reads the card against his notes and the ripple map and names anything missing. A maker never passes its own card.

---

## 2 · MIDDLE · short steps, each checked the moment it lands

**Step size:** one place, one episode, one quest chain or one fix per step. About 20 minutes of work, then a checkpoint commit to forge. Long builds and bot runs run in the background so he gets answers within minutes. Read his thread (`read_thread`) between every step; if he's talking, stop and talk.

**Fix lane (a quick fix, a menu, a save bug):** card lines 1, 3, 4 and 5 only, no card reviewer. Pass = his note re-played on his path, locks unchanged, ripple list ticked, done-lines met, played on live. No 9/10 vision score.

**Which checks run:** a step that only changes code or data runs 1, 2 and 7. Steps 3-6 run whenever the step touches what the player sees or plays, a quest, or a lock.

**Every step, in this order (cheap checks before expensive ones):**
1. **Diff check:** did anything outside the job card change? Anything locked? If yes, revert it.
2. **Side by side:** render the step next to its matching pins and the approved bar (art), or next to the done-line (everything else).
3. **Play it like him:** title screen > New Game, or Continue on a real save slot, or the jump-menu save he'd use. Real key presses. No teleports, no flag-setting, no dev shortcuts. Walk it as a first-time player.
4. **Clarity check** at every quest step: is there a line telling me what to do next? Is the target visible on screen, not under a canopy or behind a wall? Can I reach it? Is the RIGHT prompt the one that shows, with no other prompt on top? Is there anyone or anything invisible I can talk to? If any answer is no, it fails.
5. **Glitch check:** sprite order (walking on top of trees, behind things they should be in front of), overlaps, followers jittering or stuck, things inside walls, seams where the art standard changes, text cut off.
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
| **Story / episode** | The episode filter (feeling + lesson + image, a standalone fable within the arc) · the narrative checker's relevant dimensions (not all ten) · the world memory test · vision 3, 5, 8 | `forge/games/scape/qa/narrative-qa-v0.1.md` |
| **Quest / gameplay / fight** | The clarity check (Middle step 4) on every step · does it feel good to play, not just work? · the fight's punch compared with the version he approved · vision 6, 9 | this file |
| **Menus, saves, UI** | Round trip: save, reload, update the build, Continue · every jump entry lands at the right beat with the right party and items · old saves still load | this file |
| **Fix** | Reproduce it from **his original note's words**, on HIS path (his save, his steps) · fixed on that path · the steps around it still work · nothing locked changed. "Fixed" means passed against his words, not against the bug as we understood it | Playbook: never ship an untested fix |

Scale: everything is scored out of 10. The art scorecard's 1-5 lines count x2 (so its 4+ pass = 8+).

Vision questions (Cult Classic Vision section 10): 1 identity · 2 alive and believable · 3 meaningful experience · 4 land, mind and dream · 5 emotional journey · 6 rewards curiosity · 7 memorable · 8 warmth, whimsy, depth · 9 better without added complexity · 10 only in Scape.

---

## 4 · END GATE · confirm, then show him

1. **Separate reviewer.** A fresh agent that didn't make it. It gets the job card, the matching pins, the vision, the BEFORE clips and the build. It scores the **whole experience** for every job type the card names, never story-only or art-only when both changed. It plays every quest from the title screen **without reading the code or the walkthrough**: getting lost once fails it. It also checks the card against his notes for anything missed.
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

## What went wrong on 13 Dec 2026 (Scape), and the line that stops it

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
