# Fix round 1 on the v0.31 final-pass reports, built as v0.32

- **Source:** /tmp/v21/src. The pre-fix copy is in /tmp/v21/src.prefix-r1.
- **Build:** `build21.sh "Scape · Act 1 (demo v0.32)"`, then patch_s20 to make FINAL.html.
- **Checkpoint:** the changed src files, FINAL.html, PAGE-v032.html and nolig.py were copied to demo/v0.29-src/.
- **Evidence:** in `fix-r1/` (shots, logs, probe scripts).

Changed files: k32, k34, k36, k40, k42, k44, k45, k48, kfix29, plus the build step /tmp/v21/nolig.py.
Nothing in days 1-3 changed. The only change that applies to the ranch is a follower-slot rule for one shrub, which affects only party members (there are none in M1) and not the hero's collision. The opening is untouched.

## 1 · season-run B1 · the haven bell cut fires after ep 4 — FIXED
- **Change:** k32.js:84. `vhStep()` now also returns early on `e.paid`. Once ep 5's trade is done, the visiting-hour bell cut never runs again. The gate still opens at the visiting hour (unchanged).
- **Test:** probe6e.js (from season-logs) on the new PAGE. At 1509,2178 at 06:10 the hero stays put: no teleport, no clock jump.
- **Test:** m2t solo, step 6e. In both season runs the ep 6 end state is `wild 1509,2178 at 6.20`. Before the fix it was 919,2900 at 13:06.

## 2 · season-run B2 · the quest says "It wants salt" after ep 5 — FIXED
- **Change:** k32.js:286. A new `e.paid` branch in the questText wrapper:
  - before the bus: "The old highway, at dusk. Her long way round.", or at 17:00-23:30, "The bus stop on the old highway. The twenty-past."
  - then "Stay put."
  - then "The arrows all point one way."

  These are the existing ep 6 lines, reused.
- **Test:** b2.js read each text off the HUD element: paid at 10:00, paid at 19:36, bus told, and arrows. In m2t and both season runs, "5j paid" now shows the highway line.

## 3 · season-story S1 — FIXED
- **k45.js:120:** "Night things up to the stalls, and everyone saying they came up after you lot did."
- **k45.js:158:** "Till the square's clear."
- **k40.js:533:** "Kindlewick. Her usual, wrapped, in your pack."
- **k40.js:535:** "Her usual, in your hands."
- **k48.js:135:** "not long back" (was "last month").
- **k48.js:137:** "Never has been."
- **Tests:**
  - Both k45 lines read from the talk box in t18 false and t18 cargo.
  - The "in your hands" line read from the HUD with e40.gift set.
  - The k40:533 daytime line is currently shadowed by a later wrapper ("At the bell, they say..."). It changed anyway, but it may not show.
  - Both k48 lines appear in t21's said.txt on both branches.

## 4 · season-story S2 — FIXED
- **k34.js:161:** "Like at the dam. It's woken up."
- **k44.js:227:** "Like at the dam. Again."

  Neither line names what came out at the dam any more. Both read from the on-screen caption: the ep 8 one by driving step34 in hear2 with R34.big=3, the ep 17 one by calling slipFill44 in u44d at half hearts.
- **k48.js:151:** one new line in lamp48, shown only when line40 is held: "One of her new wicks, out of the waxed paper." It has no explanation and no meaning attached. It plays just before "The wick takes it slowly...". Read in-game in t21w (t21 with line40 added; t21w-false-said.txt, line 41). The season run carries line40 into ep 21.
- **k42.js:177:** "It came over from the far trees. Not dead. ..." ("in spring" removed). Read from the talk box in t15 (weld-v0.30/t15/ep15-run.txt).
- **Not done:** the booklet edit (story-beats :258). It is outside src.

## 5 · world-sweep S1
**S1-1 · the flood pools: FIXED.**
- **k36.js:429-430:** new `pool36Fal()`:
  - 1 until ep 10 is done
  - then it fades from 18:40 to 20:00
  - then 0 for good, once `e36.dry` is set
- **k36.js:464:** sets `e36.dry` at 20:00 or later, or at any hour before 18:40 after done. This also fixes old saves.
- **k36.js:453:** the draw uses `pool36Fal()`.
- **k36.js:475:** the block uses `pool36Fal() > .25`, so the pools are solid while they are visible. The ellipse is widened from 40x17 to 44x19 so it matches the art (this also fixes S3-1).
- **Test** (state probe and shots, `fix-r1/pool-mont.png`):
  - Before ep 10: pools on and blocked (centre and edge).
  - Done at 19:00: fal .77, blocked. At 19:36: fal .31, blocked.
  - At 20:03: dry=1, gone, walkable.
  - Next day at 10:00: gone and walkable, with the bridge visible.
  - t10 still passes, ending with `dry:1`.
- **Note:** the pools still show *before* ep 10 starts, as the flooded low road. Removing them there would open the road east early. Say if you want them hidden before ep 10 too.

**S1-2 · the witch on the cliff at the south gate: FIXED (hardened). The original case could not be reproduced.**
- nudge29 already ran for every party member. The witch was not excluded.
- The likely cause in the sweep was the harness: the over36 cut was still pending, so a follower whose `wait > 0` was frozen during a cut and nudge29 skipped her.
- **kfix29.js:117:** nudge29 now also moves a waiting follower during a cut or convo.
- **kfix29.js:123:** a nudge spot must have a clear walk line from the boy.
- **kfix29.js:132-133:** a new unstick for every follower: if one is stuck going for the slot (stuck14 > 1.2 s, no clear line to the boy) while the boy stands still, she is put beside him.
- **Test:** the witch was forced onto the blocked cell 4492,1676 during a cut, during a convo, and in free play. Each time she is moved off at once to a free cell.
- **Test:** clean walk tests at the south gate leave her on the stair or the ground at its foot (`fix-r1/southgate-ArrowUp.png`).
- The ground left of the stair is walkable in the land grid and drawn as dirt, so standing there reads correctly.

## 6 · world-sweep S2
**S2-1 · the Ranger circling at the haven gate: not reproduced; a preventive fix is in.**
- Not reproduced on the old page or the new one: jit.js copied exactly, plus fol.js, with and without a stale trail.
- **kfix29.js:135-138:** f14Slot is wrapped so a follower holds the slot he picked while the boy hasn't moved more than 6 px. He only re-picks if that spot stops being free.
- **Test:** haven gate walk tests (right, up, left, 40 samples): Ranger pos1/dirs1 in every run.

**S2-2 · the Ranger in the ranch shrub: FIXED.**
- **kfix29.js:106:** PROPS29 adds the round yard shrub `[245,203,15,8]` in scene `out`. It applies to follower slots and nudges only; the hero's collision is unchanged, so there is no new wall.
- **Test:** walk tests at 229,200 (up, down, right, left). The Ranger settles beside or behind the bush, never inside it (`fix-r1/ranch-ArrowDown.png`).

## 7 · m1-regression · the title tagline "demo v0.21" — FIXED
- The string came from the build step /tmp/v21/nolig.py:3, which replaced 'demo v0.17' with 'demo v0.21'. It now reads 'demo v0.32'. Copied to the checkpoint as nolig.py.
- **Check:** FINAL.html has `class="tagline">Act 1 · demo v0.32`.

## 8 · S3s
- **Lampwright sign (S3-3): NOT changed (false positive).**
  - I tried sorting the sign at `KW40.sign[1]-2`. The shop building then drew over the sign (`fix-r1/sign-mont.png`, panels 2 and 4), so I reverted it.
  - The walkable cells "under" the sign are behind the shop building, where the boy should be hidden anyway.
- **Path into the haven wall (S3-4): not done.** The road points are moved by pre21 at build time, so this is not a quick, safe edit.

## Test results (new PAGE.html)
- **t7-t21, real keys:**
  - All exit 0 with `errors []`: t7, t8, t10, t11 leave and keep, t12-t17, t18 false and cargo, t19, t20 false and cargo, t21 false and cargo.
  - t9 reports FAIL only on its known quest-text expectation; its `errors []` is clean.
- **m2t, solo:** exit 0, `errors []`. The ep 4-6 chain is fine.
- **Season run, false branch:** End of Act 1 reached, 0 page errors.
  - Breaks: ep 11 not done (the known S3-b drum/sleep prompt flake, auto-patched), and `papers17 if false` (known test hygiene).
  - B1 and B2 are gone.
- **Season run, cargo branch:** End of Act 1 reached, 0 page errors, BREAKS [].
- **build/err.js:** no errors. "SKIPPED 1" is the same as before.
