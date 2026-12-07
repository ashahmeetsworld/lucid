# v0.17 PROGRESS (Act 1 rebuild on The Climb)
Base: v0.16 sources copied here. Build: `python3 make_r17.py /tmp/v17/out/the-ranch-v0.17.html`
(needs /tmp/hero/r19.js + r4_tail.html (copies here) and /tmp/v14/ranch14_assets.json (extract from the v0.16 page if missing)).
Tests: NODE_PATH=/opt/node22/lib/node_modules node bot17.js PAGE ; node spawn16.js PAGE ; qa/tools/shot.js PAGE OUT spots.json

## Plan (decided)
- The Climb, keeping the three locked windows (ranch, haven, stones) where they are:
  step 0 Low Plains (south of the creek: ranch, dam, empty farm, the old highway + bus in the west, south forest east)
  step 1 Cherry Terraces + the Hollow (north of the creek cliff: haven top-left, lookout, J2, the stones)
  step 2 Pond Country (behind the old gate: x>3300,y<1650: mound, rain pond, swallowed mall)
  step 3 Heath + Orchard step (x>6900 or x>5900,y>1650: ford, lighthouse, orchards)
  step 4 High Plateau (x>8450,y<2300: Kindlewick) + sea edge strip along the top (the Landing, stub)
  Cliffs = polylines with a high side; faces drawn in the ground chunks (lit lip, 3-tone rock, dark foot line, shadow);
  stairs auto where a road crosses; waterfalls where the creek/river/brook crosses.
- Files: world17.js (layout, cliffs, ruins sprites), story17.js (Act 1 A-E flow), rooms17.js (shed, hall, office, root chamber,
  mall, undercroft rooms), patch17.py (anchored patches), make_r17.py.

## Done (as of 7 Dec, session 2)
- v0.16 build reproduced (base16.html); baseline bot16 passing through day 3.
- world17a.js/world17.js/paint17.js: The Climb (9 cliffs with stairs + falls, step palettes, highway, bus, poles, cars, mall, lighthouse, overpass on the fells, shed). Verified by shots.
- story17.js: Part A changes (bus/tomatoes, empty farm, token, scavenger gone off, stones hold-to-stay, presence, day-3 signs, carry, voice, keepsake).
- rooms17.js: 9 painted rooms (shed, hall, office, root chamber, mall, under1-3, ferry office).
- haven17.js: Parts B-E (gate states, grocer vouch + chit, Chair form, inn, shed cot/boards, Ranger join, outings, stalk, mall trade, hum, mound cues, carver, root, Chair question, leaving).
- night17.js: letterbox packs, light radius, camps, falling.
- stubs17.js: road east, Kindlewick (clerk, papermaker x2, gate coin, bed), Undercroft 3 rooms + witch join, Landing + end card.
- v15 stops re-toned (v17Remap in world17.js).
- bot17.js (from bot16): `node bot17.js PAGE OUTDIR [B]` (B = start at Part B with Part A flags set). Part B->end card: 76/76 OK, zero console errors (t4 build).
- Working page copied to demo/the-ranch-v0.17.html (t4).
## Done (session 3, final)
- Choice box is keydown-driven; tips are keycap badges; folk talk entries bound to their folk's `when`; Ranger leave/rejoin fixes; camp only blocked by packs within 200 px.
- Petal drifts grow with each haven day (bigger clumps from day 3; grey-edged after the mound). Shed night: firelight through the loose board made stronger.
- Final build (t6): full bot 137/137 and B-mode 76/76, zero console errors. spawn16: 81 spots, 0 bad, 0 errors.
- Keepers (qa/tools/keepers17.js): title, house x2, barn, dungeon, hear, out@11, haven@11/@21 identical. out@21.5 also identical on t6; circle@11 differs only in the wild ground seen round the circle window (the world changed under it).
- Shots: qa/shots/ (34 region day/night + haven visits 1/2/3, shed, hall, office, root, mall, Undercroft x3, ferry). Bot shots in qa/shots/bot/ (81, final run), bot log qa/bot17.log. Map: qa/act1-map-v0.17.png + -small.png (1600 wide).
- Final page: demo/the-ranch-v0.17.html (t6), title "Scape · Act 1 (demo v0.17)". Not published.
## Next (later)
- Big side quests (S02, S21, S30, S40), full bestiary, South Forest, sound (hooks: v17Audio), full form pixel screen, Kindlewick out-and-back, bells 1.49, grey orchard 1.56, lighthouse beam.
## Design note for the owner: night in the outlands vs the dungeons (your call of 7 Dec, as built)
- **Outlands at night = getting somewhere safe.** Encounters are sparse (one small pack at a time, 40-70 s apart, only once you're out in the dark) and easy (2 hits each, a slow wind-up with a "!" before the snap).
  This round there is one night thing: the letterbox pack (ordinary things gone off). The rest of the bestiary (wheelbarrow, clothesline, trolleys, esky, signs, chimes, walking lanterns) is LATER.
- **Light keeps them off.** Night things never step into light: the road lamps (WL_LAMPS), the haven's and Kindlewick's walls, a campfire (radius ~78 px), and the carried lantern (radius ~50 px, bought from the mall's small people; needs oil).
  Walking from lamp to lamp is a real way to travel at night.
- **Knocked back = an object again.** A beaten letterbox stands still as a letterbox; look inside for a coin or a letter (sometimes nothing).
- **Falling costs a little.** Up to 3 coins, then you wake at dawn by the last fire you made (or the shed cot, or the Kindlewick bed). No game over, no lost progress.
- **Camping.** At night outside, with the Ranger, Enter makes camp (when nothing's nearby): a fire, one campfire exchange (queue, shared with the shed boards), then rest till morning (save).
- **Dungeons stay dense and meaningful.** The spirit wood, the mound (with visual listen-cues: dust over the landing spot, rings, the Ranger's head-turn, plus named audio hooks) and the Undercroft
  are where the real fights and the lessons are. Night in the open never competes with them.
