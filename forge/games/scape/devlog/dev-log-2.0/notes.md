# Dev Log 2.0 · rebuild notes

**Rebuild (as used, 6 Dec 2026):**
1. Copy `art/images/*.png` to `source/src/`.
2. For each clip: `mkdir -p source/clips/<name>`, extract `ffmpeg -i art/clips/<name>.mp4 source/clips/<name>/f%04d.<ext>` (ext = `ext` in `<name>.meta.json`, frames start at f0000; use `-start_number 0`), then copy `<name>.meta.json` to `source/clips/<name>/meta.json`.
3. `python3 gen_d2.py (needs gen_c2.py for its helpers)` writes one HTML page per slide plus its duration JSON.
4. `./recall.sh <dur json>` renders each page with Playwright at 30 fps to `out/<slide>.mp4` (`rec.js <slide> <seconds>`, H.264 CRF 18, yuv420p).
5. Slide 1 only: `python3 cover.py <slide>` makes the first frame the finished hook card (0.6 s hold, 0.3 s crossfade into the sequence).

**Capture (only if a clip needs re-shooting):** `source/game.html` is a copy of the demo with a zoom override and the HUD hidden. `node clip2.js <name>` records a clip defined in `clips2.js` with a fixed 32 ms clock step (2 frames), so motion has no judder. `film.sh <name>` retries until the clip's check passes.

**Timing:** each slide's length is the number next to it in the generator (`add(..., seconds)` / `P[...] = (..., seconds)`). Text: kicker-free headline fades up, sub line follows ~0.4 s later. Tiles fade in one by one (~0.45 s apart), then the blue pick ring lands last.

**Rules that shaped the art:**
- True in-game pace: zooming in speeds up how fast things cross the frame (factor = clip scale × 960 / window width). Fights are shown at the game's own framing. The HOME walk was recorded with a slower hero to match its close framing.
- Living stills: camera fixed, the setting moves (fire, grass, critters). The hero only moves when the slide is about a move.
- No two neighbouring images that look alike but are about different things.
- Repeated tiles line up on a shared anchor and sit centred.
- No labels, footers, counters, picture captions, art tags or chat quotes (SYNC rule 13). The generator hides them with CSS (`.vtag,.mono,.chip,.lab,.foot`).

**Picture stories:** circ3 = the stone circle, round 3. spirit-open = the spirit wood with a spirit open. market-street-1/3 = haven market street, rounds 1 and 3; cafe-night = lantern café round 2; cherry-stair-3 = cherry stair round 3. layA/B/C = the three haven layout sketches (A, the climb, won; the street names on them are part of the sketch art). sp_* = the three spirits cropped from the spirit state sheet, centred on their health bars. dash-strike-c = dash-strike frame, cropped to drop the HUD. The fight clips come from a playtest bot (a careful player), with the HUD hidden.
