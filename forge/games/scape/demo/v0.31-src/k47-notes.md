# k47.js · Ep 20 "The Port" (helper notes)

Load after k46 (ep 19). build21.sh cp list: `... src/k43.js src/k46.js src/k47.js work/`; make_r21.py V17_FILES: `...'k43.js','k46.js','k47.js', 's19.js'`. Needs k36 (sheet36 for the boss look), k37/r24 (boss24, debt24), k32 (npc32), k33 (arrow33), stubs17 (witch). Sandbox: /tmp/ep20 (no k44-k46 in it; e46 is set directly by the test).

## Where
The blueprint's own port place (land21 `places.port` 5280,3600, icon `porttown`): the one small cove on the bay's north shore, where the road from the north-east runs out at the sand. Real water, in the wild scene; no separate area needed.
Layout logic (also in the file header): tunnels come up under the GOODS SHED at the back (5304,3424, backed onto the rise) -> goods go down the yard between the FAVOUR HOUSE (5236,3486, faces the jetty foot, front wall chalked with every debt in town) and the STORE/fence (5372,3480, where the road comes in) -> across the waterfront lane -> the HARD (crates, the rope coil 5262,3550, upturned dinghies, nets) -> the JETTY (x 5290-5312, y 3540-3748) -> the FERRY moored in deep water at its end (5314-5410 x 3700-3738). The ferry BOOTH (white, the only paint in town) stands at the jetty foot: the one door that asks for papers. The COOK's fire is at the west end, upwind of the nets. Region name 'The port'.

## Entry from ep 19 (matched to /tmp/ep19/src/k46.js)
Ep 19 ends with the party in its own port cellar `cel46` (k46 says `CEL46.up()` is the stair's act and ep 20 replaces it). k47 does: `if (typeof CEL46 !== 'undefined') CEL46.up = ...` -> once e46.done, sets e47.cel and walks out onto the goods-shed yard (wild 5304,3438), where up47 fires. So in the welded build k47 MUST load after k46. Note: ep 19 ends in morning daylight; up47 moves the clock on to 19.6 (the haven couple have waited since noon), so the port is played dusk->night.
`SCENES.cellar47` below stays as the stand-alone entry (used by the test, and a fallback if k46 is absent):
`SCENES.cellar47` (320x180 room, stone cellar, tunnel mouth west, ladder east of centre up to a lit hatch). When ep 19 ends: set `S17().e46 = {done: 1}` then call `port47Arrive()` (= `go({to: 'cellar47', at: A.cellar47.entry, dir: 0})`, entry 64,96 by the tunnel mouth). Enter at the ladder (press door) comes up at the goods shed door (wild 5304,3438). Going back down is not offered.

## Flags
- Start `pre47()` = `S17().e46.done`; `on47()` = pre47 && !e47.done. Everything in the port (props, folk) appears only from pre47.
- `S17().e47` steps: cel (cellar line) -> up (hauler nods at the chalk) -> door (doorman knocks for him; the haven couple have waited since noon) -> boss (rule three: vouch for the kid in the rope) -> kid (two eyes in the coil) -> out ('to sit' by the rope till proper dark; she holds his sleeve) -> vouch -> sq (boss rubs the chalk off at the jetty foot: `S17().debt24 = 2`) -> board -> done.
- papers: `S17().papers === 'false'` -> the clerk writes her down as his sister under the false name (`e47.kidAt = 'deck'`). Anything else ('cargo' or unset) -> clerk sends them to the ferry hand; the hold berth costs the arrow (`items.delete('arrow33')`, `e47.gave = 'arrow'`; if he has no arrow, his coins). `kidAt = 'hold'`.
- End: `S17().e47 = {done: 1, papers, kidOn: 'deck'|'hold', ...}`, hour 23.2, hero + party on the ferry deck (P47.deck 5350,3720; deck walkable once it's square), the kid on deck, lastRest on the deck. The clock is held at 22.6 until the debt is square. Ep 21 takes it from the deck.
- Quest lines wrap questText (yield to `S17().e48`).

## Wraps
questText, wlBlock (footprints, jetty, deck, gangplank), wlAdd (clears rocks/grass off the town footprint 5080-5480 x 3380-3580), v17WildItems (all props, y-sorted; ferry in two halves so the deck people sit between), n18Lights, story13After, v17Region, 'to make camp' when (off in the port), boss24.when (gone from the overpass once e46 is done: she's here). `window.__k47.ev`.
People: boss47 (folk-m4 row 1 via sheet36 = the overpass boss's look), door47, unl47 (hauler), cook47, hav47a/b (haven couple), clerk47, hand47 (on the ferry by the gangplank), mend47, the kid (own sprite: in the coil / out in a too-big jumper).

## Test
`NODE_PATH=/opt/node22/lib/node_modules node t20.js [PAGE] [jumps.json] [false|cargo]` (defaults /tmp/ep20). Jump 16, sets e46 + papers + arrow33 + debt24, Ranger + witch, `port47Arrive()`; then real keys for every walk in the port and every talk/act. Shots + run log + said.txt: /mnt/project-files/scape/qa/m8-ep20/ (`cargo-*`, `false-*`).

## For the welder
- No k44-k46 in my sandbox: e46 hand-off, `papers` and the witch's joining are set by the test. If ep 18 stores the papers choice under another flag, map it to `S17().papers` ('false'|'cargo').
- The old stubs17 Landing (9400,330, off the new map) is untouched; this port is the real one.

## Finishing pass (second helper)
- Fixed: cargo branch could not reach the ferry hand (stood 38 px away on an unwalkable deck). Hand moved to 5322,3706 (on deck by the gangplank, talkable from the jetty end).
- Fixed: hauler, cook and ferry hand used folk3 rows 5-7 but folk3 has only 5 rows (0-4): they drew as bare shadows. Now rows 3, 4, 0.
- Fixed: hold branch card put them below with no window, then the end shot had everyone on deck; card + one hand line now let the cargo up on deck once the lines are off.
- Lines that read as orders/warnings swapped (hand x2, boss repeat line).
- t20.js: walkTo drains any scene that starts mid-walk (the boss's rub-off fires on the way back up the jetty); walk targets trimmed to the walkable shore. Both branches: no stuck walks, errors [].
