# Fix round 2 on the v0.31 scores (scores-r1.md fix list), built as v0.32

- **Source:** /tmp/v21/src. The pre-round copy is in /tmp/v21/src.prefix-r2.
- **Build:** `build21.sh "Scape · Act 1 (demo v0.32)"`, then patch_s20 to make FINAL.html. The tagline reads "Act 1 · demo v0.32".
- **Checkpoint:** demo/v0.29-src/ now holds k32, k33, k36, k37, k38, k40, k42, k43, k44, k45 (.js), FINAL.html and PAGE-v032.html.
- **Evidence:** in `fix-r2/`: shots at the top level, test logs in `logs/`, probe scripts in `tools/`.
- **Locks:** nothing in days 1-3 or the opening changed. The one engine-level fix (the plaza talk box, item 1c) is gated on `m2On()`, so it is live only after the dog is gone.
- **Scope:** no new places or systems. Every line is short and plain. No names. Grandma is not mentioned in any new line.

## 1 · Ep 4 · Visiting Hour — DONE

**a. The hour runs where you can see it.**
- **What:** a handbell woman walks once round the fountain from noon to one, and ends at the stair down to the gate. A small brass bell swings in her hand.
- **Where:** k32.js:96-109 (`ring32`, `ring32Step`, a drawFolk wrap for the bell). Her position is set by the clock, so every 0.17 h a talk costs shows up as her having walked on. She moves at about 5 px/s.
- **Her lines,** chosen by how far round she is:
  - "(She rings it once, at you.) Once round, love. Then the bell."
  - "Can't stop. The hour doesn't."
  - "Nearly round."
- **Look:** shots e4-01 (noon, at the stair), e4-02 (moved), e4-05 (12:49, far side) and e4-06 (her line in the talk box). Her path is clear of the planters and the fountain, and there's no overlap or jitter.

**b. Searching the wall.**
- **What:** during the hour, the hall doors open to visitors.
- **Where:**
  - k32.js:111 wraps `v17HallDoor`.
  - k32.js:112-118 wraps the wall's look in hall17.
  - `insideHaven32` now counts hall17 (k32.js:55), so the button woman and the bell still find him there.
- **Lines:**
  - First look: "Names. Hundreds of them, carved in branches. Families, all the way back." / "You look for hers. You don't know which branch to look on." / "One branch is scratched right out. You look at that one longest." / then the handbell, "Somewhere round the far side." or "Nearly back round."
  - Later looks alternate between "You start again at the top. Hers could be any of them." and "The low branches, where the new names are. Then the old ones.", each followed by the handbell line.
  - Each look costs 0.17 h, the same as asking someone.
- **The bell:** at 12:56 "A hand on your sleeve..." plays in the hall, then the bell, and he ends outside the gate.
- **Shots:** e4-03 (the hall) and e4-04 (the wall look).

**c. A bug found while testing (pre-existing, it affected the whole plaza).**
- **The bug:** r19's havenStep closes any talk box whose speaker isn't one of its own old NPCS, every frame. So in the plaza, every say2 line was invisible: the "nobody knows her" folk, the boy's lines, and "You've got her hands".
- **The check:** the same thing happens on the fix-r1 build (PAGE-v032 before this round).
- **The fix:** k32.js:93-95 wraps `talkClose`. In the haven scene, while a say2 convo is running and `m2On()` is true, the convo owns the box. The convo's own close (`convo = null` first) still works.
- **Shots:** e4-08 (a visitor line) and e4-06 (the ringer).

**Tests:**
- Real-key run (logs/e4.log): the gate, the bench wait, walking in at noon, walking up to the hall doors, Enter, two wall looks, out, the hands, the bell. End state `wild 919,2900 13.16`, with the quest on "Somewhere to sleep". errors [].
- m2t solo (logs/m2t.log): 4a-6e unchanged, errors [].

## 2 · Ep 15 · The Grey Orchard — DONE (k42.js)

**The keeper (k42.js:173-180).** One line per state, and no line is shared between states:

| State | Line |
|---|---|
| Before the episode (as in k26) | the original triplet, unchanged |
| Met, before the hive | "You get so you can hear one giving up. The middle goes quiet first." |
| Night, before the lift | "Every night a few less of them get up and walk home." |
| While carrying | "She looks at the box in your arms for a long time." / "(Quietly.) Walk like it's asleep on you." |
| After it's in the wall (for good) | "It's still going. I put my hand on the stone this morning to make sure." |

**The dusk sit (k42.js:182, plus `card42q` at :196).** It's now one short card: "You wait with her on the crates. Then it's dark." It takes 4.1 s instead of 6.2 s, and goes straight to the night. The long, wordless sit is left to ep 16 alone. Shot: e15-card-sit.

**The dawn after-image (k42.js:189-195, `still42`).**
- After the dawn card he stands at the shelter stone with his hand on it, and the Ranger comes up beside him and does the same. There's no dialogue, only two captions:
  - "Your hand flat on the stone. Warm. You stand there and don't move."
  - "The Ranger puts his hand on it too. He doesn't move either."
- Then the existing morning lines and the pan to the fells play.
- Both of them are held in place for the length of the cut, so the follower code can't pull the Ranger away. Shot: e15-dawn-after-image.

**Tests:**
- t15, twice: errors [], the episode ends done, and the new lines are in out/t15.
- A probe for each keeper state (the carry, before the hive, night) read every line from the talk box.

## 3 · Ep 16 · The vision panel — DONE (k43.js:157-172)

- **What changed:** the dithered rectangle at the top of the screen is gone. The pictures now rise in the pond just above the creature's head.
- **How:**
  - It's placed in world space (centre OLD26 - 149, -84).
  - The mask is a soft, wavering ellipse: an irregular edge made of three moving sines, and a smoothstep alpha in 6 steps.
  - It is multiplied by a blurred water mask built from `bits21`, so it never spills onto the grass or the body.
  - Each row is rippled by one pixel, and faint light-lines cross it.
  - It rises 7 px as it fades in.
- **What didn't change:** the timeline and the picture painters.
- **Checked by eye:** shots e16-t16-02..06 and the two montages. Tide, under, shore, hands, grass and town all sit inside the pond above the head, with soft edges. There is no rectangle, no overlap with the head or eye, and no jitter.
- **Tests:** t16, twice: errors [], no words during the sit, and it ends done at 21.41.

## 4 · Ep 18 · Bad Papers — DONE (k45.js)

**A known face turns away (k45.js:176-183, plus the step call at :192).**
- **Who:** the loud render-crew boss from the vats (ep 13: "MIND YOUR ELBOWS...") is in plain view of the papermaker's yard.
- **When:** once he has chosen papers or the tag, and he walks off from her yard.
- **The look (a say caption, no dialogue):** "Over at the vats, the loud man from the render crew looks up and sees you. He turns round to his copper, and stays turned."
- **His sprite:** it faces away from the boy for the rest of the episode.
- **If you talk to him:** "He doesn't turn round. He stirs the copper like it needs all of him."
- **Note:** the boss only stands at the vats in working hours once ep 13 has been played through (`in40`). The t18 harness never sets that, so the beat was tested with tools/e18.js, which sets `e40.in` the way real play leaves it.

**The gate echo (k45.js:147-148).**
- **Name:** "You hold the papers up to the bars. He doesn't take them. He reads the name off the top line, out loud." / "You're still waiting for him to call yours." / captain: "...Well? That you or not?" / "You nod. A beat late. He looks at you a while, and lets it do."
- **Tag:** "You hold up the tag." / captain: "(He reads it out.) Two-oh-nine." / "He nods, as if a number's about right."

**Tests:**
- e18.js on both branches, on real keys: the turn fires while walking west from the yard, he gets "to talk" from the boss, then the gate echo. errors [].
- t18 false and t18 cargo: errors [], and both echoes are in the captions.
- Both season runs: the echo is in the log.
- Shots: e18-f-r2-turned, e18-f-r2-boss, e18-c-r2-gate-echo.

## 5 · Season · after-states for the road's one-shots — DONE

Each one is gated on a *later* episode's done flag, so none of them shows on the morning the episode ends.

**Ep 6, the bus stop.** Gated on ep 8 done (`story.h2done`).
- Look at the stop post (k32.js:197-199):
  - she went home: "Her flowers have dried on the bench. Nobody's moved them."
  - she stayed: "The timetable on the post has faded white. You can still make out the twenty-past."
- Person line, if she stayed, said once (k32.js:190): "(She moves her bag along the bench so you can sit. She doesn't look away from the road.)"

**Ep 7, the arrow tree.** Shows once his arrow has been pulled.
- k33.js:295 and 326-328: the first look now reads "Low down, where they're thickest, one small clean hole. Where yours came out." It then cycles with the other two lines.
- No person is left there.

**Ep 10, the container door.** Gated on ep 11 done.
- k36.js:386: "Your name, gone over twice, and the dog under it. Under the dog, a name you don't know. The scratches are still pale."
- The stranger has gone.

**Ep 11, the overpass.** Gated on ep 12 done.
- A look at their fire (k37.js:183-186): "Their fire, going like it never went out. A new hubcap nailed up by the door, shinier than the last."
- The hubcap, said once (k37.js:155): "New hubcap. Shinier. Still get called the same."

**Ep 12, the lighthouse.** Gated on ep 13 done.
- The keeper, said once (k38.js:130, 137): "Lit her every night since. I go up on my hands and knees. Takes me all evening."
- The logbook (k38.js:177): "Your two lines. Under them, in his hand, shaky, one word a night: "Lit." "Lit." "Lit.""

**Tests:**
- tools/ast.js on real Enter keys (logs/ast-run.txt). Each look or line was read from the talk box. The negative cases show no prompt (ep 6 before ep 8; the fire before ep 12), and the previous lines still play before the gate (the door before ep 11, the keeper before ep 13).
- The episode tests are untouched: t7, t10, t11 leave and keep, and t12 all give errors [].
- Shots: ep6-bus2, ep6-bus3, ep7-tree, ep10-door, ep11-fire, ep12-keeper, ep12-log.

## 6 · Season · the Ranger at the bells — DONE (k40.js:573-581)

- **What:** k25's built beat is restored as it was: "He's gone from beside you." / "You find him under the wall, hands flat over his ears." / "You stand next to him. You don't say anything." / "The bells go on for a long time. Then they stop." / "...Thanks."
- **Line 568 is left as it was:** k40:568 still sets `bells25` on, so nothing else fires. A wrapper clears it for one call when the window is open, and records `S17().bellsR2` once the beat has played. It plays once only, old saves included.
- **The window:**
  - after ep 14 is done, and before ep 17's first cellar is cleared;
  - never while the hive is out in ep 15;
  - only within 170 px of the cart gate / WALL25, which is the way out to the orchard, where k25 puts them under the wall;
  - k25's own conditions still apply on top: 21:00-23:30, in town, with the Ranger along.
- **Why this window:** the first version (any town night after ep 15) fired at the start of ep 17, in the square, and broke that episode in the season run. That version was replaced.
- **In play:** this lands on the night of the play, when he follows the lanterns out of the cart gate.
- **Tests:**
  - ast.js: no beat at the gate before ep 14 is done; none in the square after ep 14; it plays walking right towards the gate on keys, and ends at WALL25 with the quest unchanged; it doesn't fire again.
  - t14 re-run: errors [], and the troupe's idle lines still play.
  - Season runs: no bells cut anywhere, and ep 17 is clean.
- **Shots:** bells-card and bells-after.

## 7 · Season · dog-absence reflex — DONE (ep 17, k44.js:193)

- The first visit to her kitchen gains one line after "Your chair's pulled out for you.": "The rug by the stove, nothing on it. Your hand goes down by your knee anyway." It doesn't name him.
- **Tests:** t17, twice: errors [], and the line is in logs/t17-ep17-lines.txt.

## 8 · Flags 5-6 · the old road folk (story13.js:303-312) — LIVE; the contradiction is gated off

- **Live:** `afterCall` = `story.called && !story.ranger`, which is true from the empty house until the Ranger joins (eps 4-7).
- **Moved onto the new land:** pre21 put the travellers at 1378,3344, the farmer at 1583,3001 and the kid at 2860,2257. All of them are reachable then.
- **Gated off:** the kid's line "There's a lady by the mound who trims the lanterns..." contradicts the season. It is now dropped at k32.js:119-121. This is done from k32, so story13 isn't touched.
- **Kept:** the kid's other two lines stay, and so does Gerald. Gerald is also the lizard look (interact13.js:107, live after `called`). The animal names are still flag 5, for the owner.
- **Checked:** the rest of the set (travellers, farmer) doesn't contradict the season.

## Test results (final PAGE.html)

| Run | Result |
|---|---|
| m2t (solo, from /tmp/qa30) | exit 0, errors [] |
| t7, t8, t10, t11 leave and keep, t12, t13, t14 (x2), t15 (x2), t16 (x2), t17 (x2), t18 false and cargo, t19, t20 false and cargo, t21 false and cargo | exit 0, errors [] |
| t9 (x2) | the known quest-text FAIL only, errors [] |
| e4 (probe), ast.js, e18 false and cargo | errors [] |
| Season, false | End of Act 1, errors [], all 16 segments done. BREAKS: only "papers17 if false" (known test hygiene, as in r1). |
| Season, cargo | End of Act 1, errors []. BREAKS: ep 11 not done → patched (the drum prompt read null; it's the known S3-b drum/sleep prompt flake r1 saw on the other branch). k37's new code only runs once ep 12 is done, and standalone t11 keep passes. |

Logs are in fix-r2/logs/: season-false.out, season-cargo.out, t*.log, *-b.log (the re-runs on the final build), e18*.log, ast.log, m2t.log and e4.log.

## Notes for the owner

- 1c was a real, pre-existing bug: the plaza dialogue was invisible. It's worth a glance in play.
- In ep 18 the boss's "turn" is a horizontal flip; the sprites only face left or right. The caption carries the beat.
- The bells beat plays only if he passes the cart gate at night (21:00-23:30) between ep 14 and ep 17. Most players will, on the night of the play, following the lanterns out. A player who waits till morning will miss it.
