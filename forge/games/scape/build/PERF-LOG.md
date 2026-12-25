# Scape PERF LOG (living; shared by the lag threads). Read before picking the next fix.
Per round: what we thought, what it really was, before/after, what changes next round.

## Rules learned so far
- Measure the scene the player is in, from the way he arrives, at the time of day he plays it. Check the jump title before trusting a number (ep 12/14 were first measured on the wrong scenes: my own jump ids landed elsewhere with a menu open).
- Test scripts: pressing Enter on the title opens the New game slot picker and it STAYS open after loadGame(); call slotClose() after loadGame() or every key goes to the menu (found by the map-walk helper, 25 Dec). Earlier lag numbers may be partly menu time.
- Don't run two frame-timing jobs at once on this 4-core box (one showed 21 lag frames from contention).
- This box has no GPU: drawImage/getImageData readbacks look different on a real card (readbacks hurt MORE there). Count stalls and readbacks, not just ms.
- "No spikes in havens" was WRONG: my probe only ran eps 5-9 outdoors at the time. Ashah lagged on a haven street at night (root-cause thread: n18HavenEdge does canvas self-copy + getImageData every frame). Probe every scene type, day and night, not only where the last bug was.

## Rounds
1. v0.99.4 (lag fix 1). Thought: ground chunks painted on view (200-360 ms each). Real: yes, but pre-paint only ran while he stood still, and only the day paint; the night/dusk grading still ran on view. Gain modest.
2. v0.99.6 (lag fix 2). Pre-grade the ground in the lights it is drawn in, ahead of his walk, one piece per beat; lit cache 72 -> 150. Ep 5 stealth worst frame 783 -> 233 ms, ep 8 hill 867 -> 350 ms (single serial runs). Next: the first paint of any piece still costs a frame; bake or slice it.
3. LAG FIX 3 (root-cause thread, Ashah's photo: haven street at night, wild about 1400,2550). Thought: too many night lights. Real: n18HavenEdge copied the main canvas onto itself twice and read it back with getImageData every frame near the haven (the copies also by day). In a profile that one call held 10 to 16 ms a frame, because each copy forces everything drawn so far to finish on the main thread. Fix: the join's colours are measured once and drawn as one strip. Per 20 frames: self copies 40 -> 0, reads of the main picture 20 -> 0. Honest limit: on this box frames per second hardly move (24.6 -> 25.4 still, 42.5 -> 39.9 and 35.1 -> 44.3 walking, single serial runs), since with no graphics card the same drawing still has to be done; the gain is on a real card, where the copy and the read have to wait for it.
   The freezes that remain on that screen while standing still (6 to 8 frames over 50 ms in 4 s) are rounds 1 and 2 themselves: a whole 256 px piece is painted in one go, median 136 ms, max 229. Being sliced by the Act 1 thread.

## Rules added by round 3
- A fix that moves work earlier has not removed it. Ask where the cost went, then measure that moment too (standing still, talking).
- drawImage or getImageData that takes the MAIN canvas (cv, g.canvas) as its source is banned in anything that runs every frame. Search for both before every ship.
- A step that looks slow in a profile may only be where earlier drawing is forced to finish. Turn it off and time the whole frame before promising a number.
- Tools: demo/lag-src/perf-lib.js (counts canvas calls per frame, traced to the function; frame times).

3. v0.99.11 (lag fix 2b, lag thread). Thought (after root-cause thread's proof): our own pre-paint froze frames 136-229 ms per piece. Real: yes. Slicing alone (3 ms/frame) was WORSE on the worst frame (783 vs 250 ms): too slow to keep up, so the view still painted several pieces at once. What passed: slices + ring pre-empts background + finish one piece on the spot when it is about to scroll in. Stealth worst 250 -> 33 ms, hill 283 -> 50, 0 lag frames; pixel-identical (generator copies of the live painter + night light, touch-ups run unchanged). Lesson: a budgeted background job needs a deadline fallback, or it moves the spike instead of removing it; measure worst frame AND count.
4. v0.99.12 (LAG FIX V, valley thread; lag-src/weldV.py + kc1.js). Thought: night near the haven is slow from per-sprite pixel reads. Real: yes, and also drawings rebuilt from single squares on every frame: the haven's end wall (1,869 squares a frame, even off screen), power wires (1,080), lamp glows (about 1,000), five cloth koi and their shadows (about 2,400), long shadows, planks, the little hand-drawn animals. Fix: paint once, keep the picture, redraw only when the light step changes; keep a lit copy of each character cell; a cheaper footprint check (inPoly built four arrays per edge: 2.3 of the dam's 5 ms). Median script time per frame, old against new on the same machine: ep 8 night 9.3 to 5.2 ms, ep 5 night 8.2 to 5.3, dam 2.0 to 0.9, ep 4 square 3.5 to 2.5, ep 7 4.3 to 3.6. NOT yet timed one at a time on the live build. Closes the rampSprite item near haven 1.
   Trap: the wall was also skipped when "off screen", worked out from the camera, but that wall is drawn from the haven too, where the camera counts from another corner. A piece of wall vanished; the picture comparison caught it. Compare pictures at every place a thing can be seen from.
5. v0.99.14: the clock's text was written to the page on every frame. The act and episode number is written only when it changes.

## Rounds by the root-cause thread, 25 Dec afternoon
4. LAG FIX 4 (v0.99.9). Thought: the valley at night has too many lights. Real: ctx.filter on the main picture gives EVERY small rectangle its own full-screen layer, about 25 a frame in eps 5, 7 and 8. Ep 8 by the fire 28 -> 60 fps, ep 5 12 -> 33. The same walks in old builds show it was there in v0.49, long before anybody complained.
5. LAG FIX K (v0.99.15). Thought: Kindlewick is slow because of its lamps. Real: the freezes were the companion looking for a way round. Each step asked all 186 people a story question ("are you here?") before looking at where they stood, tens of thousands of times in a frame: up to 0.4 s, 26 frames out of 420 in ep 16. Putting the position test first gives the same answer for almost nothing. The search is also spread over frames. Nine smaller ones went with it (see weldK.py).
6. LAG FIX F (weldF.py). Thought: walking up to the haven was the ground slices. Real: seamFeatherBuild painted every piece round the window at once, 1 to 2.4 s. Its result never changes, so it is stored.
9. FINAL WALK (perf-final-walk.js, on 0.99.15 + F + recorder). All 65 jumps through the real loop, one at a time, no errors. Three frames over 50 ms: ep 1 at dusk 150 ms once, ep 20 "A borrowed name" 67 ms twice. Both are the first frame after a load (init53, then join51's getImageData). Lowest averages here: Outlander Law 36 fps, ep 16 and ep 18 about 41. In Outlander Law and ep 16 the colour grade alone is 12 ms of the 24 to 32, because this box has no graphics card.
10. LAG FIX G (weldG.py). A guess, not a measured freeze: some graphics drivers finish building a shader on its first real draw, so the dream look's shaders are now drawn once at the title. Same picture to the pixel. Judge it by the F9 list.
11. LAG FIX H (weldH.py). Thought: the final walk was clean, so the freezes were gone. Real: its legs were one second long. The recorder caught two freezes six seconds into a walk in ep 16. New test, perf-sweep.js: puts the player on every screen of the whole map with the ground stubbed out, 46 story stages, some at night and some at midday. Found: ep 16's rain pools worked out dot by dot (177 ms -> 2.5), Kindlewick's stored ground unpacking on first sight (about 200 ms -> 3; now unpacked while loading). Both identical dot for dot.
Left, each about 45 ms once on its own: Kindlewick's house sprites built several at a time (only when a whole screen appears at once), the great animal in the grass by the mine (ART43 paint). openMine40 is about 0.5 s but sits behind a black screen.
12. LAG FIX I + J (weldI.py, weldJ.py), from Ashah's own words: the mine "starts getting slow as you fight enemies". Thought: dungeons are fine, six seconds a room said so. Real, from a bot that stays and fights (perf-dungeon-fight.js, 60 to 90 s a room): the first room does hold 60 here and nothing piles up, but (I) the outdoor ground painter kept working behind the dungeon, 3.5 ms a frame -> 0.2; and (J) the mine's dark was worked out again for every dot under every light, and beaten enemies, arrows and hearts are lights too. Up to 27 lights: 14 to 16 ms of dark -> 8 to 10. Same dark to the dot on 2,350 frames. The bell: 436 frames over 14 ms -> 207, worst 75 -> 35 (not counting the first frame). Still heavy: the choir's biggest light, about 10 ms here for the dark alone.
Checked and fine: 11 dungeon rooms (60 fps on this box), outdoor fights (4 to 11 ms a frame), 25 minutes of play squeezed together (heap 26 -> 28 MB, no slower), saving, and the main loop, which does stop behind a dungeon.

## Rounds by the ranch thread, 25 Dec afternoon (launch, loading, saving, Catalyst)
7. CATALYST QUIET (v0.99.9, lag-src/catquiet.js). Thought: Catalyst only shows the game. Real: its library page kept running under it: videos looping, the banner swapping to a new video every 7 s, a redraw on every cloud save. About 6% more page work here; the cost on a graphics card is not measured. The page is now hidden while a game is open and comes back on close. This lives in Scape's build; Catalyst itself should do it for every game.
8. LAG FIX 5 and 6 (v0.99.10, v0.99.15). Kindlewick's and the harbour's ground were painted pixel by pixel on first sight. Kindlewick's first freeze 5.4 -> 2 s (the rest was open ground, since sliced); harbour 1.4 s -> under 1 ms. Stored as lossless pictures, compared pixel for pixel. If the streets, walls or boats change, take them again with lag-src/kwground/grab.js or grab2.js.
Checked and NOT causes: saving (0.1 ms), unpacking songs (2 to 7 ms), unpacking the dungeons (behind a black screen).
Test Catalyst's own cost with lag-src/catalyst-copy (its real page code, a made-up account, nothing sent anywhere): testing the build file alone never shows it.

9. LAG FIX 7 (v0.99.19). First moment after a load: iw31Fix runs behind the title (same land from all 65 starts; WL_CG hashed), init53's light copies are painted there a piece at a time (69 -> 5 ms). About 310 -> 60 ms on the first frame outdoors.
10. LAG FIX 8 (v0.99.21). post26Fix waited for the first sight of the open map, so a save that loads indoors or in a haven froze mid-walk (164 ms frame in the ep 4 square). Now 12 ticks after the load, in the dark. Same people moved to the same spots on a New Game.
Launch: the title is up about 1.1 s after the file is there (this box). Catalyst keeps a build in the browser by version and Play always fetches the newest first. A NEW build is a full 42 MB download; gzip would make it 29 MB. That is Catalyst's side.

11r. LAG FIX 9 (v0.99.22, ranch thread). Kindlewick's 69 house fronts, ep 16's old one (8 light steps) and the four banks are painted behind the title, 8 ms at a time; k38Init joins post26Fix right after an indoor load. Pictures, land and people identical.
   After it, perf-look.js (first look at all 399 screens, no profiler) from three starts, frames over 50 ms: ep 4 one (51), ep 16 one (80), ep 20 two (75, 59). Both places are many small one-offs added up (3790,100 = Kindlewick's north-west corner; 490,2190 = the first haven's hill), and a jump there shows them all at once, which walking doesn't. Usual frame 2 to 10 ms. No graphics card here.

LAG FIX I (v0.99.24, root cause). The outdoor painter kept working behind a dungeon, up to 3.5 ms a frame of a fight. It first went out as a second v0.99.23, which a browser that already had v0.99.23 would never have fetched, because Catalyst compares version numbers only. Rule: never reuse a version number; lag-src/ship-lag.sh now refuses one that is on the shelf.

## Rules added by rounds 4 to 6
- ctx.filter on the main picture is banned. Work the colour out instead, or bake the sprite.
- In any test that runs per person or per object, put the cheap position check first and the story question last.
- Never loop over WL_OBJ (30,753 things) per frame. Use WL_BUCK, or a kept list.
- "First time you see X" work is a freeze waiting to happen. If the answer never changes, store it; if it does, slice it.
- Time a fight for as long as a player fights, and until the end of the room. Six seconds proves nothing.
- Short walks hide freezes too. Sweep every screen of the map (perf-sweep.js) before calling a build clean.
- Averages hide freezes. perf-spikes.js walks from each jump and names the function behind every slow frame. It found in 20 minutes what the averages had missed all day.
- Time the same walk in old builds before blaming the newest one.

## Tools (demo/lag-src)
perf-sweep.js (every screen of the map, who froze), perf-spikes.js (who froze), perf-census.js (cost per frame per jump), perf-same-picture.js + .py (did it change the look), lagrec.js (F9 list of slow moments on the real PC).

## Shared list of causes (owner)
- [live v0.99.8] haven edge screen copies (root cause) · [live v0.99.9] filters on the main picture (root cause)
- [live v0.99.11] ground painted in whole pieces (Act 1) · [live v0.99.12] characters lit every frame at night (valley) · Kindlewick ground (ranch)
- [live v0.99.15] companion search, crowd checks, Kindlewick lists (root cause) · harbour ground (ranch)
- [live v0.99.16] window edges painted on first look (root cause)
- [open, low] dream and bad-land colour grade (ScapeGrade.apply): 12 ms here without a graphics card, should be cheap with one. Ask the F9 list first. LAG FIX G to ship.
- [closed] entering the cliffs clears the lit ground: happens on a story change, not on foot; measured, worst frame 9 ms against a usual 8.
- [live v0.99.19, rest v0.99.21] first frame after loading a save: init53, iw31Fix, post26Fix (ranch). join51 checked: already in small slices, 12 ms at most.
- [live v0.99.18] F9 recorder, faster ground painting 2c (Act 1) · [live v0.99.19] LAG FIX G
- [live v0.99.21] LAG FIX H: rain pools, big ground pictures unpacked while loading (root cause)
- [live v0.99.24] LAG FIX I, no outdoor painting behind a dungeon · [live v0.99.25] LAG FIX J, the mine's dark (root cause). J must be welded again after any new mine page.
- [live v0.99.38] LAG FIX L: the next light's ground painted ahead; Continue inside a haven under the dark hold; the painter follows the view in scenes (root cause)
- [live v0.99.41] LAG FIX M: the choir's great light keeps its angles, 9.4 to 6.9 ms, same picture. Weld J then M again after any new mine page.
- [closed] Kindlewick houses and the great animal: painted behind the title, all ready 1.4 s after it (checked on v0.99.35)
4. v0.99.13 Continue hold (lag thread). Thought: prepare the save's ground on the title. Real: loading the save's story state (TURN38, C53, step39) wipes those pieces, so title prep was wasted in the valley. Fix: dark DOM hold up to 3 s after Continue while missing pieces paint at 45 ms/frame, then fade in. Worst 1717 -> 933 ms (rest = non-ground load work, hidden). Lesson: check what invalidates a cache before warming it.
5. 2c palette (lag thread). v17Pal = 36% of painting: nine lookups + ~20 small arrays per pixel. Same maths, no throwaway arrays, single-biome fast path (9 equal ints / 9 is exact). Painting ~30% faster; pixel-identical vs old palette on 6 pieces.
6. Haven edges (lag thread). The pass's single spikes (ep 1 haven 267-417, ep 4 383, ep 16 267 ms) were seamDraw: inside a haven the open map round its edge is drawn, and my pre-paint only ran when scene==='wild'. Fix: world pos = hero + SEAM[scene]. All three gone. Lesson: attribute each long frame (marker-calibrated profiler, /tmp/g/spikeprof.js idea: run a named busy-loop at a known performance.now() to align profile and frame clocks), don't guess from totals.

## Valley thread, 22 readings on v0.99.17 (25 Dec, one at a time)
Script time per frame, middle value: ranch 5 ms, valley 7.6 to 10.1, camp at night 8.7 to 10.1, first haven 6.9 to 7.2, haven rooms 4.6 to 5, barn 6.1. Spirit wood 24.6 (colour pass, no graphics card here). Hitches traced with qa/hitch.js on v0.99.18: ep 4 square 200 ms (ground seen from inside the haven, SEAM fix waiting to ship) and 164 ms (post26Fix on the first outdoor draw, mid-walk after a save made inside a haven).

## Round 13, lag guard (25 Dec, evening, v0.99.26 to v0.99.41)
- New builds against v0.99.25, eps 1 to 21 walked. One new stutter: the lake trail's sunset. The ground's next colours were only asked for once the new light had begun, then finished in one go (7 frames of 50 to 80 ms).
- Three causes, one place (the ground painter), all in weldL.py: it didn't look ahead in TIME (light), it only covered Continue OUTDOORS (first haven froze 583 + 550 ms), and it followed the BOY when a scene moved the view (ep 8's morning, 200 ms).
- Lesson: anything prepared ahead has to look ahead along every axis that changes what's on screen: place, light and camera, and from every scene that shows it.
- Lesson: measure the first six seconds after each start (perf-first.js), with the fade's darkness noted. Walk tests that wait for the load to settle miss exactly what a player meets on Continue.
- Checked and clear: no per-frame pixel reads from the main picture (perf-reads.js, 17 scenes), so nothing here should stall a real graphics card in a way this box hides. Act 2 drafts (Taste, Touch, Thinking, city, Heart) hold 60.
- The colour pass (ScapeGrade) also runs, faintly, at the mine's back door now; the spirit wood and there are the two slowest places on this box (52 and 36 to 54 fps) and should cost little on a real card.
