# Scape · BUILD READINESS PACK v1.0 (24 Dec 2026, 3am AEDT)
The ONE file every build run reads in full before anything else. It replaces "remember the list": Ashah never repeats these steps again. If this file and an older rule differ, this file wins; his newest message wins over both.

## 0 · Why this exists (his words, 24 Dec 2:36am)
"last time u did a huge 8 milestone build ... you referenced a total of zero of my references over like 6 hours. and it turned to total shit."
"I'd rather have a smaller, exceptionally executed build." · "the learning happens while ur doing" · "i never wanna repeat everything that needs to happen everytime we do a new build"

## 1 · Read first (in this order, ~10 min, no building before it)
1. The thread since the last run: his newest instruction overrides this file's ORDER.
2. Memory `/channel_private/scape-notes-doc.md` IN FULL (memory_read; it is truncated in reminders). Every place/dungeon LOCK lives there. Never ask him something it answers (FLAGS R8: asked crypt-or-mine though the mine was locked 19 Dec).
3. `forge/studio/FLAGS.md` (every open red flag = a check in this run).
4. The milestone's row in section 3 below: open EVERY reference file it names and look at it as a picture before drawing.
5. `CALIBRATION.md` (this folder): the reviewer's scale and every past first-draft miss.
6. FRESHNESS CHECK (his red flag 24 Dec 2:50am): take the [updated: ...] date from memory_read of scape-notes-doc.md and run `python3 /mnt/project-files/scape/build/check_fresh.py <that UTC time> <the piece's sections, e.g. d3 enemies>`. FAIL = update the stale source (beats book, deck, style standard, monster sheet) BEFORE a build uses it. The check is per section, so a stale Act 1 page doesn't block a Smell build. The thread that updates a section bumps its as_of (date AND time) in SOURCES.json. The reviewer spot-checks one lock against the page, because the check trusts the typed time.
7. `PROGRESS.md` (this folder): where the last run stopped. Resume there; never redo a shipped piece.

## 2 · Sources map (what governs what)
| Source | Path | Governs |
|---|---|---|
| His locks | memory scape-notes-doc.md (+ scape-story.md, scape-style-standard.md, scape-dungeon-mode.md) | Every story/place/enemy decision. Later note wins. |
| SCAPE NOTES pictures | /mnt/project-files/scape/dungeon/refs/ (extracted; full doc = /mnt/project-files/SCAPE NOTES (4).pdf) | Mood, light, craft level per dungeon. Label each as PLACE or CRAFT-ONLY. |
| Pinterest pins | /mnt/project-files/scape/art/refs-all/ + pinterest-read-v1.1/read-v1.1.md | Look, palette, density, depth. |
| Style standard | /mnt/project-files/scape/art/style-standard/ | Palette + rendering ("eastward with an earthbound / stardew leaning palette"). |
| Monster master sheet | /mnt/project-files/scape/art/enemies/master/ + enemies/SOURCE.md | Which enemies are liked (keep), work, rejected. |
| Story beats book | /mnt/project-files/scape/story/beats/story-beats-v0.18.pdf | v0.18 (24 Dec): CURRENT for d2 (mine pp29-31, enemies 32-33), d3 (shrine pp44-46, enemies 47-48). act1/haven1/kindlewick/port still the 15 Dec plan (check_fresh fails them on purpose): for those use the notes locks. STILL OPEN in the book (not his yes yet): mine boss look + phase 3, mini-boss attacks + light effect, bell/choir, shadow fighting, witch meeting play, king attacks, reek attacks, shrine 2nd mini-boss = DRAFT when built. |
| Cult Classic Vision + Guide | forge/games/scape/vision/cult-classic-vision-v1.0.md (section 10 = 10 questions) + /mnt/project-files/scape/Cult Classic Guide v1.0.pdf | The bar: "the player should leave feeling like they've lived a little life". Quality lens only, never changes plot. |
| The 100 questions | /mnt/project-files/scape/qa/narrative-qa-v0.1.md (10 dimensions + world memory test + his 5 Scape-ness checks) + scape/notes/playtest-review-prompt-v1.md | Pick the 5-8 that fit each piece; never run all 100. |
| Project deck | forge/decks/scape/deck.py (live https://claude.ai/artifact/2zJWTGw5WxWGBCC5QVRqLB) | Product/World pages: "One rule per dungeon", "How it plays". If a build changes them, update the deck the same session. |
| Quality gates | forge/studio/QUALITY-GATES.md (job card, nine miss classes, end gate) | Process. This pack is its short form for dungeon builds. |
| Play notes + ledger | scape/notes/play-notes-v0.26.md, reset-ledger-v1.0.md | Open notes that must not regress. |
| Workflow lessons | forge/studio/PLAYBOOK.md (all games) | How we work; general lessons go here too (Fatal Frenzy reads it). |

## 3 · Milestones, in priority order (stop wherever usage ends; each is shippable alone)
Rule: FEWER, BETTER inside each piece. A finished 7.5+ piece beats three 6s. Never start a piece that can't finish.

**M1 · Smell room 2 = the MINI-BOSS ROOM (the reek, a mini-boss fight with a health bar)**
- His key rooms (23 Dec 7:39pm): first room, mini-boss room, boss room, each playable on its own. D3 has two mini-bosses (his 19 Dec); this is the first. Mini-boss = health bar, 2-3 attacks, teaches one piece of the dungeon's rule, can be brute-forced.
- Locks: the map flips at the midpoint: first follow CLEAN air to her, then only she can navigate the stench, follow it to its source (the king). Fumes hurt and seal rooms; she burns a room clean after the fight; deep in she can only HOLD the stench, not erase it. Repulsion opens immune mutants. Blue = pure fire, green = toxic fire. Golden shrine, rotten from the first step.
- PLACE refs: d3-notes-2-shrine-room.png, d3-notes-4-overgrown-ruin.png (the INSIDE is shrine/ruin, NOT a natural cave: R7). Craft: d3-notes-1-golden-dome-ENTRANCE.png. Not the build: d3-notes-3-cave.png.
- Built so far: room 1 + entrance (scape/dungeon/d3-smell/room1, his honest 5.5 / 6, DON'T CHANGE them).
- Enemies: reek ("hahah i like it"), trail clean/in stench, mourner, bloom, pufflings (all liked).
- Questions: vision Q2, Q6, Q10 + narrative "does each room teach one thing", world memory test.
- Done = the reek reads as a mini-boss (bigger, health bar, 2-3 readable attacks); a first-time player knows which way the stench flows without a pointer; one new idea vs room 1; walls have dimension (3/4 depth like the anchor); 0 console errors; real-key run entrance > r1 > r2.

**M2 · Smell room 3 (the skeleton king, boss)**
- Locks: king = an old master of her craft whose blue fire rotted green; source of the stench; beating him clears the dungeon's air (restorative); payoff = his flame turns blue again as he fades (NO crown). She can't burn and fight at once.
- PLACE refs: d3-notes-2-shrine-room.png (heart of the shrine), d3-notes-1 (gold). Enemies: king from master sheet if present, else draw from the D3 v0.2 set (his 8-9).
- Done = the air visibly clears after the win; the blue-flame turn reads without words; boss pattern readable in 2 tries.

**M3 · Hearing (the MINE) MINI-BOSS ROOM** (only if tonight's entrance + room 1 shipped; read its thread's lessons first)
- Mini-boss = the great skull-flame (his "sounds cool" 23 Dec); draw from the bell + choir pieces he loved; its fall snuffs the last light.
- Locks: see BRIEF-entrance-room1.md v1.1 (scape/dungeon/d2-hearing/). Skull-flames light the scene but pull you toward the shadows.
- PLACE refs: d2-notes-3-walkway-CLOSEST-TO-MINE.png, pins n52 + n71. Craft only: d2-notes-1-crypt.

HIS CALL (size card, 24 Dec 2:48am): "Keep all of Act 1 in the order". After M3, continue down this list with the same loop, shipping each piece. Stop at the usage limit (hard stop below).

**M4 · Port + smugglers' tunnels**
- Locks: an outlander cove where nobody's from here and nobody asks for papers; no rot (no old wounds, salt of the earth); "outlanders look after their own". Tunnels = the old fire masters' roads (shrine > sea), buried under Kindlewick, reached by a cellar hatch in a building the witch has access to; they must feel truly secret and believable. The false name exists on paper only, for the crossing.
- PLACE refs: pins n02 (canals), n44 (warm pier), n55 (tall ship at a stone quay), n75 (stilt houses), n53, all in refs-all/. Bar from 13 Dec: canal density, a warm pier, a big ship ("plaza next to a pond" = fail).
- Done = reads as a cove port at outlands zoom; the tunnel reads as old fire-master stonework, not a sewer.

**M5 · Haven 1 expansion** (PRESERVE the existing build and expand it around the tree)
- Locks: gates open onto the MARKET district (koi ponds, town hall); climb to the RESIDENTIAL district with the sacred TREE as centrepiece (names carved like lovers carve trees, oldest low and wide, newest high, a sawn-off limb). Six founding families with painted signboards; 2-3 empty houses keep faded boards. Roots break through the wall on the market side = where outlanders camp and the boy sleeps.
- PLACE refs: the existing first haven (the bar his art is judged by) + /mnt/project-files/scape/qa/haven-refs/. Castle walls were flagged as bad: lift them to the haven's standard.

**M6 · Kindlewick reorganise** (keep its style)
- Locks: K-zone parable/learns/principle (memory scape-notes-doc 23 Dec 11:35am-5:30pm); moths in the light; the Lantern Stage and dusk bell; the dome legend and star; welcomes everyone and sees no one.
- PLACE refs: refs-all/kindlewick-his-13dec/ (his own pictures) + art/kindlewick-v4/ (the current look).

**M7 · Episode gaps** (his call 24 Dec 2:52am: "as long as we have enough layers of complexity established ... u can easily fill the blanks"): fill gaps FROM the agreed layers (zone > arc > episode parable/learns/principle > A/B/moment; memory scape-notes-doc + the Act 1 episode-layer message of 24 Dec ~3am). Every filled piece is marked DRAFT in the report for him to judge. Never contradict a lock.
## 3b · From the full read of the beats book, deck and play notes (24 Dec 3:05am)
Applies to all three pieces:
- No lock-and-key walls. No quick-time events. The crew always follows (beats p9).
- Every dungeon needs its newest member to get through: the witch in D3, the Ranger in D2 (deck line 123).
- Challenging, never confusing. Party and followers never stick, float over solids or get cut off. Test every interaction with real keys from every side (play notes).
- Normal enemies take 3 hits like the first dungeon wave. Big health bars belonged to the dam only, so mini-boss and boss bars are new and must read clearly (play notes item 18).
- Every dungeon is cleared with a boss (deck line 150). The witch is "stuck-up and spotless, until she isn't" (deck line 151).

Older text these pieces must NOT follow (the later locks win):
- (Fixed in v0.18 for the dungeon pages.) The old E08 "humming dark" pages are marked as built and replaced. D2 is the MINE. Never use a hum.
- Beats p36-37 (E17 as built) has the source under the square, a warm way vs cold way, Grandma's kitchen and "a lid shut over the source". It has NO king. The lock is two halves (clean air to her, then the stench to the king), the king is the source, and his fall clears the air.
- Beats p39 and deck line 126 give only the first half of Smell. The second half and "she burns rooms clean" come from the locks.
- No source defines what the reek does as a mini-boss. It was liked as a sprite ("hahah i like it"). Its attacks are a DRAFT: keep them to one piece of Smell's rule, e.g. it pushes stench that seals the room until her repulsion opens it, and mark them draft in the report.
- The play notes of 9 Dec said "no new dungeon build without co-design". He has since approved the Smell and Hearing rooms (23 Dec) and gave the build go, so that is superseded.
- Beats book v0.18 + deck v2.4 updated for D2/D3 on 24 Dec; check_fresh passes d2, d3, enemies.

## 4 · How every piece runs (the loop)
1. **Start gate (before drawing):** one image board = his PLACE refs + CRAFT refs + liked enemies + the 7 checks (camera, map logic, dimension, draw-from, locks, gameplay, judge whole). Every check YES or it doesn't start. The board IS the maker's brief (never image > words > generation).
2. **Build** in a separate build thread via the coordinator, every agent brief starting "[TIMEBOX 12m] Run `date` at start; before 12 minutes pass, stop, save files, and return what is done + what is left." No foreground step over 10 minutes. Read the thread between steps.
3. **Draw FROM his pictures by hand.** Never cut, tile or trace their pixels. Never the darkened Ranger.
4. **Test with real keys** (entrance > every room built), glitch check (layering, jitter, walls), console 0 errors, zoom = outlands round(vh/270) outside, close view inside.
5. **Reviewer** (separate agent, never the maker): gets the board + build screenshots at play zoom, scores the WHOLE picture vs the PLACE ref first, then parts. Uses CALIBRATION.md.
6. **Ship** to Catalyst straight away when it passes real-key test: `python3 forge/platform/ship.py scape <ver> <file> "<note with honest score>"` + Dungeons list weld ON TOP OF 0.35.5 (weld-dungeons.py + d2-hearing/weld-hearing.py), so Arena, Smell and Hearing all stay in the list. Never raise a score. Max 3 rounds per piece, then ship with its honest score and move on.
7. **Keep sources current:** a lock made during the run goes into the beats book (and the deck, if it changes a Product/World page) the same session, and its as_of in SOURCES.json is bumped.
7b. **Learn now, not at the end:** after each piece, append to CALIBRATION.md (first-draft score vs final, why it missed) and change the NEXT piece's board/brief before it starts. A lesson = a changed check, never "be more careful". General lessons also go to forge/studio/PLAYBOOK.md.
8. **Save progress:** update PROGRESS.md + commit to forge after every piece (and every 20 minutes). A cut-off run loses at most one step.

## 5 · Usage plan (fail gracefully)
- Priority = M1 > M2 > M3. Never start a piece that can't finish in the usage left: if under ~25% of the 5-hour window remains, finish/ship the current piece and stop.
- Cheapest checks first (screenshot at play zoom vs ref) before any long run. One reviewer pass per round, not several.
- HARD STOP (his words, 23 Dec 5:55pm): "fail gracefully until u hit the 5 hour limit. if the limit resets do not continue aftrewards". When the limit is hit, stop. Nothing restarts automatically after a reset.
- If usage cuts out mid-piece: PROGRESS.md says what's shipped and the next step. "Resume" means the next run ASHAH starts, never an automatic one.

## 6 · Reviewer calibration (summary; full log in CALIBRATION.md)
- Stricter than him: his 9 = reviewer 7-8. Reviewer 7.5-8 ≈ his "so good" (skull-flames r4). Reviewer 6 ≈ his "honest level" (Smell entrance 5.5 / room 6).
- Target: 7+ on the FIRST draft. Every first draft under 7 writes a calibration line: what the board missed.
- The reviewer gets harder over time: each logged miss becomes a question it asks next time.

## 7 · Report to him (one message per shipped piece, then quiet)
Version · what's new · screenshot at play zoom next to the PLACE ref · honest score · time taken · the one lesson and what changed because of it. No dialogue shown. Australian spelling.
