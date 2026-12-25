# Match setup v1.0 (26 Dec 2026)

Fighters in Fault Line, then the arena in Skyline, then the fight. His ask: the same update as the menu, both styles in one, arena after the fighters, bots' fighters pickable, settings easy. He has seen the stills: "yeh i like all of these make sure it all goes live".

**Put it in a toy** (needs the three menu looks, 0.2.48 or newer):

    python3 weld.py ../../toy/v0.2/index.html ../../toy/v0.2/index.html
    python3 update_tests.py ../../toy/v0.2/tests
    KEEPALL_OK="selOpt,tw_" python3 forge/platform/ship.py ...

**With the match intro:** weld this first, then `match-intro/add_intro.py` on the result.

The scripts stop if a hook has moved, and can run twice. The fight and its hash don't change.

- `setup.js` drawing, joins the menu block. `logic.js` choices. `places/` a picture of each real arena; `places.js` retakes them if the art changes.
- `test.js <before> <after>` keys, mouse, controller, saved choices, start (41 checks). `shot.js` stills.

**How it works**
- Space, Space, Space starts last time's match. Esc or BACK goes one step back and keeps every pick.
- Up from the roster lands on bot 1. A bot on SURPRISE ME gets a fighter nobody else is playing, drawn when the match starts.
- Saved in ff.settings: `botK` (three picks, null = surprise) beside `arena`, `bots` and `level`.
- `FL.shards()` gives the fighter screen's shards in screen pixels, for the match intro.

**Checks:** two rounds with a separate reviewer (round 2: potential 9, execution 8); its last five faults were fixed after it and checked by stills and tests. Draft: arena names and places. The ninth slot stays closed.
