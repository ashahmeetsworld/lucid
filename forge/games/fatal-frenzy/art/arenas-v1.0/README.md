# The three main arenas · art v1.0 (26 Dec 2026)
His words, 26 Dec: three ways of giving way: it breaks, it sinks, it splits, "set in unqiue places within the setting that each shwocase the world and city at alrge".
The places are DRAFTS he hasn't picked: skyscraper being built (breaks), grand old hotel (sinks), night market on a bridge street (splits). Labels are working names.

- `arenas.js`: the drop-in for the toy. Draws only; reads S, cam, MAIN, PLATS, clamp, abOf, floorGone. Defines ARENA_ART (breaks, sinks, splits), same hooks as AR plus name(). Don't edit by hand.
- `out/`: every layer and floor state as PNG. 1 art pixel = 4 world units.
- `src/`: the painting code. Repaint and photograph one arena: `cd src && bash go.sh breaks`. `perf.js` compares the cost of a frame with today's arena.
- Floors: `_whole`, `_cracked` (from 50), `_broken` (giving way), `_g1/_g2` soft light, `_bits` the falling pieces. The break always follows the crack.
- Light rule: one light, from far below. Crack glow stays under the floor line so it never covers a fighter.
- Splits: `split(S)` draws the whole street, both torn edges, the next piece and the falling bits from S.gapL, S.gapR and S.sp; `floor()` is empty on purpose. Nothing in the far layer may sit at floor height, or it reads as a place to land.
- Air behind fighters (v1.0.1): `air()` hangs soft light above each floor in breaks and sinks, so dark fighters read.
- Light on a small canvas (v1.0.2): draw glows inside `light(()=>{...})` with `T`, not `ctx`. They gather at 320 x 208 and go over the picture in one pass, so a frame costs about what the hall costs. `prof.js` shows what each part costs.
- Checks, 26 Dec: frame cost breaks 15.4 ms v 14.2 for the old hall, sinks 14.0 v 14.4, splits 14.9 v 15.0. Motion was judged from stills only.
