# Sound v5.0 · one real fight, ten seconds (26 Dec 2026)
A restart after v4.0 was turned down as unrealistic, out of sync and abrasive. Order from here: movement map, real recordings, lock to the frame, comfortable mix, and only then fighter identity. **Heard 26 Dec: "an improvement", but "the sounds dont sync too great" and too much thwack. Kept exactly as heard; v6.0 follows. Nothing in the game or on Catalyst.**

Videos (project files): `fatal-frenzy/sound-v5.0/`, one with sound, one silent.

## The fight
Grappler (heavy) v Bouncer, real play from toy 0.2.49, bots, seed 4, start tick 735, 60 fps. Picture frames are the game's own; the last one is held and faded so the room can finish.

## Timing map (video frame)
| Beat | Frames | What it gets |
|---|---|---|
| Solid hits | 14, 174, 223 | dull body hit, second punch, meat, a little skin |
| Light hits | 262, 275, 301, 476, 487, 500 | small body, skin on top |
| Heavy hits | 129 slam, 323 haymaker, 412 shoulder, 447 slam, 562 throw | body, meat, skin, weight, a quiet soft crunch (none at 447); slams also shake the boards |
| Bodies landing | 32, 158, 192, 247, 346, 434, 466, 585 | body on wood, low weight, cloth settling four frames later |
| Swings | loudest 2 to 3 frames before contact | a real pole or heavy stick through air, leather coat |
| Misses | 77, 198, 369, 379, 388, 547 | air and cloth only |
| Magnet | 242 pull, 243 catch | air drawn in, then a coat grabbed. No energy sound yet |
| Feet | each plant of the run cycle, plus charge and lunge | leather boots for Grappler, harder shoes for Bouncer |
| Silent on purpose | standing, guard up, hit freeze | room tone only |

## Rules that worked
- Place the attack of the recording on the frame, not the start of the file.
- Order of loudness: light, landing or solid, heavy.
- One hall for everything. Movement ducks under hits.
- Every sound is a CC0 recording (`sources.csv`); no tones from code. All 29 clip pages have been read and say CC0 (26 Dec).

## Rebuild
`tools/film.js` films and logs, `fetch.py` and `rate.py` gather and measure recordings, `score.py` is the map, `build.py` mixes, `check.py` measures sync in the finished video, `ear.py` and `solo.py` ask a sound classifier what each hit resembles. Paths in the scripts point at the working machine (`/tmp/v5`, `~/v5`).

## Limits
Measured, never heard. The classifier still often calls hits a door or a slam, because the stage is wood and the bodies are padded.
