# k46.js · Ep 19 "Daylight" (helper notes)

Load after k43 (before k47). build21.sh cp list: `... src/k43.js src/k46.js src/k47.js work/`; make_r21.py V17_FILES: `...'k43.js','k46.js','k47.js', 's19.js'`.

## Flags
- Start: `on46()` = `S17().e45.done && !e46.done`. End: `S17().e46 = {done: 1, told: [...], ans: 'a'|'b'|'c', ...}` (set in bye46, when the barrel shuts).
- e46 steps: met (toll) -> ph 1 (slab lifts) -> home (parlour) -> ph 2 -> cel (cellar) -> hand -> shut -> gone/done.

## Places (room scenes, 320x180)
- Way in: Undercroft fork's left arch (`under1` 92,74) goes to `tun46a` while on46/done46 (wraps that INTERACT act).
- `tun46a` toll arch (entry 160,156; exit bottom back to under1). `tun46b` parlour (entry 56,92; crawl back to tun46a; barrel east 278,64).
- `cel46` port cellar: party arrives at 104,118 out of the false barrel (rack, left, 44,64). Steps up the back wall on the right to a street door (stair act at 222,74, 'to go up'); daylight under the door down the steps to 80,96.

## Hand-off to ep 20 (k47)
k47 expects ep 19 to come up in its own `cellar47`. Two cellars in a row read as a repeat, so `CEL46.up()` (the stair act) does this when k47 is loaded (`typeof port47Arrive === 'function'`): a card (they sit the day out on the top step: orange, pink, purple, a lamp lit up top), `hour = max(hour, 19.2)`, sets `S17().e47.cel = 1` (skips k47's cellar line), then `setScene` through `SCENES.cellar47.doors[0]` (wild, the goods shed door) + placeCompanions. k47's `up47` then fires in the wild as normal. Without k47 the stair just gives a line. If the welder prefers k47's cellar, replace `CEL46.up` with `() => port47Arrive()`.

## Wraps
roomOver17 (room drawing: slab, painted sky, daylight), items13 (the four tiny smugglers, y-sorted), story13After (triggers, movement, slab lift, timed beats), questText (yields to e47.done). INTERACT on under1 (left arch). `window.__k46.ev`.

## Test
`NODE_PATH=/opt/node22/lib/node_modules node t19.js [PAGE] [jumps.json]` — jump 16, sets e45 + party, one teleport into under1, then real keys for every walk/talk/choice/door; last step stubs k47's cellar door to test the hand-off branch with a real Enter. Shots + run log: /mnt/project-files/scape/qa/m7-ep19/. Last run: 0 page errors, 219 lines, 0 banned-word hits.
Layering: crates in all three rooms now block their full footprint (deep), so nobody stands on a crate top.
