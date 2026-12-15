# Fatal Frenzy sound v3.0 (16 Dec 2026, Wednesday 9 AM restart)
His brief (13 Dec, his words): Scape-style "ambient fx as opposed to music", "energetic but asmr vibes", psychedelic, "i dont want any dryness to these sounds really at all. bright and wet", spacey not "cathedrally", ethereal not industrial, and synced to what's on screen.
What changed from v2.x:
- Contact = soft ASMR foley (pillow, cloud and fabric hits), never drum-machine samples.
- Tone = F# minor "blooms": the sustain of a struck bowl with the strike cut off (no ding or clang), tape-tuned, with pitch wobble (vibrato) and on heavies a small downward warp.
- Everything goes through one wet chain (tools/build9.py `wet()`): pre-delayed bright reverb, chorus and phaser wobble, octave shimmer, ping-pong delays on the 112 bpm grid, sub kept centred and clean, final low shelf -5 dB at 130 Hz to stop boom.
- New moment SWING (plays on 'atk', the attack start) so the contact on 'hit' lands in sync with the animation.
Gates: YAMNet ear (tools/gate9.py: vetoes bell/ding/clang, speech, animal, vehicle, sonar, drum, dubstep, distortion; wetness = energy after 150 ms), then a separate reviewer (round 1: 12/26 pass; fixes: heavies no longer sub drones, launches land at 0 ms, finisher F2 lands at 0 ms, whooshes band-limited, light hits wetter). Cut after 3 rounds: W1 roar/harsh, W3 speech, L1 drum, L4 dog, C2 sigh, H3 boomy. 23 shipped to the page + his 7 anchors untouched.
Page: artifact claude.ai/artifact/HRBUHvJYg6my2JzF3jv8wM (v3.0, version 1797372664-a3ca). Picks save to the artifact database doc picks/v3 (read with db_get), plus localStorage ff.soundtest.v3.
Next: his picks by ear -> private test build (topicks.py, plus a swing sound on 'atk') -> his play test -> only then Catalyst.
