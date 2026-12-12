# Scape v0.28 · Milestone 1 · independent checker, round 2

What I checked: the code in k30.js and k31.js (plus the older code they call: a21.js ambFinale, story17.js v19Lead, k28.js dam timing), bot21.js and the qa/ scripts, the 6 new screenshots (plus d3-dam-q.png), story-beats-v0.6.md, and p02.png and p18.png. I did not play the build.

**VERDICT: FAIL (very close).** One new S2: the new omen says the big one is coming up out of the **water**, but the finale it leads into still says *"Something comes out of the trees"*, and the spawn code puts it on the **land** side. That undoes the "not his fault" read the fix was meant to give. It's a one-line text fix plus a one-line spawn fix. Everything else from round 1 is fixed or is a deliberate deferral. The rest of this report is S3/S4 polish and one evidence gap: the real-key run is claimed, but no script or log for it is in the shared folder.

---

## Round-1 findings: status

| R1 | What | Status | Evidence |
|---|---|---|---|
| S2-1 | "neither am I" foreshadowing | **FIXED** | nag 1 is now `Go on. He's wearing a groove in that gate.` |
| S2-2 | Q drawn as a HOLD badge | **FIXED** | `kcShow('Q', hero.x, hero.y - 34)` and `kcWant = {key:'Q', x, y}` have no `hold`. In dam-prompt-r2.png the keycap has no underline. |
| S2-3 | "Not his fault" doesn't read | **PARTLY FIXED, new S2** | The omen line, the shake, the push-back, the fizz on Q while forced (`dam === 2 → slip30Fizz()`), and the finale gated on `wasOn && !slip.on` (12 s failsafe) are all in. But the finale contradicts the omen (see N2-1). The push-back is a single 18 px nudge, so the pack walks straight back (N3-1). |
| S2-4 | Narration in the boy's mouth; joke before the roll | **FIXED (enough)** | "Behind you, a happy grunt..." is now a narration banner, 0.5 s after the roll starts (d3-roll.png shows it). The two shed lines are still `['boy', ...]`, but that matches the game's own look-line convention (the hedge soldier, the well, the lizard), so I accept it. |
| S2-5 | Day 3 is one stop | **MOSTLY FIXED** | (a) The wreck stop exists, with the magpie look on day 3. But the dog only waits until you're within 56 px of the stop, then woofs and goes on (`v19Lead` 'fork'). He does **not** hold until you look, and in d3-magpie.png he is already well past the wreck. (b) The lead is not dropped after the roll. That's fine, because the yard gates are open and you can wander. Rule 2 now passes (N3-2 covers the overclaim). |
| S2-6 | "Hackles up" banner stuck under the Q prompt | **FIXED** | The omen `say()` replaces it. dam-prompt-r2.png shows only the omen line. |
| S3-1 | "Sat at the low gate since sun-up" contradicts the screen | **FIXED (by the line change)** | The line is now "been at me since sun-up". The gate itself still isn't drawn as a gate (unbroken posts in d3-gate.png). See N3-4. |
| S3-2 | "A G" half-name | **FIXED** | `Scratched in the bottom: MINE.` Stale code comment "(her initial scratched in the bottom)" is left in (N4-1). |
| S3-3 | Enemy bars stacking | **DEFERRED (logged)** | Still there in dam-prompt-r2.png: three bars stacked by the boy, and one bar half under the omen banner just above the Q. The Q itself is now clear. I agree it can wait. |
| S3-4 | Empty farm looks tidy | **DEFERRED to M2 world pass** | Still tidy in d3-roll.png (clean walls, glass door). I agree. |
| S3-5 | 56 px edge strip | **DEFERRED** | Unchanged. I agree it can stay: the strip is at the map's end, so there's no way *through* behind it, and rule 6 is about walls in front of a visible way through. Revisit if a playtester walks into it on open ground. |
| S3-6 | "!" by the shed after the bucket | **FIXED** | Not present in d3-roll.png. |
| S3-7 | Slip can end before it starts | **FIXED** | `wasOn` gate plus the `onT > 12` failsafe. |
| S3-8 | Test shots not clean | **PARTLY** | The new shots are clean of stale banners. But no real-key run script is in the shared folder (N3-6). |
| S4-1 | Duplicate dogStep wrapper | **FIXED** | One copy now. |
| S4-4 | Trim the grandfather line | **FIXED (23 words, was 27)** | `...Then the pair of them would go down the dam and come back pleased as punch.` |
| S4-5 | "love" once | **FIXED** | In the morning line instead. |
| S4-6 | "nineteen years" twice at most | **FIXED** | Twice now: the morning ("Nineteen years ago.") and home ("My bucket! Nineteen years."). |

All the listed line changes match the code word for word: the nag, the morning line, the bucket, the grandfather line, "Oh, the stink of him", and nineteen years ×2.

---

## Locked rules

| # | Rule | Result | Note |
|---|---|---|---|
| 1 | Days 1-3 locked except named fixes | PASS | All k31 changes are day-3 only. The k30 changes are the named slip work. |
| 2 | Day 3 = a day with the dog, wander and come back | PASS | Two stops now (wreck/magpie, shed/roll), gates open, a porch afternoon. The wreck stop is lighter than claimed (N3-2). |
| 3 | Grandma: no hints, orders or warnings | PASS with a note | The foreshadowing line is gone. Nag 2, "Out west. The empty place. My bucket.", turns her soft "if you pass..." into a pointed instruction (N3-3). |
| 4 | Time holds at dusk until the dam | PASS (code) | Capped at 16.9 before home and 17.9 after the swim line until `DAM27.ready`. Then about 20 s of dusk at the dam (k28). "About 5:20pm" is just where the test's walk got to: it creeps up to 5:54pm and holds there. |
| 5 | Slip as described | PASS in code, FAIL in story read | PRESS, not hold. Forced on. Can't be switched off (Q fizzes). Drains. Hearts floored at 2. Bar empty after. Refill in the mound. But the big one's entrance contradicts the omen (N2-1). |
| 6 | No invisible walls | PASS | No change. Edge strip deferral accepted. |
| 7 | Keycaps only, no names, Australian spelling | PASS | Keycaps only ("Enter / to talk" label style, as before). No names: MINE replaces G. Australian spelling and usage throughout ("ute", "tea", "sun-up", "pleased as punch"). |

---

## New findings

### S2

**N2-1 · The omen and the finale disagree about where the big one comes from.** The omen (k30 `slip30Omen`) says: *"The water goes flat. Something under it is coming up, and the pack backs off to make room."* The finale it leads to (a21.js `ambFinale`, unchanged) says: *"Something comes out of the trees. The thing from before. It doesn't stop."* Also, the spawn side flips **away** from water: `if (!free(hx + side*20, hy+2) || c21Wet(hx + side*20, hy+2)) side = -side`. With the boy at the water's edge, as in dam-prompt-r2.png, it will come from the land side, where the pack is. So the player is told it's rising from the dam, and then it walks in from the trees. That breaks the cause-and-effect the fix was built for. (The booklet also says "already coming up out of the water".)
Fix: in k30, wrap `ambFinale` for the dam case so that:
- the line reads `It comes up out of the water. The thing from before. It doesn't stop.`
- `big.x/big.y` start over the water (for example `DAM.x/DAM.y`, or the wet side), before it closes on the boy.
Keep the land side only as a fallback if the dam side is blocked for the walk-in.

### S3

**N3-1 · The pack's back-off is one 18 px nudge.** `slip30Omen` moves each live spirit 18/12 px once, and then they chase again at 0.3 speed. It reads in the still frame, but in play it's a twitch. Fix: while `SLIP30.dam === 1`, keep them at least about 60 px back from the water side (for example, set `s.state = 'idle'` with `s.tx/ty` pushed out, or re-apply the push each frame). Also add the low sound R1 asked for (`v17Audio('thud', DAM.x, DAM.y)` exists).

**N3-2 · The wreck stop is lighter than described.** In code, the dog waits at the 'fork' only until the boy is within 56 px, then woofs and goes on. The look (Enter) is optional and nothing ties him to it. In d3-magpie.png the dog is already well past the wreck while the boy reads. That's acceptable for play. But the booklet's shot caption, *"he stops at the wreck and won't come on"*, isn't true. Either make him hold there on day 3 until `D3C.magpie` (or 8 s, with a bark at the wreck), or change the caption to "he stops at the wreck and waits for you".

**N3-3 · Nag 2 points somewhere.** "Out west. The empty place. My bucket." is a repeated directional instruction. It's mild, but it's the only line on the day that tells you where to go. Swap it for something that leaves it to the dog, for example `Still here? He's not.`

**N3-4 · d3-gate.png doesn't show the gate beat.** The shot named "gate" shows no dog at the low gate and no visible gate (the left fence is unbroken posts, with one gap). The boy is ghosted under trees, and the quest line is missing from the HUD in this one shot (it's present in d3-morning). Retake it with the dog sitting at D3_GATE. Consider drawing a gap or a swung gate at D3_GATE (R1 S3-1).

**N3-5 · The bus tickets add to the missing-people thread.** R1 said that seed was at its limit. "Lined with bus tickets, all from the same day" now reads as *someone left on the bus one day*, and the booklet lists it under "What it plants". It's the magpie, not Grandma, so it doesn't break rule 3, and it's a lovely image. But it's a HIS call whether day 3 should carry a third pointer. If in doubt, drop "all from the same day".

**N3-6 · No evidence of the real-key run in the shared folder.** Every script in v0.28-src/qa/ is timestamped before the round-2 change (07:15-07:16). d3c.js still teleports home and pokes `hour = 17.85`. bot21.js teleports (`act`/`tp`), sets `damT = 181`, and pokes `amb.wt = 99`. The "morning talk to the dam fight with real keys" run may well have happened, but I can't confirm it. Put that script and its console log in qa/ and I'll take it as evidence.

**N3-7 · Booklet: stale and conflicting labels.**
- The header still says "Built status as last checked against the v0.14 sources."
- What's new says "Episodes 1 to 3 show demo v0.28", but the E01 and E02 in-depth headings say demo v0.27.
- The in-depth section E04 to E16 keeps the **old** titles under the **new** numbers. The season list says E09 is "The Struck Line" (correct), but the in-depth page is "E09 · The scratched name". E04 is "No papers" vs "Visiting Hour", and so on. The threads table (line ~794) also says "ep 9" for the old content.
Fix: add one line above the in-depth episodes: "E04-E16 below are the v0.27 build, numbered by the old plan." Or prefix them "old E04", and so on.

**N3-8 · p18 shot 2 is mid-typing.** The magpie panel shows "She's lined th". Retake it after the line finishes (or use the second line).

### S4

- **N4-1** Stale comment in k31: "(her initial scratched in the bottom)". Change it to "MINE".
- **N4-2** The roll joke uses `setTimeout(..., 500)` (wall clock). If the player opens a menu in that half-second, the caption lands over it. Use a `D3C.rollT >= .5` check in the roll step instead.
- **N4-3** `granTalk13` with `d3s31() === 3` returns nothing, which is a dead Enter (against the 8 Dec note "never a dead Enter"). In normal play it's only reachable mid-cut, but if a save ever lands between `d3s31 = 3` and `beat('d3talk')`, Grandma goes silent for good. Make k 3 replay the swim lines and `beat('d3talk')`.
- **N4-4** The omen repeats the fight's opening line ("The windmill stops. The water goes flat as glass."). Fine as an echo, but consider "The water's gone flat again." to make the echo deliberate.
- **N4-5** d3-porch.png: at 17:10, "Light's going gold" isn't visibly gold yet. The gold clock digits also sit on the gold barn roof (low contrast). Old HUD, so just logging it.
- **N4-6** p02.png is the "How to read this" legend page, not contents or what's new. So the What's new text was only checked in the .md. The legend page itself is fine.

---

## Booklet (story-beats-v0.6)

- **Truth to the build:** mostly true. Overclaims: "won't come on" at the wreck (N3-2), and "already coming up out of the water" vs the finale (N2-1, a build bug, not a booklet bug). There are stale version labels (N3-7).
- **Hidden-frame words / reference titles:** none in any title, beat, caption, or the p02/p18 pages. The only frame words are in the labelled "INTERNAL, never in the game" block, which was there in v0.5/v0.5.1 and accepted in the earlier booklet check. Keep it out of anything shown outside the team. No reference titles anywhere.
- **Episode 9 = "The Struck Line":** yes, in the season list and in M3. The old in-depth page still carries "The scratched name" (N3-7).
- **Names / spelling:** no person names in E03. Australian spelling throughout.

## Screenshots: glitch pass

| Shot | Result |
|---|---|
| d3-morning | Clean. The quest shows "He's waiting at the low gate." The dog is still crossing the yard. |
| d3-gate | No dog at the gate, no gate drawn, quest line missing (N3-4). The boy's x-ray ghost under the trees renders correctly. |
| d3-magpie | Captured mid-typing. The dog has already moved on (N3-2). The box covers the wreck, which is fine. |
| d3-roll | Clean. Narration banner, the dog belly-up beside the boy, no stray "!". The farm is still tidy (deferred). |
| d3-porch | Clean. "A swim at the dam before tea." Minor contrast note (N4-5). |
| dam-prompt-r2 | Q keycap is clean (no underline, nothing on top of it). The omen banner sits over one spirit and its bar. The three stacked bars by the boy are the logged S3-3. |

## To pass
1. N2-1: the finale line and the spawn side match the omen (the water).
2. Put the real-key run script and log in qa/ (N3-6).
3. Recommended in the same pass: N3-2 (hold at the wreck, or fix the caption), N3-7 (booklet labels), N3-8 and N3-4 (retakes).
