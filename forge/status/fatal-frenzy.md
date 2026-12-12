# forge/status/fatal-frenzy.md · outbound news from Fatal Frenzy (L—002)

Written by the Fatal Frenzy project only. Newest entry on top. Format: sync protocol v1.0 section 3.

---

## 2026-12-13 03:25 Melbourne · toy 0.2.10: self-play QA and the first tuning pass
- His ask 02:52: play matches as both fighters across difficulties and bot counts; a ChatGPT prompt for a 100-question QA framework (like Scape's).
- Built: self-play harness (tests/selfplay.js, masher + tactician scripts, 36 matches + 20 bot-vs-bot); report qa/selfplay-v1.0.md. Fixes: combo decay + breakout at hit 16, Rushdown flurry/tornado tuning, Assassin lunge recovery, bots punish whiffs and escape strings by level, x-ray rate limit on light hits.
- Result: hard bots beat scripted players 8 of 12 (was 3 of 12); easy still 12 of 12 for players; longest string 46 → 28. Open: Assassin beats Rushdown 10-0 in bot hands on hard (needs per-fighter bot brains + his notes).
- Tests: all suites pass (keys 28, combos 26 on re-run of the known flaky up-throw, tutorial 10, ass 13, rush 9, routes 16, mouse 20).

## 2026-12-13 02:50 Melbourne · toy 0.2.9: FINISHED becomes screen text
- His note 02:42: no corner thumbnail; FINISHED as text in the middle that matches the slow-mo zoom; ship straight to Catalyst.
- Built: corner poster removed; big FINISHED text in the lower middle, slam-in with RGB split, light sweep, fade. Skeleton stays clear above it.
- Tests: all suites pass (keys 28, combos 26 on re-run of the known flaky up-throw, tutorial 10, ass 13, rush 9, routes 16, mouse 20).

## 2026-12-13 02:40 Melbourne · toy 0.2.8: the x-ray is the fighter's own skeleton
- His notes 02:27 to 02:32: skeleton must follow each fighter's bones joint to joint; runes gone for good; finisher zoom weird when they fly off; make the x-ray a noticeable, bone-crushing, pure-energy beat as an aesthetic choice.
- Built: per-frame rig joints for Assassin (18 frames) and Rushdown (12) baked in; x-ray drawn from them; rune/sigil code deleted; finisher camera locks on the finish point and only zooms for on-stage finishes; every x-ray hit = lights-out radiograph beat + shock ring + bone flare and chips.
- Tests: all suites pass (keys 28, combos 26, tutorial 10, ass 13, rush 9, routes 16, mouse 20). No sound changes in this build.

### For the A·M·W OS
- 13 Dec 2026, his words: "catalyst is indeed the name for the lucid distributon platform/. working title at least". The Lucid platform's working title is Lucid: Catalyst.

## 2026-12-13 02:25 Melbourne · toy 0.2.7: the x-ray takes centre stage
- His notes 02:12 to 02:17: runes off for now; lean into the x-ray skeleton on hits and especially the finisher, no pause (slow and zoom); x-ray on frenzies and on hits when someone is close to dying; x-ray and invert belong together as shared effects, not per fighter. He now tunes Assassin and Rushdown as a pair.
- Built: runes flag off; new radiograph skeleton; x-ray on frenzy hits, frenzy pop, launches and near-death hits; finisher slow-mo (render only, sim untouched, replays identical), camera push-in, darkened room, invert beat; FINISHED poster later and shorter.
- Tests: all suites pass (keys 28, combos 26, tutorial 10, ass 13, rush 9, routes 16, mouse 20). No separate reviewer.

## 2026-12-13 02:30 Melbourne · toy 0.2.6: the arena gets the Fatal Frenzy world skin
- His note 01:46: 0.2.5 barely changed the arena; keep the idea (inside a building, huge stained glass window) but put the whole world skin on it, glow shining up from the bottom out the window, no skyline, noir-city stylisation.
- Built: new arena module (render only): black deco hall, fluted pilasters with ziggurat capitals, brass trims, deco inlay floor; deco stained glass (sunburst arch, lozenges, jewel glass) lit from below by the drifting psychic glow; rain outside; bloom, shafts, floor reflection; dark side edges. Heat still turns it red.
- Tests: all suites pass (keys 28, combos 26, tutorial 10, ass 13, rush 9, routes 16, mouse 20). Frame rate headless 55 to 59 (was 60): the live glow costs a little in software rendering; trimmed to pass. No separate reviewer.

## 2026-12-13 02:00 Melbourne · toy 0.2.5: mouse menus, heavy on Ctrl, noir metropolis arena
- His asks 01:36 to 01:38: mouse hover + click on menus; heavy on Ctrl as well as E; arena with the noir metropolis vibe, psychic glow behind the stained glass, no cobwebs.
- Built: every menu takes hover and click (shared action functions, so keys and mouse do the same thing). Heavy = Ctrl or E. Arena: glass window lit from behind by a drifting psychic glow in the abyss-city palette, deco towers through the glass, deco capitals, abyss glow under the floor, cobwebs removed.
- Tests: mouse 20/20 (new, incl. real Ctrl key), routes 16/16, ass 13/13, rush 9/9, keys 28/28, combos 26/26, tutorial 10/10. No separate reviewer.
- Browser limit worth carrying: a web page can't block Ctrl+W / Ctrl+Tab, so heavy on Ctrl plus W-jump or Tab-frenzy can close or switch the tab. A desktop build would remove this.

## 2026-12-13 01:30 Melbourne · toy 0.2.4: combo routes, heavier heavies, two distinct fighters
- His notes 23:50 to 23:55: Space spam must become combos whose sequence changes the animation; heavy looked like light; drop the grey boxes; both fighters felt the same. Also: the Rushdown was built before he asked (lesson logged: next fighter only on his word).
- Assassin: Space strings change by direction and timing (cut, backhand, whirl, rising needle; down = sweep, toward = lunge, a pause = late pierce; enders: sweep into stake, lunge into pass-through, else finish), air string of three. Heavies: her own slow cleave, drive, rising and split moves, each with its own wind-up. 8 new frames (art/assassin-frames-v1.1).
- Rushdown (made distinct): mash Space for a sword flurry that lasts while you press, then bursts; fast multi-hit heavies (small hits hold, last hit sends).
- Every fighter: heavy wind-up glow and shiver, bigger squash, bigger heavy impacts. Select: two fighters, seven empty slots.
- Tests: routes 16/16 (new), ass 13/13, rush 9/9, keys 28/28, tutorial 10/10, combos 26/26 (one real-key test, up throw, is timing-flaky: failed 1 of 3 runs). No separate reviewer this round.

## 2026-12-13 00:05 Melbourne · toy 0.2.3: the Rushdown (second of the nine)
- Build order (his, 23:33): Rushdown next, then Bouncer, Warden, Hexer. One at a time, feeling good not perfect.
- Rushdown "Newsie" (approved v2.4 design), 12 frames posed from the design (art/rushdown-frames-v1.0). Kit (working labels, guide approach, private mapping): Q tornado (steerable multi-hit, tap jump to climb), side Q drill rush, up Q loop that flows into a glide, down Q slide, Space Space E launcher, four jumps, glide (hold jump falling with no jumps left), light attacks recover a third faster (safe pressure), frenzy Overclock speeds all recovery. Map-shake Rail run kept.
- Own lime move VFX composed from the shared fx library (spin crescents + flame, loop crescents, drill beam, zig beams on light hits).
- Tests: rush 9/9 (incl. soak + replay identical), ass 13/13, keys 28/28, combos 26/26, tutorial 10/10. No separate reviewer this round (proof screenshots checked).
- Platform need: none new.

## 2026-12-12 23:50 Melbourne · toy 0.2.2: Assassin to her guide + training mode
- Fighter style guides locked by him 23:33 (private mapping in project files). Build order (his): Assassin to her guide, then Rushdown, Bouncer, Warden, Hexer.
- Assassin adds (on top, nothing redone): blade-thread zip (Q again while the blade flies or just after it hits: she zips along it and strikes), dash strike (Space mid-dash), pogo (down-air hit bounces her up, jumps back). Her own move VFX composed from the shared fx library (thread beam, crescents, flame).
- Training: TUTORIAL opens fighter select; no clock, no lives lost, frenzy refills ~3 s, idle dummy.
- Built on 0.2.1 (effects thread). Tests: keys 28/28, combos 26/26, tutorial 10/10, ass 13/13. No separate reviewer this round (screenshots checked).

## 2026-12-12 23:45 Melbourne · toy 0.2.0: the Assassin (first of the nine, one at a time)
- His go 23:11 on nine v2.8 ("i like this set... start implementing them"); 23:16 his rule: one fighter at a time.
- Built from 0.1.11 (effects thread agreed the split: it keeps sound + impact fx layer). Source toy/v0.2/index.html; frames art/assassin-frames-v1.0 (10 frames posed from the keeper rig).
- Assassin kit (draft): Q blink strike behind the nearest foe, side Q thrown blade, up Q vanish, down Q smoke (unseen 1.6 s), Space Space E finish, takes 1.25x knockback. Frenzy Ghost (hits from behind x1.5, mirror slashes) + map-shake Lights Out (arena dark, rims only). Live cyan crescents scale with heat. Mirror copies get their own rim colour.
- Sim also holds draft kits for the other eight (not selectable). Tests: keys 28/28, combos 26/26, tutorial 8/8, ass.js 10/10 (incl. 90 s 4-Assassin soak, replay identical). Checker 6.5 → fixes applied (mirror rims, Lights Out keeps mask/scarf/name, fatter crescents, blink afterimages), not re-scored.
- Platform need: none new.

## 2026-12-12 23:25 Melbourne · nine v2.8 (Grappler: same silhouette, flat-top, new lighting)
- His notes 23:06: keep his silhouette, change only head and lighting; flat-top cut, not a mohawk.
- Delivered: art/nine-v2.8/ (sheet + native/v28_GRAPPLER.png + tools var28.py, sheet28.py). Body silhouette identical to v2.0 (alpha mask compared, only hair rows differ). Lighting: dark left, red neon right; chain, soles, trousers dark. Hair: flat-top with a lit top plane, red rim on the front edge.
- Checker: pixel mask comparison only this round; no separate reviewer.

## 2026-12-12 23:20 Melbourne · nine v2.7 (Grappler back to v2.0, his flags fixed)
- His note 23:03: v2.0 looked better; grey/white on the left side and feet felt off; hair read as a hat or beret.
- Delivered: art/nine-v2.7/ (sheet + native/v27_GRAPPLER.png + tools var27.py, sheet27.py). Same v2.0 design; chain, soles and trousers dark; left side dark, neon on the right like the other eight; mohawk was clipped by the canvas top, now a swept fin with room above.
- Checker: left side/feet 8 PASS; head 4 FAIL (read as a crown) → reworked to a fin, stray marks removed; not re-checked.

## 2026-12-12 23:10 Melbourne · nine v2.6 (Grappler fitted, line-up evened)
- His notes 22:58: Grappler to fit the other eight; all fighters on one ground line, rocket rider centred.
- Delivered: art/nine-v2.6/fatal-frenzy-nine-v2.6.png + native/v26_GRAPPLER.png + tools var26.py, sheet26.py. Grappler: same pose, mech arm and red hawk; near-black body, long coat over the shoulders, red only in hawk/rim/arm glow.
- Checker: ground + centring 9 PASS; Grappler B 7 PASS (A 6, C 5 failed and dropped); B's coat and arm fixes applied after, not re-checked.

## 2026-12-12 23:15 Melbourne · nine v2.5 (the cast as it stands)
- His words 22:47: likes Newsie (Rushdown) and Drowned noir (Anchor); "an earlier bouncer version i liked" (read as Velvet rope, v2.2, his 22:02 pick; open for his correction); rocket rider = shark rocket (v2.2 A) + lying flat (v2.2 B) combined.
- Delivered: art/nine-v2.5/fatal-frenzy-nine-v2.5.png (all nine on the moonlit card, Hunters/Holders/Twisters) + native/v25_ROCKET_RIDER_shark-flat.png + tools var25.py, sheet25.py.
- Checker: rocket rider failed round 1 (6/10: dark lump, no trail, off tones); fixed (near-black jacket, orange scarf trail, orange goggles), not re-checked.
- Next: his OK on the nine, then tailor all nine (rig, idle, rim drawn live from stage light).

## 2026-12-12 23:05 Melbourne · costumes v2.4 (new world-born looks) + keepers locked
- His pins 22:27: keepers = v2.0 Assassin, Grappler, Warden, Hexer, Echo (unchanged). v2.3 (fighters placed in the abyss scene) was a misread: he wanted new designs whose costume language belongs to the world.
- Delivered: art/costumes-v2.4/fatal-frenzy-costumes-v2.4.png (+ native/, tools var24.py, sheet24.py). 3 looks each for Rushdown (Newsie, Spire, Searchlight), Anchor (Bell diver, Drowned noir, Pressure suit), Bouncer (Maitre d, Tower doorman, Velvet rope), rocket rider (Streamliner, Paper run, Lamplighter). Design language (draft): stepped deco tower shapes, noir tailoring, searchlights, absorbed glow showing through; original moonlit card.
- Checker: 2 rounds, 9 of 12 passing; Searchlight, Drowned noir, Paper run fixed after and not re-checked.
- Rim light (his worry): game will draw the rim live from the stage's key light, not baked into sprites.

## 2026-12-12 22:50 Melbourne · costumes v2.3 (the nine in the abyss city)
- His words 22:02: Echo should have been a finalist; picks Drowned + Faceted diver (Anchor), Velvet rope (Bouncer), Shark surfer + Hood streak (rocket rider); "focus on how these fit into" the world.
- Delivered: art/costumes-v2.3/fatal-frenzy-costumes-v2.3.png (+ native/, tools var23.py, sheet23.py). World fit (draft): light only from the cracks below (renderer key light from under), each fighter's one accent marks where the energy got in, girders and drops instead of floors. Rushdown new (ledge runner, legs cracked with lime), Grappler new (strongman carrying the snapped iron beam he broke out of). Backdrop glow is a neutral stand-in until he picks the energy colour in the world thread.
- Checker: 3 rounds (7 → 9 of 11, then the two new ones fixed; Rushdown passed, Grappler redrawn after its last fail and not re-checked).

## 2026-12-12 22:40 Melbourne · costumes v2.2 (keepers corrected)
- His words 22:08: "Why is hexer and warden not working when I said they were the ones I liked???" Keepers corrected: Warden, Hexer, Echo, Assassin. My 20:53 read (Bouncer as a keeper, Hexer + Warden "not working") was wrong.
- Delivered: art/costumes-v2.2/fatal-frenzy-costumes-v2.2.png (+ native/, tools var22.py, sheet22.py). Hexer + Warden: same designs, medieval material swapped (Hexer lacquer coat split into tails, black horns, carbon rod with a violet line; Warden light-bar visor, LED trim, lit tags). Echo + Assassin unchanged. 3 new looks each (grit / gloss / swagger or beauty, own pose each) for Rushdown, Grappler, Anchor, Bouncer, rocket rider, under the approved aesthetic "noir grit with neon swagger, cracked open by psychic paint".
- Checker: 3 rounds, 8 of 17 each round (the set moved between reviewers). Keepers passed every round. Cards marked on the sheet: passed, or fixed after the check and not re-checked.
- Next: his picks per fighter → tailor the nine → animation frames on the rig.

## 2026-12-12 21:10 Melbourne · the nine v2.0 (one mock-up each)
- His words 19:42 "build from the skeleton of each first" → rig v1.0 (forge art/nine-v2.0/tools/rig.py, skel.py): joints → bones → costume → paint; same joints will drive poses, hits, frenzy and the x-ray bone flash.
- His words 19:55: silhouette "way better", costumes should come from the board's characters. 20:02: one mock-up per each of the nine so he can say what works.
- Delivered: art/nine-v2.0/fatal-frenzy-nine-v2.0.png (+ native/). Each card: his approved role line, painted sprite, silhouette, skeleton, board pins used. Rim colours: Rushdown lime, Grappler red, Assassin cyan, Anchor teal, Bouncer gold, Warden blue, Hexer violet, Echo magenta, rocket rider orange (drafts).
- Checker: 7 rounds (2/9 → 5 → 7 → 6 → 7 → 7 → 6 of 9, scores drift between fresh reviewers). Assassin strongest every round. Weakest by the checker's last read: Grappler (head/chest read), Echo (hood reads like a hat). Sent as his first-look line-up, flagged as such.
- Next: his per-fighter notes → tailor all nine to the ones that land → animation frames on the rig.

## 12 Dec 2026 19:35 AEDT · sprite prompt v1.0 (his ask after v1.4 read "goofy")
- His note 45: v1.4 too goofy/boxy; wants modern, stylised, painterly pixel, tall flowing silhouettes, real stance, more style variation; asked for a self-run prompt with all parameters. Two new aligned references.
- Written: forge/games/fatal-frenzy/art/sprite-prompt-v1.0.md. v1.4 retired as a direction. Next: run it on the Hunters; v1.1 folds in the extra references he sends.

## 12 Dec 2026 · Hunters idle sprites v1.4 (hand-placed, all nine passed QA)
- His orders (note 44): take time, QA every round against the key board tiles and the whole board, give many variations, send only passes.
- Rebuilt by hand, pixel by pixel: one settled body per archetype, 3 looks each with their own silhouette. 9 looks total.
- Separate checker vs north star + board: 1/9 → 5/9 → 7/9 → 9/9 pass over 7 rounds. Sheet + natives + tools: forge/games/fatal-frenzy/art/sprites-v1.4/.
- Next: his picks per fighter, then Holders and Twisters in the picked style.

## 12 Dec 2026 19:45 AEDT · Hunters idle sprites v1.2 (nine new designs, three styles)
- His calls 18:29 and 18:31: rebuild all from scratch (none of v1.0/v1.1 hit) and vary the sprite style across the mock-ups. Nine new designs; each fighter's A/B/C = style 1 chunky knight / 2 neon ink / 3 painted hi-res.
- Checker: FAIL (top crops, ink too close to knight, 3 captions), all fixed. Files: forge/games/fatal-frenzy/art/sprites-v1.2/.

## 12 Dec 2026 19:10 AEDT · Hunters idle sprites v1.1 (redraw to his north star)
- His note 42: v1.0 felt blobby, proportions and shading off; north star = chunky retro knight-platformer pixel style + graphic novel / psychic-anime vibe. Redrawn: chunkier builds, bold outlines, flat cel shading, frenzy aura view. Same 9 designs.
- Checker: FAIL on one caption and a line-up crop, both fixed. Files: forge/games/fatal-frenzy/art/sprites-v1.1/.

## 12 Dec 2026 18:40 AEDT · Hunters idle sprites v1.0 (draft for his picks)
- Toy artifact republished at 0.1.7 (version 1797058452-718c).
- Sprite batch 1: 3 idle mock-ups each for Rushdown, Grappler and Assassin, facing right, on the first arena. Style from the board's fight-sprite pins (his note 41), look from each fighter's own reference. Sheets + line-up in forge/games/fatal-frenzy/art/sprites-v1.0/hunters/, code in tools/.
- Separate checker: round 1 FAIL (two options too close to the references, options too alike, captions off), all fixed; round 2 one caption, fixed.
- Next: his picks set the look for the Holders and Twisters batches.

## 2026-12-12 17:58 AEDT · Fatal Frenzy · toy 0.1.7 · tutorial on the home screen

Done:
- His call: the third home band is now TUTORIAL. It runs a 13-step guided practice against a dummy, covering every move from running to frenzy. Settings moved to a small gear, top right.
- Cast: the nine archetypes are set (his words in project.json brief.cast_group), with a fighter seed from his references for each.
- Proof: 28 + 26 + 8 real-key tests, 45 bot matches clean. Lucid 0.1.7, toy link updated.

Next: sprite batch 1 (Hunters: Rushdown, Grappler, Assassin), 3 idle mock-ups each.

---

## 2026-12-12 17:10 AEDT · Fatal Frenzy · toy 0.1.6 · one keyboard, one player

Done:
- His call: one keyboard is one player, both hands (arrows on the right, Space E Q Shift Tab on the left; WASD also works). The shared-keyboard player 2 is gone. A second player joins by pressing Start on a controller.
- Proof: 28 + 26 real-key tests (player 2 driven through a controller), 45 bot matches clean, checker PASS. Lucid 0.1.6, toy link, deck v1.13.

Open asks for him: which of the 7 new archetypes stand out.

For the A·M·W OS / Control Room: Fatal Frenzy is now one player per keyboard; local multiplayer means controllers (deck v1.13, 12 Dec). Lucid platform note: online play becomes the main way two keyboard players meet.

---

## 2026-12-12 17:05 AEDT · Fatal Frenzy · toy 0.1.5 · the combo layout

Done:
- His OK: the combo layout. Hold a direction as you press Space, E or Q for 12 moves per fighter (plus air versions). Launch and chase (up + E, jump, Space). Any hit flows into Q. Shift + Space grabs and throws, Shift + direction dodges, Shift in the air dodges.
- Two hands when solo: arrows or WASD move, Space/E/Q/Shift/Tab on the left. Shared keyboard unchanged (P1 left, P2 right). Pad: stick up jumps too.
- Bots use launchers, spikes, grabs and up special to recover.
- Proof: 28 + 23 real-key tests, 45 bot matches clean, replay matches. Checker round 1 FAIL (5 issues) then fixed and re-tested. Lucid 0.1.5, toy link, deck v1.12 keys card.
- Cast: three teams kept (his OK); 7 new archetypes drafted around his two keepers.

Open asks for him: which of the 7 new archetypes stand out.

For the A·M·W OS / Control Room: Fatal Frenzy deck is now v1.12 (keys card only, 12 Dec).

---

## 2026-12-12 16:45 AEDT · Fatal Frenzy · toy 0.1.4 · his new key layout

Done:
- His call: W jumps, Space is the main attack, Shift blocks. Draft for the rest: E heavy, Q special, Tab frenzy (its own key now, not two keys at once). First combo is Space Space E.
- Proof: 28/28 real-key tests, 45 bot matches clean (bots still use frenzy). Lucid build 0.1.4, toy link updated. Deck v1.11 (keys card).

Open asks for him: the combo layout (direction + button moves), and fighter 1.

For the A·M·W OS / Control Room: Fatal Frenzy deck is now v1.11 (12 Dec): keys card only.

---

## 2026-12-12 16:30 AEDT · Fatal Frenzy · toy 0.1.3 · title, fighter select, first arena

Done:
- Title screen: BRAWL, CAMPAIGN, SETTINGS as three slanted bands in red, black and cream. Campaign shows "soon" (his call: Brawl first).
- Brawl flow: fighter select as tall slanted slices (nine slots, two grey boxes for now), P2, bots and bot level along the bottom, FIGHT banner once everyone is picked, then straight into the arena.
- First arena, from his two references: a ruined moonlit chapel. Pixel window with vine tracery, pillars, cobwebs, mossy bevelled stone, hanging vines, rain. The window turns red as the fight heats up (draft, his call).
- Proof: 28/28 real-key tests, 45 bot matches clean, checker PASS. Screens in toy/v0.1/proof/. Lucid build 0.1.3, toy link updated.

His calls (his words, dated): notes 20 to 25 in notes/notes.md (12 Dec).

Open asks for him:
- Build fighter 1 with him (role framework sent). Round 1 character questions still open.
- Keep or drop the blue-to-red window.

For the A·M·W OS / Control Room:
- Fatal Frenzy now opens on a title screen with Brawl mode and fighter select (toy 0.1.3, 12 Dec). Nothing else in the house changes.

---

## 2026-12-12 15:55 AEDT · Fatal Frenzy · toy 0.1.2 · his keys, no pauses

Done:
- His key map, only his keys (0.1.1 wrongly used F): Space jump, Q light, E heavy, Q Q E combo, Tab special, hold Shift block, double-tap A or D dash, Q+E frenzy. 28/28 real-key tests.
- His rule, 12 Dec: "the game should never feel like it puases ... it should almost start off light and just naturallly build". No global freezes; finisher poster is a corner cut-in while play goes on; effects scale with a match heat level.
- Shipped 0.1.2 to the Lucid platform (SHIPPED, live at the next pull) and the toy link. Deck v1.10.

His calls: notes 16 to 19 in forge/games/fatal-frenzy/notes/notes.md (keys, momentum, keyboard-native combos to build toward, characters ASAP).

Open asks for him: character round 1 (five questions in the restart thread).

For the A·M·W OS / Control Room: nothing new for the house.

Studio Book: added "Use only the keys he names" (Always).

---

## 2026-12-12 15:35 AEDT · Fatal Frenzy · toy v0.1 shipped · x-ray at the break (his pick)

Done:
- Toy v0.1 built (his "Yes, build it"): one HTML file, grey boxes. You vs 1-3 bots or 2 on one keyboard; pad works. Six moves, drain the bar then knock off, 3 lives, 3:00, sudden death, charge-ups, frenzy (floor flare + burn), finisher poster, rematch, ff.settings / ff.stats saves. Deterministic 60 Hz step with seeded bots: replays exactly from seed + inputs (online groundwork).
- Proof: 26/26 real-key Playwright tests, 45 all-bot matches end clean, 60 fps with 4 fighters. Separate checker round 1 FAIL (double KO picked a winner by slot; the bar-breaking hit killed from anywhere), both fixed; round 2 PASS.
- His pick 12 Dec: x-ray broken-bones flash lives at "The break and the finisher". Built: red 2 f, then an 8 f x-ray frame; finisher poster shows the cracked bones. No gore. Deck v1.8 (p30 feel table).
- Shipped: ship.py fatal-frenzy 0.1.0 pushed the build + catalogue entry (status playable). SHIPPED, not LIVE: this session's network blocks lucid-platform.ashahpeters.workers.dev, so it goes live at the next 30-minute pull. Also published as claude.ai/artifact/24BRfHTeAhVQm2bohVV7GW.
- Running notes: 15 notes (13 x-ray, 14 "Your Claude" rule, 15 read-after-gap).

His calls (his words, dated):
- 12 Dec 2026: "instead of blood and gore, its like broken bones and that sort of x-ray flash vibe u know." Card pick: the break and the finisher.
- 12 Dec 2026 (project chat): "Make sure this project always follows the latest “Your Claude” instructions" (coordinator set project instructions v1.1).

Open asks for him:
- Play the toy and give feel notes (hit weight, recovery, bot level).
- Earlier: path v1.0 yes, deck page 2 five or six parts, the 6 Dec reel, p29 charge-up, fighter size on screen.

What multiplayer needs from the Lucid platform, first (for the platform project):
1. Expose the signed-in user to the game: window.lucidPlatform.user = {id, displayName}. The toy already reads it (falls back to P1).
2. Rooms: create, join by code, invite a friend, leave. 2-4 seats per room.
3. A relay (WebSocket) that forwards each player's input bitmask per frame to the room, in order. Small: 2 bytes a player a frame. WebRTC signalling later if latency needs it.
4. Room start message carrying one shared seed and the seat order; the game does the rest (deterministic step, replay-checked).
5. Later: matchmaking queue and rematch-in-room.

For the A·M·W OS / Control Room:
- Fatal Frenzy has its first playable toy (grey boxes) and is on the Lucid platform shelf as 0.1.0.
- No gore, by his call: broken bones in x-ray instead (12 Dec).

Studio Book: checked; nothing new this session (the checker loop and "his pick is the go" held).

Next: his play-test notes, then the toy gate, then first playable (real art test: one fighter, one move, hi-res pixel).

---

## 2026-12-12 12:40 AEDT · Fatal Frenzy · Pinterest board read v1.0 · reference shelf

Done:
- Read his whole Fatal Frenzy board (53 pins, LUCID > _project - FATAL FRENZY) in Chrome, clips watched. Shelf: `forge/games/fatal-frenzy/qa/pinterest-read-v1.0/` (pins/p01-p53, big-picture-board-v1.0.png, read-v1.0.md, board.py). Separate checker: round 1 failed (10 fixes), round 2 pass. Commit a4640bb.
- Running notes: 7 notes.
- Tried to read the Scape project chat in his browser (his ask): Chrome hangs on the project page, the desktop browser pane is signed out. Read Scape's forge record instead for now.

His calls (his words, dated):
- 12 Dec 2026: "i think the first step is reading the pinterst board... we should do one for Fatal Frenzy and set that up so we have organised references to pull from."

Open asks for him:
- Card: pixel or painted fighters in play (about 15 new pins are pixel art; the 3 Dec route was paint over 3D).
- Sign in to claude.ai in the desktop browser pane so the Scape chat can be read.

For the A·M·W OS / Control Room:
- Nothing new for the house. The board read is internal.

Studio Book: added "A one-time ask rides along every milestone" (Always), from the Scape record.

Next: his card pick and the Scape chat read, then agree the plan for the first build.

---

## 2026-12-12 10:55 AEDT · Fatal Frenzy · restart v1.0 · in step with Studio Book v0.4

Done:
- Read SYNC.md v1.3, Studio Book PLAYBOOK v0.4, CAPTURE v0.2, Slideshow Rules v1.0, this status file, project.json, the lessons file, the capture log, project memory and every earlier thread and project chat message.
- Started the running notes file `forge/games/fatal-frenzy/notes/notes.md` (5 notes so far), per the Studio Book.
- Sent him: how we'll work, where the game stands, clashes found (named, not fixed), and one round of questions.

His calls (his words, dated): none new on the game this session yet.

Open asks for him:
- This round: where to start (grey-box toy, cast, or look test; this answers the open toy card too), what's changed in his thinking, his references.
- Still open: path v1.0 "yes, that's the game" · page 2 "Five parts" or "Six" · the 6 Dec reel (tools or format) · p29 charge-up question.

For the A·M·W OS / Control Room:
- Drift flag: SYNC.md roadmap reads "Jun 2027: Fatal Frenzy drops". His 3 Dec pick was "Soft target: June demo" ("this is just creative fun for now"). Please change it to "Jun 2027 · Fatal Frenzy demo (soft)".

Studio Book: checked, nothing new.

Next: his answers, a read-back, then an agreed plan before any build.

---

## 2026-12-12 10:35 AEDT · Fatal Frenzy · game deck v1.6 · working names retired

Done:
- Published **game deck v1.6**: every "ten fighters" spot now says nine (page 2 line, contents, pages 15 and 33 titles, page 15 caption, character and lore dials, open question, p33 note, risks). Version labels v1.5 to v1.6. Nothing else changed. Artifact version 1797031969-e3ca, https://claude.ai/artifact/UAsuQ9qY9biZj4kuLpk9Xp. Copy: /mnt/project-files/fatal-frenzy/deck-v1.6/.
- Retired the seven working-name fighter ideas, Cyborg vs X-Ray included, in project.json (his 10 Dec words: "make them all from scratch").

His calls (his words, dated):
- 12 Dec 2026: "just fkn do it bro like im sick of having to approve shit AFTER I ALREADY ASKED FOR IT CLEARLY"

Open asks for him:
- The grey-box toy card (start now, look test first, or wait).

For the A·M·W OS / Control Room:
- **Fatal Frenzy game deck is now v1.6** (12 Dec 2026): nine fighters, not ten. Please rebuild the Google Slides copy and the site's game page from it.
- The seven earlier fighter ideas and their working names are retired. Don't use them anywhere.
- Pages 15 and 33 still picture the retired seven. They get redrawn once he designs the nine.

---

## 2026-12-12 02:10 AEDT · Fatal Frenzy · roster: nine at launch · lessons from Scape v1.0 · deck v1.5 · guide (not started)

Done:
- Logged his roster call in `forge/games/fatal-frenzy/project.json` (new `brief.roster`; the old "Ten fighters" line marked superseded; open question reworded).
- Found every "ten fighters" spot. Deck v1.5 (live, artifact version 1796299241-ad15): page 2 line "Ten fighters. One arena." · contents "The ten" (p15) and "The ten, by role" (p33) · p15 caption "Your words: ten fighters, seven ideas so far..." · character dial "Ten fighters, each told through..." · lore dial "Why these ten fight" · open question "Why are these ten fighting?" · p33 note "...to fill the ten" · risks "Ten fighters, online and a campaign is years of work." Deck changes wait for his OK (deck v1.6).
- Read the Scape record and wrote `forge/games/fatal-frenzy/lessons-from-scape-v1.0.md`.

His calls (his words, dated):
- 10 Dec 2026: "i want to start with 9 players actually for the game, and i want to make them all from scratch. i may add additional playable characters as updates after its been released. so the character list could grow quite big and creates a strong culture of awaiting the next character drops"

Open asks for him:
- His OK on deck v1.6 (ten to nine, the spots above).
- Still open: "yes, that's the game" and "go" on session 1 (the toy).

For the A·M·W OS / Control Room:
- **House fact changed, his call 10 Dec 2026: Fatal Frenzy launches with 9 fighters (was 10), all designed from scratch. More fighters come after release as character drops.** His words: "i want to start with 9 players actually for the game, and i want to make them all from scratch. i may add additional playable characters as updates after its been released. so the character list could grow quite big and creates a strong culture of awaiting the next character drops"
- This settles the old clash (first brief 12, deck 10): it is 9.
- Places outside this project that still say ten: the Lucid site's game page `games/fatal-frenzy/index.html` on `main` (lines 65, 83, 199, 201, 244, 515: "Ten fighters. One arena.", "The ten", "ten fighters, seven ideas so far"). Please also check the Lucid venture deck, the Google Slides copy and the Control Room for "ten fighters". Rebuild from deck v1.6 once he approves it.
- Character drops after launch are a content stream to plan for later (not now).

Next: his OK on deck v1.6, his answer on the working names, and his go on the toy.

---

## 2026-12-03 · Fatal Frenzy · path v1.0 (draft) · deck v1.5 · guide (not started)

Done:
- Step 4 draft: the path to the June demo (8 stages, each with what's built, the proof it's done, a rough date and a light) and the next three sessions (one job each, model and effort, the proof he'll see). Two slides, passed a separate review and one fix round. Images: `/mnt/project-files/fatal-frenzy/path-v1.0/` (01-path-to-june.png, 02-next-three-sessions.png). Data: `path` and `next_sessions` in `forge/games/fatal-frenzy/project.json`.

His calls (his words, dated): none new. All path dates and lights are draft.

Open asks for him:
- "Yes, that's the game" (the brief stage passes).
- "Go" (session 1, the grey-box toy, starts). No building before this.
- Draft goal: his OK on the US$100 Steam fee by mid-March 2027, ahead of the 25 Apr festival sign-up.
- Still open: page 2 "Five parts" or "Six".

For the A·M·W OS / Control Room:
- Fatal Frenzy path v1.0 (draft, 3 Dec 2026): Toy Dec 2026 · First playable Jan 2027 · Vertical slice Feb to Mar 2027 (at risk: painting time, and Scape drops in April) · demo in to Steam by 17 May 2027 · Steam Next Fest 14 to 21 Jun 2027 (soft target, his pick). Not his calls yet; please show as draft if the Control Room carries it.

Next: his yes and go, then session 1 (the toy). Step 5 (guide tool layout directions) can run alongside.

---

## 2026-12-03 · Fatal Frenzy · dev notes capture log v1.0

Done:
- Started the dev notes capture log: `forge/games/fatal-frenzy/dev-notes/capture-log.md` (v1.0). Four bins: Then vs Now · It Broke · Why We Chose · First Look. Seeded with two moments.
- Told the A·M·W OS through the Notion team mailbox (📬 Requests, Update to Content Producer and Operations).

His calls (his words, dated):
- 3 Dec 2026: "i want to aim to post maybe 1 dev notes per week or a couple per month or something. as content on instagram and maybe reddit too. lets try and capture different things we could add to dev notes during development."
- 3 Dec 2026: sorting = "A · Four post types" (decision card).

Open asks for him: none.

For the A·M·W OS / Control Room:
- New content stream, his call 3 Dec 2026: Fatal Frenzy dev notes, about one post a week (or a couple a month), Instagram and maybe Reddit. Source: the capture log above. Content Producer picks, writes and schedules; nothing posts without his OK. Fighter names are working names: keep them out of captions. No reference games or films named.

Next: every Fatal Frenzy thread adds a log line when a share-worthy moment happens.

---

## 2026-12-03 · Fatal Frenzy · game deck v1.5 · guide (not started)

Done:
- Logged his interview answers (rounds 1 to 3) in `forge/games/fatal-frenzy/project.json`.
- Deck v1.5 draft: new chapter 06 "Build" (pages 24 to 34: design goals, the world, the match, six moves, the frenzy, game feel, MVP scope, engine test, the ten by role, risks). Passed two review rounds. He approved ("the updates to the project deck are good", 3 Dec 2026). Published to the live deck https://claude.ai/artifact/UAsuQ9qY9biZj4kuLpk9Xp (artifact version 1796299241-ad15).

His calls (his words, dated):
- 3 Dec 2026: June 2027 = "Soft target: June demo" (decision card).
- 3 Dec 2026: the feeling is option C, "Chaos on the couch. Everyone yelling, nobody safe."
- 3 Dec 2026: "dont need to set a time, this is just creative fun for now"
- 3 Dec 2026, round 1 Q3 to Q5: 2 to 4 on stage, built 1 v 1 first · win by draining the bar, then knocking them off · 3 lives with a 3-minute cap · a full item box · the one rule is a frenzy meter · "i prefer A for hte look but i wanna make sure im not compromising too much that a 3d space can do for the actua lmechanics" (A = 2D hand-drawn frames).
- 3 Dec 2026, round 2: frenzy twist = chaos fuels it ("i like a bit of B too": going frenzy makes the stage go wild) · item box later · controller and keyboard equal, two on one keyboard too · first two fighters: Cyborg vs X-Ray (working names) · art route: paint over 3D.
- 3 Dec 2026, round 3: the frenzy is a power and a place ("A and C") · they fight for glory, an underground league the city watches · the arena is somewhere new every fight · campaign: pick any fighter, each gets a short path.
- 3 Dec 2026, names: "i will carefully craft all the names and we might experiment with different fighter ideas before narrowing down. these fighters will be IP driven so the character design is a big part."
- 3 Dec 2026: he does art direction and final picks, Claude builds. Fighter art: free tools and AI parts finished by hand, or free 3D with an ink look. Money: A$0 now; ask before the US$100 Steam fee.

Open asks for him:
- Whether page 2 "Five parts" becomes "Six" (approved words, left as is).

For the A·M·W OS / Control Room:
- **Fatal Frenzy game deck is now v1.5** (3 Dec 2026): new chapter 06 "Build", pages 24 to 34. Pages 1 to 23 unchanged except the version label. Please rebuild the Google Slides copy and the site's game page from https://claude.ai/artifact/UAsuQ9qY9biZj4kuLpk9Xp.
- Roadmap, his call 3 Dec 2026 (decision card): "Soft target: June demo". Fatal Frenzy aims for a small demo at Steam Next Fest, 14 to 21 June 2027, with no pressure; plans can slide. Context, his words the same day: "this is just creative fun for now". Suggest the roadmap reads "Jun 2027 · Fatal Frenzy demo (soft)" rather than a full drop.
- Guide data: Scape's project.json uses schema "lucid-guide/0.1" with richer path fields. Fatal Frenzy will align to it in Step 5 so the switcher reads both the same way.

Next: Step 4, the development path and the next three sessions.

---

## 2026-11-29 · Fatal Frenzy · game deck v1.4 · guide (not started)

Done:
- Read every project source (house brief, sync protocol, playbook, guide tool brief, deck mirror, live deck v1.4, venture deck PDF, market research, his first brief).
- Created branch `forge` from `main` (it did not exist). Seeded `forge/SYNC.md` from house brief v1.0. Added this file and `forge/games/fatal-frenzy/project.json` (v0.1 skeleton for the guide tool).

His calls (his words, dated): none new yet. Interview round 1 sent.

Open asks for him:
- Interview round 1: the feeling, his limits, match rules, the one rule, 2D or 3D.

For the A·M·W OS / Control Room:
- `forge` branch and `forge/SYNC.md` now exist. SYNC.md is the A·M·W OS's file from here on; please take it over.
- Fact clash to settle: his first brief (Oct 2026) says "7 of 12 core fighters"; deck v1.4 and project memory say 10. Deck wins for now.
- Name flag: five of the seven fighter working names belong to existing characters elsewhere. They stay internal until he picks originals.

Next: his round 1 answers, then round 2. Deck v1.5 pages after the interview.

---

## 2026-12-12 · Fatal Frenzy · world bible v0.1 started

Done:
- Started `forge/games/fatal-frenzy/story/world-bible-v0.1.md` and a 7-layer map (`layers-v0.1.png`), following Scape's story-bible method (spine first, one round of questions at a time, every line tagged HIS / DRAFT / OPEN).

His calls (his words, dated):
- 12 Dec 2026: the world is "this weird intersection between cyberpunk, superhero, and borderlands/medieval", "cyberpunk mad maxish". Touchstones he named stay internal.

Open asks for him:
- World round 1: where the frenzy comes from, what the city is, who runs the league, the tone.

For the A·M·W OS / Zeitgeist Hub:
- Nothing to carry yet. World facts will follow once he settles round 1.

Next: his round 1 answers, then share settled world calls with the costume thread.

---

## 2026-12-12 · Fatal Frenzy · aesthetic approved (world bible v0.2)

His calls (his words, dated):
- 12 Dec 2026, "SPOT ON": the aesthetic is **noir grit with neon swagger, cracked open by psychic paint**, held in four tensions: grit × gloss, restraint × eruption, menace × swagger, edge × beauty.
- 12 Dec 2026: "I'm building the setting from aesthetic style vibes first before the world details themselves." His refs are aesthetic directions, not world content. "I don't want it too medieval."

For the A·M·W OS / Zeitgeist Hub:
- Fatal Frenzy's look line, approved 12 Dec 2026: "noir grit with neon swagger, cracked open by psychic paint." Use it wherever the house describes L—002's look.

Next: the setting, built out of the aesthetic, with him.

---

## 2026-12-12 · Fatal Frenzy · abyss city look + platform banner

Done:
- World look frames v0.2 to v0.8 (story/mood-*). His pick: v0.6 ("still so far the best one"), animated as a soft loop (story/mood-v0.6-anim/).
- Lucid platform: Fatal Frenzy hero and cover now the animated abyss city (forge/platform/art/ff-hero-anim.webp, ff-cover-anim.webp; catalogue entry updated). ff-hero.jpg and ff-cover.jpg replaced with still frames of the same art as a fallback.

His calls (his words, dated):
- 12 Dec 2026: the world is a noir metropolis built upward over a psychic abyss: "The cracks are like all along the pavements of the city floor u never go ground level and the city keeps building upwards but the energy radiates through the cityscape"; "some psychic energetic abyss"; "this world idea makes the game name make sense too".
- 12 Dec 2026: "I never agreed on the underground league. I don't think that's what it is" (retired).
- 12 Dec 2026, on the loop: "yeh that looks fkn amazing. can we make this what shows on the Lucid distribution banner thing".

For the A·M·W OS / Zeitgeist Hub:
- Platform: Fatal Frenzy's art is now animated WebP. Please confirm the asset pull serves .webp (image/webp) and that the hero animates. If it can't, switch the entry's art back to ff-hero.jpg / ff-cover.jpg (already updated to the new still).
- Fatal Frenzy's world, his words 12 Dec: a noir metropolis built upward over a glowing psychic abyss. The "underground league" is retired.

Next: Q4, why the fighters fight.

---

## 2026-12-12 · Fatal Frenzy · toy 0.1.8 + 0.1.9: comic impact layer

Done:
- Toy 0.1.8 (Lucid platform, live): the pinned post's slide 7 and 8 look in gameplay. Damage % pops that count up through a combo (999% on a finisher), red/black starbursts, focus lines from big hits, speed lines that build with the heat and frenzy, knockback streaks, RGB split, invert beats, halftone silhouette impact frames, a health % on each HUD card that jolts when hit. Render only: the fight never pauses and replays stay exact. New setting: FLASHES + COLOUR SPLIT (on by default, off for anyone sensitive to flashes).
- Toy 0.1.9 (live): the invert beat flips brightness only and keeps the hue.

His calls (his words, dated):
- 12 Dec 2026: "we are moving a little bit away from the styliisation that we rpesented in our pinned post on instagram ... its losing some of the dynamic, impact, vibe to it."
- 12 Dec 2026, on the invert: "it goes from blue to the opposite orange with the invert beat but keep it blue".

For the A·M·W OS / Zeitgeist Hub:
- The pinned Instagram post (slides 7 and 8) is the reference for Fatal Frenzy's hit feel. Fatal Frenzy toy 0.1.9 is the latest build on the Lucid platform.

Next: his play-test notes on 0.1.9.

---

## 2026-12-12 · Fatal Frenzy · platform art live (beat loops)

- Live on the Lucid platform (checked through the library API, 22:57 AEDT): game-page banner = abyss city with the fighter, soft colour drift + beat (shake, RGB split, blue-keeping invert) (forge/platform/art/ff-hero-v06c.webp); library cover = the empty city, same loop (ff-cover-v06b.webp).
- Platform lesson for every project: the pull only re-fetches art when the catalogue path changes. To update art, give the file a new name. Pull on demand: curl -X POST <platform>/v1/publish/pull.

For the A·M·W OS / Zeitgeist Hub:
- Animated WebP art works on the platform (image/webp served, animates in the hero). Note the "new file name to refresh art" rule in forge/platform/README.md if you own it.

---

## 2026-12-12 · Fatal Frenzy · toy 0.1.10: fight sounds v1.0

Done:
- First sound in the toy. Eleven fight moments (light, heavy, special, block, launch, counter, frenzy-ready charge, frenzy, invert beat, finisher, KO) in three takes of one blend, swapped live with keys 1 2 3, M mutes. Default C warp. Built only from CC0 drum-machine recordings (MckAudio/MckSamplePacks: 808, 909, 707, 606, DR5, RX5). Files: forge/games/fatal-frenzy/sound/v1.0/. Lucid platform 0.1.10 live.

His calls (his words, dated):
- 12 Dec 2026: "the wrong sound could ruin it."
- 12 Dec 2026, the sound brief: "the psychic eruption warp swell with some inverted beats and sound synthetic charge up and explosive sort of hits. with the noir dry undertones ... bright but not harsh or distorted ... the same sonic textures and tonalities as outsider house music a bit."
- 12 Dec 2026, on 0.1.9's effects: "yeh this is fkn dope. adds wya more excitement to the ame already".

For the A·M·W OS / Zeitgeist Hub:
- Fatal Frenzy's sound direction (his words 12 Dec): psychic warp swells, inverted beats, synthetic charge-ups, explosive hits, noir dry undertones, outsider house textures; bright, never harsh.

Next: he picks a take (1, 2 or 3) by ear, then we mix.
