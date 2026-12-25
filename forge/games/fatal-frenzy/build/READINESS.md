# Fatal Frenzy · build readiness pack (the game's WINDOW onto the Studio Book store) · v1.0 (24 Dec 2026)
Built from forge/studio/new-game/READINESS-TEMPLATE.md v1.1. Every Fatal Frenzy build run reads this FIRST, in full. Update it; never restart it. His newest message beats this file; this file beats older rules.

## 0 · Why (his words)
- "i want to preserve usage with this, basically just get ot the discussion point before doing a major multi milestone set and forget build" (13 Dec).
- Scape's lesson, now the house's: "I'd rather have a smaller, exceptionally executed build" · "the learning happens while ur doing".
- The bar: "Can someone pick up Fatal Frenzy, have an incredible time within their first five minutes, and then spend the next five hours trying to get better?" (vision v1.1, 07).

## 1 · Read first, in order (no building before it)
1. The thread since the last run. His newest instruction overrides this file's ORDER.
2. forge/SYNC.md, forge/house/README.md (hard rules card, science library: the six ideals + cult classics), forge/studio/TRANSFER.md, PLAYBOOK.md, CAPTURE.md, QUALITY-GATES.md, TEAM.md, FEEL-TEST.md, FLAGS.md. Then our crew: build/TEAM.md and ANCHORS.md.
3. Project memory IN FULL with memory_read (reminders truncate): fatal-frenzy-world.md (locks: look, world, hit feel, sound, 18 Dec win rules), fatal-frenzy-project-state.md, fatal-frenzy-dec12-log.md. Never ask him something they answer (he was angry 18 Dec: "we already discussed this omg").
4. This pack, then CALIBRATION.md and PROGRESS.md (this folder; resume at the NEXT line, never redo a shipped piece).
5. FRESHNESS: `python3 build/check_fresh.py <newest lock UTC> [sections]`. FAIL = update the stale source first. Newest lock = the latest "HIS CALLS" stamp in fatal-frenzy-world.md (now 2026-12-17T13:47).

## 2 · Sources map (one living file each; SOURCES.json holds the as-of times)
| Source | Path | Governs |
|---|---|---|
| His locks | memory fatal-frenzy-world.md + project-state + dec12-log | every rule, look, sound and fighter call. Later wins. |
| Vision v1.1 | games/fatal-frenzy/vision/cult-classic-vision-v1.1.md (benchmarks lettered; names only in the private project-files copy) | the bar: six pillars, three dangers, the five-minute / five-hour test. A lens, never a redesign order. |
| Six ideals + cult classics | forge/house/science/six-ideals-v2.0.md, cultural-icons-and-cult-classics-v2.0.md, house/science-library.md | job card line 5b and end gate 1b: essence + one line per ideal at the start, six ideal scores (8+ to pass, each with its science) at the end. His 18 Dec ask. |
| QA framework | games/fatal-frenzy/qa/master-qa-framework-v1.0.md | the 100 questions: pick the ones that fit the round, never run all 100 except a release candidate. |
| Feel test | method forge/studio/FEEL-TEST.md; ours games/fatal-frenzy/build/FEEL-TEST.md | wanted feelings, players, stages, the 18-match run. Runs with every round (loop step 5). |
| Fighter lines | project.json brief.cast_group (his words, word for word) | each fighter's essence. Never reword. |
| Feel guides | PRIVATE /mnt/project-files/fatal-frenzy/design/fighter-sources-v1.0.md (locked 12 Dec 23:33) | where each of the nine STARTS. Names never in forge, deck, game or brand text. |
| Kits | games/fatal-frenzy/design/fighter-kits-v1.0.md, assassin-kit-v2.0.md | moves (drafts). |
| Look refs | /mnt/project-files/fatal-frenzy/refs-v1.0/ (private) + qa/pinterest-read-v1.0/ + the board section `_project-fatal-frenzy` | sprite, VFX and arena look. Label each PLACE or CRAFT-ONLY. |
| Hit-feel ref | his pinned post slides 7-8 (memory world file) | % numbers, starbursts, speed lines, RGB split, invert (brightness only, keep the blue). |
| Sound | games/fatal-frenzy/sound/ (picks, v3.0-wip) | paused builds wait for his ear test; never shipped to Catalyst before it. |
| Deck | https://claude.ai/artifact/UAsuQ9qY9biZj4kuLpk9Xp (owned from v1.5) | how it plays, the roster, the world. Update the same session a build changes them. |
| Toy | games/fatal-frenzy/toy/v0.2/index.html (artifact 24BRfHTeAhVQm2bohVV7GW) | the newest live build: weld onto it. |
| Notes | games/fatal-frenzy/notes/notes.md | every note he sends, verbatim. |

## 3 · Order (his 13 Dec 03:05 + 18 Dec "sounds reasonable"; open calls below gate parts of R1)
- R0 · Housekeeping, no score change expected: bring stale sources current (deck how-it-plays + roster, project.json core loop, QA framework + six ideals + vision lens), adversarial bots (masher, spacer, edge-hugger) in the round robin.
- R1 · Core rules (his 18 Dec): deaths only by falling below; no side or top blast; knockback stops scaling with damage; health drain is the main road; getting hit fills frenzy; 4-player round lands at 3-5 min; one big moment owns the screen (readability). Blocked parts: zero-health rule and the blue shell (open calls 1-2).
- R2 · The seven from their feel guides, one at a time in his order (Bouncer, Warden, Hexer, then Grappler, Anchor, Echo), each with its own string, heavy, rhythm, movement trait and fluid animation (his 18 Dec: Grappler heavy and sluggish yet impactful, Assassin swift and agile). Rocket rider LAST as a flight test; he may cut it.
- R3 · Depth: mash = fun default, timing unlocks routes; block and punish design; per-fighter bot brains; edge-guarding.
- R4 · Balance + full QA: round robin with the adversarial bots, the chosen framework questions, the six ideals, his play.
- Later (after an excellent core): 6-12 arenas that are the world, co-designed with him one place at a time; campaign ties them.
Pass 1 must reach: no progression or rule breaks, every lock honoured. Pass 2 lifts the core four toward 8+ with his playthroughs.

## 4 · The loop (every round)
1. Read first (section 1) and pass the freshness check.
2. Start gate (job card): essence in one line; locks with dates; reference pictures; how it plays IN the match view at 4 fighters; one line per ideal. Pre-score; don't build under the bar.
3. From pass 2: play it first (deterministic replay of a real match is the review medium).
4. Build small, welded onto the newest live toy.
5. Tests: keys, combos, mouse, routes, fighter suites; masher, idle and break-it runs; one unbroken 4-way match on the final build; then the feel test (build/FEEL-TEST.md) and tests/turns.js on its output: any unwanted feeling at 2+ is fixed before polish.
6. Separate judges, blind, old build against new (tests/blind.js, brief "Eye" in forge/studio/team/BRIEFS.md), tested on ANCHORS.md first. Potential and execution scored separately, as a guess of HIS marks. Off-view or style-breaking work fails. Then the Reader for any fighter work.
7. Fix (bug-fixing capped at a third of the round), re-score, ship (forge/platform/ship.py fatal-frenzy <ver> ... ; sound builds excepted), publish the toy artifact, update tracker.json, PROGRESS, CALIBRATION, notes, status, dev-notes capture log, and the deck if it changed.
8. Report to him: version, honest score, the lesson, the build attached. One short message.

## 5 · Usage
Big builds run in their own threads with 12-minute timeboxed steps; this thread stays free to talk. STOP means stop. Hard stop at the usage limit; never continue after a reset unless he says so. Lean test runs (his 13 Dec: "dont do too many playtests").

## 6 · Reviewer calibration
"His 9 ≈ the reviewer's 7-8" is retired (25 Dec): Scape's boards showed the gap runs both ways. Use known answers (ANCHORS.md). Finish and potential scored separately, never raised to ship. Every miss goes in CALIBRATION.md with its cause and changes the next brief during the run.

## 7 · Open calls (his; build around them, never decide them for him)
1. At zero health: straight out, or "broken" until one more big hit lands the x-ray finisher? (asked 18 Dec; my lean: keep broken)
2. Blue shell: form? Draft asked 18 Dec: the abyss cracks under a runaway leader and an eruption hunts them a few seconds.
3. Rocket rider: flying vs the grounded eight; built last as a test, he may cut it.
4. Rocket rider's line in his words (the other eight are in project.json).
Closed: the six ideals text is in forge/house/science/ (no need to paste).

## 7b · This run (26 Dec 2026, 01:34 AEDT)
HIS: build "whatever is already set to be built"; "make sure you ship regularly too to catralyst". This lifts the 25 Dec hold and replaces "only monumental". The order and state of every piece is build/tracker.json (page and how-to: TRACKER.md). It replaces section 3 for this run.

## 8 · Never break (locks a build must honour)
- **Effects look locked to toy 0.2.11 (his call, 25 Dec 2026 19:15: "put it back how it was before. please keep it that way").** Size, colour, amount, flashes and how often the big ones fire. `toy/v0.2/tests/look.js` must pass on every build (no effect a minute below 90% of 0.2.11; no layer over or toning the effects). Readability or pacing ideas change it only after he sees them and agrees.
X-ray + invert stay exactly as they are (his 18 Dec "definitely keep it"), shared layer, skeleton from each fighter's rig, no gore, no runes or sigils in the toy (25 Dec 19:15 he wants to CONSIDER runes again for one fighter per group: a fighter-brief question, not built until he decides). The fight never pauses; effects start light and build. Brightness order: dark arena < dark rim-lit fighters < VFX brightest. One keyboard = one player (arrows + Space/Shift/E/Ctrl/Q/Tab); extra local players on controllers. Names are his; working labels only. No reference names in game or brand text. Paint = psychic energy, never literal paint.
