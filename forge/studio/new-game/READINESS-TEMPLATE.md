# <GAME> · build readiness pack (the game's WINDOW onto the Studio Book store) · template v1.1 (24 Dec 2026)
Copy to forge/games/<game>/build/READINESS.md on day one. Every build run reads it FIRST. Update it; never restart it. Proven on Scape Act 1 (24 Dec 2026). Scape's filled copy: forge/games/scape/build/READINESS-4am.md.

## 1 · Read first, in order
1. forge/SYNC.md, then forge/house/README.md (the house method: hard rules card, worker start map, crew pass and gates, slideshow rules, science library, the knot; open the files your job needs), then forge/studio/TRANSFER.md, PLAYBOOK.md, CAPTURE.md, QUALITY-GATES.md, TEAM.md (the agent crew and its briefs), FEEL-TEST.md, FLAGS.md.
2. This pack, then CALIBRATION.md (reviewer log) and PROGRESS.md (resume record, NEXT line).
3. Run check_fresh.py against the newest lock. It must pass before anything is built.

## 2 · Sources map
For each source of truth, list ONE living file (stable name, version inside), its owner and its section in SOURCES.json: vision, locks, references board, art style standard, sound picks, deck, the book of real captures.

## 3 · Order
The rounds, in play order, each small and each shipped. Name what pass 1 must reach (no progression breaks) and what pass 2 lifts (toward 9, with personal playthroughs).

## 4 · The loop (every round)
1. Read first (section 1).
2. Start gate: the essence in one line, locks with dates, reference pictures (place or craft-only), and how each beat plays IN the game view. Pre-score the brief; don't build under the bar.
3. From pass 2: a personal playthrough with real keys before changing anything.
4. Build small, welded on the newest live build.
5. Glitch, route and break-it checks, plus one unbroken run on the final build, plus the feel test (studio/FEEL-TEST.md with this game's own wanted feelings and players, written in the window on day one).
6. Separate reviewer (REVIEWER RULE): finish and potential, off-view scenes fail.
7. Fix, re-score, ship (forge/platform/ship.py), then update the tracker, PROGRESS, CALIBRATION (lesson), and the book captures that changed.
8. Report: version, score, lesson, the thing attached.

## 5 · Usage
Builds run in separate threads, with 12-minute timeboxed agent steps. Hard stop: fail gracefully at the usage limit and never continue after a reset unless he says so.

## 6 · Reviewer calibration
Keep build/ANCHORS.md: his past calls as known answers. A judge is tested on them before it votes (TEAM.md section 5). Add your row to TEAM.md section 6.
Score finish and potential separately. Every miss is logged with its cause and changes the next brief during the run.
