# Scape · outlands v1 · review r1 (13 Dec 2026)

Independent review against the owner's pins. A 9 means "90% of the way to the finished game's visual bar".
What I looked at: side-by-side.png (all 12 rows); shots cliffs-12, falls-12, falls-22, havenwall-12, havenwall-22, lighthouse-12, coast-12, ranch-12; all 4 layering/ shots; pins n01 n03 n04 n71 n86 n24 n33 p11 p13 p31 p38 p39 p10 p14; bar haven-corner-gold-v0.2, haven-corner-night-v0.4, ranch-v0.10.2-barn.

## Scores

| # | Area | Score |
|---|---|---|
| 1 | Resemblance to the pins | 5 |
| 2 | Craft vs the haven/ranch bar | 4 |
| 3 | Cohesion | 5 |
| 4 | Fullness | 5 |
| 5 | Night | 4 |
| 6 | Glitches and layering | 5 |
| 7 | Overall | 5 |

Short version: this is a clear step up from v0.32. The water has real depth now, the badlands have colour and the haven gate reads as a gate. But laid next to the pins it still looks like a different, flatter game. The cliffs are the main reason, then the trees, then the night. I agree with every weak spot the maker listed, and I found a few more (marked NEW).

## What works (keep it)
- Water depth: the dithered darker bands away from the bank (falls-12, coast-12) are the right idea from n04/n01. It's the biggest improvement in the set.
- Lily pads with flowers, and reeds or cattails on the banks (p13). They're good where they appear.
- Tree layering: in all 4 layering shots and in ranch-12 the player shows as an x-ray silhouette behind the canopy and never walks on top of a tree. That rule holds.
- Haven gate: radiating voussoirs, a keystone, gates swung back, lit merlons. At night the two window lights and the string lights are the best warm pockets in the outlands.
- Badlands: the dead trees in brown wood with an outline sit in the world now; bleached white did not.

## Per-area findings

**Cliffs (cliffs, falls, lighthouse, fells rows).** They still read as rows of wooden posts or crates. Each tile is its own vertical column with a flat top cap, and they sit side by side like a picket fence. In n04 and n03 a cliff is one rock mass: bulging, irregular boulder silhouettes, deep red-brown with near-black crevices, moss and grass blanketing the top third and pouring over the lip. The slabs vary in width and they overlap. On the diagonals (lighthouse-12) the cliff becomes 1-tile stair steps, each with its own cap, which looks like a ziggurat. Most of the gap to the pins sits in the cliffs.

**Falls.** They're built from separate rectangular glass panes with white rims, offset in steps. n71 and n04 show one continuous curtain: a light top edge, vertical streaks, a bright core and darker sides, then a mist cloud and white churn spreading across the pool, with framing rock and hanging vines either side. The new plunge stones help. NEW: the player stands on the falls themselves in the middle of the pool (falls-12 and falls-22, same in "before"). If that is a walkable ford, it needs stepping stones under the feet and a wade ripple. If it's only where the shot camera was placed, move it.

**Water and coast.** Depth is good. Missing: shore detail. n01 and n04 have rocks, foam and sparkle at the edges, plus darker water under the overhanging banks. The coast (coast-12) is still about 70% flat open water with a few dash highlights. NEW: the player is standing in open sea in the coast shot, with a ground shadow and no ripple. That's the same walk-on-water problem as at the falls.

**Turf and meadows.** The drifts and clumps are fine and match the ranch. But big fields (ranch-12 right half, havenwall-12 lower right) are still a flat green with a few tufts. p13 and p14 fill the ground with flowers, bushes, fruit trees, small paths and fences. NEW: hard straight seams in the ground or water. In ranch-12 there's a vertical colour seam at about x=555, y 650-800. In cliffs-12 there's a vertical white bank line at x~660, y 430-780, where the water ends on a ruler-straight edge.

**Trees.** Two styles fight each other. The teal pines are stacked pillow ellipses with a light top band, while the oaks are bumpy, warmer and more detailed. n86 has one family: dark outline, 3-tone clusters, a dithered underside and consistent trunk roots. NEW: in ranch-12 the same oak is repeated about 6 times in a vertical column, and it reads as a tiled wall of trees.

**Badlands (p11).** The crust is pale camouflage blobs with a thin rim. In p11 the crust is a stepped, hex-like plate: the raised pale plate has a clear dark rim on its south edge (a 1-2 px drop shadow), and the orange is more saturated. The tufts mix two unrelated styles, blue-green spiky and lime round. Logs with grass on top sit at random angles and read as stickers.

**Haven wall vs the bar.** The maker says it's plainer than the bar, and I agree. The long runs are a uniform brick grid with no light gradient, no foot shadow, almost no ivy and no 3/4 top thickness. Compare the bar (haven-corner-gold): every surface there has a warm light falloff, wear, grime at the base and props against the wall. The gate towers are good. The runs either side of them look like a texture.

**Night.** The cliffs turn into black slabs (known). The water goes one flat navy and its depth bands vanish. Grass and tufts become one blue-grey. The bar (haven-corner-night v0.4) keeps a rich navy where "blue lives in the highlights": edges and rims stay readable, and warm light pools are round and soft. In the outlands at night only the lamps and the fire carry anything, and the fells, coast and badlands nights are flat washes.

## Fixes, in order (each points at a pin)

1. **Rebuild the cliff face as a rock mass, not columns (n04, n03).** Draw irregular boulder silhouettes 1.5 to 3 tiles wide that overlap across tile edges. Use deep red-brown with near-black crevices between boulders, a lit top-left on each boulder and a 3-4 tone ramp. Then blanket the top third in moss and grass that spills over the lip in tongues (n04's upper rim, n03's green-capped ledges).
2. **Diagonal cliffs (n03, n04 right side).** Stop stepping 1-tile pillars. Use dedicated corner and diagonal pieces where the lip runs as a continuous grassy curve and the face below it is one sloped mass, as in n04 where the bowl wraps the pool with no steps.
3. **Walk-on-water (NEW, falls and coast shots).** Either block the water, or add wade sprites: a ripple ring, the lower body cut off and no ground shadow. Move the shot spawn points so no deliverable shows the hero standing on the sea or on a waterfall.
4. **One tree family (n86).** Redraw the teal pines in the n86 treatment: dark outline, clustered needle tiers with a dithered underside and a warmer, less cyan green so they sit with the oaks. Add 3-4 size and silhouette variants per species and a placement rule so no species stacks more than 2 in a line (fixes the ranch-12 tree wall).
5. **Night ramp to the bar (haven-corner-night v0.4, p38).** Lift the cliff faces to dark navy-violet with rim light on the top-left edges, not black. Keep 2 water depth tones plus moon sparkles. Hold blue highlights on grass tips and rock tops. Add warm pools at every haven window and lamp, and a dim firefly or glowworm green in the woods (p38's campfire glow falloff).
6. **Waterfalls as one curtain (n71, n04).** Replace the stepped panes with a continuous fall: a light lip at the top, streaks, a bright centre and darker edges, then a mist cloud and foam fan on the pool. Frame both sides with dark rock and hanging vines (n71).
7. **Haven wall to the bar (n01 bridge stones, haven-corner-gold).** Vary stone sizes along the run. Add a vertical light gradient (sunlit top, darker foot), a 2-3 px contact shadow on the grass, moss in the bottom courses and ivy curtains every few tiles (n73), plus props against the wall (crates, barrels, a cart) like the bar's porch. Show the wall-walk thickness on top.
8. **Shores (n01, n04, p13).** Add rocks, foam flecks and darker water under the banks along every edge. Break the long coastline with rock outcrops, a jetty or a beached boat (n03's boat). Remove the straight-edge seams (cliffs-12 x~660).
9. **Fill the flat fields (p13, p14).** Add flower patches in drifts, bushes with berries, fruit trees, stumps, mushroom rings and small worn paths, at a density near p14 everywhere except the paths. The fells and coast need the most.
10. **Badlands crust (p11).** Make the crust stepped plates with a 1-2 px dark south rim and a lighter top edge, on a more saturated orange. Use one tuft style (p11's small orange or brown shrubs, not lime grass). Drop the floating logs.
11. **Ground seams (NEW).** Find and blend the vertical colour seam in ranch-12 (about x=555).

## What it takes to reach 9
Fixes 1-5 together would put resemblance and cohesion around 7. Fixes 6-9 plus the remaining biomes (fells, coast) are what takes it to 8-9. Don't call it done until a cliffs or falls shot laid next to n04 looks like the same game.
