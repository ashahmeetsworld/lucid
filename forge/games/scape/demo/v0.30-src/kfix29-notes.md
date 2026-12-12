# kfix29.js · art fixes from glitch-art-r1 (loads after k38.js)

Add `src/kfix29.js` after k38.js in build21.sh's cp list and make_r21.py's V17_FILES. k32-k38 are not edited.
Wraps: drawFolk, v17WildItems, wlBlock, fol14Member, f14room, story13After. Redefines k35's `fig35Draw`. Test hook: `window.__kfix29.ev`.

1. **Fig (S2-3).** A bespoke 124x108 fig painted with a local mk (coloured outlines, 4 tones, lit lip, dark underline, leaf dabs).
   It has a grey elephant-skin trunk, six spreading arms, surface roots, and a sack between roots at the hole. That's about 2x a
   roadside oak's width and 1.5x its height. At night it uses a softer tint (nt29, brightness 1-.44n) so the outline still reads.
   The trunk block is now ±14 px (y-5..+2), and the draw item is hw56/hh100.
2. **Sister (S2-4).** A new folk row (24x31, 2 frames, built from folk-m3 row 1 so she keeps the family look): grey bun + plait
   with a ribbon, no hat, no brows or moustache, a plum pinafore over a cream blouse, a long skirt, and the pot with the shoot.
   It's embedded as base64; `sis35.sheet29` swaps the sheet the k35 way. Generator: kit/fix29/gen_sis29.py.
3. **Keeper (S2-2).** When `e38.kdown || n===2 || done`, a kitchen chair (back + front with a red/green rug, nt24) sits at FOOT38.keeper.
   He's drawn 2 px lower with his legs clipped and boots under the rug, with no hop and frame 0. The talk spot is unchanged.
4. **Ranger overlap (S2-5).** `nudge29`: when he's resting, or during convo/cut, if his spot is solid (free/wlBlock, plus the
   arrow-tree trunk, crew fire, fig trunk and keeper chair) or inside a visible NPC's box (|dx|<16, -10<dy<24), he moves once to the
   nearest clear spot beside the boy. f14room rejects those spots too, so his slots avoid them (no jitter: 2 s still = 1 position).
5. **Notes tree (S3-5):** an mk sprite with notes added after the outline. **HUD (S3-4):** `#quest span` gets a soft dark pill.
   Not done: the farm rail fence.

Tests: t9 ends with the same single FAIL as the unpatched /tmp/v21 build. It's the old quest-text expectation ("The road east."
vs "East, then..."), not a regression. t12 runs to the end with 0 errors. Shots: qa/fix29/before-*, after-* (DSF 2), t9/, t12/.
