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
Files: `music.js` (player), `score.json` (levels and lengths), `stems/*.mp3` (24 MB, 64 files). 100 to 180 MB of memory per track once decoded, so load one track at a time and call `free()` on the last one.
```js
const m = FFMusic(ac, musicGain, score, name => fetch(`stems/${name}.mp3`).then(r => r.arrayBuffer()));
await m.load('breaks'); m.play('breaks');   // play() refuses if load() hasn't finished
m.heat(0.5);      // 0 whole .. 1 giving way. Safe to call every frame; layers land on the next bar line
m.frenzy(true);   // while anyone the player should feel is in frenzy
m.dip(3);         // optional: lean out 3 dB for one big hit
m.stop(0.6);
```
Suggested heat (not agreed): breaks = the main floor's crack, 0 to 100; sinks = the lowest floor's crack, then how far the hotel has sunk; splits = how far the gap has opened, `S.gapR` over its widest. Menu: Skyline 0, between .5, Fault Line 1. Give the music its own volume in settings. The toy is one HTML file, so put the stems beside it, not inside it.

Hits are never tied to the music, and the music never fires a sound on a hit: he hated that in the Fault Line trailer.

## Remake it
`cd src && bash build.sh <workdir>` (numpy, scipy, soundfile, ffmpeg, Playwright). About a minute. `trim.json` sets each stage's level; `measure.py <rides> <refs>` puts every stage beside the trailer beats.
To serve the page locally: copy `page/`, `music.js`, `score.json`, and `stems/` as `a/` into one folder.

## Checked, 26 Dec
- 60 loops: no click at the join after mp3, all in time with each other.
- Changing your mind six times inside a bar ends in exactly the same sound as a clean change.
- Low end within about 1 dB of the trailer beats (menu calm is lighter on purpose). -14 to -20 LUFS, never clipping. 2 to 5 kHz sits at or under the trailers.
- A separate reviewer found ten faults (steel too busy and out of key, two timings fighting in the hotel's frenzy, the split closing early, and player bugs). All fixed and measured again.
- Not checked: nobody has listened to it. Not tried on a real phone, or under hit sounds.
