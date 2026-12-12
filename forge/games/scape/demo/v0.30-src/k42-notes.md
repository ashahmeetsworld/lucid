# k42.js · Ep 15 "The Grey Orchard" (loads after k41)

Start: `S17().e41 && S17().e41.done` (k41 isn't built yet; t15.js sets it directly). End: `S17().e42 = {done: 1, ...}`, quest "The grey streaks all point up the fells." (it falls back to the older quests once `S17().e43.done` is set; ep 16 can change that).

## Flow (e42.ph)
0: walk into the orchard (day goes to 1, night goes straight to 2). 1: hives ("to listen"; the grey ones are silent), the keeper (mend26, now the Hive-keeper) talks once, then the crate ("to sit") plays a card and it's night. If night falls on its own, it moves to 2 as well.
2: walking lanterns sit in the grey rows, each one dimming (glows drawn over the canopies). Night things (k34 humwisp, dark) come through the GAP26 fence gaps and slip west to the wall. Only the far-east hive still hums: k34's scared hum (teal wobbling rings, a wavering sine). "to lift".
Carry: he walks at 0.58 pace. Walking steadily settles it to about 0.28. Running adds panic, and so do turning back and forth, a dodge (+.35), a swing (+.25, and the swing is cancelled) and a hit (=1). Standing still more than 0.45 s, he hums: warm smooth rings and a low triangle tone, and panic falls. After 1.4 s the Ranger hums too, lower. When it's frightened, bees spill out. Night things only stalk or charge when panic is over .55 (amber tightening rings, a climbing note, k34's language). They give up below .4, and each one touches him only once. A touch never drops him below 1 heart. At the stone shelter, "to set it down" appears once panic is under .45.
Then: lines, a dawn card, cols go to 4, the grey streaks are drawn pointing at OLD26, and the camera pans up to the old one and back. Done.

## Wrapped
or26Cols (e42.cols: 3, then 4), update (carry pace), camT (the pan), wlBlock (the shelter is solid), nightActive (off near the orchard during the ep), the make-camp `when`, v17WildItems, story13After, questText. mend26's talk act is replaced. The old pile/post interactions are `when = false`, and carry26 is false. Old posts reset: `s.post26 = 0` on arrival. PK22 packs inside x 5240-5720, y 480-1220 are removed.

## Places (constants, the welder can move them)
HIVES42 is the row along the south edge (y 990). SH42 is the stone shelter at (5292, 700), on the outside of the east wall, north of k40's cart gate (~5236,772). Check that it doesn't clash with k40. KEEP42 has her day and night spots. CRATE42. LANT42.

## Known / for the welder
- The streaks run on past the orchard and cross the water near OLD26 (faint). The ep 16 rebuild may want to clip them.
- The end pan draws old26Draw (k26) if it still exists. If ep 16 replaces it, the pan still works.
- The test save (jumps 15) has PK22.limp on, which blocks running. The test clears it.
- `window.__k42.ev` for tests.
