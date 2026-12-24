# k40.js · Kindlewick re-dressed + Ep 13 "The Wax Carts" (helper notes)

Load after k38 (and kfix29 if present): add `src/k40.js` to build21.sh cp list and `'k40.js'` to make_r21.py V17_FILES (after k38).
Embeds kindlewick/kwprops.js (kwPaint, KW_GLOW) and a folk sheet folk-k40 (kindlewick/gen_folk40.py -> folk40.png:
row 0 lampwright, 1 gate-keeper, 2 render crew boss; drawn through a `f.sheet40` drawFolk wrap like folk3).

## Flags
Start `pre40()` = S17().e38.done. `S17().e40`: turned (south gate), under (looked under the cart), in (rode in), metLw, mark (sign), gift, dusk, **done**.
Item `line40` (from LAMPWRIGHT_GIFT40.item). `LAMPWRIGHT_GIFT40` = the one PLACEHOLDER constant (line + item) to swap.
Sets S17().kwGate = true on the ride in (so stubs17's "a coin a head" never fires) and S17().bells25 = 1 (bells stay cut).

## Town coords (built world; CITY 3860-5260 x 60-1620)
- Candle Square: rect 4262-4700 x 590-810, **centre (4480,705)** (well-grate there). Candle stalls (4386,742) (4576,742) (4338,800) (4624,800); benches at night after e40.
- **Lantern Stage: (4480,662)** (anchor = front foot), north side of the square, back to the Hanging Field. Lit at night / from dusk.
- Chandlers' Lane: the old east street, y~690, x 4700-5240. Chandlery fronts (4790,790) (4880,790), dip rack (4986,770), wick bench (5080,770).
- **Lampwright's**: the old records front (4944,660); he stands at (4944,680), counter on the step, sign with the star (4978,628) [look at y 676].
- Wax Yard (5000-5240 x 730-960): weigh beam (5170,830), yard cart (5120,900), skeps.
- **Cart gate**: east wall x 5262, y 720-766 (timber frame + striped counting boom; carts animate in along y 744 from x 5700, boom lifts for them only).
- **Cart way**: waiting cart outside at the trough (5352,742) [act at y 748, r26]: "to look" then "to climb under" -> ride card -> drop at Render Row (5100,1064).
- Render Row: vats (4990/5062/5134, 1092) smoking SE, oil casks (5204,1084).
- Low Lanes: room fronts (4214,628) (4150,668) (4214,716) (4150,756) (4214,806): shut with slates by day, curtains lit at night.
- Hanging Field: hook-posts in 4 rows (y 200/250/380/460, x 4330-5178) on the old fair ground; empty by day, lanterns lit at night.
- **South gate**: arch (4462,1622). While pre40 and not in, a striped boom across the arch blocks from outside (visible); the captain says "Papers." when you step on the landing (rect 4420-4580 x 1612-1680).

## Old code gated / changed
- WL_PLACES: the fair stalls (stall15/c_stall_* in the north field), the cottage in the plaza (c_cottage3 4462,747) and two cafetables removed; wlAdd drops trees/apples in the plaza (4300-4660 x 640-840). STR25 fair-row strings (y 190-500) removed; street strings kept.
- SH25 stallholders: hidden once e38 is done. lamp25: talk replaced (no lantern-catching chores) once e38 done; LW25 walking lanterns, NM25 spirits, busker crate untouched.
- bells25 auto-set (cut). kwGate coin scene skipped (set on ride in).
- Wrapped: drawFolk, wlAdd, wlBlock (south boom, cart gate boom, prop footprints, waiting cart), v17WildItems, n18Lights, story13After, questText; lamp25's INTERACT act.
- k26 (postern, orchard OR26, OLD26, papermaker) untouched. The orchard sits right outside the cart gate, which fits the chain.

## Test
`node t13.js [PAGE] [jumps.json]` (defaults /tmp/ep13/...). Jump 13 + e36/37/38 done; real keys for walking to the gate, every talk/act. Full run to e40.done, 0 page errors.
Shots (deviceScaleFactor 2, all): /mnt/project-files/scape/qa/m5-ep13/ (heroes: 05 render-row-smoke, 09 lampwright, 11 square-night, 12 low-lanes-night) + ep13-run.txt with captions.

## Not done / for the welder
- Lampwright's is an open counter on his step, not an interior room. No interiors for the ~15 open rooms yet; the night rooms are fronts only.
- The waiting cart outside is partly hidden by orchard trees (5340+); could move or thin trees.
- Old c_stall booths and the old fair folk with glasses still stand in the square (from world/k25), they read fine but aren't candle stalls.
- Workers don't physically walk home at dusk (said in lines; they vanish at dusk). Lamplighter's loop is told, not walked.
- Quest text after done: "Night in Kindlewick. The whole square is facing the stage." until S17().e41 / e14 exists (rename to whatever ep 14 uses).
