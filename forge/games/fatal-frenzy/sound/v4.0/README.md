# Fatal Frenzy sound v4.0 (26 Dec 2026): a voice for every fighter
Page: https://claude.ai/artifact/HRBUHvJYg6my2JzF3jv8wM. His choices save to its database: `picks/v4` {pick: {rush..echo, pit}, lv, ar (yes/no per arena), note, test (ear test scores)}; last round stays in `picks/v3`. Nothing here is in the toy or on Catalyst: he hears it first.

His ask (25 Dec): "every character has theri own sound vibe", the arena's audio alive and changing, "the sound should have a language, so u know who it comes from, positive or negative, and u can anticipate stuff".

## The language (draft until he's heard it)
- The material tells you who. Each fighter is made of one thing.
- A breath in means it's coming: the fighter's own sound backwards inside one shared real breath. Longer breath, bigger hit. The arena breathes in before a floor goes.
- Open is good for you, sinking is bad. One recording, treated live: yours rings out and lifts a little; on you it starts at a 2 kHz low-pass, closes to 600 Hz in 0.25 s and drops about 5 semitones; not about you is 8 dB quieter and dull. The arena ducks while something bad lands.
- One voice per fighter at a time (new hit fades the last over 0.12 s).

## What's on the page
21 fighter sets (7 parts each: three string hits, warning, heavy, signature, too much of it), 3 pit voices, 3 arenas (quiet and straining loops, break, rebuild). A is our pick for each: the ear model told those apart best, 34 of 40.
Cut: Bouncer C (dings), Warden C (dings), Anchor C (roars and sighs).
The ninth fighter and runes wait for his choice. Music is not started.

## Checks
YAMNet ear gate, a who-is-it test, recordings of what the page really plays, one separate reviewer (found lost-pick bugs, all fixed and tested: slow load, second tab, failed load). His seven earlier picks are byte for byte the originals.
Still only his ear can say: Anchor A heavy (may growl), Hexer A heavy (may chime), Rushdown A signature (may buzz), Hexer C third hit (may groan).

## Rebuild
tools/: search*.py + dl.py + rate.py fetch and score CC0 Freesound clips into ~/fs (clip numbers in voices.py and arena.py are Freesound ids: freesound.org/s/<id>); voices.py and arena.py build the wavs; run.sh builds and gates; page.py joins them into site/p/*.mp3 and writes index.html from tpl.html; test.js and rec.js run the page. The scripts expect ~/snd, ~/fs, ~/ear and ~/pgsrc.
