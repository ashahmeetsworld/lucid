# Scape · feel log (living file, started 25 Dec 2026 12:36pm AEDT)
Feel test v1.2 (forge/studio/FEEL-TEST.md). No ships from these runs (Ashah 12:35pm): findings only, used after the Sat 2am reset (updates scheduled 2:30am, his play notes first).
One line per finding, newest last. Push after every run.
## ASHAH'S PLAY NOTES, 25 Dec 2026 (v0.99.2), do ALL of these first on Saturday, before the bot findings
- 1:25pm (day 2, first dungeon done, heading home): "moments of lag"; "still hard walls"; "the pathways and stuff everywhere are a little buggy and broken. Like the up and right path at grandmas house and then it just suddenly moves in another direction." "I reckon the valley needs almost a complete rebuild getting the angles and stuff like that." "the scenery and atmosphere is honestly so good first 2 days." "It's just the outlands and the open plains that need that fixing up so it's all smooth and seamless and logical and engaging." Feel tests should hunt exactly this: path direction snaps, invisible/hard walls, lag spikes, angles on the plains.
- 2:07pm (up to the roots breaking through the wall, ep 4): "insanely mindblowing"; "well paced engaging"; "it's becoming its own game w the cutscene moments and storytelling beats and things guide u around and I love the camera movements". Calibration: what works = cutscene moments, story beats, guidance that leads you, camera moves. Keep these; don't trade them away in the plains rebuild.
- 2:16pm: "the most like atmospheric scene visual feeling is when u get to the runes for the first time it's pure magic"; "the build up to the runes too it was dope af". AMBIENCE ANCHOR #2 (ep 2 arrival at the runes + the build-up), beside ep 14's night street. Note: the spirit wood is also the slowest scene on a no-GPU box: speed it up WITHOUT touching its look.
- 2:16pm: "so far the game doesn't do a great job at teaching shift". Shift = run (walk) and dodge (fight). Saturday: teach it in play, shown not told (a first moment that needs speed, the key drawn beside him like the v0.99 arrows), and the dodge before the first real fight. Design WITH him.
- 2:17pm: "The sound effects are great"; "I love the way the grass rufffles and birds fly about those details really bring it to life". Keep and spread: reactive grass, birds lifting, sound. These are the cheap life that fixes boredom on the plains.
- 2:19pm HIS CALL on Shift: agrees with the plan; "with the rooster it needs to actually teach it like a cutscene, and in the dungeon it prompts u with keycaps". So: the rooster chore = a short in-view cutscene that teaches running (Shift); the first dungeon = keycap prompts for the dodge (Shift). Build Saturday.
- 2:22pm HIS CALL, SATURDAY ORDER: "focusing on building outlands first with curated references specifically for it". So after his notes: outlands (open plains, valley roads, angles, walls, paths) first, built from a curated outlands reference set, not general refs.
- 2:24pm: "The night scenes look amazing, I think the day scenes could use a lift in ambience and vibe ... to the same level in their own way so the whole game looks beautiful". Matches CALIBRATION v4 (my read overrated plain day scenes by ~2). Saturday: a day-ambience pass (light with a reason, soft cloud shadow, warm haze, living details), subtle first, full palette kept.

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
## SPEED, corrected (v0.99.2, all 55 story jumps, settled, walking; headless software rendering, 4 cores, NO GPU)
- My first numbers for "ep 12/14" were wrong: the jump ids didn't match episodes and a menu was open. Proper method: tmp perf3.js = S.jump per JUMP27 entry (as shots/pre.txt), 3 s rAF sample while walking.
- 40 of 55 points hold 53-61 fps. Slow on this box: ep 2 spirit wood 14 fps (worst), ep 15 the wind 28, ep 14 the show 28, ep 8 hill slips 29, ep 16 the turn 31, ep 5 after dark 31, ep 1 dusk 36 / first haven 39, ep 7 cart 39, ep 18 no room 46.
- Spirit wood profile: drawImage 53%, the per-frame colour grade upload (texImage2D) 10%, inPoly 5%. The game draws at 480x270 and scales up, so on a real graphics card these costs are small: the slow list above is a software-rendering ranking, not proof of slowness on his PC.
- After reset, if he names slow spots: start with the spirit wood (count sprite draws per frame, cache the static layers into one canvas), then the night/wind scenes (bake fixed light overlays per scene), and check inPoly calls per frame.
- v0.99.2 | ep06 | story follower | whole | done, no stuck moments (537 steps); the goal line now names a direction ("west along the wall") | follower is fine; the no-words child still has nothing pointing west at the start (valley lane note) | the parked bird that leads the way
- v0.99.2 | ep10 | story follower | whole | done, clean | night arrows hard to see for a child who can't read (cliffs lane note) | brighter glint on the arrows at night
- v0.99.2 | ep17 | story follower | whole | done, no errors | start relies on words to send you up to the square (~40 s walk) | a guide by day like ep 16's moths
- v0.99.2 | ep20 | story follower | whole | done, no errors; supper seats now work along the table | much of the quay gives a wanderer nothing back (8 of 12 pokes) | more small answers on the quay
- v0.99.2 | ep02 | story follower | spirit wood | finished, but the bot's d2f step errored (script) and the scene is the slowest on a no-GPU box (14 fps) | check by hand after reset | speed: spirit wood first
- v0.99.2 | ep08 | story follower | the trader | NOT finished: "The trader's down by the water" timed out twice (stuck x1 at 505,2959 then 915,2864) | could be script drift or a real block: the trader scene was also not re-run on v0.90 | play ep 8 to the trader by hand first thing Saturday; give the trader a visible spot by the water
- v0.99.2 | ep12 | story follower | war road | done, 54 fps | fine | none
- v0.99.2 | ep21 | story follower | the crossing | done, no errors | fine | none
- ROOT CAUSE found by the ranch thread (1:41pm): speech box hides when the boy is >46 px from the speaker but the talk keeps running = frozen with nothing on screen (Ashah's 1:33 and 1:39 notes). Fix in v0.99.3. Bot runs missed it because drain() presses Enter blindly through every convo: add a check that a convo is never running with no visible box.
- v0.99.2 | ep03 | story follower | gate | the bot reached the gate before taking Grandma's lamp (same as the v0.85 run): the stop line works; doors out of house/yard each had a stuck moment | fine for a player; check door edges with the walker
- v0.99.2 | ep05 / ep13 / ep18 | story follower | whole | done, no errors | fine
- Shipped this afternoon on his notes: v0.99.3 words + Enter sign stay up while a talk waits; unstick on arrow (ranch). v0.99.4 lag: ground pre-painted while still (my lag-src). v0.99.5 night holds after the dam, lamp + hook clean (ranch).
- FOR ASHAH ON SATURDAY (ranch thread's note, his call, don't raise mid-play): v0.99.5 lets him hang the lamp on the hook after the dam fight (Ashah 1:53pm said hanging it at bedtime is fine). That may soften the letting-go moment in dungeon 8 (hanging the lamp up to go into the dark). Ask him once, with that link.
## LAG PROBE (v0.99.5 copy with a frame watcher, story-follower bot, eps 5-9, no-GPU box)
- Every spike was in the outlands ('wild'); none in houses, havens or dungeons.
- Big spikes 1.5-4.6 s land exactly when he walks into new ground (valley 890,2988 / 914,2912 / 1534,2944 / 1609,2834 / 1701,2601 / 1308,2589 / 1732,2652): several 256 px ground chunks get painted in one frame (each ~0.2-0.35 s here, plus a graded copy per light state; at dusk two). v0.99.4's pre-paint only helps where he has stood still nearby.
- Steady ~200 ms frames during talks and cuts in the valley = this box's software rendering of a busy scene; likely fine on a GPU.
- SATURDAY FIX (the real one): paint ground chunks off the main thread (Web Worker + OffscreenCanvas; the painter is pure math over WL_SEGS, noise and biomes, but 5 wrapper patches add state: K37 hill, TURN38 cuts, C53 mud, quay q8, holes; port those as data) OR bake every day chunk once at build time into images (384 chunks) and only grade at run time. Baking is the simplest and kills the spike entirely; check file size.

## MISS LOGGED: the frozen Ranger room (the broken crossing), 25 Dec 2026
Ashah: "boring confusing and frustrating all at once"; "the worst moment in the dungeon ... it was a great idea for a room and the feeling with the heartbeat ... was there, but the gameplay was awful and confusing and a massive slog for sure". Potential 9, finish not given ("not up there yet"). Whole mine: potential 9 to 10, execution 4 to 5.
- What our tests said: finish 6, potential 8.5, twice. The test player finished it every time, no errors.
- Why they missed it: 1) the test player already knew the rules, so it never had to work out what to do. 2) It was timed for "does it finish", never "how long until a newcomer knows". 3) Reviewers looked at stills, where the heartbeat and the dark look great; a still can't show a meter draining back or shadows that never stop. 4) Calm could drain, so a player doing the right thing a little slowly could stay there for ever.
- What changes in how we test, every room from now: a) a player who does the WRONG thing (mashes, keeps moving, stands still) must still get out in a fair time; b) count the seconds until the screen alone says what to do; c) progress never drains; d) every fight has a last enemy, and it comes to you; e) time the parts where you can't act or can't see a target, not only the whole.
- Before and after (test player, real keys): Ranger half 13 s to endless > about 21 s. Bridge half for a masher 56 s to never > 19 to 23 s. First mine room 50 > 28 s. Smell's first room 102 to 200+ s with falls > 44 to 49 s. Choir about 100 > 80 s, dark hunting about 65% of the fight > about 20%.

## 25 Dec 2026, 7:45pm AEDT · ranch thread · days 2 and 3 with every word hidden, and Ashah's 1:25pm path notes
- Played by a test player on keys, words off (v0.99.34), then again on the new build. Reads fine without words: morning yard, haven road, the chase, the stone circle, the dungeon, the evening at home.
- Gaps found: four walks where nothing on screen showed the way (out of the haven, home from the stones, home from the shed, down to the dam). Fixed in v0.99.38: the dog trots ahead, looks back, waits. Same for the walk home on day 1 after the jam (v0.99.41).
- Paths that snapped: the road up and right from Grandma's now carries on and curves into the crossroads; the west gate's trail meets the yard's own path (v0.99.41).
- Unseen walls: only the edge of the yard's picture was one. A fence along the top, bushes and an oak in the gaps. Cliffs, water and props block where they look like they do across the ranch valley. NOT checked the same way: the land past the first haven.
- NOT checked: by a person. Hard seams where two ground colours meet and the zigzag cliffs are left for the outlands rebuild, which waits for Ashah's picks from the reference sheet.

## Port and crossing, eps 20-21 (25 Dec 2026, evening, live by v0.99.43)
- Runs: one unbroken real-key run of both episodes on v0.99.30, again with all words hidden, 2.5 min of random held-direction walking on the quay (v0.99.33: no snaps back, no frame over 50 ms, 60 fps on the test machine).
- Words hidden, worst spot: the next person was often off screen, so only the goal line said where. Fixed: gulls fly over him towards whoever GL88 (ks9) is waiting on. Reusable anywhere: LEAD8 in demo/v0.53-port/kp8.js.
- Poking: both canals answer a pebble now, as well as the quay's edge. Boats, basket and stalls still don't answer.
- Plainest view was the morning street: flat light, no direction. Now low sun from the sea on the house fronts, panes catching it, chimney smoke, light on the water. NOT reviewed or scored. DRAFT for Ashah.
- Test lesson: the title's slot menu can sit over a jump-start test; close #slot49 or the pictures are useless even though the run passes.
- Ship lesson: v0.99.42 was built on .40 and dropped .41. Re-read the newest version right before shipping, every lane.

## 25 Dec 2026, 8:45pm AEDT · ranch thread · unseen walls and life past the first haven
- Mapped blocked ground in 40 or so screens of the outlands from the first haven to the coast (episode 9 state): every stop is a cliff, trees, water or a thing you can see. What reads as a hard wall is the thin side cliffs that climb in steps; how to soften them waits for the outlands picks (row 3).
- Found: a dark green strip standing on the empty beach before the harbour exists. Gone in v0.99.49.
- Quail, rabbits and butterflies get up past the first haven too, from episode 6, by day (v0.99.49). Grandma's valley stays still once the dog is gone. NOT checked: by a person, or by ear.
- Moving daylight (cloud shade, warm sun) is a draft only: art/outlands-refs/daylight-before-after-v0.1.png in the project files.
