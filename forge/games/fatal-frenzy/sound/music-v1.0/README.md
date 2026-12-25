# Soundtrack v1.0 (26 Dec 2026)
His words, 26 Dec, on the music in the two trailer drafts: "this is the kind of music hte game needs to have", "this is the vibe", "make a soundtrack for the title menu and for each of the 3 arenas too....same exact vibe...make it slightly differnet to suit and maybe it eovlves somehwo with the gamepaly ror the setting".
**Status: he has not heard this yet. Nothing goes in the toy or on Catalyst until he has.** Everything below is our draft.

Listen: https://claude.ai/artifact/RKGgpa1kMVypSS2yqEQz7h (his verdicts save there: `picks/menu`, `picks/breaks`, `picks/sinks`, `picks/splits`, each `{vote: yes|close|no, note, at}`).

## One record
- F sharp minor. The trailer's four chords (F#m9, D, A, E), then a second lap that ends on Bm and C#m.
- One tune: F#, C#, A, then a fourth note that changes with the chord. Same hook, different instrument in each place.
- The trailer's own kick, clap, hats, bass, pads, plucked line, pump and room. Made in code, no samples.

| Track | bpm | Whole | Cracked | Giving way |
|---|---|---|---|---|
| Title menu | 112.5 | Calm (Skyline): glass bells, pads, a heartbeat | Between: the Skyline beat with the tune | Loud (Fault Line): rough bass, steel, sung tune |
| It breaks | 128 | straight beat, tune on steel beams | one beat drops out of each bar, steel lands in the hole | half the kicks gone, half-time clap, rough bass, girders groaning |
| It sinks | 106.7, swung | a lounge band through a wall | the band drifts, bass wakes up | a chord that walks down (F#, F, E, D#), and the band slides down every four bars, a small slip then a big one |
| It splits | 120 | strings and wooden taps, all in the middle | the tune is a call in one ear, an answer in the other | everything drifts to the walls, one beat of air, then a slam back to the middle |

Frenzy (arenas only): the filter opens at once, and on the next bar a fast shimmer and the sung tune come in.

## For the build thread, once he says yes
Files: `music.js` (player v1.1) and `game/` (its own `score.json` and 64 Opus files, 11.3 MB in all). Use `game/score.json` with the Opus files, since some loops are stored shorter there. `stems/` and the top `score.json` are the full-quality mp3 set (24 MB) that the listening page plays. A decoded track takes 90 to 160 MB of memory, so load one at a time and call `free()` on the last one. Opus in an .ogg plays in Chrome, Edge and Firefox; Safari needs version 18.4 or newer, older ones can use the mp3 set.
```js
const m = FFMusic(ac, musicGain, score, name => fetch(`music/${name}.ogg`).then(r => r.arrayBuffer()));
await m.load('breaks'); m.play('breaks');   // play() refuses if load() hasn't finished
m.heat(0.5);      // 0 whole .. 1 giving way. Safe to call every frame; layers land on the next bar line
m.frenzy(true);   // while anyone the player should feel is in frenzy
m.out.gain.value = 0.63;   // music at -4 dB under the fight, see below
m.dip(3);         // on every hit that lands
m.stop(0.6);
```
Suggested heat (not agreed): breaks = the main floor's crack, 0 to 100; sinks = the lowest floor's crack, then how far the hotel has sunk; splits = how far the gap has opened, `S.gapR` over its widest. Menu: Skyline 0, between .5, Fault Line 1. Give the music its own volume in settings. The toy is one HTML file, so put the stems beside it, not inside it.

Hits are never tied to the music, and the music never fires a sound on a hit: he hated that in the Fault Line trailer.

## Under the hits (measured 26 Dec, `src/under_hits.py`)
Real hits from the sound v5.0 fight, about five a second, over every stage. A hit reads clearly when it's 3 dB or more over the music in its first 80 ms.
- **Settings: music at -4 dB (`m.out.gain.value = .63`), `m.dip(3)` on every hit that lands.** Typical light hits then sit 3 to 8 dB over the music at 150 to 900 Hz, heavies 8 to 21 dB. On average the music gives up only 1 to 1.5 dB, so it shouldn't sound like it's ducking.
- The one tight spot is the skyscraper in frenzy: typical light hits are only 2.4 dB over. Use `m.dip(4)` while frenzy is on. If that isn't enough by ear, turn the skyscraper's `frz` layer down 2 dB.
- With no dip and full music, light hits get buried in frenzy (3 to 4 dB under).
- Skin and crackle (above 900 Hz) are clear everywhere. Below 150 Hz the music covers the hits, as planned: the sub belongs to the music.
- In a crowd, about one hit in ten still lands on a loud note and is masked in the middle band.
- These levels assume hits as loud as in the v5.0 video. If the hits move, move the music with them.

## Remake it
`cd src && bash build.sh <workdir>` (numpy, scipy, soundfile, ffmpeg, Playwright). About a minute. `trim.json` sets each stage's level; `measure.py <rides> <refs>` puts every stage beside the trailer beats.
`python3 small.py <workdir>/out ../game` makes the small set. `SET=../game node ride.js ...` plays it.
The page also has a plain player (`page/r/`, one finished recording per track), added after he heard nothing on his iPhone on 26 Dec.
To serve the page locally: copy `page/`, `music.js`, `score.json`, and `stems/` as `a/` into one folder.

## Checked, 26 Dec
- 60 loops: no click at the join after mp3, all in time with each other.
- Changing your mind six times inside a bar ends in exactly the same sound as a clean change.
- Low end within about 1 dB of the trailer beats (menu calm is lighter on purpose). -14 to -20 LUFS, never clipping. 2 to 5 kHz sits at or under the trailers.
- A separate reviewer found ten faults (steel too busy and out of key, two timings fighting in the hotel's frenzy, the split closing early, and player bugs). All fixed and measured again.
- Small set, against the mp3 masters: no click at any join, in time to a tenth of a millisecond, and the mid and high balance is within about 1.6 dB nearly all the time in the arenas (3.4 dB in the menu).
- The page at four phone sizes in a browser emulator (320 to 844 wide): nothing cut off, every control big enough for a thumb, the slider drags. First play takes about 6 seconds on a 12 Mbit connection. Sideways, you have to scroll down to reach the slider.
- Not checked: nobody has listened to it, and it hasn't been on a real phone or in Safari.
