# Scape sound handover v1.0 (7 Dec 2026)

**From the sound thread to the Act 1 build. Everything here passed his ears on the sound test page.**

## His picks (7 Dec 2026, his words in quotes)
- Ranch home in **Eb major** on days 1–2, then **A minor on day 3**: "almost like musical foreshadowing for a shift".
- Haven tune **v0.4**.
- Dream **v0.4** = full psychedelic, "leaning into that later game atmosphere". Dream in **G# major** = "less threatening but dream adjacent".
- The mix and levels in the scene test were "perfect spot on". He may tweak them while playing, so expose them in the settings mixer.

## Files (all MP3, 48 kHz)
| File | What it is | Loop? | Base gain |
|---|---|---|---|
| music/ranch-home-eb.mp3 | Ranch, days 1–2 | yes | 0.20 |
| music/ranch-home-am-day3.mp3 | Ranch, day 3 | yes | 0.20 |
| music/haven.mp3 | Havens | yes | 0.20 |
| music/dream-gentle.mp3 | Early dream-adjacent spots | yes | 0.20 |
| music/dream-deep.mp3 | Stones at night, dungeons, late game | yes | 0.20 |
| amb/creek-loop.mp3 | Positional, at each creek | yes | 0.12 at the bank |
| amb/rain-loop.mp3 | Global when raining | yes | 0.12 |
| amb/crickets-loop.mp3 | Outlands and ranch at night, a few positional emitters | yes | 0.12 |
| amb/fire-loop.mp3 | Positional, at each campfire or hearth | yes | 0.12 at the fire |
| sfx/steps/{grass,dirt,stone,wood}-1..5.mp3 | One footstep each. Rotate takes and never repeat one twice in a row. Pitch ±3%. | no | 0.017 |
| sfx/hens/cluck-1..12.mp3 | One cluck each, from each hen's position, at random 3–9 s gaps, never in sync | no | 0.048 |
| sfx/hens/hit-placeholder.mp3 | Hen is hit (placeholder until a real squawk is found) | no | 0.06 |

Base gain is the in-game volume at closest distance, multiplied by the settings mixer (master, music, ambience, effects; default 1.0). The one-shots are mastered hotter than the loops, which is why their gains are smaller. Together they reproduce the scene he approved.

## Music zones
- Ranch (house and yard): ranch-home-eb on days 1–2, ranch-home-am-day3 on day 3. **Silence** at the dog's death scene and for a while after it.
- Havens: haven.
- Early dream-adjacent spots (the stones glade by day, strange calm places): dream-gentle.
- Stones at night, inside dungeons, late-game rot: dream-deep.
- Outlands, day and night: **no music**. World sounds only.
- Crossfade 3 s between zones, with a 2 s silence gap before a new track starts. Never stack two tracks.
- Opening the menu cuts world sounds within 0.3 s. Music ducks to 40%. Everything resumes on close.

## Placed sounds
- Every positional sound plays from its object, with left/right pan from screen position.
- Falloff: full gain within 1 tile, then smoothly down to 0 at about 10 tiles (inverse-square feel, clamped). Fire and creek reach 0 at about 8 tiles.
- Keep space: at most 3 one-shots at once, and none closer than 0.4 s apart.

## Footsteps by ground
Tile tag → set: grass → grass, dirt or path → dirt, stone, cobbles or rock → stone, floorboards, porch or bridge → wood. Default is dirt. One step per foot-down: about 0.5 s apart walking and 0.32 s running. Party members' steps play at 50% gain.

## Credits (must ship in the game credits)
- Instruments: Meta Open Sound (CC0).
- "Oculus Audio Pack 01" by Oculus VR, LLC, licensed under CC BY 4.0 (creek, rain, footsteps, hens).
- Fire: "Fireplace Sound loop" by PagDev (CC0). Crickets: "Crickets Ambient Noise – loopable" by Wolfgang_ (CC0), both from OpenGameArt.

## Still open (sound thread)
Gentle leaves in a breeze (no recording has passed the ear yet), more animals each with their own sound, and a real hen squawk.
