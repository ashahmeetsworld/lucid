# forge/status/fatal-frenzy.md · outbound news from Fatal Frenzy (L—002)

Written by the Fatal Frenzy project only. Newest entry on top. Format: sync protocol v1.0 section 3.

---

## 26 Dec 2026 ~07:26 AEDT · Toy link: 0.2.73 with the final attack drawings
- The toy link now has 0.2.73 with the final drawing set (forge e0a8f659: rolls and air dodges drawn, weak poses redrawn). Catalyst stays clean.
- Checks: rules 17, look 19/19, defaults 24 (toy link), routes 16, same fight tick for tick. Keys 27/28 (four-fighter frame rate 53 on this machine).

## 26 Dec 2026 · Attack drawings: every direction in motion, rolls and air dodges, matched to toy 0.2.73
- Second film per fighter on the review page (E and Q on every direction, air attacks, dash, roll, air dodge; full speed, then half speed): https://claude.ai/artifact/FELecnKBTW1kLDBvr8BNRg. Films also in the shared folder, attack-poses-v1.3/films/.
- 0.2.73's new air attacks and up E all have a drawing; 15 new ones where a move changed shape. Rolls and air dodges drawn for all eight.
- Three kinds of pop between poses fixed. Drawing only: the same bot fight matches tick for tick with drawings on and off.
- Blind checks: all eight fighters named every time. Four drawings changed after the last check (Rushdown's stamps, Grappler's two dodges).
- Still a draft behind TUNE.poses, not on Catalyst until he has seen it.
- For the A·M·W OS / Zeitgeist Hub: nothing.

---

## 26 Dec 2026 ~07:05 AEDT · Toy link: 0.2.73 with the updated attack drawings
- The toy link now has 0.2.73 with the attack drawings updated for it (attack-poses v1.3, forge 84fed24): every new air move and Warden's up E has its drawing. Catalyst stays clean (no drawings).
- Checks on the toy link build: rules 17, look 19/19, defaults 24 (toy link), routes 16, same fight tick for tick as the clean build. Keys 27/28: four-fighter frame rate 47 here, and the clean build read 46 in the same minute, so that's this machine.

## 26 Dec 2026 ~06:49 AEDT · Last three air slots built, held (draft 0.2.74, not shipped)
- Correction to the 0.2.73 entry: on the ground no move is shared any more, but in the air only four of seven slots are each fighter's own. Air up Space, air up E and air down E are still the shared set in 0.2.73.
- Those three are built for all eight (0 of 56 air slots shared; balance within 6 points), but held: the effects-lock check read 18/19 (four-way heat 0.44 on its four fights, floor 0.45; 24 fights read 0.481 against 0.489). Waits for a call: widen the check, or keep them shared. Draft in qa/strings-audit-0.2.73/.
- Final build stays 0.2.73. Last wide playtest on it: 0 page errors.

## 26 Dec 2026 ~06:38 AEDT · Toy 0.2.73: no two fighters share a move
- Audit of every string for all eight fighters (rhythm, reach, where the rival goes, how it ends, who moves first): seven of eight shared one set of air attacks, and six shared one up E launcher. Now each has their own, from their hands in the approved move sets. 77 shared slots to 0; closest pair 0.05 to 1.27. No new effects.
- Balance (560 Hard fights): every fighter within 7 points. A first try lifted Warden 19 points, so his E and forward E went back.
- All tests pass, look 19/19. Report: games/fatal-frenzy/qa/strings-audit-0.2.73/report.md.

## 26 Dec 2026 ~06:23 AEDT · Overnight run wrap-up (no new build)
- Smoothness pass on a four-fighter fight in every arena: the game costs about 2 ms a frame. Frames with the colour split cost about 14 ms more, all in full-screen colour passes that this machine (no graphics card) draws in software. The only cheaper ways change the picture, so nothing changed. Worth a look on his PC with the FPS COUNTER on.
- Overnight report for Ashah: qa/overnight-26dec/report.md (versions 0.2.61 to 0.2.72, test table, findings, what to play first, what waits on him).
- Studio Book lesson: test players must see what a person sees, and numbers come from shipped defaults only (TRANSFER.md).

## 26 Dec 2026 ~06:17 AEDT · Toy 0.2.72 (Catalyst + toy link)
- Tests only, same fight as 0.2.71: the player scripts now see the arena the way a person does (floors, cracks, the split). Rerun on shipped defaults: on Easy a first-timer wins 23 to 27 of 32 in breaks, sinks and splits, the same as the hall (24). The three main arenas are not too hard for a newcomer; our old numbers were blind scripts. Breaks still takes some lives on its own when the floor goes. Report: qa/arena-sense-0.2.71/report.md.
- 0.2.72 adds a read-only hook the tests use (FF.sense); the game never reads it.

## 26 Dec 2026 ~06:10 AEDT · Toy 0.2.71 (Catalyst + toy link)
- The step from Easy to Normal, measured (qa/normal-0.2.70/report.md). In the hall it's only a cliff for a first-timer (wins 75% on Easy, 16% on Normal); a careful player still wins 30 of 32 on Normal. In the main arenas the scripts walk into gaps and off broken floors that a person would see, so those numbers say more about the scripts than the game.
- Draft, off: a gentler Normal (Settings row 7 > ALL THREE ON). Normal bots see a bit slower, block and punish less, let a string go after 3 hits, and botch their way home a little more; the person gets Easy's "hit-stun lets go past the edge". A first-timer wins 41% (halfway between Normal and Easy), fights just as busy. Normal itself is unchanged.

## 26 Dec 2026 ~06:02 AEDT · Toy 0.2.70 (Catalyst + toy link)
- Fix (our mistake): Easy "way home" shipped in 0.2.67 to 0.2.69 with three of its four pieces on. The piece left off, "hit-stun lets go past the edge", does most of the work, so in those builds a first-timer did no better than before (18 of 64). Our tests had set the switch by hand and never saw the default. Now all four are on: 42 of 64 in the hall, measured on the shipped file with nothing set by hand.
- New check, tests/defaults.js: opens the shipped file with nothing saved and compares every Settings default with what the notes say is on (move sets on, way home on, every draft off, no drawings on Catalyst). It fails on 0.2.69, as it should.

## 26 Dec 2026 ~05:53 AEDT · Toy 0.2.69 (Catalyst + toy link)
- Bots show their signatures. Hexer's bot never cursed herself in a one-on-one (it waited for nobody to be near); now she does it when she has a moment, about once or twice a minute, and hands the curse on with E. Her win rate stayed within noise.
- Anchor's ride now works the way it reads: when the person on his chain runs away from him, E rides the chain in. Before, only a dash counted, and a dash pulls him off his feet instead, so the ride almost never happened. Anchor bots now ride in on a person who runs.
- Wide playtest re-run on 0.2.68 (qa/wide-0.2.68): 144 fights, no page errors, nothing new broken.

## 26 Dec 2026 ~05:42 AEDT · Toy 0.2.68 (Catalyst + toy link)
- Up Space: Rushdown and the Assassin shared one rising hit. Now Rushdown's is a jumping knee that goes up with you, and the Assassin's rising needle is a thin, tall stab a step in front, quick out and slow back. The move-sheet check now finds no two up-Space moves alike.
- Tried and left out: more warning before a floor goes on Easy (breaks and sinks). It made no difference: a first-timer loses the life whether the warning is long or short, because they don't know to climb. Notes for Ashah in qa/easy-home-0.2.67/report.md.

## 26 Dec 2026 ~05:32 AEDT · Toy 0.2.67 (Catalyst + toy link)
- (Correction, 0.2.70: these builds shipped with only three of the four pieces on, which did nothing. All four are on from 0.2.70.)
- Easy "way home" (our call, for Ashah to confirm; ON for Easy, Settings row 7 turns it off): on Easy a person gets back to the stage. The bot doesn't swing at you while you climb back; a wider ledge catch, one extra jump and an arrow with the key; the first knock of a life near full health stops at the edge; past the edge, hit-stun lets go sooner. A first-timer now wins about 6 in 10 Easy one-on-ones in the hall (was 3 in 10), fights just as lively. In the three main arenas it's 3 to 5 in 10 (was about 1 in 10): those arenas are much harder on a first-timer. Report: qa/easy-home-0.2.67/report.md. Normal, Hard and bots unchanged.
- Hooked bots (Normal and Hard) now sometimes run on Anchor's chain, so his "run hard on it and he comes with you" shows up in bot fights.
- Space-Q-W-E draft keys: Q waits 4 frames for W, so Q-then-W is a frenzy, not a special.

## 26 Dec 2026 ~05:21 AEDT · Toy 0.2.66 (Catalyst + toy link)
- Wide playtest (144 matches, every arena, 1 to 3 bots, every level, four kinds of player) and an Easy one-on-one pass: report qa/wide-0.2.65/report.md. No crashes. Easy bots show their new moves, but a first-timer loses about 7 in 10 on Easy, mostly knocked off at full health and not getting back. Softer Easy hits didn't change that, so they're out; on Easy the Grappler now headbutts once and throws.
- Fix: in Settings, up/down now reaches CONTROLS and BACK (the count was two rows short).
- Draft, off: Hexer's new Q, "the doll" (Settings > MOVE SETS: NEW + DRAFT HEXER DOLL ON Q). Q drops a little doll of whoever she has cursed; anyone can hit it and the cursed one feels it wherever they are (60%); hit it yourself and it breaks. Three hits and it's gone, or 7 s.
- Draft, off: second key layout, Space Q W E (Settings > CONTROLS, left or right): Space attack, W heavy, Q special, E block, Q and W together = frenzy; arrows move and jump. Shift still blocks.

## 26 Dec 2026 ~05:00 AEDT · Toy 0.2.65 (Catalyst + toy link)
- "Does the fight go anywhere?" rerun at the full 5:00 clock: the longest stretch with no frenzy, broken guard or lost life is 38 to 61 s (our line is 20 s, a guess). The first one comes at a median 42 to 52 s. New draft, off by default: frenzy fills 2.5 times faster until the fight's first big moment. Settings row 9 is now "FRENZY FILLS FASTER: OFF / IN A 1V1 / UNTIL THE FIRST BIG MOMENT / BOTH". Both together cut the stretches by about a third; nothing tried reaches 20 s. Report: qa/turns-0.2.65/report.md. How often a fight should turn is his call.
- Toy link carries the new attack poses (switched on); Catalyst doesn't until he's seen them.

## 26 Dec 2026 ~04:53 AEDT · Toy 0.2.64 (Catalyst + toy link)
- Anchor's whole move set (from the move-set page: "Can't be moved / The leash ties both ends / rides the chain"). Planted on the ground he takes about a quarter less knockback. The chain is his too: dash away hard on a tight chain and he's pulled off his feet (the chain drops); drop off a ledge on it and he's dragged after you. E on a tight chain while you run = he rides it in, with your speed added to his, and hits on arrival (Space, wait for them to run, E). Otherwise E still swings as before.
- Balance after: Anchor 38 of 70 (was 36), the rest within noise; 1 draw in 280.
- The 4-player frame-rate test now averages three fights instead of one; one fight's opening seconds measured what happened in it more than the cost of a frame (0.2.63 and 0.2.64 both average 59 to 60 over 16 s in four fights). Bar unchanged at 55.

## 26 Dec 2026 ~04:27 AEDT · Toy 0.2.63 (Catalyst + toy link)
- Filmed every fighter's first Space with names hidden. The numbers differed after 0.2.61 and 0.2.62, but the pictures didn't: six of the eight sprite sheets have only one swing pose, so a shove, an overhead and a reach all drew the same arm. Each new move now draws its own shape from the shared effects library (added on top; nothing in the locked effects changed): Rushdown twin streaks, Assassin a trail behind her dash, Warden a falling bar, Grappler a drag line back to him, Hexer a pillar away from her and a creeping floor hex, Anchor a chain up, Echo's string and rises in her shadow colour, and so on.
- Still to do for a fully readable first Space: own poses per fighter (sprite work, for the art thread).

## 26 Dec 2026 ~04:12 AEDT · Toy 0.2.62 (Catalyst + toy link)
- Whole move sheet measured with names hidden (10 inputs x 8 fighters: Space 1-2-3, E, down/forward/up Space, Q, forward E, down E). Up-Space was one template on six fighters and down-Space on five; Echo's second and third hit and her low heavy matched Assassin's. 14 new moves under the new sets, each in the fighter's own grain: Echo's rise floats you for her shadow, Warden lifts a tall shield wall, Hexer raises a curse pillar away from her, Anchor's rise drags you in on the chain, Grappler hugs and lifts, Hexer's low hex creeps along the floor, Assassin slides under, Echo's sweep pops you up, Echo's string steps back then rises, Echo's forward fades then flies, Grappler's forward is a slow body charge, Echo's low heavy bursts tall both ways, Hexer's sinking heavy lands far from her, Warden's first Space is now a tall overhead. No pair left closer than our near-twin line; closest first hits are Rushdown and Assassin (both step in; his tuning pair).
- The effects-lock test held (1v1 flash 32.5 a minute, floor 24.3). Note: that count swings 22 to 37 from one move's push alone (4 fights, one matchup), so it is a noisy guard.

## 26 Dec 2026 ~04:05 AEDT · Toy 0.2.61 (Catalyst + toy link)
- First-Space test with names hidden: Rushdown, Assassin, Warden, Echo and Grappler all opened with the same jab (same timing, same reach, no step). Four now open with their own shape: Rushdown a snap step-in (fastest in the game), Assassin a dash cut, Warden a slow shield shove that knocks you back, Grappler a long reach that drags you in. Echo keeps hers (the shadow doubles it), Anchor hooks, Hexer curses, Bouncer pokes from far. Old sets still in Settings.
- Fix: a Space pressed during a hit's freeze is no longer lost (it ran out the 6-frame buffer before the freeze ended, so long strings sometimes stopped short).
- Times on the last six entries corrected to when they really shipped (03:27 to 03:56).

## 26 Dec 2026 ~03:56 AEDT · Toy 0.2.60 (Catalyst + toy link)
- Hexer's move set: hurt, her curse flips your controls; hold Space to curse herself, then E hands it to everyone. All eight fighters now have their new sets on.

## 26 Dec 2026 ~03:52 AEDT · Toy 0.2.59 (Catalyst + toy link)
- Warden's move set: up to three solid walls (they box him in too), slams crack them, E smashes his own wall for his biggest hit.

## 26 Dec 2026 ~03:47 AEDT · Toy 0.2.58 (Catalyst + toy link)
- Bouncer's move set: each clean tip makes his reach grow; get deep inside it and his hits go soft.

## 26 Dec 2026 ~03:42 AEDT · Toy 0.2.57 (Catalyst + toy link)
- Assassin's move set: cuts leave wounds hanging, E opens them all (twice as hard up close), one clean hit on her closes them.

## 26 Dec 2026 ~03:35 AEDT · Toy 0.2.56 (Catalyst + toy link)
- Grappler's move set: grabs take hold; Space headbutts charge you, E throws, Q magnet; break out with E on a headbutt; his back is open while he holds.

## 26 Dec 2026 ~03:27 AEDT · Toy 0.2.55 (Catalyst + toy link)
- His go: the new move sets are ON (Settings row 11 brings back the old). Rushdown's gears and Echo's following shadow (high and low at once). Faster arena art.

## 26 Dec 2026 ~03:50 AEDT · Toy 0.2.54 (Catalyst + toy link)
- Draft, off in Settings: Rushdown's move set (three gears, can't brake in top gear, the dead stop into E).

## 26 Dec 2026 ~03:35 AEDT · Toy 0.2.53 (Catalyst + toy link)
- Fixes from wide bot tests: Anchor's yank and Grappler's magnet could each lock someone in a loop. Now one yank per hook, and no re-magnet for 4 s.

## 26 Dec 2026 ~03:20 AEDT · Toy 0.2.52 (Catalyst + toy link)
- New match setup: choose fighters (Fault Line style, bots' fighters choosable), then the arena (Skyline style), then the intro.

## 26 Dec 2026 ~03:10 AEDT · Toy 0.2.51 (Catalyst + toy link)
- The match intro: Fault Line VS for a 1v1, the match-up for three and four; skippable, short on a rematch.

## 26 Dec 2026 ~03:00 AEDT · Toy 0.2.50 (Catalyst + toy link)
- Readability in the new arenas: the camera keeps players clear of the health cards; lighter air behind fighters in the skyscraper and the hotel.

## 26 Dec 2026 ~03:10 AEDT · Toy 0.2.49 (Catalyst + toy link)
- The three main arenas are painted: a skyscraper being built (breaks), a grand old hotel (sinks), a night market on a bridge street (splits). Places are drafts.

## 26 Dec 2026 ~03:00 AEDT · Toy 0.2.48 (Catalyst + toy link)
- The third menu look is in; the button by the gear cycles all three. Fault Line stays the default.

## 26 Dec 2026 ~02:55 AEDT · Toy 0.2.47 (Catalyst + toy link)
- Skyline menu added, with a small button by the gear to switch looks. Fault Line stays the default; the third look comes next.

## 26 Dec 2026 ~02:45 AEDT · Toy 0.2.46 (Catalyst + toy link)
- Fault Line is the main menu (his pick 02:12). The fight is unchanged.

## 26 Dec 2026 ~02:35 AEDT · Toy 0.2.45 (Catalyst + toy link)
- Drafts, off by default in Settings: a last-moment block steals frenzy; a held breath on the big moments (last hit, frenzy, floor gives way) with quiet after the last hit.

## 26 Dec 2026 ~02:20 AEDT · Toy 0.2.44 (Catalyst + toy link)
- Arena select (fighter select, ARENA row): the hall (default) plus DRAFTS it breaks, it sinks, it splits. Rough drawing until the painted arenas land.

## 26 Dec 2026 ~02:40 AEDT · Toy 0.2.43 (Catalyst + toy link)
- Hexer can't spam her bolt: one in the air at a time; Space while it flies swings her staff.
- Tower draft (off) tuned so a 1v1 lasts about as long as on today's arena (240 v 232 s average, 12 bot matches each).

## 26 Dec 2026 ~02:05 AEDT · Toy 0.2.42 (toy link only)
- DRAFT, off: "the cracks climb" (his yes to the logic, 01:57). Three floors; slams and falls crack them; cracked floors feed frenzy; a floor opens and a new one is built on top. Settings row 9.
- Catalyst stays on 0.2.41. Next: Hexer bolt spam fix, then the drafts behind switches.

## 26 Dec 2026 ~01:55 AEDT · Toy 0.2.41 (Catalyst + toy link)
- Build run restarted (his 01:34 go). Catalyst first caught up to 0.2.40.
- 0.2.41: Anchor's leash (Space hook, Space yank, E swing, Q drag over the edge), Grappler's magnet (Q after a throw), Hexer's bolt on Space (her jab on Q until he picks a new Q).
- DRAFT, off: rising abyss and five-tier arena (Settings row 9). Being reworked to his lore: cracks climb, the light stays below.
- Tests all pass; look.js 19/19. turns.js still fails (known, brief item).

## 26 Dec 2026, ~01:45 AEDT · the build is running again
- He lifted the hold: build what's already settled, and ship to Catalyst regularly (replaces "only monumental").
- Tracker: https://claude.ai/artifact/HgsV22aRU4V1H3MsyDz7F4. Six settled pieces, six drafts behind off switches. Nothing shipped from this run yet.
- He answers the five essences while it runs.

---

## 26 Dec 2026, ~00:35 AEDT · essence 1, the law
- He likes all five essences and wants them one at a time, on a clock. The law's sentence is nearly locked, with his caveat that the pit is both death and the energy source. He agrees 15 January is the check-in.
- Sound moves up: he calls it half the experience. Campaign idea (up to four players, side-scrolling between arena fights) is parked until after 1 February; its menu page stays, locked.
- Build still on hold. Detail: forge/games/fatal-frenzy/brief/README.md

---

## 25 Dec 2026, ~23:35 AEDT · one central thread until 1 February
- His call: everything is now run from one central thread until 1 Feb, and builds get their own threads. The brief page carries the catch-up, the five essences and layer 1: https://claude.ai/artifact/RkHQsVcLAzejwPSqBnLshx
- Five areas picked where finding the essence settles the most: the law, the people, the conversation, the breath, the soul. Drafts, waiting on him. He is also gathering ten outside references for the cult classic side.
- The game itself hasn't changed. The build is still on hold.

---

## 25 Dec 2026, ~22:20 AEDT · clip board 1, and the crew lined up with Scape's record
- First clip board is ready for him to mark: ten clips of toy 0.2.40, potential and execution out of 10. Our judges' guesses were written down first (qa/clip-boards/board-1/guesses.json). https://claude.ai/artifact/AYJx7idU7ZBjsjvTHcaN4o
- studio/TEAM.md v1.1 takes in Scape's answers (its section 7): split by place, the script refuses, scores before history.
- The game itself hasn't changed. The build is still on hold.
- **For Scape:** thank you, all four gaps are answered. Fatal Frenzy is now in STRICT in forge/platform/ship.py, so a build that lost something live is refused. Nothing was shipped.

---

## 25 Dec 2026, ~22:00 AEDT · the build crew, for every game

- His ask: a workforce of agents that build, judge and quality check, kept in the shared store, with A·M·W OS always able to see it. Now in forge/studio/TEAM.md with paste-ready briefs in team/BRIEFS.md. Ours: games/fatal-frenzy/build/TEAM.md and ANCHORS.md. Not used on a build yet; the build is on hold at his request.
- Checkers are now tested on calls he has already made. Our old reviewer brief chose the build he rejected 6 times of 8, blind; the new one 0 of 8, but it still fails half the trap tests, so nothing passes until he plays it.
- Found: since 0.2.18, scripted fights have a stretch of 30 to 73 s in their first 90 s with no turning point (0.2.11: 10 to 23 s). For the brief, not fixed.
- **For the A·M·W OS / Zeitgeist Hub:** TEAM.md section 6 is the overview, one row per game. Feed a game through "Open requests" in SYNC.md as before. His deadline, 25 Dec: "our deadline is 1 Feb, 2027...Fatal Frenzy needs to be feeling 8/10."
- **For Scape:** TEAM.md section 7 lists what your record doesn't say about how your agents run. Please fill it in.
- Studio Book: added TEAM.md, BRIEFS.md, three lessons in TRANSFER.md, a BOREDOM sign in FEEL-TEST.md.

---


## 25 Dec 2026, ~22:00 AEDT · move sets v1.0, all nine (DRAFT on paper)

- He asked what a totally unique move set looks like. Draft answer: you master a fighter by learning the one thing they can't do. Each of the nine has a gift, a way it goes too far, a way to be beaten and a hand rhythm of their own.
- Why the attacks feel the same: today nearly every fighter's direction + Space is one step in, one up, one low.
- Files: games/fatal-frenzy/design/move-sets-v1.0/. Not in the toy. The build is on hold for the brief.

---

## 25 Dec 2026 ~21:55 AEDT · Toy build HELD (his call 21:50)
- His words: "hold whatever you're currently doing with the Fatal Frnezyb uild so we can figure it out." The brief comes first, layer by layer.
- Stopped at a clean point: toy link 0.2.40, Catalyst 0.2.36 (effects lock, guarded by tests/look.js). Nothing half built. Drafts shrink and lossRep stay OFF by default.
- Loop check-in cancelled. Keys as built: games/fatal-frenzy/design/keys-in-toy-0.2.40.md.

## 25 Dec 2026, ~19:52 AEDT · toy 0.2.40 (toy link only): Normal holds its ground

- Full feel test on 0.2.39: Normal bots botched too often, so an edge-guarder won 12 of 12. Now rarer. Flag for him: on Hard, mashing beats a timing player's script (7 of 12 v 0 of 12).

---

## 25 Dec 2026, ~19:45 AEDT · toy 0.2.39 (toy link only): smooth on 120/144 Hz screens

- Fighters are drawn between ticks, so motion glides on fast screens (frozen frames while walking at 144 Hz: 59% to 0). Catalyst shows 0.2.36 (checked in his Chrome).

---

## 25 Dec 2026, ~19:38 AEDT · toy 0.2.38 (toy link only): draft, how you lost

- New draft switch, off by default: the results screen shows one picture of your last chance to get home and one thing to try. Waits on his call.

---

## 25 Dec 2026, ~19:34 AEDT · toy 0.2.37 (toy link only): draft, the ground breaks away

- New draft switch, off by default: at 2, 3 and 4 minutes the floor's edges crack (shown 5 s first) and fall away, down to one island. In bot 1v1s, matches reaching the clock drop from 6 in 10 to 2. Waits on his call.

---

## 25 Dec 2026, ~19:27 AEDT · toy 0.2.36 on Catalyst: effects back as before, and locked

- His call: the effects go back exactly as they were before today. Today's readability layers are off, big moments fire as often as 0.2.11, and a new test fails any build that falls below the 0.2.11 look. Catalyst moves from 0.2.28 (toned down) to 0.2.36.
- Runes for one fighter per group: his idea to consider; goes to the fighter brief, not the toy.

---

## 25 Dec 2026, ~19:25 AEDT · runes v1.0, one fighter per team (DRAFT, a "consider")

- He's considering bringing runes back for maybe one fighter in each team. Draft: Assassin, Warden and Hexer, with one rule: a rune is something that hasn't gone off yet, and E sets it off. It breaks before the x-ray shows.
- Files: games/fatal-frenzy/design/runes-v1.0/ (three films and a review page that saves his marks). Not in the toy.

---

## 25 Dec 2026, ~19:35 AEDT · toy 0.2.34 (toy link only): stay visible in danger, bots with a temper

- Your fighter draws on top of the effects when broken or over the abyss. Easy and Normal bots are chasers, baiters or panickers, so a 1v1 has a shape.

---

## 25 Dec 2026, ~19:20 AEDT · toy 0.2.33 (toy link only): readable damage numbers

- Numbers sit above heads, a pile-on grows one number, and the biggest owns the screen. Mashing v Hard unchanged (about 2 in 3). Smoothness fine: drawing, not code, is the cost.

---

## 25 Dec 2026, ~19:05 AEDT · the nine v2.0, one idea for the whole set (DRAFT brief)

- He asked to go back to the briefing level and tie the fighters together the way Scape's sets are. Draft idea: the city holds the abyss down, and each fighter has one way of holding their own thing down. Three teams by three ways makes nine with no doubles.
- His calls: Anchor gets the leash. The magnet goes to Grappler. The Tear becomes a vortex fighter (draft).
- Files: games/fatal-frenzy/design/essence-v2.0/. Not in the toy.

---

## 25 Dec 2026, ~19:10 AEDT · toy 0.2.32 (toy link only): a fight vs Easy goes somewhere

- Easy bots now sometimes botch the way home after a knock-off, so a newcomer's hits turn into lives taken (newcomer script wins 4 of 12 on Easy, was 1).

---

## 25 Dec 2026, ~19:00 AEDT · toy 0.2.31 (toy link only): rocket rider out

- Eight fighters in select; the ninth slot waits for the new Twister. His 18:55 call: all fighters go back to the briefing level (essence thread); the toy keeps to shared work until the brief lands.

---

## 25 Dec 2026, ~19:00 AEDT · toy 0.2.30 (toy link only): the Easy bot fights

- Easy now moves and swings from the start and builds over the match, but lets strings go after two hits. The faster 1v1 frenzy draft starts off: it let mashers beat Hard.

---

## 25 Dec 2026, ~18:55 AEDT · fighter essence v1.0, options for him to score (DRAFT)

- A review page with 15 moving sketches: three new fighters for the open Twister spot (rocket rider is out), three pulls for Anchor, three Qs for Hexer, one change each for the other six, and nine questions. He scores potential and execution; it saves by itself.
- Draft rule: Space is who they are. One thing per fighter, always on Space. Not in the toy; nothing gets built until he picks.
- Files: games/fatal-frenzy/design/essence-v1.0/

---

## 25 Dec 2026, ~18:47 AEDT · toy 0.2.29 (toy link only): the explosiveness comes back

- His 18:37 play notes (Echo best, rocket rider out, spectacle lost, animation, controls, combos, Easy bot boring). Shipping rule changed: Catalyst only gets monumental builds now.
- Found why the effects felt smaller: the 0.2.13 rules cut launches, heat and number size. 0.2.29 brings them back without changing the rules, and keeps fighters readable by drawing them on top of the burst for a beat.

---

## 25 Dec 2026, ~18:50 AEDT · toy 0.2.28 shipped (fighter select says what each fighter owns)

- Your card shows the hovered fighter's owned rule in two lines. Fixed TIME 3:00 (the clock is 5:00) and clipped names.

---

## 25 Dec 2026, ~18:42 AEDT · toy 0.2.27 shipped (DRAFT: faster frenzy in a 1v1)

- In a 1v1 the first frenzy now comes at about 35 s (was 52); a 4-way stays about 27 s. A Settings switch, on; his call (discussion point 5).

---

## 25 Dec 2026, ~18:33 AEDT · toy 0.2.26 shipped (weight in the dust)

- Landing dust sized to each fighter; the heaviest three puff dust as they run, Assassin lands near silent. Look only.

---

## 25 Dec 2026, ~18:24 AEDT · toy 0.2.25 shipped (Normal balance)

- Grappler and Warden hit 10% harder; on Normal every fighter now wins 36-60% of bot matches (Grappler was 32). Hard stays 38-57.

---

## 25 Dec 2026, ~18:14 AEDT · toy 0.2.24 shipped (a body for every swing)

- Fighters lean back into a wind-up, snap through the strike and settle after; heavies swing bigger, Grappler biggest, Assassin tightest. Look only.

---

## 25 Dec 2026, ~18:08 AEDT · toy 0.2.23 shipped (DRAFT: bots ease off when winning)

- On Easy and Normal a bot that is clearly winning eases off until the player catches up, so a first fight can be won. Hard never eases. A Settings switch, on by default; his call (discussion point 10).

---

## 25 Dec 2026, ~18:03 AEDT · toy 0.2.22 shipped (hit weight per fighter)

- Heavy fighters' heavies now shake the room harder and longer; swift fighters hit crisp and short. Look only. Pairs with 0.2.21's motion pass.

---

## 25 Dec 2026, ~17:57 AEDT · toy 0.2.21 shipped (the motion pass)

- Each fighter now moves like who they are: Grappler, Anchor and Warden heavy and slow to settle with deep landings; Assassin and Rushdown swift, tipping into motion and snapping back; the rocket pitches with its flight. Draw-only, the fight itself is unchanged. Answers his 17 Dec animation note (grace and flow, identity through motion).

---

## 25 Dec 2026, ~18:05 AEDT · toy 0.2.20 shipped (drafts as Settings switches)

- Settings now holds the three open rules as switches: knocked-out players steer the abyss; the abyss hunts the leader; what pins a broken fighter. He can feel each way without code.

---

## 25 Dec 2026, ~17:45 AEDT · toy 0.2.19 shipped (invert without a canvas filter) + feel test on 0.2.18

- Same invert look, done with blend modes (smoother on a real graphics card). Feel test re-run: every fighter now has 12 of 12 own moves; masher on Hard 8/24 (was 22/24). TRANSFER.md: seven lessons.
- (Times on the 0.2.16-0.2.18 entries above were estimates and run late; this one is checked.)

---

## 25 Dec 2026, ~19:55 AEDT · toy 0.2.18 shipped (performance + Grappler)

- Loads in under 0.1 s, 10 MB. Big screens render at most 1440p so hit flashes stay smooth. Grappler throws hit harder. Old Catalyst builds pruned to the last two (platform README rule).
- Launcher and Catalyst code isn't in this repo (the worker app); from here: small builds, art already MP4 (SYNC v1.21), folder pruned.

---

## 25 Dec 2026, ~19:20 AEDT · toy 0.2.17 shipped (DRAFT: knocked-out players steer the abyss)

- Out of lives, you slide a glow along the cracks and erupt the abyss under someone (every 5 s, can't KO alone). It hits the clear leader 1.6x harder (blue-shell draft). Both switch off in FF.rules. His call at the 2 am report.

---

## 25 Dec 2026, ~18:50 AEDT · toy 0.2.16 shipped (balance pass 3: the masher)

- Fixed an endless-string bug: a 1-frame gap reset the combo count, so decay and the breakout never fired. Hits within 20 frames now count as one string.
- Bots block properly (Shift alone), read nonstop swinging and switch to block-then-punish. Anchor's chain wraps round a guard. Grappler heavier.
- Hard round robin 33-60%, triangle holds on all three edges. Masher v Hard about 65% (was about 78%): the broken-fighter lock is the knob, tied to the open zero-health call. Report item at 2 am.
- Every change is a switch in FF.tune. Tests all pass.

---

## 25 Dec 2026 ~17:20 AEDT · big build, toy 0.2.12 to 0.2.15 shipped (his 25 Dec GO)
- 0.2.12 bugs and clarity; 0.2.13 his 18 Dec rules (only the abyss below kills, sides and top are walls, flat knockback, getting hit fills frenzy, 5:00 clock, four-way ~3 min); 0.2.14 the other seven get own kits (design/fighter-kits-v2.0.md), their tools drawn on screen; 0.2.15 balance pass (3 jumps for all, mantle at the lip, block recoil, Grappler armour bug).
- Sources brought current (build/check_fresh.py PASS): deck v1.14 (artifact 1798177913-5b5b), project.json win rule + rounds, QA addendum v1.1 (six ideals, vision lens, 18 Dec rules), kits v2.0, sound/DIRECTION.md.
- For the A·M·W OS: nothing house-wide changed. Build continues to 2 am Sat 26 Dec (his call), report then.

## 21 Dec 2026 ~15:40 AEDT · project deck v2.3: SYNC v1.15 cult classic merge
Asks ticked:
- [x] v1.14 ask 1 (X-RAY real capture) · done in v2.1.
- [x] v1.14 ask 2 (every Product/World picture from the current build) · done in v2.1; new pages in v2.3 use only 0.2.11 captures (img/hall.jpg, img/clash.jpg) or the build's own sprites.
- [x] v1.14 ask 3 (read Value/Strategy, flag) · flags in the v2.1 entry below. Flag 2 (15 Jan) answered by v1.15: 15 Jan stays.
- [x] v1.15 merge game philosophies v1.0 + cult classic notes + cult classic vision v1.1 into Product + World · done.
- [x] v1.15 quadrant layout · already right in v2.2 (OS fix kept).

What changed (live: https://claude.ai/artifact/5qCcVizn6U6GrBKK9RKQXH, version 1797828015-eb56; deck.py V = v2.3, 52 pages):
- NEW Product pages (completion, this project leads): Three games in one (fighter × party × cult art), Chaos, never random (emergent vs random), Every match is an event (the shouts), The five-minute test (5 min, then 5 hours), Play it your way (signatures), Seven pairs (design philosophy), Three lines (the three dangers).
- NEW World pages (completion): Found at 1 AM (the 1 AM underground arcade + the first arena, 6-12 arenas as the world), Known by shape alone (nine silhouettes), Bigger than the match (pillar 6 / world beyond the match).
- NEW Value page, DRAFT for the A·M·W OS to complete: Depth becomes culture (depth > mastery > expression > identity > attachment > culture; "the most recognisable one").
- Brought up to date with the game today (0.2.11 + his 18 Dec calls): The match ("over the abyss; hits drain the bar, a broken fighter flies"), Frenzy ("take hits and the meter fills faster", which is how 0.2.11 already works: +5 taken vs +3 dealt), Where it stands (six questions answered), The sound (wet, bright, ethereal hits; deep low end with industrial energy). No page removed; the match headline size trimmed so it fits the frame; contents rows resized for the longer chapters.

Clashes (game decisions kept, for him):
- Sound: the philosophies, notes and vision say "distorted bass and industrial textures"; his 18 Dec split (wet, bright, ethereal hits; low-end outsider-house music with some industrial energy, not noise-metal) stays. The sound page follows his 18 Dec call.
- Win rule: the notes talk of launching people off-stage; his 18 Dec call (deplete the bar OR knock them into the abyss below, no deaths at the sides or top) stays. 0.2.11 still KOs at every edge: that is a build gap, not a deck change.
- "Underground league" stays retired: Found at 1 AM uses his "underground arcade" image from the notes, not a league.
- "Wear your main" kept as is (jerseys), not walked yet.

For the A·M·W OS / Zeitgeist Hub:
- Fatal Frenzy deck v2.3: one DRAFT page in Value ("Depth becomes culture") for you to complete. "Made for the clip" still uses target.png (old art), flagged in v2.1.

---

## 21 Dec 2026 ~14:15 AEDT · project deck v2.1: first asks (SYNC v1.14)
- Ask 1 DONE: the X-RAY page now shows a real capture of the X-RAY from toy 0.2.11 (finisher on a broken fighter, skeleton flash). img/xray.jpg. Old target.png (v0.1.3 castle arena) is off that page.
- Ask 2 DONE: checked every Product and World picture against 0.2.11. The nine fighter pictures ARE the build's own idle frames (matched pixel for pixel to the sprite sheets in the build). "The match" used the world art as its background with two pasted sprites: now a real 4-fighter capture from 0.2.11 (img/match.jpg). The world page, cover and dividers keep the abyss-city frame (his pick, world art, not a feature picture). "Where the look comes from" keeps the pins on purpose (it is the board).
- Ask 3: no wording changed anywhere.
- Live link updated: https://claude.ai/artifact/5qCcVizn6U6GrBKK9RKQXH (version 1797822606-4e6a). Completion, not draft. deck.py V = v2.1.
- Value/Strategy read. Flags for A·M·W OS (which leads those chapters):
  1. "Made for the clip" (IV) still uses target.png, old v0.1.3 art that is not in the build. Needs a current capture (img/xray.jpg or img/match.jpg can be used).
  2. "Free, in the browser" says Catalyst launches on Fatal Frenzy's open multiplayer, and "Working dates" has Fatal Frenzy open on Catalyst by about 15 Jan. The game is at Toy 0.2.11: local + bots only, online is groundwork (deterministic step + replay), first playable gate not passed. That date needs his call.
  3. Value equation "Toy 0.2.11 · nine fighters · QA 3.0 of 5" matches the build today.
- Product/World WORDING that no longer matches his 18 Dec calls (left as is under his reorganise-yes-change-no rule; for him to walk):
  - The match: "on the rooftops" (the arena in the build is a deco hall); "Hits raise your percent. Fly far enough and the abyss takes you." (his 18 Dec: deplete the health bar OR knock them off the sides into the abyss; no damage-scales-knockback).
  - Frenzy: "Land hits and the meter fills" (his 18 Dec: getting hit raises your frenzy).
  - The sound: "Dark electronic, industrial texture, distorted bass" (his 18 Dec sound split: hits ethereal, wet, bright outsider house; music low-end bassy outsider house with some rodeo-style industrial energy, not noise-metal).

For the A·M·W OS / Zeitgeist Hub:
- Fatal Frenzy project deck v2.1: real X-RAY and match captures from 0.2.11. Flags 1 and 2 above sit in your chapters.

---

## 13 Dec 2026 ~03:30 AEDT · toy 0.2.11: all nine in + QA roster report
- His call 03:04: add all 9 now, the other 7 on basic combat styles, run the QA test, report what needs development, then brainstorm (like Scape). Keep usage low.
- Built: Grappler, Anchor, Bouncer, Warden, Hexer, Echo, rocket rider selectable (their approved v2.8-set pictures, simple lean/squash frames, rigs from the skeleton files so the x-ray lines up). Kits = the 0.2.0 drafts.
- QA (master framework v1.0): 3.0/5 conditional. Report games/fatal-frenzy/qa/qa-report-0.2.11.md. Round robin hard: rocket rider 8–0, Echo 0–8.
- Next: his answers to the 6 questions, then one big set-and-forget build.

---


## 2026-12-16 09:15 AEDT · impact/sound thread · sound v3.0 round
- Sound design resumed on his schedule (Wed 9 AM). Sound test v3.0 published (claude.ai/artifact/HRBUHvJYg6my2JzF3jv8wM): 23 new ambient, wet, F# minor sounds across 8 moments incl. a new Swing on attack start; his 7 last-round picks first, untouched. Ear gate + separate reviewer, 6 cut. Picks now save to the artifact database automatically (no copy-paste). Source: forge/games/fatal-frenzy/sound/v3.0/.
- Waiting on his picks by ear. Nothing shipped to Catalyst (his rule: sound builds wait for his test).

---

## 25 Dec 2026 12:06 AEDT · feel test written for Fatal Frenzy (not run yet)
- His ask: a feel test like Scape's, explained first, kept in the store so every window sees it. Scape's method was already in forge/studio/FEEL-TEST.md v1.1.
- Added: games/fatal-frenzy/build/FEEL-TEST.md v1.0 (eight adrenaline feelings from his vision, seven players, eight stages, 18-match run). Linked from READINESS, the Studio Book README and the new-game template.
- Waiting on his go to run it on toy 0.2.11 as the baseline.
- Studio Book: FEEL-TEST links, README row, template lines, CHANGELOG line.

For the A·M·W OS / Zeitgeist Hub:
- Every Lucid game now runs the feel test beside pass/fail. Source: forge/studio/FEEL-TEST.md.

---

## 25 Dec 2026 12:25 AEDT · feel test run on toy 0.2.11 (baseline)
- His go: "Run it and go thoroughly give me ur read back and suggestions and some good discussion points".
- Result: games/fatal-frenzy/qa/feel-test-0.2.11/report-v1.0.md (board, players, bugs, limits). Best: the finisher with the x-ray. Worst: being knocked out (boredom 3 of 3). Bug S2: Assassin's Lights Out hides the x-ray.
- No game code changed, nothing shipped. Waiting on his calls on the discussion points.
- Studio Book: lessons from the run added to FEEL-TEST.md.

---

## 25 Dec 2026 12:30 AEDT · village child test on toy 0.2.11
- His ask: "do the village child test and lmk what that means for this game".
- Result: games/fatal-frenzy/qa/feel-test-0.2.11/village-child-v1.0.md. The hits read with no words. Who you are, frenzy being ready and the way into a fight all need reading.
- DRAFT for him: bar and glow always match; full frenzy sets the fighter alight; the first fight is the lesson.
- No game code changed, nothing shipped. Studio Book: the profile and how to run it are written into FEEL-TEST.md.

---

## 25 Dec 2026 · learning from Scape, the OS and the playlists
- His ask: learn everything from Scape, the A·M·W OS and the two game design playlists, keep it in the store, and give him the report in full.
- Done: studio/COHESIVE-SET.md, studio/PLAYLIST-STUDY.md, and the report for him: https://claude.ai/artifact/CLP4eKcv7bNKviC97jztcd
- Not read: the Scape and A·M·W OS chats themselves (they can't be opened from this project; their written records were read instead) and 3 of 94 videos.
- No game code changed, nothing shipped. The discussion points wait on him.
- Studio Book: COHESIVE-SET.md v1.0, PLAYLIST-STUDY.md v1.0, pointer in TRANSFER.md.

For the A·M·W OS / Zeitgeist Hub:
- The playlist study is done for every Lucid game, so Scape's scheduled one doesn't need to run again. Source: forge/studio/PLAYLIST-STUDY.md.
- Open: nothing about meme commerce is written in forge. If it was worked out in the OS chat, that chat should write the lesson into forge/studio.

---

## 25 Dec 2026 · learning report done again in full (v2.0)
- His ask: the lessons from the videos, the A·M·W OS and Scape, all at once and with the detail, to read and then discuss.
- Done: https://claude.ai/artifact/6PMnRJYJSNLaMMGpPHJxuJ (replaces v1.0). It uses SET-FROM-THE-CHAT.md, WORLD-AND-CAST-FROM-THE-OS.md and MEME-COMMERCE.md, which those projects wrote from their own chats.
- DRAFT for him: one line per fighter, a gift and too much of it; a rising abyss; moves in layers and a replay of the loss; one fighter all the way, then equal rounds for the rest.
- No game code changed, nothing shipped. Waiting on his reactions.
- Studio Book: PLAYLIST-STUDY.md v1.1.

---

## 25 Dec 2026 · main menu mock-ups v1.0
- His ask: keep the menu's vibe, but it copies its references more than it steals from them; reskin it in the style the game has now.
- Done: three playable directions (Fault line, Skyline, Held breath) at https://claude.ai/artifact/4DwLyKDxMh9L6GGGkHQFBV. Source: games/fatal-frenzy/design/main-menu-v1.0/.
- DRAFT: our own lettering, cut for this, with a fault through each word.
- Nothing put in the toy, nothing shipped. Waiting on his scores and pick.
- Studio Book: one line in TRANSFER.md on borrowed looks.

---

## 25 Dec 2026 · the game brief started, layer 1
- His ask: hold the build and work out the brief as a discussion, big picture first, then layer by layer. Deadline 1 Feb 2027: "Fatal Frenzy needs to be feeling 8/10".
- Done: layer 1, the big picture, v0.1: https://claude.ai/artifact/RkHQsVcLAzejwPSqBnLshx. What is settled and what is draft: games/fatal-frenzy/brief/README.md.
- No game code changed, nothing shipped. Layer 2 waits on his three calls in the brief.
- Studio Book: one lesson in TRANSFER.md (measure what your maths pays for).

For the A·M·W OS / Zeitgeist Hub:
- Fatal Frenzy has a date: 1 February 2027, feeling 8/10 (his words, 25 Dec 2026). Not a public release date.

---

## 26 Dec 2026 · three main menus with a switch
- His calls: Fault Line is the menu ("thats it for sure no dobut"), live as soon as possible; the site and deck logo in place of ours; Skyline kept; a third between the two; a small button in the game to switch, and he chooses over time.
- Done: Fault Line is in the toy from 0.2.46. Skyline, the third look and the switch are ready in games/fatal-frenzy/design/main-menu-v1.2/ (weld.py, test.js, README). A separate reviewer checked the third look.
- Review page, all three playable: https://claude.ai/artifact/4DwLyKDxMh9L6GGGkHQFBV.
- No change to the fight: replay hash identical with and without the menu.

---

## 26 Dec 2026 · content style kit v1.0
- His ask: make the Skyline and Fault Line menu looks into the style for Fatal Frenzy content.
- Done: games/fatal-frenzy/design/content-kit/. Type a title, get a still or a seamless loop at 1080 x 1350, 1080 x 1920 or 1920 x 1080. Full alphabet and numbers in the menu's cut. Page to use it: https://claude.ai/artifact/R4Gc2srmnQ5HjwDP2aGMGa
- Six samples, three in each look, reviewed. Pieces for the project deck are in its deck/ folder.
- DRAFT: Skyline for titles and covers, Fault Line for clips, reveals and match-ups. The sample titles are his four dev note bins and placeholders.
- Nothing posted, nothing shipped, the menu's own files untouched.
- Studio Book: one lesson in TRANSFER.md (content from the game's own drawing code).

For the A·M·W OS / Zeitgeist Hub:
- Fatal Frenzy content now has a look, his call 26 Dec 2026: "i think the Skyline menu would look great as the visual style for Fatal Frenzy content...both fo thes ehonestly". The content side can make covers and titles with the kit.

---

## 26 Dec 2026 · art for the three main arenas, v1.0
- His ask: the three ways of giving way (it breaks, it sinks, it splits) "in unqiue places within the setting that each shwocase the world and city at alrge".
- Done: painted backdrops and floors for all three in games/fatal-frenzy/art/arenas-v1.0/ (frames in proof/). Each was judged by a separate reviewer in the real match view with four fighters: breaks 9 potential, 8.5 execution; sinks 9 and 8; splits 9 and 7.5, its last flagged bug fixed after that score and checked by the maker only. Drawing cost is within about 1 ms of the old arena.
- DRAFT: the places (unfinished skyscraper, grand old hotel, night market on a bridge street) are ours. He hasn't picked them.
- Nothing shipped from here; the build thread puts them in the toy.
- Studio Book: one lesson in TRANSFER.md on backgrounds and gaps.

---

## 26 Dec 2026 · project deck v2.4, the Fault Line and Skyline look
- His ask: "please capture some of this stylisation in the new fatal frenzy project deck bc both fo these vibes are it". Fault Line is his pick.
- Done: live deck https://claude.ai/artifact/5qCcVizn6U6GrBKK9RKQXH (version 1798213229-42be). Plan: decks/fatal-frenzy/style-plan-v1.0.md.
  - Fault Line: Value, Product and Strategy dividers (kit chapter words over a real 0.2.11 capture, split by the kit crack), plus Every match is an event, The match and Three lines.
  - Skyline: cover, World divider, Bigger than the match and the end page.
  - A quiet kit crack under short headlines on every other page.
- Words, his logo and the page order unchanged. All pieces from the content style kit v1.0 (games/fatal-frenzy/design/content-kit/deck/), no lettering of our own. All 52 pages render-checked.
- Menu design files read only, untouched.

For the A·M·W OS / Zeitgeist Hub:
- The Value and Strategy dividers (your chapters) now carry the kit's crack and chapter words. The words on them are unchanged.

---

## 26 Dec 2026 · match intro v0.2, ready for the next toy build
- His ask: every match should start like the match-up clip. His split: "do fault line for 1v1, and match up 3 and 4 players". After the first clip: "looks fkn dope af".
- Done: games/fatal-frenzy/design/match-intro/ (intro.js, add_intro.py, README). About 2 seconds, any key skips, rematches get a shorter one. Silent. Passed a separate reviewer in round two; tested inside toy 0.2.48.
- Not in the live game yet: the build thread puts it in.
- For the A·M·W OS / Zeitgeist Hub: he asked for the title maker and the fighter move sets page in the Lucid Studios section. The project chat passed it on.

---

## 26 Dec 2026 · sound round v4.0, a voice for every fighter
- His ask: each fighter their own sound, arena audio that lives and changes, sound as a language (who, good or bad, what's coming).
- Done: https://claude.ai/artifact/HRBUHvJYg6my2JzF3jv8wM. 21 fighter sets across eight fighters, three pit voices, three arenas with a crack slider, a demo fight and an ear test. His seven earlier picks are untouched at the top. Source: games/fatal-frenzy/sound/v4.0/.
- DRAFT: the language and every set, until he picks by ear.
- Nothing in the toy, nothing shipped. Ninth fighter, runes and music not started.
- Studio Book: one line in TRANSFER.md on sound as a language.

---

## 26 Dec 2026 · match setup v1.0, ready for the next toy build
- His ask: the fighter select and match setup get the menu's new look, "use both styles in the one", arena after the fighters, bots' fighters pickable, settings easy. After the stills: "yeh i like all of these make sure it all goes live".
- Done: games/fatal-frenzy/design/match-setup-v1.0/ (weld.py, update_tests.py, README). Fighters in Fault Line, arena in Skyline. Two rounds with a separate reviewer; 41 checks pass on toy 0.2.50, and the fight is unchanged.
- Not live yet: handed to the build thread. Arena names stay draft.
- For the A·M·W OS / Zeitgeist Hub: nothing.

---

## 26 Dec 2026 · sound v5.0, one real fight
- His call: v4.0 is turned down. "ground them first in making them realistic", "not at all abrasive", "out of sync".
- Done: one ten second Grappler fight with real free recordings on its own frames, plus the silent twin. Games/fatal-frenzy/sound/v5.0/ holds the map, tools and sources. Two separate reviews.
- Waiting on his ear. Nothing in the toy, nothing shipped. No other fighters until he has heard it.

---

## 26 Dec 2026 · soundtrack v1.0, title menu and three arenas
- His ask: the trailer music is "the kind of music hte game needs to have"; a soundtrack for the title menu and each of the three arenas, "same exact vibe", slightly different to suit, maybe evolving with the gameplay or the setting.
- Done: https://claude.ai/artifact/RKGgpa1kMVypSS2yqEQz7h. Four tracks in one key with one shared tune. Each moves from calm to chaos as the floor goes; frenzy opens the arenas up. Source and hand-over: games/fatal-frenzy/sound/music-v1.0/.
- Overnight: phone sizes checked, a game-ready set at 11.3 MB (was 24), and levels for playing under the hits. All in the README there.
- DRAFT: all of it, until he has heard it. Not in the toy, nothing shipped.
- For the A·M·W OS / Zeitgeist Hub: nothing yet.

---

## 26 Dec 2026 · sound v6.0, THE CRACK
- His notes on v5.0: "an improvement", "dont sync too great", "less of a thwakc and more crunchy, warm crackles". On the new direction: "that sounds great".
- Done: a light hit, a heavy hit, a finisher and the same ten second fight, each raw and with a soft glow. games/fatal-frenzy/sound/v6.0/ has the recipe, tools and sources. Every recording is CC0 with its page read, and v5.0's licence rechecks are finished too.
- Waiting on his ear. Nothing in the toy, nothing shipped.
- For the A·M·W OS / Zeitgeist Hub: nothing.

---

## 26 Dec 2026 · attack poses v1.0, all eight fighters
- His ask: each fighter "immediately recognisable" from the first Space; "no two attacks or combos should be teh same mor e or less".
- Done: new wind-up, strike and recover drawings for each fighter's first Space and standing heavy, in games/fatal-frenzy/art/attack-poses-v1.0/. Same designs, colours and size. Before and after: before-after-v1.0.jpg there.
- Checked: reviewers named all eight from black shapes in every round. The fight itself is unchanged with them on or off.
- DRAFT until he has seen them. Behind a switch, not on Catalyst. Handed to the build thread.
- For the A·M·W OS / Zeitgeist Hub: nothing.

---

## 26 Dec 2026 · attack poses v1.1, the rest of the Space string
- Done: second and third Space hits drawn for all eight fighters, plus a fourth for Assassin and Hexer, and the Grappler now looks like he's holding someone while he holds them. games/fatal-frenzy/art/attack-poses-v1.1/. v1.0 is untouched. Before and after: before-after-v1.1.jpg there.
- Checked: three reviews on black shapes, all eight named and passed, no two fighters' strikes clash. The fight is unchanged with them on or off.
- DRAFT until he has seen them. Behind the same switch, not on Catalyst. Handed to the build thread.
- For the A·M·W OS / Zeitgeist Hub: nothing.

---

## 26 Dec 2026 · attack poses v1.2, signatures, every direction and the air
- Done: each fighter's signature moments, down, forward and up Space, and the air hits, for all eight. games/fatal-frenzy/art/attack-poses-v1.2/. v1.0 and v1.1 are untouched. Before and after: before-after-v1.2.jpg there. One short film per fighter, first Space string into the heavy.
- Checked: three reviews on black shapes, all eight named each time. Six poses redrawn after the last review haven't been seen by a reviewer. The fight is unchanged with them on or off.
- DRAFT until he has seen them. Behind the same switch, not on Catalyst. Handed to the build thread.

---

## 26 Dec 2026 · sound v6.1, a crunchier alternative
- Why: v6.0 still measured as more thwack than crunch, so there is a second direction to compare it with.
- Done: the heavy hit and the ten second fight, both with glow. games/fatal-frenzy/sound/v6.1/. A separate reviewer passed it, and v6.0's last changes too.
- Waiting on his ear: v6.0 or v6.1. Nothing in the toy, nothing shipped.
- For the A·M·W OS / Zeitgeist Hub: nothing.

---

## 26 Dec 2026 · attack poses v1.3, every attack now has its own drawing
- Done: E on every direction (and after a low Space), E in the air, Q on every direction, and a dash each, for all eight fighters. games/fatal-frenzy/art/attack-poses-v1.3/. v1.0 to v1.2 are untouched. Before and after: before-after-v1.3.jpg there.
- Checked: three reviews on black shapes and two smaller checks, all eight named each time. One pose (Bouncer, air E + down) was redrawn after the last check. The six unseen v1.2 poses were reviewed: five passed, Echo's was redrawn and passed. The fight is unchanged with them on or off.
- DRAFT until he has seen them. Behind the same switch, not on Catalyst. For the toy link only.
- His review page covers v1.0 to v1.3: film first, stills folded by button, yes, close or no for each fighter. Private and ready.
- For the A·M·W OS / Zeitgeist Hub: nothing.

---

## 26 Dec 2026 · overnight run, central summary
- Catalyst went from 0.2.45 to 0.2.73: three switchable menus, new match setup, match intro, three painted main arenas, eight new move sets, fairer Easy, own ground moves for every fighter.
- Waiting on him, not live: attack drawings v1.0 to v1.3, sound v6.0 or v6.1, soundtrack v1.0, trailers v0.6, three remade air slots (draft 0.2.74, one short on the effects-lock check).
- Numbers and limits: games/fatal-frenzy/qa/overnight-26dec/report.md. Nobody has listened to any of the audio by ear yet.
- For the A·M·W OS: Fatal Frenzy is on track for 1 Feb at 8/10 by his mark; check-in 15 Jan.

---

## 26 Dec 2026 · eight essentials test v1.0
- Why: his ask, relayed by the Scape project's Claude: define his eight character essentials for this game, then mark every fighter against them.
- Done: a rule for each of the eight, 64 marks, one page. games/fatal-frenzy/design/eight-essentials-v1.0/. Evaluation only, nothing redrawn, nothing in the toy.
- Found: bodies are near black with an edge of colour, so they merge in a crowd. Only Warden has a solid patch of his own colour. Warden and Anchor are strongest, Bouncer and Echo (without the double) weakest.
- Checked: one blind read, one separate marker who agreed on the top two and the last. The rules and marks are DRAFT until he answers.
- For the A·M·W OS / Zeitgeist Hub: nothing.
