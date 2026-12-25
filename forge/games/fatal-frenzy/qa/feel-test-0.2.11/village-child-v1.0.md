# Fatal Frenzy · the village child test · toy 0.2.11 · v1.0 (25 Dec 2026)
Ask (Ashah, 25 Dec 2026 12:22pm): "do the village child test and lmk what that means for this game".
The test: a child from a remote village who has never seen a game and can't read it is handed the controls at the title. Every word is hidden. Does the game still explain itself, and is it still fun? (When this ran the store held only the name; Scape's notes that landed during it describe the same thing: "child from a remote village (all text hidden)".)

## What was run
- 48 scripted children (24 on keyboard, 24 on controller), 4 minutes of game time each from the title, on Normal; the same 48 again on Easy. They poke at random, big keys first, and repeat whatever visibly answered. Script: toy/v0.2/tests/feel-child.js. Data: data/child-*.json (data/summary-child.py). No page errors.
- Eight screens filmed with every word taken off, beside the normal ones: words-vs-no-words.png, stills/no-words/.
- Not separately reviewed.

## Works with no words
- The body answers. In a fight, the first press that moves you comes about 1 s in. Nearly every child who reached a fight learned an attack, and most learned to jump.
- Health bars, three lives, a hit landing, the x-ray when someone breaks: all read as pictures.
- Going again: 2 to 4 s from the results to the next fight.

## Needs words, so it fails
1. WHO AM I (from the stills). Only the "P1" tag says it. Colour points the wrong way: the Assassin glows cyan but her bar is red, and the cyan bar belongs to the green rival.
2. FRENZY READY. Shown as small words and a full bar; nothing on the fighter changes. Normal: 35 children had it ready, 19 set it off by poking (median 10-12 s later), 5 worked out which button it was.
3. THE WAY IN. 12 of 48 never got into a proper fight in 4 minutes (4 keyboard, 8 controller). Median for the rest: 14 s keyboard, 33 s controller. 20 of 48 went to Settings first. The title without words is three empty stripes. The tutorial is only words.
4. LOSING. 0 wins in 61 Normal matches, 4 in 49 on Easy. The fight is over before it is understood.
5. BEING KNOCKED OUT. You vanish from the screen; "BACK IN 2" is the only explanation.
6. KEYBOARD TRAPS. About half of all presses did nothing. Esc or P threw them out of the fight 106 times across 24 children on Normal; 18 of those ended at the title.
Known browser and Windows behaviour, not tested here: Ctrl+W closes the tab, and Ctrl is heavy while W is jump; five taps of Shift (block) brings up the Sticky Keys box.

## What it means (DRAFT, for Ashah)
The hits already speak without words. Everything around the hits still needs reading. The rule to add: if it matters, it happens on the fighter, not in a label.
1. You are your colour: bar and rim always match, and a light lands on you as the fight opens.
2. Full frenzy sets the fighter alight. The button is drawn beside them until it has been used once.
3. The first fight is the lesson: one button gets you in, and the first rival waits until you land a hit.
Depth is untouched: all three change what is shown and how the first fight opens.
Open tension: the first frenzy arrives early (discussion point 4). Holding it back also gives a new player time to learn moving and hitting first.

## Limits
A script pokes; it does not wonder, laugh or get shy. It repeats whatever answered, so it bounces between menus more than a real child would: treat 12 of 48 as a warning, not a rate. It also cannot say whether a child would be frightened by the x-ray or love it. The real test costs nothing: hand the controller to someone who has never played, say nothing, and watch for five minutes.
