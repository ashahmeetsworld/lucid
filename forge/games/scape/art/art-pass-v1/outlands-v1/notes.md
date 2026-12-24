# Scape · outlands v1 · which pins drove what (13 Dec 2026)

Build: /tmp/vol/FINAL.html (Scape · Act 1 (demo v0.33)). Source changes in src/ (w21.js, world17.js, world.js). Sheet: side-by-side.png (pins | before | after day | after night).

## Pins read (all, before drawing)
- 3 · Outlands: p13 p31 p29 p11 p18 p57 p38 p39 · n01 n03 n04 n24 n33 n63 n46 n15 n58 n80
- 2 · Ranch + home country: p10 p14 p59 p05 p47 p54 p30 p12 · n36 n73 n74 n77
- Craft: n86 (forest tile kit), n71 (falls in a cliff bowl). Bar: haven-corner-*.png, ranch-v0.*.png.

## What changed, and from which pin
| Thing | Pins | What |
|---|---|---|
| Cliff faces | n04, n03, n71 | Pale sandstone pillars -> warm earth rock (light tan to deep brown), rounded columns lit on the left and shaded on the right, dark seams, short broken ledges (blocks, not long strata), grain speckle, the foot in shade. |
| Cliff top | n04, n73 | A ragged turf lip (1-5 px) hangs over every south face, with a dark underside and its shadow line; ivy strands hang down with leaves on alternate sides (the odd pale flower); moss in patches. |
| Falls | n04, n71 | Brighter teal fall colours; a churning white plunge band at the foot and rings pushed out into the pool; round stones standing in each plunge pool. |
| Water | n01, n04, p13 | Teal-blue water that gets deeper away from the banks (dithered steps, no rings); broad darker shoals in big lakes; lily pads in drifts (three sizes, notch, lit top, dark rim, soft shadow, an occasional pink flower). Banks darker. |
| Shores | p13, n04, n36 | Reed beds with cattails, ferns, grass and blooms along the land's lakes and rivers (they only had them on the old creek). |
| Turf | n04, p13, n86 | Broad sunlit drifts and darker hollows, short grass blades on a jittered grid with the odd lit tip. Same palette as before (one style with the ranch). |
| Badlands | p11 | Orange dirt with pale raised crust in scalloped plates with a dark rim, and small cracks; dead trees recoloured from bleached white to brown wood with a dark outline. |
| Meadows | p13, n04 | A sparse extra layer of clumps, blooms and (in the wood) mushrooms where nothing stood. Nothing added blocks a step. |
| First haven wall | n01, n73, n77 (+ haven-corner bar) | New haven-only sprites (same sizes and anchors, so the collision is unchanged): irregular squared stones lit top-left in a dark mortar bed, three wall variants so runs don't repeat, ivy climbing from the foot, chunky merlons with lit caps and the wall-walk seen through the crenels, slate cones in scalloped rows with a gold finial, a gate arch of radiating voussoirs and a keystone, the gates swung back. Kindlewick's walls keep the old sprites. |

## Not changed (on purpose)
- No collision shape changed. Everything added (reeds, grass, blooms, ferns, mushrooms, stones in the water) is walk-through or stands in water that was already blocked.
- The ranch house, layout and day 1-3 paths are untouched. Only the ground, water and cliff colours around them changed.
- Trees keep their sprites (already near n86/n04); only the dead snags were recoloured.
- The old stones circle is a pre-drawn window (p31 already matches); no change.
