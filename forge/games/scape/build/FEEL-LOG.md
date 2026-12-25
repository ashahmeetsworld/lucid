# Scape · feel log (living file, started 25 Dec 2026 12:36pm AEDT)
Feel test v1.2 (forge/studio/FEEL-TEST.md). No ships from these runs (Ashah 12:35pm): findings only, used after the Sat 2am reset (updates scheduled 2:30am, his play notes first).
One line per finding, newest last. Push after every run.
Format: build | episode | profile | stage | marks (boredom/confusion/frustration/drift, wanted) | felt line | suggested fix

## SPEED (Ashah 25 Dec 12:52pm: "everything optimised... nothing slogs"), measured on v0.99.2, headless, 4 CPU cores, no GPU
- Shipped: v0.99.2 title fades in from black after load (clean, swift). Launch = ~4.4 s to parse the 39 MB single file (base64 art in script); the black covers it.
- Frame rate after settling, walking: ep 5 camp 54 fps, ep 20 port 40, ep 18 canal 36, ep 1 house 26, ep 14 Kindlewick dusk 13, ep 12 war road 3-4. Worst frames 1-3 s.
- Profile (ep 14, settled): per-pixel ground painting keeps running: segD, v17Pal, wlClass, wlChunkDay (+ its 5 wrapper patches), wlGrade/wlGradeCol, getImageData, cover26 (WL_OBJ.filter per call), glowAt. WL_CDAY / WL_CC read 0 entries from the top page even while wlChunkDay is hot, so the chunk cache is either bypassed or another copy is drawing: find out first.
- AFTER RESET fix order: 1 find why the ground chunks aren't cached in eps 12/14 (likely the single biggest win); 2 cover26: index WL_OBJ by grid, not filter per call; 3 glowAt per pixel: bake lamp glow once per scene; 4 launch: split art out of the script or lazy-decode per area; 5 re-measure every episode on a real PC as well.
## Bot feel runs on v0.98 (story-follower bot, real keys; pacing data only, no human-feel claims)
- v0.98 | ep01 | story follower | whole | all errands done (414 steps); one stuck moment going out to the wild, recovered | the "hang the lamp" target moved, so the script missed it: check a cold player can find the hook without words | glint on the hook (v0.99 opening glint may cover)
- v0.98 | ep04 | story follower | vendor | one stuck moment at the vendor, recovered | crowding at the stall | widen the vendor's talk spot
- v0.98 | ep09 | story follower | whole | clean, done at step 346 | pacing fine for a follower; wanderer has nothing west of the stair (cliffs lane) | one find west of the stair
- v0.98 | ep14 | story follower | whole | clean, no errors | the scene stutters (see SPEED) and that is the main feel risk here | speed fix first
