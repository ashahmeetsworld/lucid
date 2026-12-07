# Dev Log 3.0 · rebuild notes (handed over 7 Dec 2026)

**What this log is (his call, 7 Dec 2026):** character designs only: the party, Grandma and other NPCs. It does not say who they are or give game context. Home and the ranch are already in Dev Log 1.0, and the outlands get their own log (4.0) after the next build. Later upgrades to anything shown here stay unshown, so players discover the newest version.

**Keep secret on every slide:** names, story roles, what anyone's class or job is in the party, how or where anyone joins, what happens to anyone, family history, the stones, anything past Act 1. Captions describe only what you can see.

**Art:**
- `crew-1..5-turnaround.png`: his crew picks (7 Dec 2026), front / side / back on a small backdrop of their own. 1 = Blazer and Wand (A), 2 = Bucket Hat and Chains (C; Shades and Bumbag kept as his backup, not shown), 3 = Cardigan and Satchel (A), 4 = Puffer and Car Door (C), 5 = Parasol and Cat (C). Rendered clean from `source/render_crew.py` (no labels). 96x51 game pixels at 8x, nearest-neighbour.
- `crew-N-front.png`: front view alone on transparent, 16x. Good for a big hero shot.
- `ranger-turnaround.png`: his approved companion (take A): front, side, back, aiming. `hero-now.png`: the hero today. Both cut from the approved board with labels removed.
- `hero-first-draft.png`: the hero's first sketch (draft C, close-up), for slide 2's before/after.
- `grandma-walk-strip.png`: Grandma's walk frames.
- The crew lives on mock-up boards for now; only the hero, Ranger, Grandma, the dog and townsfolk walk in the demo.

**Clips (demo v0.16, recorded 7 Dec 2026):** true in-game speed: fixed 32 ms clock per frame, 30 fps. HUD, prompts and quest text hidden. Viewport 1296x1620 (4:5), so the game runs at 6x.
- `s_gran`: Grandma feeds the hens, the hero stands by (morning). 12 s. She sits left of centre; crop around her. She passes behind a table for a moment mid-clip.
- `s_dog`: the dog by its kennel, the hero beside it. 8 s. Framing is wider; crop to the top-left corner.
- `w_hero8`: the hero walks all 8 directions in the yard (late afternoon). 5.8 s.
- `w_ranger`: the Ranger walking with the hero on an outlands path, a local by the water. 6 s. Don't caption it with how they met.
- `s_lantern`: townsfolk in the lantern town square at dusk. 9 s.
- Re-shoot: put a copy of the demo page at `source/game.html`, then `node rec.js <name>` (clip list in `clips3.js`), then `ffmpeg -framerate 30 -i clips/<name>/f%04d.jpg -c:v libx264 -crf 18 -pix_fmt yuv420p <name>.mp4`.

**Timing:** same as Dev Log 2.0: headline fades up, sub line ~0.4 s later; turnaround views fade in front → side → back ~0.45 s apart.

**Rules:** no labels, footers, counters, captions on pictures, art tags or chat quotes (SYNC rule 13). Pixel art always nearest-neighbour, whole-number scale. Gameplay never sped up.
