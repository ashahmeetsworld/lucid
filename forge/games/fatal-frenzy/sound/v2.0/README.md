# Fatal Frenzy sound v2.0 (12 Dec 2026), Scape process done properly
- Refs: 3 of his 4 tracks measured from official 30 s iTunes previews (audio deleted, numbers only in refs-ear.json). Vertigo (Lithe) is not on the store. Profile: <300 Hz 0.83-0.90, >4 kHz under 0.01, centroid 770-1690 Hz, tonal, F# minor.
- Candidates: 478 CC0 Freesound previews (25 + 25 searches). Ear = YAMNet + librosa (tools/ear2.py, uses forge/games/scape/sound/ear model files).
- Gates: tools/score3.py vetoes non-musical YAMNet classes (vehicle, alarm, animal, explosion...), dubstep, distortion, speech, hats/snares by title -> 143. Hand-picked per moment, tuned tape-style to F# minor roots, levelled -18 dBFS (tools/sel4.py, build4.py), ear re-check -> 36. Separate reviewer (onsets, riffs, loops, clicks, infrasonic subs) -> 10 pass.
- Invert + finisher + some layers built from the 10 passes with a dark stereo noise reverb (tools/build5.py), ear re-check -> 20 on the page.
- Lessons: reversed house stabs read as dubstep; pure <40 Hz subs read as "Silence" and sound hollow; 3 s "one-shots" are often riffs.

## v2.1 (13 Dec ~01:50 AEDT): his note "my picks are quite good ... more in this direction ... more of a mixing treatment ... reverby psychedelic energised outsider house"
- 336 more candidates in the lane of the passes (fs_search3.py), ear gates + autorev.py (riffs, clicks, re-rise, infrasonic, drones).
- Mix chain tools/build6.py (pedalboard): sub <150 Hz mono and dry; above: light tanh warmth, +3 dB shelf at 1.8 kHz, slow chorus, optional phaser; sends: dotted-eighth tape delay + long dark reverb (HP 250, LP 5-6 kHz), fed a saturated copy of the sub so pure subs get a tail; wet bus pumps on a 112 bpm grid (smooth 8 ms duck, depth 0.35); glue comp (bypassed on risers); limiter -1.5. Inverts = reverse-reverb swell into the hit.
- Reviewer round 1: 7/23 passed, 4 chain bugs fixed per its notes. 18 on the page, each with a Dry button.
- v2.2 (13 Dec 02:19): his ask 'make sure the ones I picked last round are also in there, don't remove them ... anchor them'. All 20 v2.0 sounds back first as anchors (IDs 2·L1...), each with a mixed version; v2.0 picks read from localStorage ff.soundtest.v2 and badged.
