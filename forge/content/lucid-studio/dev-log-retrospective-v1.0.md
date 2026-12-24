# Lucid dev log look-back · v1.0 (17 Dec 2026)

A look back over everything Scape and Fatal Frenzy have built so far (record to 17 Dec 2026), so December and January have dev log material. The A·M·W OS made it from the repo record. **Draft:** the order and the groupings are proposals, and nothing posts without his OK.

How it flows (Studio Book, "Catch dev log moments"): capture log, then the full dev log on the Lucid Studios site, then the weekly Instagram posts cut from it.

## Read first

- **Fatal Frenzy has no dev log yet.** Every moment below is new.
- **Scape has Dev Logs 1.0 to 3.0** (the look, the dream, the faces). 3.0 ends on "Next up: the outlands", so that one is owed.
- **His Scape rule (7 Dec, status/scape.md):** "later upgrades stay unshown and players discover the newest version". So any Scape before-and-after of something already shown (spirits, the haven, the ranch) needs his OK. Marked ⚠.
- **Don't use:**
  - Kindlewick townsfolk footage (it's broken: helmets don't follow heads, and they twitch when idle).
  - Old pond and outlands footage (the wild map has changed). Record fresh from `platform/builds/scape/0.35.3/`.
  - His reference pins. Crop `art-pass-v1/*/side-by-side.png` down to our game columns.
- **Working names, flag before anything public:**
  - Fatal Frenzy role labels: Echo, Warden, Hexer and Bouncer all match existing well-known characters or titles.
  - Frenzy and costume names: "Lights Out", "Riptide", "Newsie".
  - The platform name "Catalyst" is a working title.
  - Scape: no names, party jobs or story roles on slides.

## Proposed dev logs

| When | Log | The story | Best visuals | Still needed |
|---|---|---|---|---|
| Dec | **Fatal Frenzy 1.0 · Finding the fighters** | Six sprite rounds in a day (blobby, chunky, three styles, "goofy", then skeleton-first). Keepers. Modern materials. Light from the cracks below. The rocket rider merged from two favourites. Fixes keep the outline pixel for pixel. One ground line. Nine in the game. | `games/fatal-frenzy/art/sprites-v1.0`…`v1.4`, `art/nine-v2.0/`, `art/costumes-v2.2/` → `v2.3/`, `art/nine-v2.8/`, `toy/v0.2/proof/z-nine-in-v0.2.11.png` | Idle clips recorded from `platform/builds/fatal-frenzy/0.2.11` |
| Dec | **Fatal Frenzy 2.0 · A city over the abyss** | The world clicks: a noir city over a psychic abyss, so a knock-off is a fall into the glow. Six mood passes. The breathing loop. A mossy chapel turns into a black deco hall, with glow pouring up through the glass. | `story/mood-v0.2`…`v0.8`, `story/mood-v0.6-anim/abyss-v0.6-anim.mp4` (hook), `abyss-v0.6b-beat.gif`, `toy/v0.2/proof/b-slash.png` → `r-arena-noir.png`, `t-window.png`, `story/layers-v0.1.png` | A live arena clip with fighters |
| Dec | **Scape · Down in the dungeon** | Hordes in one room. Swap who you play. Gold-rimmed foes from wave 3, a big spirit every 5th wave. "Pass the swing" as tag-ins. The camera closes in. It Broke: the 5 that reads like an S, and the crew lunging with no attack frames. | `games/scape/dungeon/v0.1-src/room.png` → `v0.3.1-src/room2.png`, `moves.png`, crew sheets | All gameplay, recorded from `dungeon/v0.4-src/OUT.html`. Don't say who joins the party. |
| Jan | **Fatal Frenzy 3.0 · Bones, not blood** | No gore: bones crack in an x-ray flash. Each fighter's own bone rig. Runes cut, so the x-ray leads and every x-ray hit becomes a beat. Finisher slow-mo, then FINISHED. Also: the first grey-box fight, three buttons for twelve moves, two fighters with two rhythms. It Broke: a 46-hit infinite found by self-play, and the zoom chasing bodies off stage. | `toy/v0.1/proof/fight-start.png`, `xray-poster-menus.png`, `toy/v0.2/proof/x-rig-check.png`, `u-finisher-xray.png`, `w-xray-beat.png`, `y-finished-text.png`, `h-tornado.png`, `j-heavy-hit.png` | Finisher and combo clips at true speed; a rhythm chart from `qa/selfplay-v1.0.md` |
| Jan | **Scape · The sound of the ranch** (reel first) | Squeaky code-made sounds replaced by real piano, nylon guitar and recordings. The listening "ear". Music by place. Footsteps that change with the ground. Hens. The home theme slips from major to minor on day 3. | `games/scape/sound/handover-v1.0/` (music, ambience, steps, hens), `sound/v0.1-src/` for the before | A sound-on walk across different ground from 0.35.3. Credit line: "Oculus Audio Pack 01 by Oculus VR, LLC, CC BY 4.0". Never name his reference songs. |
| Jan | **Scape 4.0 · The outlands** (promised at the end of 3.0) | Each area gets its own ground and cliffs. Roadside stops. Fireflies. Packs come out only at night. The rooster charge and Shift dodge. Plants that give to a punch, and breakables. A real fence with two ways out. A path that fades into the trees. | None current: record everything from `platform/builds/scape/0.35.3/` | Wait for the outlands art pass (it scored 6, and round 4 is built but not yet merged in) or ask him. No story beats. |

His 7 Dec call made the outlands Dev Log 4.0, so the dungeon and sound logs take their numbers when they're made.

**Spare posts between the logs:**
- Bots that play our games: the Scape story bot plus Fatal Frenzy self-play.
- The Scape bug reel: invisible people, two dogs, invisible walls.
- The animated Scape title menu (`platform/art/scape-cover-menu-loop.webp`).
- Kindlewick by day and by night: stills only ⚠.

## Every moment found

`date · bin · what happened · proof · in a log already?`

### Scape

- 3 Dec · Why We Chose · the name: landscape + mindscape + dreamscape · `games/scape/story/story-bible-v0.12.md` · no
- 3 Dec · Why We Chose · "pass the swing": a friend finishes your combo (tag-ins in dungeon v0.4) · `dungeon/v0.4-src/OUT.html` · no
- 6 Dec · Then vs Now · one demo, three world looks on keys 1/2/3 · `demo/kit.py` (rebuild needed) · no
- 6 Dec · Then vs Now · hand-drawn ground rejected, the noise ground came back · `demo/kit.py`, `demo/v0.5/` · no
- 6 Dec · Why We Chose · every art round goes to a separate checker, scores 2 → 3 → 4 · `qa/art-qa-pipeline-v0.1.md` · no
- 6 Dec · It Broke · 11 layering bugs cut to 0 · `qa/art-qa-pipeline-v0.1.md` · no
- 7 Dec · First Look · dungeon mode: hordes, swap who you play, a boss every 5th wave · `dungeon/v0.1-src/`…`v0.4-src/` · no
- 7 Dec · First Look · the dungeon camera moves in close · `dungeon/v0.1-src/room.png` → `v0.3.1-src/room2.png` · no
- 7 Dec · First Look · fireflies and 57 roadside stops on the outlands road · v0.15 (record) · no
- 7 Dec · First Look · each outlands area gets its own ground, trees and cliffs · `demo/v0.20-src/` (record) · no
- 7 Dec · Then vs Now · squeaky code-made sounds → real instruments · `sound/v0.1-src/` → `sound/handover-v1.0/` · no
- 7 Dec · Why We Chose · chores teach the controls with keycaps only · v0.15–0.17 (record) · no
- 7 Dec · Why We Chose · the listening "ear" checks our sound against the warmth of songs he loves · `sound/ear/README.md` · no
- 7 Dec · Why We Chose · music by place, footsteps by ground · `sound/handover-v1.0/` · no
- 7 Dec · Why We Chose · the home theme slips from major to minor on day 3 · `sound/handover-v1.0/music/` · no
- 7 Dec · It Broke · two dogs at once · status 7 Dec · no
- 7 Dec · It Broke · the pixel 5 reads like an S; the crew lunge with no attack frames · status 8 Dec · no
- 9 Dec · It Broke · a 15-minute wait for night with no clue; now the cot rests you till dark · `demo/v0.27-src/` · no
- 9 Dec · It Broke · a night road ran at seconds per frame; now about 50x faster · `demo/v0.27-src/` · no
- 9 Dec · Why We Chose · outland packs only come out at night · v0.27 · no
- 12 Dec · First Look · the rooster charges, the game slows, Shift to dodge · `demo/v0.27-src/` (record from 0.35.3) · no
- 12 Dec · First Look · 27 breakables; plants give to a punch · v0.27.3 · partly (1.0 had a crate)
- 12 Dec · First Look · Scape lands on Lucid's own platform · `platform/catalog.json`, `platform/builds/scape/` · no
- 12 Dec · It Broke · night packs spawned out of reach; now 387 of 387 spots are reachable · `demo/v0.27-src/qa29` · no
- 12 Dec · It Broke · 23,000 invisible forest cells were walls · `demo/v0.28-src/` · no
- 12 Dec · Why We Chose · a real fence: two ways out, no invisible walls · v0.27.7 · no
- 12 Dec · Why We Chose · a hidden path that fades into the trees, a dog that woofs toward the stones · v0.27.3 · no
- 13 Dec · First Look · the first season is playable start to end, 21 episodes (show scale, not story) · `platform/builds/scape/0.31`–`0.35.3` · no
- 13 Dec · First Look · the title menu comes alive in a seamless 21 s loop (it used to "loop kinda weird") · `platform/art/scape-cover-menu-loop.webp` · no
- 13 Dec · First Look · Kindlewick by the ovens at night, animated · `platform/art/scape-hero-kw-night.webp` · no ⚠ check for townsfolk
- 13 Dec · Then vs Now ⚠ · Kindlewick redrawn from his pins, day and night · `art/art-pass-v1/kindlewick-v2/` · no
- 13 Dec · Then vs Now ⚠ · dungeon spirits redrawn · game columns of `art/art-pass-v1/dungeons-v1/side-by-side.png` · no
- 13 Dec · It Broke · "invisible people": a talk prompt with no one there · scape qa v0.35.1 screenshot (project files) · no
- 13 Dec · It Broke · the story bot plays the whole season and got stuck in 4 episodes · `games/scape/qa/final-v0.31/season-run.md` · no

Already in Scape logs (don't repeat): 1.0 hero rounds, face takes, cosy home, clearing to ranch, dry vs green, the 15-minute day, Enter keycap, three punch styles. 2.0 stone circle, spirit wood, three spirits, open vs guarded, combo, dash and heavy, the dream slip, the haven, three layouts. 3.0 hero, Grandma, the dog, the Ranger, five crew, 15 locals, quiet scenes.

### Fatal Frenzy

- 3 Dec · Why We Chose · chaos fills the frenzy meter, and frenzy makes the arena go wild · deck v1.5 p29 · no
- 10 Dec · Why We Chose · nine fighters at launch, all made from scratch, with more as drops · `project.json` · no
- 12 Dec · Why We Chose · no blood: bones break in an x-ray flash · `toy/v0.1/proof/xray-poster-menus.png` · no
- 12 Dec · Why We Chose · three teams: get in your face, own the space, bend the fight · `project.json` · no
- 12 Dec · Why We Chose · three buttons, twelve moves; one keyboard is one player · `toy/v0.1/proof/controls-0.1.6.png` · no
- 12 Dec · Why We Chose · nothing ever pauses the fight · `notes/notes.md` #18 · no
- 12 Dec · Why We Chose · skeleton first: joints, bones, costume, paint · `art/nine-v2.0/` · no
- 12 Dec · Why We Chose · the look: "noir grit with neon swagger, cracked open by psychic paint" · `story/world-bible-v0.2.md` · no
- 12 Dec · Why We Chose · a noir city over a psychic abyss · `story/world-bible-v0.2.md`, `story/layers-v0.1.png` · no
- 12 Dec · Why We Chose · rim light comes from the stage, not baked into the sprites · notes 22:26 · no
- 12 Dec · Why We Chose · fixes keep the outline pixel for pixel · `art/nine-v2.7` → `v2.8` · no
- 12 Dec · First Look · the first playable fight: grey boxes, 4 fighters · `toy/v0.1/proof/fight-start.png` · no
- 12 Dec · First Look · the title and select screens · `toy/v0.1/proof/title-0.1.7.png`, `toy/v0.2/proof/a-select.png` · no
- 12 Dec · First Look · a 13-step tutorial · `toy/v0.1/proof/tutorial-0.1.7.png` · no
- 12 Dec · First Look · first idle sprites · `art/sprites-v1.0/hunters/hunters-lineup-v1.0.png` · no
- 12 Dec · First Look · first mood frames, the breathing loop, the beat loop · `story/mood-v0.2/`, `story/mood-v0.6-anim/` · no
- 12 Dec · First Look · first real fighter: blinks behind you, frenzy turns the lights out · `toy/v0.2/proof/c-frenzy-lights-out.png`, `d-ghost-blink.png` · no ⚠ name
- 12 Dec · First Look · second fighter: a steerable tornado, a glide, four jumps · `toy/v0.2/proof/h-tornado.png`, `i-glide.png` · no
- 12 Dec · Then vs Now · art route: paint over 3D → hi-res pixel art · `project.json` · no
- 12 Dec · Then vs Now · the key layout reworked · `controls-0.1.5.png` → `controls-0.1.6.png` · no
- 12 Dec · Then vs Now · six sprite rounds in a day · `art/sprites-v1.0`…`v1.4`, `art/nine-v2.0/` · no
- 12 Dec · Then vs Now · the style target frame · `art/style-target-v1.0/` · no
- 12 Dec · Then vs Now · medieval materials → modern; moonlight → light from below · `art/costumes-v2.2` → `v2.3` · no
- 12 Dec · Then vs Now · the first line-up of nine · `art/nine-v2.5/` → `v2.8/` · no
- 12 Dec · Then vs Now · six mood passes to find the city · `story/mood-v0.2`…`v0.8` · no
- 12 Dec · It Broke · the bar-breaking hit launched from anywhere · toy v0.1 checker · no
- 12 Dec · It Broke · a double KO wasn't handled; now it's a draw · toy v0.1 checker · no
- 12 Dec · It Broke · some fighters floated in the line-up · `art/nine-v2.5` → `v2.6` · no
- 13 Dec · First Look · the finisher: slow-mo, push in, the skeleton cracks, FINISHED · `toy/v0.2/proof/u-finisher-xray.png`, `y-finished-text.png` · no
- 13 Dec · First Look · all nine on one stage · `toy/v0.2/proof/z-nine-in-v0.2.11.png` · no
- 13 Dec · First Look · five best moments of a 4-way hard fight · `toy/v0.2/proof/screens-v0.2.11/` · no ⚠ file names hold working names
- 13 Dec · Why We Chose · two fighters, two rhythms · `qa/selfplay-v1.0.md` · no
- 13 Dec · Why We Chose · the x-ray uses each fighter's own bone rig · `toy/v0.2/proof/x-rig-check.png` · no
- 13 Dec · Then vs Now · mashing one hit → combo routes and heavy wind-ups · `toy/v0.2/proof/j-heavy-hit.png`, `l-combo-whirl.png` · no
- 13 Dec · Then vs Now · mossy chapel → black deco hall · `b-slash.png` → `r-arena-noir.png`, `t-window.png` · no
- 13 Dec · Then vs Now · runes cut; every x-ray hit becomes a beat · `w-xray-v0.2.8.png`, `w-xray-beat.png` · no
- 13 Dec · Then vs Now · the FINISHED corner card → big text across the middle · `xray-poster-menus.png` → `y-finished-text.png` · no
- 13 Dec · It Broke · Ctrl+W can close the browser tab mid-fight · notes 01:37 · no
- 13 Dec · It Broke · the finisher zoom chased bodies off stage · notes 02:29 · no
- 13 Dec · It Broke · self-play found a 46-hit infinite · `qa/selfplay-v1.0.md` · no
- 13 Dec · It Broke · bot round robin: one fighter won 8 of 8, another lost all 8 · `qa/qa-report-0.2.11.md` · no
- 12–16 Dec · Then vs Now · fight sound: drum-machine hits → 202 recorded picks → soft, wet sounds · `sound/v1.0/` → `sound/v3.0/` · no (v3.0 still waiting on his picks)

Each game project copies its own lines into its capture log at its next start (the log belongs to the game).
