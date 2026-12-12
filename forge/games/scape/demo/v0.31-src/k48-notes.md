# k48.js · Ep 21 "Across Anyway" (Act 1 finale)

Load after k47. build21.sh cp list: `... src/k47.js src/k48.js work/`; make_r21.py V17_FILES: `...'k47.js','k48.js', 's19.js'`. Needs k47 (ART47.kid, ROLES/SPK kid47), k34 (IMG34.lampcold, AU34, item lamp34), k38 (item measure38), r24 (R24().lh24 for the lighthouse flash in the pan), w21a (L21/l21v for the land profile). Sandbox: /tmp/ep21.

## Where
Two new room scenes (ROOMS17, no doors, so nobody walks back ashore):
- `ferry48`: the deck from above, bow east. Wheelhouse aft, hold hatch amidships, crates either side, passenger bench on the lee rail, bow post with its hook forward, stern rail aft. Animated sea + wake in a roomOver17 wrap.
- `hold48`: under the deck, ribs, crates, a ladder to the shut hatch; light through the plank gaps moves as the boat turns.
Region name 'The crossing'.

## Flow / flags (`S17().e48`)
- Start: `S17().e47.done` + no convo/cut, in the wild (ep 20 leaves them on the deck at the jetty) -> `start48()` card -> `st`. Deck (`papers === 'false'`) goes to ferry48; anything else goes to hold48.
- Cargo: `to sit` in the hold -> a wordless 23 s run of sounds (WebAudio: dog, the bell on the heads, surf, engine) with short captions and the moving light -> `hold` -> the hatch opens, up onto the deck.
- On deck: `hand` (ferry hand: steered by a light inland one night), `pax` (passenger: the city over the water knows all about it; it's everywhere there; built against it), `look` (stern rail: deck = a 22 s wordless pan of the whole land built from the blueprint's levels, port to ranch, then pulled out and sunk under the horizon; cargo = only water), `lamp` (bow: lamp34 lit with measure38, which is used up; hung, glowing).
- Finale fires on its own once lamp + hand + pax + (look if deck, hold if cargo): `fin` -> six wordless panels of time at sea (stars, rain, storm, still dawn, winter, summer moon; the lamp lit in every one) -> black -> "End of Act 1" -> `S17().e48 = {..., done: 1}`, saved 'act1-end'.
- After the card: fade back onto the ferry48 deck (lamp lit on the bow), player free to walk; quest text 'End of Act 1.' Picked over the title because a room with no doors cannot break anything and Continue reloads to the same spot. Act 2 arrival is not built.
- Hour is held under midnight while aboard, before the finale.

## Wraps
roomOver17, items13 (lamp + kid), storyOverlay (pan + crossing panels), story13After (start, finale, audio), questText, v17Region, SPK.kid47 (when aboard). People: hand48 (folk3 row 0, same look as ep 20's hand), pax48 (folk row 6). `window.__k48.ev`.

## Test
`NODE_PATH=/opt/node22/lib/node_modules node t21.js [PAGE] [jumps.json] [false|cargo]` (defaults /tmp/ep21). Jump 16, sets ep 20's end state (e47.done on the deck, papers, lamp34 + measure38, Ranger + witch), then real keys for every walk/talk/act. Shots + run + said: /mnt/project-files/scape/qa/m8-ep21/ (`false-*`, `cargo-*`). Both branches complete, errors [].
