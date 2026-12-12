# Fatal Frenzy sound v2.0 (12 Dec 2026), Scape process done properly
- Refs: 3 of his 4 tracks measured from official 30 s iTunes previews (audio deleted, numbers only in refs-ear.json). Vertigo (Lithe) is not on the store. Profile: <300 Hz 0.83-0.90, >4 kHz under 0.01, centroid 770-1690 Hz, tonal, F# minor.
- Candidates: 478 CC0 Freesound previews (25 + 25 searches). Ear = YAMNet + librosa (tools/ear2.py, uses forge/games/scape/sound/ear model files).
- Gates: tools/score3.py vetoes non-musical YAMNet classes (vehicle, alarm, animal, explosion...), dubstep, distortion, speech, hats/snares by title -> 143. Hand-picked per moment, tuned tape-style to F# minor roots, levelled -18 dBFS (tools/sel4.py, build4.py), ear re-check -> 36. Separate reviewer (onsets, riffs, loops, clicks, infrasonic subs) -> 10 pass.
- Invert + finisher + some layers built from the 10 passes with a dark stereo noise reverb (tools/build5.py), ear re-check -> 20 on the page.
- Lessons: reversed house stabs read as dubstep; pure <40 Hz subs read as "Silence" and sound hollow; 3 s "one-shots" are often riffs.
