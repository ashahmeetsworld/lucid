# Fatal Frenzy · dev notes capture log · v1.2

Moments worth sharing, caught while we build. Newest on top.
Goal (his words, 3 Dec 2026): "maybe 1 dev notes per week or a couple per month", on Instagram and maybe Reddit.

**Who adds:** any Fatal Frenzy thread, or Ashah. Add a line the moment something happens. Don't polish.
**Who takes:** the A·M·W OS content side picks from here, writes the post, and asks Ashah before anything goes out.

## The four bins (his pick, 3 Dec 2026: "A · Four post types")

| Bin | What goes in | Example |
|---|---|---|
| **Then vs Now** | The same thing, early and later | Grey box fighter next to the painted one |
| **It Broke** | Bugs, bot fails, funny glitches | A bot jumps off the stage by itself |
| **Why We Chose** | A design call and the reason | Why the frenzy is fuelled by chaos |
| **First Look** | The first time something works | The first hit that lands, as a short gif |

Extra tags (optional): `art` `paint-over` `bot` `hit` `sound` `stage` `frenzy` `ui`

## Rules for public posts

- Fighter names are working names. Keep them out of captions until Ashah picks the real ones.
- No reference games or films named in captions.
- No person names in game text.
- Nothing posts without Ashah's OK.

## How to add a line

`date · bin · tags · what happened (one line) · file or link · status`

Status: `new` → `picked` → `posted` (with the post link).

## Log

| Date | Bin | Tags | What happened | File / link | Status |
|---|---|---|---|---|---|
| 26 Dec 2026 | First Look | clip, `fight` | Every match now opens with its own VS moment: the rock cracks, the fighters collide, and the frame snaps in two to show the arena. Fighter names on it are working names, so blank them for a post. | design/match-intro/ | new |
| 26 Dec 2026 | Why We Chose | `sound`, `hit` | Every fighter gets one material, and the same hit sounds different depending on who it lands on: it opens up when it's yours and sinks when it hits you. Warnings are the fighter's own sound played backwards. | sound/v4.0/ | new |
| 26 Dec 2026 | First Look | art, `ui` | Any title can now be a city: the letters are lit towers and the fighters scrap on the roofs. Built from the menu's own drawing code, and it loops. | design/content-kit/samples/ | new |
| 25 Dec 2026 | It Broke | bot, quality check | We showed our own quality checker two builds without saying which was which. It kept choosing the one already rejected. So now the checker gets checked: it has to get old calls right, and spot the same build shown twice, before it gets a say. | qa/checker-backtest-v1.0/ | new |
| 25 Dec 2026 | Why We Chose | fighters, `hit` | Every fighter has a gift, and too much of it is how they lose. You get good by learning the one thing they can't do. | design/move-sets-v1.0/ | new |
| 25 Dec 2026 | Then vs Now | runes, x-ray, `hit` | Runes came off in December because they hid the skeleton. The way back: they sit behind the body, and always break right before the bones show. Three short films. | design/runes-v1.0/ | new |
| 25 Dec 2026 | First Look | knocked-out, abyss, comeback | Knocked out of a 4-way, you don't just watch: you steer the psychic abyss under the stage and erupt it under whoever's winning. Screenshot shows the warning column. | toy 0.2.17 (draft) | new |
| 25 Dec 2026 | It Broke | balance, combos, bots | A 1-frame gap between hits reset the combo counter, so one fighter's mash ran to 84 hits and never broke out. Also: the bots had been rolling every time they tried to block (Shift plus a direction is a roll). | toy/v0.2 0.2.16, BUILD-LOG | new |
| 25 Dec 2026 | Why We Chose | art ui | The main menu keeps its bones and drops every borrowed graphic: three takes built only from our own city, fighters and light | design/main-menu-v1.0/stills/ | new |
| 2026-12-25 | It Broke | balance, bots | The Hexer won 97% of bot matches: her curse flips left and right, and the bots kept walking themselves into the abyss. Fix: reversed controls only on the ground, shorter, with a breather after | toy 0.2.15, build/BUILD-LOG.md | new |
| 2026-12-25 | Why We Chose | rules, design | Once only the abyss kills, getting home decides almost every fight. So every fighter got 3 jumps (one rule) and each gets home their own way: glide, flight, chain, ice ledge, metal arm, rewind | design/fighter-kits-v2.0.md | new |
| 2026-12-25 | It Broke | rendering | The Warden's walls, the Anchor's anchor and the Echo's copy were working in the fight but never drawn: invisible since 0.2.0 | toy 0.2.14 | new |
| 13 Dec 2026 | First Look | screenshots, identity | Five best moments from a 4-way hard fight (finisher cut-in, lights-out frenzy, x-ray finisher) | toy/v0.2/proof/screens-v0.2.11/ | new |
| 13 Dec 2026 | First Look | roster, nine | All nine fighters on one stage for the first time (toy 0.2.11) | toy/v0.2/proof/z-nine-in-v0.2.11.png | new |
| 2026-12-13 | It Broke | bots, combos, QA | The game played 36 matches against itself and found an infinite: a button-masher could trap people in 46-hit strings. Combo decay and a breakout fixed it. | qa/selfplay-v1.0.md | new |
| 2026-12-13 | Why We Chose | x-ray, rig, skeleton | The x-ray uses the same bone rig each fighter was designed on, so the skeleton matches every pose joint to joint. Skeleton first paid off. | toy/v0.2/proof/x-rig-check.png | new |
| 2026-12-13 | First Look | x-ray, finisher, slow-mo | Finisher becomes an x-ray moment: game slows, camera pushes in, the skeleton lights up with cracks. No pause. | toy/v0.2/proof/u-finisher-xray.png | new |
| 2026-12-13 | Then vs Now | arena, world, noir | Mossy moonlit chapel to black deco hall: the stained glass now burns with the psychic glow rising from the abyss below | toy/v0.2/proof/r-arena-noir.png, t-window.png (before: b-slash.png) | new |
| 2026-12-13 | Then vs Now | arena, world, glow | The moonlit chapel window becomes stained glass lit from behind by the psychic glow, with the metropolis towers seen through it | toy/v0.2/proof/p-arena-glow.png (before: proof/b-slash.png) | new |
| 2026-12-13 | Then vs Now | combat, assassin, rushdown | Spamming Space used to repeat one hit; now each fighter has routes that change with direction and timing, and heavies wind up and land heavy | toy/v0.2/proof/j-heavy-hit.png, l-combo-whirl.png, m-rush-flurry.png | new |
| 2026-12-13 | First Look | fighters, rushdown, vfx | The Rushdown joins: a steerable lime tornado, a loop that turns into a glide, four jumps | toy/v0.2/proof/h-tornado.png, i-glide.png | new |
| 2026-12-12 | First Look | assassin, vfx, gameplay | First real fighter in the game: the Assassin blinks behind you, and her frenzy turns the lights out so only the neon rims show | toy/v0.2/proof/c-frenzy-lights-out.png | new |
| 2026-12-12 | Then vs Now | fighters, cast | First full line-up of all nine after a night of picks: five keepers from v2.0, three picks from later rounds, and a rocket rider made by merging two of his favourites (shark rocket + lying flat) | art/nine-v2.5/fatal-frenzy-nine-v2.5.png | new |
| 2026-12-12 | First Look | world, motion | The abyss city breathes: his idea to keep v0.6 blue and let pink, gold and green drift through the glow as a loop. Perfect reel or post loop | story/mood-v0.6-anim/abyss-v0.6-anim.mp4 | new |
| 2026-12-12 | Then vs Now | world, colour | Six mood passes in one night to find the city: soft neon cracks, brush-stroke mush ("unreadable"), flat flames ("tacky"), then one frame he called "pretty fkn sick", recoloured to his psychedelic sky palette | story/mood-v0.2 … v0.6 | new |
| 2026-12-12 | Then vs Now | fighters, light, abyss | Same fighters, new light: moonlit from above (v2.2) to lit only from the glowing cracks below, standing on girders over the drop (v2.3) | art/costumes-v2.2, art/costumes-v2.3 | new |
| 2026-12-12 | Then vs Now | world, abyss | The abyss in one hour: single-colour neon cracks (v0.2) to a psychedelic, brush-stroked glow under black deco skyscrapers (v0.3), after his refs | story/mood-v0.2, story/mood-v0.3 | new |
| 2026-12-12 | Why We Chose | world, lore, name | The world clicked: a noir metropolis built upward over a psychic abyss leaking through cracks in the pavement; his words "this world idea makes the game name make sense too". The abyss sits under every stage, so a knock-off is a fall into the glow | story/world-bible-v0.2.md | new |
| 2026-12-12 | Then vs Now | sprites, skeleton | Six sprite rounds in one day: blobby (v1.0) → chunky (v1.1) → three styles (v1.2) → hand-placed (v1.4, read as "goofy") → skeleton-first line-up of nine (v2.0). Great as a swipe-through carousel | art/sprites-v1.0 … v1.4, art/nine-v2.0/fatal-frenzy-nine-v2.0.png | new |
| 2026-12-12 | Why We Chose | skeleton, x-ray | "build from the skeleton of each first" (his words): joints → bones → costume → paint. The same bones drive poses, hits and the x-ray bone flash | art/nine-v2.0/ (skeleton column on each card) | new |
| 2026-12-12 | Why We Chose | aesthetic | The look is locked: "noir grit with neon swagger, cracked open by psychic paint" | story/world-bible-v0.2.md | new |
| 2026-12-12 | Then vs Now | costumes | Two keepers kept their designs but swapped medieval materials for modern ones (horns, light-bar visor, LED trim) | art/costumes-v2.2/fatal-frenzy-costumes-v2.2.png | new |
| 2026-12-12 | First Look | world, mood | First mood frames of the abyss city: a cracked ground floor, the city building upward, three directions | story/mood-v0.2/v3-A/B/C-x4.png | new |
| 2026-12-12 | Why We Chose | controls | Three buttons, twelve moves: hold a direction while you hit Space, E or Q. One keyboard is one player; friends join on controllers | toy 0.1.5 + 0.1.6, deck v1.12–v1.13 | new |
| 2026-12-12 | First Look | sprites | First idle sprites for three fighters, three looks each | art/sprites-v1.0/hunters/hunters-lineup-v1.0.png | new |
| 2026-12-03 | Why We Chose | frenzy | The one rule: a frenzy meter that chaos fills, and going frenzy makes the arena go wild | live deck v1.5, page 29 | new |
| 2026-12-03 | Why We Chose | art, paint-over | Art route picked: paint over 3D, to keep a hand-drawn look with full 3D moves | live deck v1.5, page 32 | new |
| 2026-12-12 | Then vs Now | art, pixel | Art route changed: hi-res pixel art in play (replaces paint over 3D) | project.json brief.art_route, deck v1.7 p32 | new |
| 2026-12-12 | First Look | toy, grey boxes | First playable fight: grey boxes, 4 fighters, frenzy, poster finisher | forge/games/fatal-frenzy/toy/v0.1/proof/fight-start.png | new |
| 2026-12-12 | Why We Chose | x-ray, no gore | No blood: a broken bar shows an x-ray frame of the bones cracking; finishers show the broken bones | toy/v0.1/proof/xray-poster-menus.png, deck v1.8 p30 | new |
| 2026-12-12 | It Broke | bug, knockback | The bar-breaking hit launched fighters off from anywhere; the checker caught it, now only a second hit on a broken fighter sends them flying | toy v0.1 checker round 1 | new |
| 2026-12-25 | First Look | fighters, new character | Three candidates for the empty ninth spot, each shown as a moving sketch | design/essence-v1.0/src/new3.png | new |
| 2026-12-25 | Why We Chose | controls | Why the fighters felt alike: the button you press most did the same thing for six of them | design/essence-v1.0/README.md | new |
| 2026-12-26 | First Look | arenas, world | Three places, three ways to lose the floor: a skyscraper that breaks, a hotel that sinks, a market street that splits | art/arenas-v1.0/proof/ | new |
| 2026-12-26 | First Look | music, arenas | One tune, three places: struck on steel beams, played by a lounge band that slides down with its hotel, thrown from ear to ear across a splitting street | sound/music-v1.0/README.md | new |
| 2026-12-26 | Then vs Now | art, `hit` | Eight fighters whose first hit used to be the same lean now say who they are in solid black: a hug that shuts, a shield brought down like a slab, a staff thrown level. Fighter names are working names, so blank them for a post. | art/attack-poses-v1.0/before-after-v1.0.jpg | new |
| 2026-12-26 | It Broke | arena, readability | A pretty bridge in the background sat right at floor height behind the gap, so it looked like somewhere to land; it moved down and went dark | art/arenas-v1.0/README.md | new |

## Saved references (inspiration, not our moments)

Links Ashah drops that could shape a post or the build. Internal only.

| Date | What it shows | Link | Why he saved it | Status |
|---|---|---|---|---|
| 2026-12-06 | Talking-head reel: "10 GitHub repos" for building big-looking games with an AI coder (physics, terrain, particle effects, voxel worlds, enemy pathfinding). Comment-a-keyword-to-get-the-list hook. | https://www.instagram.com/reel/DgjWcLvh2iY/ | open (asked 6 Dec) | new |
