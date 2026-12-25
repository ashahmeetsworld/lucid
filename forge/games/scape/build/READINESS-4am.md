# Scape · BUILD READINESS PACK v1.0 (24 Dec 2026, 3am AEDT)
- DEADLINE (Ashah 25 Dec 12:21am AEDT): STOP at 12:00pm AEDT Fri 25 Dec 2026 (he and his mum play then). Aim for everything as close to 9 as possible by then. Usage is not to be conserved before then: same efficiency, more parallel work. Last ship by 10:30am; 10:30-11:30 = one unbroken full-Act-1 run on the final build + book pictures; nothing ships after 11:30am. Hard stop rule unchanged: never continue after his Sat 2am reset.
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
| Story beats book | /mnt/project-files/scape/story/beats/story-beats.pdf (+ .md) | v0.24 (25 Dec, 7:20pm AEDT): level with live v0.99.35. The mine's pages are IN PROGRESS and keep v0.88 pictures. One living file: the version is printed inside, old versions are in archive/. Mine pp53-62, the walk to Kindlewick p63, shrine pp76-85. Pictures: story/beats/shots/README.md |
| Cult Classic Vision + Guide | forge/games/scape/vision/cult-classic-vision-v1.0.md (section 10 = 10 questions) + /mnt/project-files/scape/Cult Classic Guide v1.0.pdf | The bar: "the player should leave feeling like they've lived a little life". Quality lens only, never changes plot. |
| The 100 questions | /mnt/project-files/scape/qa/narrative-qa-v0.1.md (10 dimensions + world memory test + his 5 Scape-ness checks) + scape/notes/playtest-review-prompt-v1.md | Pick the 5-8 that fit each piece; never run all 100. |
| Project deck | forge/decks/scape/deck.py (live https://claude.ai/artifact/2zJWTGw5WxWGBCC5QVRqLB) | Product/World pages: "One rule per dungeon", "How it plays". If a build changes them, update the deck the same session. |
| Quality gates | forge/studio/QUALITY-GATES.md (job card, nine miss classes, end gate) | Process. This pack is its short form for dungeon builds. |
| Play notes + ledger | scape/notes/play-notes-v0.26.md, reset-ledger-v1.0.md | Open notes that must not regress. |
| Workflow lessons | forge/studio/PLAYBOOK.md (all games) | How we work; general lessons go here too (Fatal Frenzy reads it). |

## 3 · ORDER (his call 24 Dec 3:39am, overrides everything earlier): ACT 1 IN PLAY SEQUENCE, SHIP EVERY ROUND, DUNGEONS LAST
His words: "do it in rounds, and ship frequently ... as much of whatever u got up to being playable in catalyst ... do the dungeons last ... develop in order of play sequence so wherever u get up to ... i can play up until that". Expect a first pass at 6-8; Haven 1 and Kindlewick exist and mostly need extending.

PASS 1 (complete Act 1, in play order; ship after EACH round):
- R1 · Ranch, eps 1-3. These are FIRM: only extend them or fix glitches. Ship.
- (Episode numbers: ranch 1-3, valley 4-8, cliff 9-13, Kindlewick 14-19, port 20-21.)
- R2 · Valley eps 1-2 (eps 4-5) + Haven 1 expansion (market district, koi, hall; residential district with the tree; roots through the wall). Ship.
- R3 · Valley eps 3-5 (roots cut, refused at the gate as the land turns, hill slips). Ship.
- R4 · Cliff eps 1-3 (up out of the valley, arrows run out + the rescue, his country). Ship.
- R5 · Cliff eps 4-5 (the spill; the way into the mine). Ship. D2 itself is skipped through the jump menu until the dungeon round.
- R6 · Kindlewick K1-K3 (reorganised, style kept). Ship.
- R7 · K4-K6 (shrine approach, back in town, tunnels). Ship. D3 skipped through the jump menu.
- R8 · Port + ferry (the cove, the crossing). Ship.
- R9 · DUNGEONS LAST, KEY ROOMS ONLY in pass 1 (his 3:56am, overrides 3:52am). Order:
  (1) Hearing mini-boss: the BELL
  (2) Smell mini-boss: THE THUNDERHEAD (his pick 24 Dec 4am "for now"; keep the sprite SWAPPABLE: all 6 r5 options stay available; LIFTED frames: art/enemies/bosses-r5/thunderhead-{idle,tell,rain,empty,clean}0/1.png 124x98 same anchor; beats: drifts > fills while floor ring lights > rains > hangs low + empty = hit window > heals blue; thunderhead.py draws ring/rain apart)
  (3) Hearing final boss = C THE HANGING ONE (his pick 24 Dec 4:02am). B (the room, inside its mouth) and maybe A (the seam) as phases = his idea, phase order DRAFT. LIFTED frames: bosses-r5/hanging-{hang0,hang1,swingL,swingR,heard,bite,in0,in1,end}.png (+ -flare = how one flare catches it; -lit NEVER in game). PHASES (his "dope af" 4:03am): seam arrival > hangs and swings > stops dead when it hears you > bites where the last sound was > you're inside its mouth (false sounds, no ripple) > the eye opens and the FIRST SWING lands.
  (4) meeting the witch
  (5) Smell final boss (the king)
  (6) the Ranger's Q (Target mode) moment
  First rooms already exist. Ship EACH piece to BOTH Dungeon Mode (Dungeons list) and the Act 1 game.
  Everything else in the dungeons (choir, Smell's second mini-boss, the rooms between) = pass 2 only. The mine (0.35.5) and Smell room 1 (0.35.4) already exist. Ship each.
PASS 1 BAR (his 3:52am): no bugs or breaks that ruin progression. Fix every inaccessible area, soft-lock, stuck follower or broken trigger in the round that finds it. Minor bugs can wait for pass 2.
PASS 2: start again from R1 and lift every section toward 9, using everything learned. Same rounds, ship each. From pass 2 on, each round also includes a PERSONAL PLAYTHROUGH: play the whole section as a first-time player, real keys from its start, to FEEL the experience (pacing, clarity, mood). Log what feels off, then fix it. BOOK PICTURES (Ashah 24 Dec 5:19pm AEDT): pass 2 starts only once the beats book has live-build screenshots for every episode (place look + key moments). Every pass 2 round ends by re-capturing the book pictures whose scene changed, then rebuilding the book.
STOP when (1) the usage limit hits (HARD STOP, never continue after a reset), or (2) every section scores 9.

Every round:
- Episode content comes from the locked layers in memory scape-notes-doc (zone > arc > episode P/L/Pr). Fill the blanks from those layers and mark the fills DRAFT in the report. Never contradict a lock.
- Run check_fresh for that round's sections. A lock made in the run goes into the beats book (and the deck) the same session.
- THE JUMP-TO-STORY-BEAT MENU is updated for every episode built, so he can jump past unbuilt or skipped parts (dungeons). Each entry is played to its beat. Save slots still load.
- Refs per place: valley/Haven 1 = the existing first haven + qa/haven-refs + refs-all/valley-turning-autumn-caravan.png. Cliff = pins n71 (cliff bowls) + n4, fireflies. Kindlewick = refs-all/kindlewick-his-13dec/ + art/kindlewick-v4. Port = n02, n44, n55, n75, n53. Dungeons = section 3-old below. Open each as a picture before drawing.
- BEATS BOOK EDITS (24 Dec): rounds write their as-built notes to /mnt/project-files/scape/story/beats/as-built-<round>.md and NEVER hand-edit the book's .md (a rebuild wipes it); the book thread folds them in.
- LIVE TRACKER (his ask 24 Dec 4:05am): update https://claude.ai/artifact/9u6Pi9ZGWUwikiSPs5crV5 at every step start/finish and every ship (how: TRACKER.md in this folder). Check it against PROGRESS.md at each ship.
- After the round: the reviewer score, CALIBRATION line, the next round's brief changed, PROGRESS.md, commit, ship.

Dungeon pieces (R9), kept for reference:
- Smell mini-boss room: the reek is the PROPOSED first mini-boss. D3 has two mini-bosses (his 19 Dec); the second is not chosen. Build both as DRAFT unless he names them. Smell boss = the skeleton king (locks in 3b).
- Hearing mini-bosses = BOTH the great BELL and the great CHOIR (his 3:49am "we need both"); placement draft: bell earlier, choir deeper (two mini-bosses like Smell). Sprites art/enemies/hearing-r4/great-bell-*, great-choir-*. Hearing boss = the great shadow that lives where the richest light seam was, seen only in pieces by skull-flame flares and tracked by sound. Phase 2 = false sounds with no ripple. The first swing ever = its final blow. ITS LOOK = HIS PICK (ask; if not picked by R9, draft it from the master sheet's kept shadow pieces and mark it DRAFT).

## 3b · From the full read of the beats book, deck and play notes (24 Dec 3:05am)
Applies to every round:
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
- IN-VIEW RULE (Ashah 24 Dec 9:07pm AEDT, overrides every earlier close-up lesson): never leave the top-down 3/4 game view. No close-ups, full-screen pictures or first-person shots (only exception: his Act 2 spirit embrace). Every story point is played or staged in the game view with the game's own sprites, light, sound, camera drift and other people's reactions. Settle HOW each story point plays in the game view while writing the brief, before building. Off-view scenes to replace: OFF-VIEW-SCENES.md.
1. **Start gate (before drawing):** one image board = his PLACE refs + CRAFT refs + liked enemies + the 7 checks (camera, map logic, dimension, draw-from, locks, gameplay, judge whole). Every check YES or it doesn't start. The board IS the maker's brief (never image > words > generation).
2. **Build** in a separate build thread via the coordinator, every agent brief starting "[TIMEBOX 12m] Run `date` at start; before 12 minutes pass, stop, save files, and return what is done + what is left." No foreground step over 10 minutes. Read the thread between steps.
3. **Draw FROM his pictures by hand.** Never cut, tile or trace their pixels. Never the darkened Ranger.
4. **Test with real keys** (entrance > every room built), glitch check (layering, jitter, walls), console 0 errors, zoom = outlands round(vh/270) outside, close view inside.
5. **Reviewer** (separate agent, never the maker): gets the board + build screenshots at play zoom, scores the WHOLE picture vs the PLACE ref first, then parts. Uses CALIBRATION.md.
6. **Ship** to Catalyst straight away when it passes real-key test: `python3 forge/platform/ship.py scape <ver> <file> "<note with honest score>"` + Dungeons list weld ON TOP OF 0.35.5 (weld-dungeons.py + d2-hearing/weld-hearing.py), so Arena, Smell and Hearing all stay in the list. Never raise a score. Max 3 rounds per piece, then ship with its honest score and move on.
7. **Keep sources current:** a lock made during the run goes into the beats book (and the deck, if it changes a Product/World page) the same session, and its as_of in SOURCES.json is bumped.
7a. **Swap the book's pictures** (Ashah, 24 Dec 5:19pm: "with each round ... just update the images that have evolved since the last round"): after each ship, replay the episodes the round touched and swap only the pictures that changed. Steps (about 10 minutes): `forge/games/scape/story/beats/shots/README.md`. The round is not finished until the book shows it.
7b. **Learn now, not at the end:** after each piece, append to CALIBRATION.md (first-draft score vs final, why it missed) and change the NEXT piece's board/brief before it starts. A lesson = a changed check, never "be more careful". General lessons also go to forge/studio/PLAYBOOK.md.
8. **Save progress:** update PROGRESS.md + commit to forge after every piece (and every 20 minutes). A cut-off run loses at most one step.

## 5 · Usage plan (fail gracefully)
- Priority = play order R1 > R2 > ... > R9 (dungeons last), then pass 2 from R1. Never start a piece that can't finish in the usage left: if under ~25% of the 5-hour window remains, finish/ship the current piece and stop.
- Cheapest checks first (screenshot at play zoom vs ref) before any long run. One reviewer pass per round, not several.
- HARD STOP (his words, 23 Dec 5:55pm): "fail gracefully until u hit the 5 hour limit. if the limit resets do not continue aftrewards". When the limit is hit, stop. Nothing restarts automatically after a reset.
- If usage cuts out mid-piece: PROGRESS.md says what's shipped and the next step. "Resume" means the next run ASHAH starts, never an automatic one.

## 6 · Reviewer calibration (summary; full log in CALIBRATION.md)
- OBJECT LIST CHECK (24 Dec, in-view round): before every ship run demo/v0.51-src/qa/view/obj.js <last live> <new>. 'gone' must be 0 unless you meant it. New story spots can silently remove a town's houses.
- REVIEWER RULE (Ashah 24 Dec, in-view lesson): every reviewer brief carries this. Any close-up, full-screen picture or first-person shot = automatic FAIL for that moment, however readable. If a small act can't be read, ask for better staging or play IN the game view (the player does it, the world reacts, light, sound, pause, camera drift, other sprites' reactions). NEVER suggest a close-up. Also score art-style unity: anything that looks pasted in from another style fails.
- Stricter than him: his 9 = reviewer 7-8. Reviewer 7.5-8 ≈ his "so good" (skull-flames r4). Reviewer 6 ≈ his "honest level" (Smell entrance 5.5 / room 6).
- Target: 7+ on the FIRST draft. Every first draft under 7 writes a calibration line: what the board missed.
- The reviewer gets harder over time: each logged miss becomes a question it asks next time.

## 7 · Report to him (one message per shipped piece, then quiet)
Version · what's new · screenshot at play zoom next to the PLACE ref · honest score · time taken · the one lesson and what changed because of it. No dialogue shown. Australian spelling.

- CALIBRATION v2 (25 Dec 12:37am, Ashah's board): see top of CALIBRATION.md. Reviewer applies all 7 rules; fix order: camp, pond, cliff, guard, fireflies/blob, mine rails, port water.

- SHIP CHECK (25 Dec 2:20am, valley lane): before every ship also run build/qa/chunks.js (last live vs new) at a jump point in your area; any ground square changed that you did not mean to change = no ship. v0.56 shipped the caravan lake as brown stripes. Used on the final Act 1 run too.

- ROUND CYCLE (Ashah, 25 Dec 2026 2:26am; 2:29am: potential to 10 is the PRIORITY before finish to 9; reviewer potential notched down, old 9s = 7.5-8): rounds alternate. A POTENTIAL round raises the ceiling (the idea, staging, set piece, what the moment could be), then a FINISH round brings the execution up to meet it. Milestone = potential 10 across the board, even with finishes around 7-8. Each round says which kind it is, and the reviewer scores both. Tonight (deadline 12pm): round 2 = potential, round 3 = finish, because he plays at noon.
- READING THE TWO NUMBERS (25 Dec 2:35am, agreed with Ashah): finish can never pass potential. A potential round often DIPS finish for a round (new idea = first draft); that is healthy and is not a reason to revert. Warning sign = finish rising while potential stays flat for 2+ rounds (polishing a hit ceiling): switch to a potential round. Finishing can correct the potential estimate either way.
- SHIP RULE BY ROUND TYPE (25 Dec 2:36am, replaces 'ship only if finish rose' in brief item 11 for potential rounds): FINISH round = ship only if finish rose. POTENTIAL round = ship if potential rose and nothing is broken or fake-looking (calibration v2 rule 2); a finish dip of up to 1 point is allowed.
- PLAY TESTS FEEL (Ashah 25 Dec 11:54am): every play test also logs pacing risks by play style (wandering, nothing-happens interactions, straying), the emotion at each stage (no boredom/confusion/frustration; state-changing key moments; undercurrent of wonder, intrigue, immersion, wanderlust, surrealism, whimsy), and plays as each player profile, honestly. Full text: forge/studio/PLAYBOOK.md.
