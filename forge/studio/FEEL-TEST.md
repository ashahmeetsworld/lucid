# Lucid Studio Book · the feel test · v1.6 (27 Dec 2026; from Scape; for EVERY game)
Every play test of every game runs this as well as pass/fail. Each game's window (forge/games/<game>/build/READINESS.md) points here.

## His words (Ashah, 25 Dec 2026 11:54am AEDT)
"although the game for sure encourages exploration I don't want it to get to a point where u kinda just looking around... our play tests should consider... where can the pacing get killed... consider the emotional experience at each stage and the full feeling... emotions we don't want like boredom, confusion, frustration... undercurrent of wonder, intrigue, immersion, wanderlust, surrealism, whimsy... truly experience it honestly as a human would... value orientation and the different kinds of player profiles... don't inflate it"
11:56am he asked for the full scale (each emotion, how it is experienced and judged, what it does, what it achieves); 12:01pm "make this ur focus"; 12:04pm: put it all here so Fatal Frenzy can run the same test.

## The honest line
Claude does not feel boredom or wonder the way a person does. It reads the signals that reliably cause those feelings in players, plays as each kind of player with real keys, and says plainly when a call is a guess. Never inflate a mark to ship.

## Lucid's heart: wonder, depth, thrill, style (every game, every play test)
His words (Ashah, 27 Dec 2026, deck thread): "Magic, wonder, adventure, depth, emotion, excitement, thrill, style, atmosphere, interactive cinema, high art. this is it in full." Of the four: "these are the emotions that the feel test and other play tests for the games should follow at its heart...with the additional areas trickled down."
- At the heart, every game is marked 0 to 3 on WONDER, DEPTH, THRILL and STYLE at every stage, as well as on its own list.
- Trickled down: magic, adventure, emotion, excitement and atmosphere sit under the four. Interactive cinema and high art are the medium and the bar.
- A game's own list (below) is how that game carries the heart. Scape leans on wonder; Fatal Frenzy leans on thrill. Each game's list should show where all four live in it.

## Each game sets its own wanted feelings
The UNWANTED list is the same for every game. The WANTED list is the game's own north star:
- Scape: wonder (with intrigue, immersion, wanderlust, surrealism, whimsy, and a felt state change at key moments).
- Fatal Frenzy: adrenaline, in eight feelings: excitement, tension, surprise, satisfaction, competitive obsession, social energy, unpredictability, spectacle (his vision list). Its list, players and stages: forge/games/fatal-frenzy/build/FEEL-TEST.md. Import the METHOD, never another game's mood.

## Marks
Each feeling gets 0 to 3 at every stage (0 = absent, 3 = strong). Unwanted feelings target 0. Wanted feelings should be present where they belong. Any unwanted mark of 2 or more is fixed before any polish.

## Unwanted (every game; target 0)
- BOREDOM. Signs: 30+ s with nothing new to see, hear or choose; things you poke that do nothing; walking back over seen ground; repeated filler; a FLAT STRETCH, where plenty is moving but nothing changes who is winning or what happens next (added by Fatal Frenzy: contact and effects were constant, and he still said it "goes nowhere"). Fix: every poke gives a small payoff, shorter walks, something on the horizon.
- CONFUSION. Signs: the next goal can't be read from the screen in 5 s with captions off; two paths that look the same; a scene you can't name in a second; a cold player or bot wanders. Fix: one clear pull (a light, a sound, someone looking that way), fewer props.
- FRUSTRATION. Signs: repeated fails, invisible walls, a prompt that only shows from one side, long replays after a loss, controls not doing what is shown. Fix: forgiving edges, checkpoints, wider prompts.
- DRIFT (wandering kills the pace). Signs: a wandering player loses the thread for 2+ min; the world goes quiet away from the path. Fix: side spots that pay off and point back; the main thread visible or audible from anywhere. Exploration is encouraged, but something must always draw you on.

## Wanted (Scape's list; each game writes its own)
- WONDER: a view opening, a lamp catching, something impossible treated as ordinary.
- INTRIGUE: a question planted and carried: a mark, a sound, a figure seen and gone.
- IMMERSION: nothing breaks the world: no UI noise, layering right, sound fits the place, people keep living.
- WANDERLUST: the screen's edge promises more: roads leading off, a far landmark, a path you can't take yet.
- SURREALISM: the spirit side leaking into ordinary life, played straight.
- WHIMSY: small, warm and odd: a goat on a roof, a sweeper chasing one leaf.
- STATE CHANGE at key moments: light, sound or pace shifts so you feel the turn without words.

## Player profiles (from our value orientation; each game adds its own)
- The wanderer: pokes everything, strays. Tests drift and boredom.
- The story follower: goes straight to the next goal. Tests confusion and pace.
- The fighter: wants action. Tests frustration and long quiet stretches.
- The feeler: lingers in moments. Tests whether key moments land and scenes are frame-worthy.
- The newcomer (e.g. a parent new to games): tests readability, controls and confusion.
- The village child: from a remote village, has never seen a game and can't read it. Every word is hidden. Tests whether the game explains itself through picture, light, movement and reaction alone. (Written down by Fatal Frenzy from the v1.2 title and Scape's port notes; Scape, correct it if his words were different.)
(Fatal Frenzy adds the masher, the competitor, the edge player, the experimenter and the couch group.)

## How a run works
Play each episode or mode as each profile, with real keys, from the way a player really arrives. Per stage log: time to read the goal, dead time, payoffs per poke, fails, the 0-3 marks, then one honest line on what it felt like. Then one line for the whole: the arc of feeling across it. Log the felt read beside the pass/fail.

## Lessons from the runs
- (Fatal Frenzy, 25 Dec 2026) Repeat each scripted match on about 12 seeds: single runs swing too much to mark. Have a separate reviewer recompute the numbers; it changed 8 marks. Before calling something a game problem, ask whether the script caused it (two scripts swung at each other through a floor for two minutes), and rerun without the suspect player. Film stills with every frame drawn, or the camera lags and the picture lies.
- (Fatal Frenzy, 25 Dec 2026) The village child, two halves: (1) film each screen with its words off beside the normal one; (2) let a poking player loose from the title and log what it learns. To hide words in a canvas game, replace fillText and strokeText with empty functions BEFORE the page loads (Playwright addInitScript). Then ask of every blank screen: who am I, what can I do, what just happened? If only a label answered, move the answer onto the character.

## Calibrating the testers on his notes (Ashah, 25 Dec 2026 1:27pm: "we can learn through my notes to make the testers better and better and more insightful and calibrate the standards and expectations")
- Every play note he gives is checked against the test logs: did a tester catch it? If not, say why (e.g. the test player followed a computed path and slid round walls) and add a detector or a profile behaviour that would have caught it, then re-run it to prove it does.
- Keep a hit rate: his notes caught by the testers before he found them / all his notes. The goal is that the testers find what he would, before he plays.
- Second case (25 Dec, Scape, 1:33pm): stuck at home on day 2 after the first dungeon, Shift jolts him randomly. Our checks jumped to story starts and loaded saves, so the real walk home from the dungeon into that night was never played on the new build. Rule: every ship also plays the hand-overs between story beats from the beat before (arrive the way a player arrives), at least once per day/night turn, and the walker presses every key, Shift included, at each arrival.
- First case (25 Dec, Scape): he hit lag spikes, hard walls and paths that suddenly change direction; the path-following bot missed all three. Added: a human-style walker that holds directions on the roads and logs walls (pressing, not moving), snaps (moving against the key held) and frames over 60 ms.

## What it gets us
Finds where the game loses people, the biggest real-world failure. Turns feel into numbers tracked round to round. Aims fixes at pace and clarity before pixels. Makes the undercurrent (wonder for Scape, adrenaline for Fatal Frenzy) something measured, not hoped for.
