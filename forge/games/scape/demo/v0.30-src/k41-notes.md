# k41.js · Ep 14 "Lantern Night" (M5, Kindlewick) · helper notes

**Load order:** after k40 (add `k41.js` after the last kNN in build21.sh's cp list and in make_r21.py's V17_FILES). Built and tested in /tmp/ep14 with k41 after k38 (k40 isn't in the build yet).

**Flags.** In: `S17().e40.done`. Out: `S17().e41 = {done:1, met, yes, girlGone, lit}`. The quest text after it says: "Every night the lanterns walk out the cart gate to the orchard. Every night, fewer of them." It stays until `S17().e42.done`.

**Coordinates.** Everything is in `K41` at the top of the file, built from one anchor: the stage's front-centre foot `(sx, sy) = (4615, 726)` (layout.md, Candle Square north side). Change those two numbers to move the scene. Other fields:
- `K41.exit`: the lanterns' walk out (Chandlers' Lane > cart gate 5236,772). They fade out past the last point.
- `K41.candles`: the low candles along the square's edges, Chandlers' Lane, Main Street and the Low Lanes mouth.
- `K41.clear = [4470,640,4790,900]`: while e40 is done, the old-town static props (items with `occ`) and the k25 busker crate inside this rectangle are hidden and unblocked. **Delete this once k40 owns the square.**
- `K41.drawStage`: set it to false if k40 paints its own Lantern Stage. The deck positions `K41.deck` would then need matching.

**Wrapped:** `drawFolk` (sheet41), `v17WildItems`, `wlBlock` (stage, wagon, night benches and hook-posts are solid, each a visible thing), `lw25Step` (paused while ep 14 runs and near the square after it), `bells25Step` (paused during ep 14), `story13After`, `questText`. The busker crate's INTERACT is turned off once e40 is done.

**Reused:** `lw25Draw` and `LCOL25` from k25 for the walking lanterns (a separate list, `LW41`). `card32`, `choose17`, `say2`, `runCut` and `nt24` are used as-is.

**People (folk41 sheet, embedded; generator `qa/m5-ep14/gen_folk41.py`).** Role labels only, no names:
- `lead41` (Troupe lead): crimson coat, plum feathered hat.
- `king41` (Actor): gold robe, paper crown.
- `prompt41` (Prompter): ginger, teal smock, script.
- `girl41` (Front row): the future Controller, Take A. Blonde ponytail and bow, navy blazer, red skirt, a wand with a blue spark. She is visible only during the play, can't be talked to, and leaves into the Low Lanes.

The troupe is at the wagon after the bell (18:30 to 04:30). They have idle lines once ep 14 is done.

**Flow.**
1. Talk to the lead. "Not tonight" is allowed and loops back. Taking the coat opens a card.
2. The lanterns climb off the hook-posts, and more arrive from the Hanging Field. They sit on the benches.
3. Five real-key choices: how to knock, delivery (back row or boots), the fluffable line (3 options), the made-up ending (3 options), and the bow.
4. The girl heckles every beat.
5. The Ranger has a line before the play ("pretending I don't know you") and after it ("Saw you up there." / "Everyone saw me up there." / "Yeah. That's what I meant.").
6. The lanterns file east. The troupe says the light's been failing since the bees started dying.

**Test.** `node t14.js [PAGE] [JUMPS]` uses jump 14 (Kindlewick), sets e40 done and dusk, and uses real keys throughout. It has 0 page errors. Shots are in `qa/m5-ep14/`:
- hero 1 = `01`
- hero 2 = `03-hero2-the-play-heckled`
- hero 3 = `07`
- all at DSF 2

**Known.**
- An old-town region banner ("Bells, over the top of the stair...") shows over shot 01. It comes from old code, not k41.
- An old-town grey folk NPC stands among the benches. It's old code; k40 should drop it.
- Lanterns walk through where the cart gate will be. The old wall has no gap yet.
