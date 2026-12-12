# k35.js · ep 9 "The Cut Root" (loads after k34.js)
Add `k35.js` after k34 in build21.sh's cp list and make_r21.py's V17_FILES.

Start: story.h2done && S17().rangerHurt (k34 hand-off). State in S17().e35 {met, down, in, mend, look, lamp, done}.
End: S17().mended = 1, rangerHurt = 0, PK22.limp = false, hurt23 = 4, s.root = s.chairQ = s.left = true, e35.done = 1; quest 'The road east.' (yields once S17().e36.done). Hero in the wild at (1812,2512), 6:24, Ranger in party. ITEMS.lamp34.d gets the Kindlewick mark.

Places: button woman at dusk (17:00-20:12) by the grocer stall outside the gate (852,2940); "to wait for dusk" at k32's wall bench (1004,2898). Fig (oak_deep_2) outside the east wall at (1806,2484), sack/hole (1818,2490): "to wait for dark" before 20:12, she waits there at night ("to follow her"). Card -> SCENES.root17 (40,134).
Chamber: art-m3 foundroot (ART33 from k33) painted into img.root17.bg at (240,140) anchor, plus a block polygon; sister (folk-m3 row 1, drawFolk sheetM3 flag) at (206,160), button woman (folk3 row 0) at (66,156). Auto intro -> mending card -> "to look" at the cut (248,150) (sister's windmill line) -> talk to button woman: lamp mark + "There'll never be papers for you here, love." -> sleep card -> out.
Room exit: SCENES.root17 west door goes to the wild at the fig once e35.down (restored otherwise); re-entry "to go under" at the fig any hour (no softlock).
Wraps: drawFolk, v17WildItems, wlBlock (fig trunk), rootScene + chairRoot.when (old Chair scene off while ep runs/after), sceneEnteredB, v17Every (Ranger stays in party in root17 during ep), story13After, questText. Test hook window.__k35.ev.
Test: t9.js (real keys; teleports only gate road -> fig). PASS, 0 page errors, forbidden-word scan clean. Screenshots: /mnt/project-files/scape/qa/m3-ep9/
Note: folk-m3 row 1 art reads as an old man (README "he"); the text calls her the sister.
