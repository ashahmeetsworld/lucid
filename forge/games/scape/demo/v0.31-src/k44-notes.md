# k44.js · Ep 17 "Under the Square" (dungeon 3) · notes for the welder

Load order: after k43.js (build21.sh cp list + make_r21.py V17_FILES, already done in /tmp/ep17).
Test: `node t17.js [PAGE] [jumps.json] [OUTDIR]` (real keys for every walk/talk/act/fight; one teleport into Candle Square at the start).
Last run: full pass, 125 lines, 0 page errors. Shots: /mnt/project-files/scape/qa/m7-ep17/.

## Flags
- Start: `S17().e43.done` (pre44). Runs while `!S17().e44.done` (on44).
- Progress in `S17().e44`: inA/inB/inC (rooms entered), a/b/c (rooms cleared), kv (kitchen visits), witch, slip (slip refilled at the leak), shut, up, flood.
- End: `S17().e44 = {..., done: 1, witch: 1}`, `S17().witch = true`, 'witch' in `party`. Saves: ep17-witch, ep17-leak, ep17-shut, ep17-done (plus ep17-<room> on each clear).
- After: quest line points at the papermaker until `S17().e45` exists. Flood ghosts + the chandler/watch townsfolk show at night until e45.
- Test-only: the start sets `K25().bells25 = 1` so the ep 9 bells cut doesn't fire on the jump save.

## Places / coords
- Grille: `GRATE44 = [4440, 784]` (wild, Candle Square's south edge, above the stone steps). Press door (Enter) 'to go down', x ±12, y -4..+14. After: 'to look' interact.
- Rooms (320x180, ROOMS17): u44a wax cellar > u44b cistern (the witch) > u44c smugglers' stair (rusted tunnel gate 'to look' at 160,80) > u44d the leak (lid 'to look' 220,130; 'to go up' 160,150). u44k = her kitchen, behind every warm arch; it always returns you to the warm arch you came in by.
- Each room: two arches in the back wall (x 52-84 west, 236-268 east); warm one (stove glow, kettle tick, pulls him while out of a fight) goes to u44k, cold one goes on. Arches are veiled only while ghosts are live (with a line saying so), never blank walls.
- Townsfolk after: chand44 (GRATE -70,-36), watch44 (GRATE +64,-30); 26 drifting night things over the square.

## Foes (ghostly; each has one ability)
moth (1 hp, eats his light), steam (2, winds up then dashes, leaves scald), coat (4, tough: draws him in, hittable only when spent), hearth (8, boss: warm patches, oven door opens to be hit, calls moths/steam). Slip refills once at the leak when hearts <= half (k30's slip, borrowed via scene name under1).

## How the witch joins
Clearing u44b (coat + 2 steam around her chalk ring) runs witchJoin44: she's the girl41 look (blonde, black bow, navy blazer, red skirt, wand: PARTY_IMG.witch), never named, insufferable about being rescued; then `addParty('witch', true)`, e44.witch = 1, S17().witch = true. From then on her spark pins a ghost now and then (witchPin44), and she bickers through the rest.

## Wrapped functions
story13After, roomOver17, drawRoom2, items13, sceneEntered, v17Hud, slipStep, questText, v17WildItems. Test hook: `window.__k44 = {F44, E44, ev}`.

## Changes this pass
Grille door y range widened (+8 to +14, was unreachable from the steps); 'up' card no longer winds the clock back if it's past midnight; two lines reworded off sense words; lid interact radius 18 > 24; test fixes (bells25, door-aware prompt check, longer fight caps).
Known nit: the hero can stand drawn over the leak's hole ellipse during the boss fight (floor decal, reads as standing on it).
