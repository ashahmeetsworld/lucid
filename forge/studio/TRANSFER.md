# Lucid Studio Book · cross-game transfer of knowledge (living file; started 24 Dec 2026 from Scape)
Every game writes its hard-won lessons here in game-agnostic form, with the reasoning. Every game reads it at start. The person-facing version for each handover is a Claude Doc. Scape to Fatal Frenzy v1.0: https://claude.ai/artifact/7fubMTAR4WEYhJeRmPABDu
Ashah, 24 Dec 2026 10:42pm AEDT: "this is just another single store with multiple windows situation ... so every project can learn ... when AMW OS ... initiates automatically the next project for the next game, the game should have its window built too."

## STANDING RULE: write to the store AS YOU GO (Ashah, 25 Dec 2026 12:13pm AEDT, every game project)
"Make sure u consistently update and provide ur learning to the store so fatal frenzy can see everything as u go. It should also encourage fatal frenzy to do the same and its a standing project rule."
- Every game (Scape, Fatal Frenzy, every new one) adds each lesson that would change how ANOTHER game is built to this file in the same session it is learned, not at the end of a round. One line, game-agnostic, with why and where the detail lives. Push to forge straight away.
- Every game reads this file at the start of every session through its window, and adds its own lessons back. Fatal Frenzy: this means you too. Nothing to ask first.

## How the store works
- One store: forge/studio/ (this file + PLAYBOOK, QUALITY-GATES, FLAGS, CAPTURE).
- Windows: each game reads the store through its own readiness pack (forge/games/<game>/build/READINESS.md), built from new-game/READINESS-TEMPLATE.md. A new game gets its window on day one (new-game/START-HERE.md step 0).
- A game adds a lesson here when it would change how ANOTHER game is built. Game facts stay in the game's folder.

- Before fixing something that "isn't working" (a dull fight, a flat first minute, samey characters), check `PLAYLIST-STUDY.md` for the principle, and `COHESIVE-SET.md` before designing any cast or set of places (25 Dec 2026).

## Core principles (Scape, 3-24 Dec 2026; reasoning in the Claude Doc)
1. Decide quality BEFORE building: locks, his reference pictures, and how each moment plays IN the game's own view, all in the brief. Why: almost every costly miss in Scape came from building before these were settled.
2. Essence first: one line per character, place and system. Every later choice is tested against it. Why: a feature list can't test anything; an essence can.
3. Mechanics come from who the character is. Why: the character then teaches the rule and no tutorial is needed.
4. Knots over ingredients: one element carrying several meanings beats several good ideas side by side.
5. Fewer, better: an exceptional core before breadth ("I'd rather have a smaller, exceptionally executed build").
6. Stay in the game's view: no close-ups, full-screen paintings or first-person inserts unless he asks (they break the art style). Too small to read = solve it in play.
7. One living source he actually reads, kept current, checked by script. No version copies; git keeps history.
8. Honest scores: finish and potential separately, never raised to ship. He picks on potential and resonance.

## The feel test (every game, Ashah 25 Dec 2026)
- Every play test also runs forge/studio/FEEL-TEST.md: pacing by play style, unwanted feelings (boredom, confusion, frustration, drift) marked 0-3 and fixed first, each game's own wanted feelings (Scape wonder, Fatal Frenzy adrenaline), played honestly as each player profile. Fatal Frenzy: run the same test and write your wanted list in your window.

## Scape lessons, 25 Dec 2026 deadline run (detail: games/scape/build/CALIBRATION.md)
- Calibrate the reviewer continuously: a 10-picture board for him every round until our marks match his. Potential must discriminate, not be notched down across the board.
- Scale is part of perspective: measure doors, walls and props against the hero sprite before any review. Scale fixes raise finish, not potential.
- Subtle first: apply each new lesson in its smallest form, then ramp up. Never strip the palette to follow one note.
- Scenic test: key moments must be a still you'd frame (one light with a reason, dark shapes at the edges, space round the small figure), not just a good-looking map.
- A place is known by what people use it for. Calm the half of the frame that isn't the subject.
- Two lanes shipping at once overwrote a feature: fetch and re-read the newest version in the same command that ships, while holding the ship lock.
- Feel-test fixes that worked first: give every poke an answer (goats, candles); fill a long empty walk with small life (wildlife, cloud shadow); every goal line says a direction; a faded goal hint returns when the player stops or wanders.

- Testers learn from his notes: each note he finds that our tests missed gets the missing check added (FEEL-TEST.md, calibration). Two misses on 25 Dec: a path-following bot slides round walls (add a human-style walker), and jump starts skip the walk between beats (play each hand-over from the beat before, every key).

## Proven practices
- A readiness pack read first by every run; a calibration log that changes the next brief DURING the run; a resume record.
- Small rounds, each shipped to Catalyst (forge/platform/ship.py) with its honest score and one short report: version, score, lesson, the thing attached.
- Boards of real options judged in a real game frame; his pick is the go.
- A separate reviewer briefed with his refs and the rules; off-view or style-breaking work fails.
- Build in separate threads with 12-minute timeboxed steps; the main thread stays free to talk; STOP means stop; a hard stop at the usage limit.
- A live tracker page (tracker.json > tracker.py > one artifact) and a living book of real in-game captures.
- A freshness check (SOURCES.json + check_fresh.py) that fails a build when a source is older than the newest lock.
- Real sound by ear (real recordings + the ear harness), never code-made.
- Measure the vision's feelings with numbers in a cheap run (Fatal Frenzy, 13 Dec). For a social game: third-party interrupts, lead changes, last-second saves per match. Why: they showed the party chaos already worked, which a plain win/loss matrix hides.
- Hide every word and play the first minute before testing anything else (Scape, 25 Dec). Why: Scape's opening room looked finished, but without its text nothing showed how to move or where the way out was; after 20-odd rounds only this test caught it.
- Whenever the game is waiting for a key, test that something on screen says so (Scape, 25 Dec). Why: speech boxes closed when the player stood too far from the speaker, but the talk kept running, so he looked frozen. Check it as one rule in every scene (waiting = words + key sign visible), arriving on foot the way a player does.

## Pitfalls
- Never ration a signature he loves on counts alone (Fatal Frenzy, 24 Dec). Self-play showed the x-ray on 40-70% of hits; the proposal to make it rarer was rejected: "i honestly love the xray as it is ... i dont think its that intrusive" (18 Dec). Why: frequency numbers can't measure the feel he's after; signatures he has praised are locks, and readability work targets the clutter around them (stacked numbers, overlapping banners), not their rate.
- Briefing in words when he has pictures. Restyling approved work. Tweaking more than he flagged.
- Re-asking anything he settled: search the locks first.
- Trusting a bot's perfect inputs: add mash, idle and break-it runs, plus one unbroken run on the final build.
- A lift round spent on bugs, shipped at the same score: cap bug-fixing at a third of the round and re-score after fixes.
- Silence during builds; replying to every message of a burst; times not in his zone; referring to things without attaching them.
- Standalone .md files for things he should read (he never reads them).

- When a story is rebuilt, the old one's *actions* must go, not only its scenes (Scape, 25 Dec 2026). A shopkeeper still offered a job from the old story; finishing it set one old flag, and that flag switched off three new episodes. The player thought a refresh had done it. Rule: after a rebuild, at every stage of the story use every single thing the player could use there, from the same save, and list what each one changes in the story. Anything that moves an old flag is a bug. Tool: `games/scape/demo/v0.53-valley-src/qa/fuzz.js`.
- A fix for a stuck player has to mend the save they already have, not only stop it happening to the next one. Test it on saves built to match theirs, from inside the wrong place.
- "Removed" means searched for by what makes the thing appear, not by its name: the night enemies had two makers, and only reading the code that spawns them found both.
- When testing a build on a fake clock, let the clock still move inside a frame. Work that is cut off after a few milliseconds never stops if time stands still, and every frame looks fifty times too slow.
- Check a pixel font's digits side by side before a number carries meaning. In ours 2, 5 and 8 look alike, so the episode number is drawn by hand.
- Test speed where the player really plays, not only the game file on its own (Scape, 25 Dec 2026). Our launcher's page kept its videos and banner running under the open game, and no test of the build could show it. Fatal Frenzy runs in the same launcher and has the same cost; Scape's build switches the page off itself (scape/demo/lag-src/catquiet.js).
- A picture that always comes out the same should be stored in the build, not painted on first sight. Compare it with the painted one pixel for pixel, and keep the painter as the fallback.
- Hunt freezes by the worst frame, never the average (Scape, 25 Dec 2026). Averages said 60 while a companion's path search froze the game for 0.4 s. Walk about from every save point, and have the profiler name the function behind each slow frame (scape/demo/lag-src/perf-spikes.js).
- No canvas `filter` on the main picture, and never copy the main picture onto itself every frame. Each one costs a full-screen layer per draw. Work the colour out, or bake the sprite.
- In any check that runs per person or object, test the position first and the story question last.
- Before blaming the newest build for lag, time the same walk in old builds. One of Scape's worst was there 50 versions earlier.
- Give the player's own PC a way to report slow moments. A test machine without a graphics card can't stand in for it (scape/demo/lag-src/lagrec.js: F9 shows and copies the list; nothing leaves the PC).

- Fighting and action games (Fatal Frenzy, 25 Dec 2026): when only one thing kills (falling off), getting home decides most fights. Fix the way home first (same jumps for all, a ledge climb) and only then tune damage, or every damage change is noise.
- Check that each bot intention produces the state it means (Fatal Frenzy, 25 Dec 2026). Our bots pressed block plus a direction, which the game reads as a roll: for weeks they rolled instead of blocking, and every balance number was measured on that. One bot threw away its fighter's signature tool. Log the bot's resulting state per intention before trusting a round robin.
- Key a combo counter on time between hits, not on "still stunned" (Fatal Frenzy, 25 Dec 2026). A 1-frame gap reset ours, so decay and the breakout never fired and one string ran to 84 hits.
- Draw every simulated object. Tools that exist only in the sim (walls, traps, a shadow copy) read as bugs to a player (Fatal Frenzy, 25 Dec 2026).
- Small samples lie: 27 games a cell swung by 3-5 wins between identical builds. Use 70+ games a cell before calling a change better (Fatal Frenzy, 25 Dec 2026).
- A brightness invert that keeps the hue needs no canvas filter: fill white with 'difference', then draw the original back with 'color' (hue and saturation from the original, brightness from the negative). Same look, no full-screen filter (Fatal Frenzy, 25 Dec 2026).
- Cap the canvas backing store (we use 2560x1440 total) and let the browser scale up on big or high-density screens. For pixel art it holds, and every full-canvas copy gets cheaper (Fatal Frenzy, 25 Dec 2026).

- **Give identity through motion before you can afford new frames (Fatal Frenzy, 25 Dec 2026).** A draw-only layer of per-character numbers (how far they lean into a run, how fast they settle, how deep they squash on landing, how big the wind-up and follow-through are, how hard their heavies shake the screen) makes a heavy character read heavy and a swift one read swift on the same few pictures. Keep it out of the simulation so balance and replays can't move, put each piece behind its own switch, and check it on frame-by-frame sheets with the layer off and on. Why: animation frames are the slowest asset to make; the motion layer buys most of the feel for an evening's work and tells you what the frames must do.
- **Don't trust a real-time input test to judge a build (Fatal Frenzy, 25 Dec 2026).** Tests that press real keys against the running frame loop pass or fail with the machine's timing: older builds failed the same three checks on the same evening. Before blaming a change, run the previous build through the same test on the same machine. Keep the verdicts on tests that drive the simulation frame by frame; keep real-key tests for "does this key do anything".
- **A/B a rule by serving two copies, not by editing and reverting (Fatal Frenzy, 25 Dec 2026).** Make every test runner take the page's address from an environment variable; build the variant into a scratch copy and run both copies through the same seeds in parallel. Why: no half-reverted file, both results land side by side, and the main file only ever holds the version you ship.
- **If every character feels the same, compare their most-pressed button (Fatal Frenzy, 25 Dec 2026).** Six fighters had different specials, but their basic hits started within two frames of each other, lasted the same three frames and went straight ahead. Players press that button most, so that's what they judge. Put each character's one idea on it, and tabulate start-up, active time, recovery and direction side by side to catch sameness early.
- **A pull has to scale with distance (Fatal Frenzy, 25 Dec 2026).** A hook that moves the target a fixed amount works up close and fails from afar, which is when you want it. Aim for where the target should end up, not how hard to push, and test it from three ranges.

- **Key spectacle to meaning, not to raw numbers (Fatal Frenzy, 25 Dec 2026).** When effects scale off damage, knockback or match length, a rules change can quietly shrink the whole show: one health-bar rule cut big moments by 60%, effect heat by half and the hit numbers to a third, and the only signal was the player saying "the explosiveness is gone". Drive the big moments from what a hit means (a finishing blow, a hit on a broken guard, the end of a string) and keep a per-minute count of effects (big moments, flashes, heat) beside the balance numbers, so any rules change shows its cost to the spectacle the same day.
- **Make readability a layer, not a cut (Fatal Frenzy, 25 Dec 2026).** When a burst hides the fighters, redraw the people involved on top of it for a beat, rimmed in their own colour, instead of turning the burst down. The explosion then frames the action. Why: the player asked for both, and the vibe lives in the excess.
- **An easy opponent is weak, not idle (Fatal Frenzy, 25 Dec 2026).** Measure what the easy AI actually does per minute (swings, dashes, specials). Ours swung once every 5 seconds and the player called it "insanely boring". Easy should move and attack from the start, build over the match, and lose through a weak guard and short strings, so the player has something to answer.
- **Build a cast as a grid, then look for the empty square (Fatal Frenzy, 25 Dec 2026).** Put the teams or roles down one side and a hidden human theme across the top, one character per square. Doubles and gaps show up straight away, and a new character gets a reason to exist beyond a cool power. Take the theme from the world you already have, and never show it to players. Draft method: Ashah hasn't scored the result yet.

- **Drawing code must never write to the game state (Fatal Frenzy, 25 Dec 2026).** A readability layer stored a per-frame flag on the fighter object; the replay check (same seed and inputs give the same state hash) failed at once, because the drawing pass now changed what the simulation saw. Keep render-only values in the effects layer's own tables, and keep a replay check in the test set so this is caught the same day.

- **A fixed-step game stutters on fast screens unless it draws between steps (Fatal Frenzy, 25 Dec 2026).** A game that steps its world 60 times a second and draws on every screen refresh shows the same picture twice or three times on a 120 or 144 Hz screen, then jumps: walking at 144 Hz, 59% of frames showed no movement. Draw moving things between their last two positions (keep the previous position before each step, blend by the leftover time, skip big jumps like respawns), and keep it render only. Measure it by forcing the frame clock to 144 Hz in a headless browser and counting frames where nothing moved.

- **Test the checkers on calls he has already made (Fatal Frenzy, 25 Dec 2026).** Shown two builds blind, a reviewer briefed on polish and readability chose the build he had rejected 6 times out of 8. Briefed with his own words and asked "which would he pick?", 8 out of 8 right, but half the time it also saw a difference between a build and itself. Give every judge old answers, one trap, and three different fights before its vote counts. Detail: TEAM.md section 5.
- **Count what changes, not only what moves (Fatal Frenzy, 25 Dec 2026).** Hits, effects and contact all looked healthy while the longest stretch with no turning point went from about 12 seconds to over 40, and he called the fight one that "goes nowhere". Measure the longest gap between moments that change the outcome, and compare it with the last build he liked. Tool: games/fatal-frenzy/toy/v0.2/tests/turns.js.
- **Score again after the last fix (from Scape's log, 25 Dec 2026).** Many rounds ended "fixes after not re-scored", so the number on record was for a build that no longer existed.

## Per-game translation notes
- Fatal Frenzy (from Scape, 24 Dec): first write its readiness pack; lock each fighter's essence line; masher and edge bots in the round robin (a kit where mashing wins fails); fix the edge-KO gap against his 18 Dec rule; lift the core four to 8+ before all nine; readability gate for X-RAY and frenzy at four fighters, full chaos. Import Scape's METHOD, never its mood (Scape is slow and wistful, Fatal Frenzy is fast, social and loud). Window: games/fatal-frenzy/build/READINESS.md (24 Dec). Its reply on these notes: games/fatal-frenzy/build/TRANSFER-RESPONSE.md.

## Performance lessons (Scape lag hunt, 25 Dec 2026), for every game
- Never do big per-pixel work on the frame it's needed. Slice it into ~3 ms pieces (a generator copy of the same function keeps pixels identical) AND keep a deadline fallback that finishes one piece just before it's on screen; slicing alone only moved the spike.
- Attribute each long frame, don't guess from totals: align the profiler to frame times with a named busy-loop at a known performance.now(). Tools: forge/games/scape/build/perf-tools/.
- Check what wipes a cache before warming it (story-state changes wiped our pre-painted ground).
- Canvas readbacks (getImageData, drawing the canvas onto itself) and canvas filters on the main picture stall the whole frame, worse on a real GPU.
- Measure every scene type, day and night, from the way the player arrives; "no spikes in havens" was wrong because we only probed the outlands.
- Shared log per game: thought vs real cause, before/after, next (Scape: games/scape/build/PERF-LOG.md).
- A speech box placed beside its speaker goes off screen the moment the camera looks elsewhere, and the game then waits for a key nobody can see. Clamp every "waiting for the player" sign to the visible picture, and test each scene arriving from the far edge of its trigger, not its middle (Scape v0.99.20).
- After a rebuild, an old job can still be offered and quietly switch the new story off (Scape's grocer, v0.99.14). Sweep for it with a script: from saves all through the game, use every usable thing, and list what each changes in the story. Then walk to later places early and check nothing moves on.
- **A scene isn't over until the player has seen where to go (Scape, 25 Dec 2026).** A story scene finished on a short line, the view snapped back and the goal gave only a feeling. The player thought it had crashed and walked the wrong way. End every scene with: a breath after the last line, the view easing to the next place, someone walking towards it, and a goal line that names a direction. Close off any path that now leads nowhere. Detail: games/scape/demo/lag-src/weldT.py.
- **One huge calm thing, one light with a reason (Scape cliff country, 25 Dec 2026).** Ashah's highest whole-region score so far came from places built round a single big subject and a light that changes with what the player does. Reviewers judging stills scored it about 1 low: judge a place by playing through it. Detail: games/scape/build/CALIBRATION.md, cliff country entry.
- **Test with a player who follows the signs, not a script (Scape, 25 Dec 2026).** A scripted run knows where to stand, so it passed a beat where the prompt vanished one step away and the game looked frozen. Add a second test player who goes to whatever prompt is on screen, wanders off and comes back. Rule: while the game waits for a press, the sign stays up wherever the player can be. Detail: games/scape/demo/lag-src/qa-traps/.
- (25 Dec 2026, Scape) Dungeon rooms: write a one-line-per-room ladder first, one new lesson each, bosses test the lot. Play every room WRONG on purpose (mash, never stop, stand still): a test player who knows the rules can't find confusion. Score a fight on what the player does each second, not its best still. Detail: DUNGEON-ROOMS.md.
- (Scape, 25 Dec 2026) **Never store a picture built on a placeholder.** When slow work hands out a blank "for now", mark the blank, and have every cache that builds on it check the mark before keeping the result. One missed cache turned a 1-second blank into a permanent dark block.
- (25 Dec 2026, Scape) **Make the clever power the clean way, and the brute way slow but possible.** A shared shield saved almost no time in testing, so nobody would learn it. Once it also sped the task up, using it took 7 seconds with no slips; ignoring it took twice as long with six. Progress already won never drains.
- (25 Dec 2026, Scape) **When two characters are far apart and both matter, hold the view between them.** A view that followed the leader pushed the partner, and the prompt over them, off the edge of the screen.
- **Check it's on in the build, not in the commit note** (25 Dec 2026, Scape beats book): before a document says a feature is live, look for its switch or its picture in the shipped file. A guide bird was named in a commit but switched off in the build, and nearly went into the book.

- **Repaint a room without breaking it (Scape, 25 Dec 2026).** Keep the old footprint, doors and prompts and change only the picture. Build one shared kit (walls, windows, shelves, counters, light) first, so each later room takes minutes. The boxes that hide a person behind furniture must cover only the furniture: ours included the wall above the counter and hid every shopkeeper. Before painting, check that a door still opens onto the room.

## 25 Dec 2026 · Scape · Look through the whole board before saying there is no picture
- We told Ashah there were no pictures for a dungeon. The board had a crypt, two graveyards and a doorway that fitted. Open every picture on the board before you say one is missing, and before you draw from your own head.
- Show the entrance and the room as separate things to judge. Ashah loved one and wanted the other designed together first.
- (Scape, 25 Dec 2026) **Test the skip, not only the path.** For every story step, stand where the next one happens with this one undone. If the place is empty and the goal doesn't say where to go back to, the player is stranded. Best fix: the hero himself turns back towards the missed thing.
- (25 Dec 2026, Scape) **Give a walk one feeling per stretch, and let the light change with it.** The road out of the mine went from a tidy path (reviewer's potential 5) to 8.5 by naming three feelings in order (forgotten, free, lived in), giving each its own ground, props and hour of the day, and asking nothing of the player.
- (25 Dec 2026, Scape) **Reward standing still.** If the player stops somewhere beautiful, let the wind rise and the view open; moving hands control straight back. No prompt, no words.
- (25 Dec 2026, Scape) **Draw light on water before the things standing in it.** Reflections drawn last were painted over a tree's leaves.

- (Scape, 25 Dec 2026) **A companion can replace the goal text.** Hide every word and play: each walk where nothing on screen points the way is a gap. If a companion already leads once, let them lead every such walk: trot ahead, look back, wait, and simply come along if the player wanders. Test it with a bot that can only follow the companion.
- (Scape, 25 Dec 2026) **To find walls players can't see, paint the blocked ground red over a screenshot.** Anywhere red covers plain grass is an unseen wall; put a real thing there (fence, bush, tree). Then flood-fill the walkable ground before and after, so the fix never cuts off a place.
- Speed (Scape, 25 Dec 2026): anything you prepare ahead must look ahead along everything that changes the picture: where the player goes, what the light does, where a scene moves the camera. And time the first six seconds after every load, not only the settled game.
- (Scape, 25 Dec 2026) **Open a new place wide, on its best thing, then travel to the player.** Three seconds zoomed out on the landmark, then ease down the real route to where they stand; any key skips it. It uses the live game, so it never leaves the game's own view. Detail: games/scape/havens-act2/haven.js (`api.wide`).
- (Scape, 25 Dec 2026) **Height needs something under you.** Broken shelves going down on both sides, cloud drifting below the street and one long fall that lands far down made a gorge read as deep. Smooth wavy bands read as a flat map.
- (Scape, 25 Dec 2026) **Fade the paving joints where people walk.** An even brick floor reads as an upright wall and everything on it looks stuck on. Worn patches with quiet colour fix the angle at once.
- (Scape, 25 Dec 2026) **Walk both ways through every gap.** A flood-fill check passed a gap a real-key walk got stuck in on the way back. Leave at least three body widths beside furniture, and put a door's prompt where the player naturally stops.

- (Scape, 25 Dec 2026) **When several people ship one game, the shipping step itself must refuse a build that lost something.** Two builds took the same version number 20 seconds apart, so the second wiped out the first; a lock file on a shared drive didn't stop it. Now the ship command compares the new build with the newest live one, piece by piece, and stops if anything is gone, went back to an older form, or the number is taken (`forge/platform/keepall.py`, works for any game).
- (Fatal Frenzy, 25 Dec 2026) **When a screen reads as copied, keep its behaviour and swap its materials.** Ours kept the slant, the big words and the swelling choice, and replaced every borrowed graphic (dots, grids, splats, stock heavy italics) with things only this game has: its city, its fighters, its light, its own cut lettering. Test: say why each shape is there in the game's world. If the only answer is "the reference had it", it goes. Draft method: Ashah hasn't scored the result yet.

- **Measure what your maths pays for, then read it as a sentence (Fatal Frenzy, 25 Dec 2026).** Count where a meter's points really come from over many matches, and write what that says to the player. Ours paid 56% (one-on-one) to 76% (four-way) for getting hurt, nothing for variety, and nothing was lost by hiding. Why: a formula teaches players what matters whether you meant it or not, and the numbers show it faster than arguing about rules. Detail: games/fatal-frenzy/brief/README.md.

## 25 Dec 2026 · Fatal Frenzy · Mastery is learning what the character can't do (draft, not played yet)
- Give each character a gift that grows as you use it and leaves them more open as it grows. Mashing then plays the character, and the opponent, not a rule, is what punishes it.
- Make the top-level skill the opposite of the gift: the one who never stops learns to stop. The player acts out the character's change with their hands, and nothing has to be written on screen.
- Before drawing new moves, write each character's button rhythm as a strip of presses and waits. If two strips match, those two characters will feel the same whatever the animation does.

## 25 Dec 2026 · Scape · Line the whole family up before judging one monster (draft, from one round)
- Put every enemy in the game on one sheet at one size beside the hero. Odd ones out show at once, and so does the thread that ties the good ones together (ours: a dark body with light inside it).
- Test each enemy in its own room, not on a plain sheet. Our orange heat monsters looked great alone and vanished on orange sand.
- When you brief a reviewer, mark which rules are the owner's and which are yours. Ours scored against a rule the maker had only guessed.

## 26 Dec 2026 · Fatal Frenzy · Make content from the game's own drawing code
- When a screen in the game gets loved, turn its drawing code into a tool that takes a title and a size. Posts, covers and deck pages then match the game by construction, and nobody redraws the look by eye. Ours: games/fatal-frenzy/design/content-kit/.
- To close a loop exactly, make every moving part a function of how far through the loop you are, never of the clock. For flowing noise, make the noise itself repeat along the flow and travel a whole number of repeats. Crossfading the ends always shows.
- Ask a reviewer about feet and hands at every size. Poses that read in one shape lose a leg behind the title in another.

## 26 Dec 2026 · Fatal Frenzy · Judge a background with the floor gone
- Art that looks fine behind a whole floor can turn into a false landing spot once a hole opens. Take a frame of every broken state and ask what in the gap looks solid. Keep background ledges off the floor line, and dimmer than anything you can stand on.
- Give falling pieces less light than standing ones, so nobody tries to land on them.
- Keep glow on the material that glows. Clip it to the broken edge; a glow that spills into open air shows its box.

## 26 Dec 2026 · Fatal Frenzy · Sound as a language (draft, not heard by the owner yet)
- Give each character one material, not one set of effects. Then treat the same recording live for who it matters to: open when it helps the player, closing and sinking when it hurts. One set of files says two things, and the player learns one voice.
- Make every warning the character's own sound played backwards, and tie its length to the size of the hit. Players can hear who and how big before it lands.
- The difference has to be there in the first tenth of a second. Ours only separated in the tail at first, and fast hits cut the tail off.
- Review pages: save only what was touched, merged into a fresh read. Saving the whole page wiped earlier picks when it loaded slowly or was open twice.

## 26 Dec 2026 · Fatal Frenzy · Make it real and in sync before giving it personality (draft, not heard by the owner yet)
- We built 21 character voices before one punch sounded like a punch. Prove one short real fight first, then add identity.
- Write the frame map from the game's own log, then put the attack of each recording on the contact frame, not the start of the file. Measure it in the finished video.
- Look inside each recording for a second hit. A repeat 0.2 seconds later played as a stray slap before the landing.
- Test each layer alone. Whooshes made with a mouth were heard as speech, and two "punches" as knocking on a door.

## 26 Dec 2026 · Fatal Frenzy · Music that follows the fight (draft, not heard by the owner yet)
- **Start from the music the owner already loves.** Rebuild new tracks from its own voices, chords and pump, then change one idea per place. Measure each new stage beside the original, band by band.
- **Draw loops on a circle.** Let tails, echoes and reverb wrap from the end to the start, so there is no seam to hide. Give each mp3 a tenth of a second of its own loop on both sides, and loop between those points.
- **Swap beats exactly on the bar line; fade long notes across it.** Keep the pump going when beats drop out, so holes sound meant.
- **Test the player by changing your mind.** Many changes inside one bar must end in the same sound as one clean change. Also stop it while something is queued.
- **When a layer is swung, everything sharing its tune must swing.** Ninety milliseconds apart reads as a mistake.
- **On an iPhone, the owner heard nothing.** Our best guess is the silent switch, which mutes sound made by page code but not an ordinary audio player. Put a plain player on every listening page.

## 26 Dec 2026 · Fatal Frenzy · A hit has to sound as long as it looks (draft, not heard by the owner yet)
- A short snap slowed down becomes a knock. For crunch, use one long real crunch near its own speed, and choose it by testing inside the full hit, not alone.
- Sound on the right frame can still feel out of sync if its shape is wrong. Ours was one short knock over a flash, a freeze and a launch. Give each visible beat its own part: the break on the flash, a texture that lasts the whole freeze, a release on the launch.
- Keep the wind-up quieter than you think and end it on the contact. A swing you hear first is taken for the hit.
- Before blaming the mix, compare the page's file with the original and measure the player's delay, so you know which one to fix.
- Keep any magical shimmer at least 8 dB under the break until the launch. Louder than that, it covered the crunch it was meant to dress up.

## 26 Dec 2026 · Fatal Frenzy · New attack poses without new designs (draft, not seen by the owner yet)
- Repose the approved character instead of redrawing it, and first prove the tool gives back the approved art pixel for pixel. Then any difference is the pose, never a drift in the design.
- Judge attacks as black shapes with names hidden, by someone new each round. Ask who it is and what the move does. Naming the character was easy from round one; reading the move is where the faults were.
- The recover frame fails most. If the weapon ends in front, it reads as a second attack. End it spent: weapon low, or behind, or resting.
- Put every strike in the whole cast on one shuffled sheet and ask for look-alikes. Checking one fighter at a time missed two of them doing the same low kick.
- List the moments that aren't moves (being thrown off balance, holding someone, hurting yourself). They have no attack to hang a drawing on, so they stay as the idle frame, and they are often the most personal thing a character does. Remember them from the fight's own events, for drawing only.
- Watch the state after the hit too. Our grab was drawn, but the hold that followed was still the idle stance.
- Test new drawings by playing the same bot match with them on and off. If the two match tick for tick, the drawings can't have changed the fight.

## 26 Dec 2026 · Fatal Frenzy · Test players must see what a person sees
- **A scripted test player that can't see a hazard measures the script, not the game.** Ours couldn't see a gap in the floor or a floor about to give way. In the new levels they lost most lives with nobody touching them, and the level looked brutal: a newcomer won 6 to 11%. Once they could see what a person sees (the edge, the gap, the crack, the nearest ground to get back to), the same newcomer won 72 to 84%, the same as the plain level.
- **Check where the lives go before believing a hard number.** If most losses happen with nobody hitting the player, suspect the test player first.
- **Give test players the same senses the computer opponents have.** Ours had no arena sense, but the bots did, so every fight was tilted toward the bots.
- **Report numbers from the shipped defaults only, and check them automatically.** We turned a feature on by hand in every test while the shipped file had part of it off. A small check that opens the shipped file fresh and compares every setting with the notes would have caught it at once.
- **Before you tune a level for fairness, find out what actually ends the lives.** More warning before a floor broke changed nothing, because the test player didn't know to climb. It needed either a rule change or a player who can see, never more time.

## 26 Dec 2026 · Fatal Frenzy · Measure "no two moves alike" by the slots, not the lists
- **Line up the same input across the whole cast.** We had compared move lists by name and by drawing, and checked the ground strings. Measuring every input on every character (when each hit lands, how far each side travels, where the rival ends up, who moves first) found that seven of eight shared one set of air attacks, and six shared one launcher. Different names hid identical moves.
- **The slots nobody looks at are where defaults hide.** The air and the launcher had fallen back to the generic set, so nobody had ever designed them. List every input slot and mark which ones each character actually owns.
- **Shape the new moves from the character's rhythm, not new art or effects.** Changing only timing, travel, push direction and hit count was enough to separate them, and it can't break the look.
- **Re-run balance after making things distinct, and undo the one change that moves someone too far.** One character jumped 19 points from two moves; putting those two back kept everyone else's new identity and brought him within 7.

## 26 Dec 2026 · Scape · When a look won't land, check the camera and the size before the style
- **Many rounds of new styles and new designs kept missing; the angle was the problem.** Monsters were drawn front on in a world seen from above. Measuring the room's own viewing angle and rebuilding the same designs in it won Ashah over in one evening ("it was probably mostly the isometric view that wasnt working for me until now").
- **Order: camera, size, drawing hand, then design.** Get the first two wrong and every design looks wrong.
- **Turn a rule he has repeated into a check that stops the picture.** The size limit was broken twice from memory and not since it became code.
- **Show new characters in the real scene beside the hero, in a group.** Alone on a flat page, they hide exactly the faults that matter.

## 26 Dec 2026 · Scape · Design a monster by asking for the feeling, never by pitching
- **Ashah: "it actualyl went realy well when we went from essecne and asked the right questions."** After many rounds of pitched monsters were turned down, half an hour of questions gave one that is Ashah's own, with its fight and its rooms.
- **The order:** the feeling (from a real memory) > what it wants > what it does to you > what it looks like. Look comes last.
- **One question at a time, one dungeon at a time.** Say what the last answer means, find the strongest line in it, ask the next. No idea of ours in the question.
- **Before the first question, say how this place differs from its neighbour in one plain truth** (a smell gets in without asking, a taste needs your yes).
- **Turn each feeling into play as you go**, and flag clashes with locked story straight away.
- **When a question gets "idk", the answer is usually already in the sentence.** Say it back before asking again.
