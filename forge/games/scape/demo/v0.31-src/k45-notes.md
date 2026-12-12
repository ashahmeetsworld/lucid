# k45.js · Ep 18 "Bad Papers" (helper notes)

Load after k43 (and after k44): add `src/k45.js` to build21.sh cp list and `'k45.js'` to make_r21.py V17_FILES.

## Flags
- Start: `pre45()` = `S17().e44.done`; `on45()` = pre45 && !e45.done. End: `S17().e45 = {met, chose, shut, crate, done: 1, at}`.
- Lasting choice: `S17().papers = 'false'` (item `papers45`, travel on deck) or `'cargo'` (item `tag45`, below, no window).
- Quest: "The town wants us gone. The ferry wants papers. The papermaker, out by the render vats." -> after choice "Out of Kindlewick, by the south gate." -> done "Back down under the square. The old tunnels run towards the coast." (until `S17().e46.done`).

## What it does
- Papermaker (stubs17 `paperF`) re-staged from e44.done to her yard by Render Row (4896,1074): vat (4930,1090), small screw press (4862,1080), drying line of wet ruled sheets along the kerb (4866-4950, y 1056). Her k26-wrapped talk act is wrapped again (pre45 -> `paper45Talk`); old position restored otherwise.
- The image (PIC45, screen-space, dithered edge, like PIC43): a deckle frame held up out of grey vat water, a stamped form, the name on the top line smudged and running down the sheet in streaks (no letters drawn, unreadable), drops falling, her hands on the frame. Fades in during the talk, out after the choice.
- `choose17`: "Take the name" / "Keep your own".
- South gate: from e44.done a striped bar sits across the arch (visible, blocked); captain talk through it. After the choice, walking up to the arch (x 4420-4506, y 1570-1614) runs the cut: captain sees papers/tag, a council runner arrives with a note, every gate shut till the square's dry, two timber leaves swing shut and bar (blocked, visible). A crate in ribbon for the witch (4408,1550): her circle's put her out (badge unpicked). Witch lines only if she's in the party (Ranger-only fallback written).
- Postern (k26 POST26): planked shut from e44.done (drawn + blocked + 'to look').
- Wraps: paperF INTERACT act, story13After, storyOverlay, wlBlock, v17WildItems, questText. ITEMS papers45/tag45. `window.__k45.ev`.

## Test
`NODE_PATH=/opt/node22/lib/node_modules node t18.js [PAGE] [jumps.json] [false|cargo]` (defaults /tmp/ep18/..., false). Uses jump 16, sets e36-e44 done and adds the witch via addParty if WITCH17 exists. Real keys for walking/talk/choice; teleports for crossing town. Both choices: e45.done, papers set, item given, gate holds at y 1616, postern holds, 0 page errors.
Shots: /mnt/project-files/scape/qa/m7-ep18/ (f-* = false name, c-* = cargo; heroes 02-wet-papers, 02b-ink-running, 08-leaves-shut, 09-crate, 12-postern) + ep18-run-false.txt / ep18-run-cargo.txt.

## For the welder
- k44 not in my sandbox: e44 is set directly. If k44 already puts things at the south gate/postern or moves the papermaker, check overlaps.
- The descent itself isn't built here: done45 only points the quest at the square. Ep 19 (or k44's entrance) should add the "to go down".
- Other ways out of the walled town (north field etc.) weren't audited; only the south gate, cart gate (k40 boom already blocks people) and postern are shut.
- Existing art: standing just north of the south gatehouse, the hero draws over its roof/battlements (the gatehouse sprite is tall). Not mine; shows in 07-10 shots.
- It was raining in the run (weather system), which suits the flood.
