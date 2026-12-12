# Final pass 3: world sweep of v0.31 (PAGE-v031.html, copied to /tmp/fin3/PAGE.html)

Severity: S1 = breaks a rule the owner named and is easy to hit; S2 = visible glitch on a normal path; S3 = edge case or polish; S4 = note.
States: **A** = jump 17 (Kindlewick clerk, Ranger only). **B** = A with e35-e46 marked done, plus the witch, papers=cargo (the world as it stands before ep 20/21).
Everything is under `/mnt/project-files/scape/qa/final-v0.31/`: `shots/` (day and night per spot, B), `shotsA/` (A), `ov/` (block overlays: red = blocks added by the k-file wlBlock wrappers, blue = base grid/v17/NPC blocks, edges only), `tools/` (the scripts, plus the raw items-*.json, walls-B.json and jit.log). The source is not edited.

## How it was checked
1. **Depth sweep (probe.js):** a 440x260 grid over the whole 6240x4080 wild map in A and B, about 20.6k draw items. drawSorted was wrapped to capture the items each frame. Each item was drawn alone on a cleared canvas to measure its real opaque foot, and that was compared with its sort `y`. Then I counted the walkable hero spots (`!wlBlock`) where the sort order disagrees with the picture. "Hero on top" is `y < hy < foot`; "hero hidden" is `foot < hy < y`. I also checked solid tall items whose base is walkable, which would let the boy walk through them.
2. **Wall sweep (walls.js):** wlBlock on an 8 px grid, minus the base blocks (WL_CG, v17Block, v17GateBlock, wlNpcBlock). That leaves the blocks the k-file wrappers add: 113 clusters, which I clustered and overlaid on screenshots. It also lists base-blocked cells that sit on road or plank ground.
3. **Followers (shots.js, jit.js):** the boy was placed at 28 places from the episodes, then walked with real arrow keys (right, up, left). Ranger and witch positions and facings were sampled for 3 s after each stop and checked against solid ground (wlBlock, free, solid29), water (wlClass15 = 2) and NPC boxes.

Result in brief: the y-sort is clean almost everywhere. The trees, roofs, walls and the fig all sort correctly (0 walk-through solids in either state). The k-file blocks all match something drawn (water, stage, stalls, gatehouse, shed fronts, bus). The issues below are what is left.

---

## Bridge / Container (ep 10, k36)
**S1-1 · Flood pools are drawn every day after ep 10, and you walk on top of them.** Pools at FLOOD36 (3782,1906), (3804,1930), (3828,1954). In B (any later day, hour < 18.7) the three grey pools are fully drawn across the creek, the boy and the Ranger stand on the water, and the pools no longer block. Probe: 960-1189 walkable "on top" cells per pool. Shot: `shots/r07-strip3800-day.png`, `ov/w16-ov.png`.
Cause: `k36.js:451-452`. `fal = done36() ? clamp(1 - (hour - 18.7) / 1.3) : 1` depends only on the hour, so the "water going down" restarts every morning and the pools come back each day. The block (k36:472) is correctly off once done36().
Fix: record the day when ep 10 ends (`e36.dday = story.day` in the done handler), and use `fal = done36() ? (story.day === e36.dday ? clamp(...) : 0) : 1`.
**S3-1 · Before ep 10 (state A) the pools are only partly blocked.** The ellipse block (40x17) is smaller than the drawn pool (about 90x40), so the edges are walkable and the boy is drawn over the pool edge (probe A: 52-142 cells per pool). Fix: widen the block to `/45` and `/20`, or shrink the pool art to match.

## Kindlewick south gate (k45 / follower code)
**S1-2 · The witch stands on the sandstone cliff face below the gate road, and stays there.** She is at (4492,1676), with the boy at (4462,1650). All three walk tests and the night shot leave her there, and `wlBlock` is true at her feet. Shot: `shots/r15-southgate-day.png` (the blonde girl on the cliff columns), or `shots/montage-southgate-lighthouse-overpass-lane.png` top-left.
Cause: kfix29's `nudge29` (S2-5) and its f14room rejection only cover the **Ranger**. The witch (ep 17 on, via stubs17/k44) takes a follower slot without the solid test.
Fix: in kfix29.js, run nudge29 for every `party` member (loop `party`, not `p.id === 'ranger'`). In the f14room wrapper, reject `solid29(x,y)` for all members.

## First haven gate (k32, base follow)
**S2-1 · The Ranger circles the boy while he stands still.** Teleport to (960,2930), then walk right 0.9 s and stop at (995,2930). From 3.5 s after the stop and for 3+ s more, the Ranger walks a 40x30 px loop around the boy: (1014,2918) to (977,2933) to (997,2946) to (1018,2926) to (990,2915) and round again, facing 3, 2, 5, 7, 2. The witch stays put. Log: `tools/jit.log`, rerun with `tools/jit2.js`. A loop like this reads as jitter or pacing. After later moves he settles in one spot.
Likely cause: the f14Slot target sits on the wall bench or stall area (k32 bench, STALL35). f14room/nudge29 rejects it, the next slot is rejected too, and the slots alternate between sides. Each `fol14Member` tick re-picks the slot.
Fix: in fol14Member, hold the chosen slot while `hero` hasn't moved more than 6 px (cache `p.slot` and `p.slotHero`), and only re-pick when the boy moves.
**S3-2 · Facing flips while standing.** Both followers changed `dir` once while standing still 3.5 s after the boy stopped (havengate, overpass). This is a single late turn, not an oscillation. Fix (optional): only turn towards the boy when he has stopped for less than 1 s.

## Ranch / M1 (base follow)
**S2-2 · The Ranger stands inside a shrub in the ranch yard.** At the dam path, after walking up at (229,200), he stands at (249,202) with `!free()`, and he's drawn inside the round bush (bottom-left of `shots/montage-ranch-haven-oldone.png`, `shotsA/a03-dam-day.png`).
Cause: nudge29/f14room check `free()` only in the wild path (or only in convo/rest). In `out` the follow slot is not rejected when it's on a prop.
Fix: apply the same `solid29` slot rejection in every scene (it already handles `!free`).
**Ranch and haven unchanged:** none of k40-k48 or kfix29 touches `out`/`haven` (grep), and the shots (`shotsA/a01-ranch-day`, `a02-haven-night`, `a03-dam-day`) match the M1 layout: house, yard, crate, troughs, haven gatehouse with lamps. No regressions seen.

## Kindlewick, Chandlers' Lane (k40)
**S3-3 · The lampwright's hanging sign sorts 38 px too low.** The item at (4978,661) is drawn with its foot at y=623. A boy walking the lane at y 625-660 under the sign is drawn **behind** it (84 walkable cells). Cause: k40 pushes the sign item with `y: shop y + ~33` (KW40.sign 4978,628). Fix: push it with `y: KW40.sign[1] - 2` (or use the shop-front y 660 minus the bracket height). Shot spot: `r28-sign4978` (taken last; check the lane shot `shots/r12-lane-day.png` for context).

## Fig and big oaks (kfix29, base)
**S4-1 · Hero over the surface roots.** Fig (1806,2484) and the big oak (1427,2496) have roots painted 5-7 px below their sort y, so the boy steps on top of the root tips (128 and 31 cells). This reads correctly (the roots are flat on the ground). No change needed.
**S4-2 · Small posts at (4270,1320), (1520,3292), (4835,1380) and a stump at (5224,1982)** are 4-10 px off. Only 10-32 cells, and they look fine in the shots.

## Overpass / crew camp / lighthouse / port / orchard / Old One
No depth or wall issues found in the probe or the overlays (`ov/w15`-`w18`, `shots/r08`-`r21`). The lighthouse, overpass and port blocks match their art (red boxes on the building fronts only, doorways open). Layout reads: the crew camp sits at the overpass's broken end, with its fire, fridge, board and drum around the string. The port's shed faces the shore, with the store and cook along the road. Kindlewick's wax chain runs square to Chandlers' Lane to the dip and wick sheds to the Wax Yard to the cart gate to the fells road. **S4-3:** in `r19-oldone-day.png` the followers are drawn semi-transparent at the Old One shore. That is probably the fadeIn after the teleport or k43's dusk ghosting; please confirm it isn't permanent in daylight.

## Invisible walls
No clear-ground invisible walls were found. All 113 k-file block clusters sit on drawn water, buildings, stalls, the stage, the bus or the gatehouse (`ov/montage-w01-w04.png`, `ov/montage-w15-w18.png`). **S3-4:** 60 base-blocked cells sit on road ground. The main groups are (512,2816) with 8 cells (path into the haven's west wall tower, `ov/w12-ov.png`: the dirt path runs north under the wall with no gate) and (256,3904) and (320,3904) with 6+4 cells (the road by the bus). Both are walls drawn over an old road line, so they're not "invisible", but the path art should stop at the wall. Fix: end that WL_ROADS segment at the wall, or draw a blocked gate there.

## Art cohesion (spot checks)
**S3-5:** the ep 10 flood pools (pool36Draw) are flat grey-blue slabs with a dark outline, with no warm or cool tone split or lit lip. They read as concrete next to the teal creek. If they stay, give them a lit top edge and a creek-teal tint. Everything else seen (Kindlewick facades, lane, yard, port, lighthouse, crew camp) keeps the 3/4 view, the coloured outlines and the warm palette.
