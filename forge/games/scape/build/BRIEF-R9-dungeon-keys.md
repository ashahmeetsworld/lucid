[TIMEBOX 12m] applies to EACH helper or step: run `date` at the start of each step; before 12 minutes pass, stop, save files, and return what is done + what is left. The build thread carries on step by step, shipping after EACH piece.

## R8 NOTES (24 Dec, read first)
- WELD BASE = 0.43, source forge/games/scape/demo/v0.43-src/. Copy its qa/ folder: w.sh (weld + restart test browsers), par.sh (snippets side by side), u.txt (unbroken run).
- Sources to fix BEFORE building: the d2 and d3 pages (SOURCES.json _r5_note, _r7_note) still predate the boss picks.
- Speed: never put a canvas filter on a sprite drawn every frame. Bake the lit version (see the two "speed" swaps in weld.py). Dark rooms with many lights: measure frame rate where the fight happens.
- Close-ups: big7({k, d}) for a held object, Xt8.view-style full pictures for vistas. Plan one per key beat (the Ranger's Q, meeting the witch, the king's flame turning blue).
- Boss and hero must both be readable: keep props off faces, open space round him, lamp glow low when he stands still.
- The short card that stands in for meeting the witch (ep 17 to 18) is still there: this round replaces it.
- Known, for pass 2: heroes turn pink or black-haired near many lamps at night. It will show in dungeons too, so check it early.

# R9 · Dungeon key rooms (pass 1, last round). His order, 24 Dec 3:56am. Ship EACH piece to BOTH Dungeon Mode (Dungeons list) and the Act 1 game.
Read first:
- READINESS-4am.md (sections 3 and 3b), CALIBRATION.md (every lesson, esp. "dark rooms: only shapes a player can name", "look at a picture of every fight", "finish + potential")
- PROGRESS.md
- story-beats-v0.18.2.md mine + shrine pages (PDF pp42-47 mine, 56-61 shrine; boss p47, thunderhead p60)
- master sheet v0.8
- memory scape-notes-doc.md in full
Then run check_fresh.py <notes time> d2 d3 enemies.
Don't change the shipped first rooms (0.35.4 Smell, 0.35.5 mine) or Act 1 rounds. Build on the latest base (0.43 after R8).

1. HEARING MINI-BOSS · THE GREAT BELL (LOCKED; frames art/enemies/hearing-r4/great-bell-*). Mini-boss = health bar, 2-3 readable attacks, one piece of Hearing's rule (sound first, ripple a beat later). Attacks = DRAFT. The skull-flames light the scene but pull you toward the shadows. Placement = earlier in the mine.
2. SMELL MINI-BOSS · THE THUNDERHEAD (his pick "for now": keep it SWAPPABLE with the 5 other r5 options). Frames art/enemies/bosses-r5/thunderhead-*. It drifts, fills while the floor ring lights, rains stench, then hangs low and empty = the hit window, then heals blue. Teaches: mutated = immune in fumes; repulsion strips it.
3. HEARING BOSS · THE HANGING ONE (LOCKED). Frames bosses-r5/hanging-* (-flare = how a flare catches it; -lit NEVER in game). PHASES (his "dope af"):
   - seam arrival
   - hangs and swings
   - stops dead when it hears you
   - bites where the last sound was
   - INSIDE ITS MOUTH: false sounds, no ripple
   - the eye opens and THE FIRST SWING EVER lands as the final blow (either the Ranger or the boy can finish; play as one and pass to the other)
   After the boss: the light at the tunnel's end emerges and fireflies return to the mine. It lives where the richest light seam was.
4. MEETING THE WITCH (replaces R7's stand-in card).
   - She's stuck deep in the shrine, in a spotless warded room she sealed against the rot; you find her by following a CLEAN scent.
   - She needs YOU, so she shrugs it off; her shell = avoidant.
   - It's not a fight and not a cutscene; it must play.
   - Her magic: repulsion, barriers, blue witchfire. Q = forcefield (only her at first).
   - Her Q moment: she forcefields alone across a dense stench pool too explosive to ignite and opens the way on.
   - DRAFT how it plays; flag it.
5. SMELL BOSS · THE SKELETON KING. An old fire master whose blue fire rotted green; the stench source.
   - Beating him clears the dungeon's air (restorative). As he fades, his flame turns BLUE again. NO crown.
   - She can't burn and fight at once.
   - Attacks = DRAFT. Sprite: from the D3 v0.2 set (his 8-9) / master sheet; draw by hand.
6. THE RANGER'S Q MOMENT · TARGET MODE. The Ranger plants and fires at what he hears; planted = exposed; THE BOY COVERS HIM ("you learn to cover him, the boy grows brave looking after him"). You can't pass without it. Place it after room 1.

Each piece:
- real-key play from the dungeon start (Dungeon Mode) AND from the Act 1 jump
- screenshot every fight and name every enemy
- reviewer (finish + potential)
- CALIBRATION line, tracker update, ship, PROGRESS, commit (never main)
After 6: PASS 2 starts from R1 with personal playthroughs (READINESS section 3).
