# Dev Log 3.0 · rebuild notes (v0.2, 7 Dec 2026)

**What this log is (his calls, 7 Dec 2026):** character designs only: Main cast (hero, Grandma, the dog, the Ranger, the five crew picks) and Locals. Nothing says who they are or gives game context. Home and the ranch are already in Dev Log 1.0, and the outlands get Dev Log 4.0 after the next build. Later upgrades stay unshown, so players discover the newest version.
- Sprites are raw and centred. Main cast shows the full turnaround (front, diagonal, side, back). Locals show front views, grouped across 2 slides.
- Scene shots are quiet moments that look like nothing now. A player who later reaches that exact spot should recognise it.

**Keep secret on every slide:** names, story roles, party jobs, how or where anyone joins, what happens to anyone, family history, the stones, anything past Act 1.

**Sprites (`art/images`, transparent, 8x, shared baseline, each view centred in an equal cell):**
- `hero-turnaround`, `grandma-turnaround`, `ranger-turnaround`: straight from the game's 8-way sheets (rows: front 0, diagonal 4 = down-right, side 2 = right, back 1). `source/sprites.py` cuts them from `source/sheets/`.
- `dog-poses`: the dog only has side frames in the game (stand, mid-stride, crouch, lie).
- `crew-1..5-turnaround`: his crew picks (7 Dec): 1 Blazer and Wand, 2 Bucket Hat and Chains (Shades and Bumbag = his backup, not shown), 3 Cardigan and Satchel, 4 Puffer and Car Door, 5 Umbrella and Cat. These are mock-ups, not in the game yet. The diagonal is built the same way as the hero's (his down-right body dressed in the front costume), so it reads as subtly turned, like his; props are held where the front view holds them. `source/crew_raw.py` (needs the crew scripts from `scape/art/crew/` in /tmp/c5 and the hero sheet at /tmp/hero/hero8-v0.1.png).
- `locals-1..2`: 15 townsfolk and outlands locals, front view (in the game they turn by flipping). Of the 26 in the game, recolours of one body are capped at three so the grid doesn't repeat.
- `hero-first-draft`: his first sketch, for the small "before" on slide 3.

**Scenes (`art/images/scene-*`, 1296x1620, HUD hidden, demo v0.16):** close-ups (his ask, 7 Dec): rendered at 12x and cropped around the subject (`source/zoom.js`); the café shot is the older 6x one (`source/stills.js`).
- `scene-ranger-water`: the Ranger sitting on a log by the pond at dusk, the boy at the water's edge. Never caption it with when or why.
- `scene-grandma-yard`: Grandma feeding the hens, the boy nearby, morning.
- `scene-outlands-local`: a local by the water on an outlands path, the boy walking up.
- `scene-haven-local`: a lamplighter in the lantern town square, late afternoon, the boy nearby.
- `scene-cafe-local`: the café counter, morning (spare).

**Clips (true in-game speed, 32 ms clock per frame, 30 fps, `source/rec.js` + `clips3.js`):** `s_gran` (Grandma at the hens, 12 s), `w_hero8` (the boy walks 8 ways, 5.8 s, optional), `s_lantern` (townsfolk in the lantern town square at dusk, 9 s).

**Rules:** no labels, footers, counters, captions on pictures, art tags or chat quotes (SYNC rule 13). Pixel art always nearest-neighbour, whole-number scale. Gameplay never sped up.
