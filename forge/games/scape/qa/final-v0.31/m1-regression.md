# M1 regression check (final pass, check 4): v0.31

Build: /tmp/v21/PAGE.html (v0.31). The new-game gate check used /tmp/v21/FINAL.html. No source was edited.
Overall: **PASS. No real regression in the locked opening (days 1-3, the dam fight, the night after).** I found no page errors.

| # | Item | Result |
|---|------|--------|
| 1 | Full bot, part A (days 1-3, the dam, the night after) | PASS (2 known new-game timing quirks) |
| 1b | Full bot, part B onward | Failures expected because the flow changed. The bot crashes in part D. |
| 2 | Real-key day 3 (d3real.js) | PASS as a chain of real-key runs. The harness walker is flaky (see below), not the game. |
| 3 | New game by hand (FINAL) | PASS |
| 4 | Dam fight: slip prompt, Q, the dog's death and the carry | PASS |
| 5 | Page errors | PASS (none) |

## 1. Full bot: `node bot21.js PAGE.html`  (log: m1-bot21.txt)
- 98 OK, 9 FAIL, then the bot crashes at bot21.js:263 (part D, "the mound"). This matches the earlier run in /tmp/v21/bot37.txt exactly: 98 OK, 9 FAIL, same crash. That run is the real baseline for this bot. The "145/147" figure is from an older bot flow.
- Part A, lines 3-66: every check is OK, from day 1 through "the empty house". This covers the chores, the jam, the bus woman, sleep, the eggs, the haven, the stones and the wood, day 3's morning, gate and shed, the porch, the dam, the slip, the dog and the carry.
- The 2 part A FAILs are the known new-game timing quirks. "wakes in the house" sampled `scene:"out"` and "walks out to the yard" sampled `scene:"house"`: the bot reads the scene before the New Game fade finishes. Item 3 confirms the game itself starts in the house.
- The other 7 FAILs are in part B/C (Ranger joins, 1.30, 1.32, 1.33, 1.35, 1.36, mound). They are expected because the flow changed. The crash is the bot's own `TypeError: Cannot read properties of null (reading '0')`, raised by an evaluate on a missing FOLK/position, not by the page.

## 2. Real-key day 3  (all runs: m1-d3real-runs.txt; scripts: m1-scripts/)
I ran unmodified copies of d3real.js 3 times, with screenshot paths pointed at this folder:
- try1: failed at the gate walk (known flake: the hero stays at 212,191).
- try2 and try3: steps 1-6 PASS with real keys:
  1. The morning talk sets `d3am=true, d3s31=1`.
  2. Out the low gate: `wild 897,3722`.
  3. The dog waits at the wreck: `["wait",0]`, still waiting 3 s later.
  4. The magpie line plays (m1-d3-magpie.png).
  5. The shed: `d3s31=2`, roll joke caption true (m1-d3-roll.png).
  6. Home through the low gate: `out 16,282`.

  Both runs then failed at step 7: the harness's BFS `walkTo(240,200)` stalls at about (30,272), next to the low-gate corner, so it never reaches Grandma. Steps 8-13 then cascade (no `d3talk`, so no dam light and no fight).
- **Step 7 is not a game regression.**
  - Starting from the same spot (18,282), a real-key route reaches Grandma and Enter plays the full bucket/stink/porch card. It ends `[d3talk true, d3s31 3, hour 17.26, "A swim at the dam before tea."]` (m1-d3-hometalk-manual.png).
  - The collision map around the gate has a clear path, and no later module touches `free()` or the low gate: grep over k32-k48 and kfix29 found no wrappers of free, D3_GATE, d3talk or the d3s31 chain. The only code for those lives in k27, k28 and k31.
  - Fix for the harness, not the game: after step 6, step right and up first (`hold Right 400; hold Up 800`) before `walkTo`. For step 2, add a `walkTo(36,284)` plus `hold Left` retry. A patched copy is at m1-scripts/d3real4.js; its gate retry still stalls sometimes because of the same BFS start-cell issue.
- Steps 7-13 with real keys (m1-scripts/man3.js, log m1-d3real-dam-log.txt). The only state set by hand: the day 3 save, the shed done, and the dog on, which is what the morning talk sets.
  - Home talk: d3talk true, hour 17.26.
  - North gate: wild 17.41.
  - At the dam the light holds (17.43), then ready true.
  - **The fight starts at dusk: `["ambush","18.32"]`**.
  - The prompt: `SLIP30.dam=1`, keycap `"Q"` (m1-dam-prompt.png).
  - Q: `[2, slip.on=true]`.
  - After: `amb.fin true, dogC.dead true, amb.alone true` (m1-after-dam.png: "He doesn't move. And they're getting up.").

## 3. New game by hand, FINAL.html  (log: m1-newgame.txt)
- Black screen with a "Press Enter" gate (m1-ng-1-gate.png). Space does not open it. Enter opens the title, and the title theme plays at once (`cur:"music/title"`).
- The title menu works: New game, Continue (greyed with no save), Dungeon Mode, Jump to a story beat, Settings, Controls (m1-ng-2-title.png).
- New game fades to black, with silence:
  - At +0.3 s: `blk26 opacity 1, music null` (m1-ng-3-fade.png).
  - At about 1.5 s it comes up in the house: `scene:"house"`, day 1, `music/ranch-home-eb` (the ranch theme).
- He wakes in the house with "Morning. Grandma is out in the yard." and the quest line "Grandma's out in the yard already." (m1-ng-4-house.png, m1-ng-5-calling.png).
- Cosmetic, not M1: the title-screen tagline still reads **"Act 1 · demo v0.21"**; only the `<title>` tag says v0.31. Fix: have build21.sh / menu_dng.py also replace the `.tagline` text.

## 4. Dam fight
- The dream slip prompt and the Q toggle work, both in the bot and with real keys (see item 2).
- The dog's death plays: bot "after the dog: two left, the boy finishes it alone" and "go to him".
- The carry plays: bot "1.19 the carry home is played (slow, no prompts)" and "the carry is slow", then "the empty house" and "1.21 rest; the voice". All OK.

## 5. Page errors
- d3real try1-3, the patched runs, man3 and the new-game run all report `errors []` (pageerror + console.error).
- The bot crashed before printing its error list. Its crash is a harness exception, not a page error.
