# BRIEF P2-R3-valley-end · pass 2 · eps 6-8 (v1.0, 24 Dec 2026)
[TIMEBOX 12m] Run `date` at start; before 12 minutes pass, stop, save files, and return what is done + what is left. (per step)

1. READ FIRST: READINESS-4am.md (sections 1-6), CALIBRATION.md, PROGRESS.md, then the pass 1 brief BRIEF-R3-valley-end.md and its as-built notes. Run check_fresh.py against the newest lock. Lenses: cult classic guide, six ideals, light theme (forge/games/scape/vision/light-theme-v1.0.md).
2. WELD BASE = the newest live build (read PROGRESS.md). Never rebuild from an old base; every earlier round's work must still be in.
3. PERSONAL PLAYTHROUGH FIRST (Ashah 3:52am): play the section from its start with real keys as a first-time player. Log what feels off (pacing, clarity, mood) BEFORE changing anything.
4. PASS 1 SCORE: 6.5 / 8.5. Goal = lift toward 9 (reviewer 7-8 = his 9). Score finish AND potential separately; never raise a score.
5. FOCUS: sleepers must read as asleep; well vs gate moment; autumn recolour on every tree kind; road-out ends. Valley must LEAVE changing (off its lushness, obvious rot), not dead.
6. Locks first: never change a locked line or eps 1-3 / dam / house interior. Drafts stay drafts.
7. Glitch check (layering, jitter, stuck spots, inaccessible areas) + play-test every fix with real keys.
8. Ship to Catalyst (ship.py) with the honest score; update the jump-to-beat menu, tracker, PROGRESS, CALIBRATION (lesson), as-built notes.
9. STEP 7a: replay the touched episodes and swap only the beats-book pictures that changed (forge/games/scape/story/beats/shots/README.md). Look before swapping, because false alarms happen.
10. HARD STOP: at the 5-hour usage limit, fail gracefully. If the limit resets, do NOT continue.

11. LIFT RULE (after ranch P2 shipped at 6.5/8, unchanged from pass 1): cap bug-fixing at about a third of the round. Before building, name the 2-3 weakest MOMENTS per episode from the pass 1 reviews and lift each to 7.5+ finish. RE-SCORE after the fixes. Ship only if finish rose, or say plainly why it didn't.
12. WEAKEST MOMENTS from the pass 1 reviews (lift these first): ep 6 (6.5/8) opening saw can't be heard and the first mudslide is a small lump, not a hill coming down; ep 7 (6.5/8.5) sleepers must read as asleep and the well sits on the gate moment; ep 8 (6.5/9) the hill slip needs weight, the light pole stands in front of the mud, cliffs cut into thin strips west of the north lane.
13. IN-VIEW RULE (Ashah 24 Dec 9:07pm AEDT, overrides every earlier close-up lesson): never leave the top-down 3/4 game view. No close-ups, full-screen pictures or first-person shots (only exception: his Act 2 spirit embrace). Every story point is played or staged in the game view with the game's own sprites, light, sound, camera drift and other people's reactions. Settle HOW each story point plays in the game view while writing the brief, before building. Off-view scenes: OFF-VIEW-SCENES.md. All 18 are being replaced by the thread "Replace close-ups with in-game moments": weld on top of its versions and never redo them. Your reviewer brief must carry the REVIEWER RULE (READINESS section 6).

## NOTES FROM P2-R2 (24 Dec, v0.51)
- Finish did not rise (6 / 8.5). Cause: every villager has one front-facing drawing, so nobody can react. In this round draw FIRST, then stage: a side view, a back view and one acting pose for the people each key moment depends on (ep 7 sleepers above all: a lying-down drawing).
- Reusable from demo/v0.51-src/kp2.js: near51 (camera steps in on the same pixels), P51.pan (camera drift), SPLIT51 (a talk pauses, the act plays, the talk goes on), act51 / tick51 / arc51 (acting and hand-overs), BRK51 + CAP51 (a thing on screen breaks into its own pixels and falls; good for the mudslide and the hill slip), fall37 (dust).
- Name moments in reviews by what a person would see with the words hidden, and give fast events a picture every quarter second.
- Run qa/look.js joins (day and night, both sides of every join) before the first review.
