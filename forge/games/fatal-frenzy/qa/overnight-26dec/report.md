# Overnight build run, 26 Dec 2026 (03:30 to 10:00 AEDT): report

His direction (26 Dec 03:21): the moves on the nine-sets page go in; keep feel-testing; tune style, animation and dynamics so each fighter is recognisable from the first Space and no two attacks or combos are the same. Ship regularly until 10 am.

## Play this first
1. **The toy link** (newest build with the new attack drawings switched on): https://claude.ai/artifact/24BRfHTeAhVQm2bohVV7GW. Pick any fighter and press Space once with each: the first Space is now each fighter's own. Then Easy one-on-one: you should get back to the stage after a knock far more often.
2. **Catalyst** has the same build without the drawings (they stay off Catalyst until you've seen them).
3. **Clip board 2** (one clip per fighter in breaks, sinks and splits, to mark): https://claude.ai/artifact/JpGQJdDb4TVGCUj3Xne4Yx
4. **Settings drafts to try** (all off unless noted): "BOTS EASE OFF · EASY WAY HOME · GENTLER NORMAL" (way home is ON, our call; ALL THREE ON adds the gentler Normal); "FRENZY FILLS FASTER"; MOVE SETS > NEW + DRAFT HEXER DOLL ON Q; CONTROLS, then left or right = Space Q W E keys.

## Versions (each one shipped to Catalyst and the toy link)
| version | what changed |
|---|---|
| 0.2.61 | Each fighter's first Space is their own (five used to share one jab) |
| 0.2.62 | 14 more moves from the sets page; no two up or down Space moves alike |
| 0.2.63 | A signature shape on each fighter's own moves (beam, ring, crescent, prism, flame, dust) |
| 0.2.64 | Anchor's whole set: planted weight, the chain drags both of you, run on it and he comes off his feet, or E rides it in |
| 0.2.65 | Draft (off): frenzy fills faster in a one-on-one or until the first big moment |
| 0.2.66 | Drafts (off): Hexer's doll on Q, Space Q W E keys. Fix: Settings arrows reach every row. Easy Grappler hold: one headbutt, then the throw |
| 0.2.67 | Easy "way home" (see below). Hooked bots run on Anchor's chain |
| 0.2.68 | Rushdown's up Space is a jumping knee; the Assassin's rising needle is a thin, tall stab (they were the same move) |
| 0.2.69 | Bots show their signatures: Hexer curses herself (never happened before), Anchor rides the chain when you run |
| 0.2.70 | Fix: "way home" shipped with only three of its four pieces in 0.2.67 to 0.2.69 (our mistake). New check of every shipped default |
| 0.2.71 | Draft (off): a gentler Normal |
| 0.2.72 | Test hook only: the player scripts can see the arena. Same fight as 0.2.71 |
| 0.2.73 | No two fighters share a ground move any more, and four of the seven air slots are each fighter's own (seven of eight shared one set of air attacks); six get their own up E launcher, and five E moves were reshaped. The last three air slots are built as a held draft (0.2.74): the effects check came in just under on its four fights. Full audit: qa/strings-audit-0.2.73/report.md |

## Tests on the last build (0.2.73; toy link = 0.2.73 + drawings v1.3)
On 0.2.73: rules 17, keys 28, mouse 21, routes 16, combos 26, tutorial 10, look 19/19, defaults 24 (one new line), wide playtest 0 page errors. Toy link: rules 17, look 19/19, defaults 24. The table below is 0.2.72, for the record.

| test | Catalyst build | toy link |
|---|---|---|
| rules | 17/17 | 17/17 |
| keys (controls, saves, frame rate) | 28/28 | 27/28: four-fighter frame rate 54 on this machine (the clean build reads 49 to 56 on it, so it's the machine) |
| mouse | 21/21 | |
| routes (each fighter's strings) | 16/16 | 15/16: expected, the Assassin heavy uses new drawing frames |
| combos | 26/26 (launch-and-chase needs a rerun now and then) | 26/26 |
| tutorial | 10/10 | |
| look (effects lock) | 19/19 | 19/19 |
| defaults (every Settings default matches the notes) | 23/23 | 23/23 |
| wide playtest, 144 fights | 0 page errors | |

## What we found
- **Strings audit (0.2.73)**: every string of all eight fighters measured for rhythm, reach, where it sends you and who moves first. The worst twins were in the air (seven fighters, one set of air attacks) and on up E (six fighters, one launcher). Fixed from each fighter's hands in the approved move sets, with no new effects. Balance afterwards, 560 Hard fights: every fighter within 7 points of 0.2.72 (Bouncer 63% top, Hexer 34% bottom, up from 29%). Still shared: air up Space and air up or down E. They're built as a draft (0.2.74) and held: the effects-lock check read 18 of 19 (four-way heat 0.44 on its four fights, floor 0.45), while 24 fights show no real change (0.481 against 0.489). Your call: widen that check to 24 fights, or leave those three slots shared.
- **Balance** (280 bot fights, full clock): win rates from Bouncer 60% to Assassin 41%; one draw. After 0.2.64 Anchor won 38 of 70.
- **How often a fight turns** (full clock): the longest quiet stretch is 38 to 61 s; the first big moment comes at 42 to 52 s. The frenzy draft brings it to 21 to 49 s. Your call.
- **Easy was losing first-timers** (7 in 10), 80% of it by being knocked off at full health and never getting back: they came out of hit-stun already below the stage. "Way home" (Easy only, people only, our call for you to confirm): the bot holds its swings while you climb back; a wider ledge catch, an extra jump and an arrow with the key; past the edge hit-stun lets go sooner; the first knock of a life near full health stops at the edge. A first-timer Rushdown now wins 47 of 64 Easy one-on-ones in the hall (was 19), fights as busy as before.
- **Our test players were blind in the new arenas**: they walked into the split and off breaking floors. Taught to see, a first-timer on Easy wins 23 to 27 of 32 in breaks, sinks and splits, the same as the hall. With one fighter it varies more: a first-timer Rushdown wins 25 of 64 in breaks.
- **Breaks takes lives on its own**: a fifth to a third of a first-timer's lost lives there come with nobody hitting them (the floor goes). More warning time didn't help (tried, not shipped). A rule change would: e.g. on Easy the main floor waits while a person is on it. Your call.
- **Easy to Normal**: a careful player still wins most fights on Normal; a first-timer drops from 75% to 16%. The gentler Normal draft puts them at 41%. With seeing test players the whole spread is Easy 88%, Normal 48%, Hard 17%.

- **Smoothness, four fighters** (each arena, timed frame by frame): the game itself costs about 2 ms a frame (fight 0.2 ms, arena 0.6 to 1.2 ms, effects layer 0.5 to 1 ms). About a third of frames carry the colour split, and those cost about 14 ms more, all of it in four full-screen colour passes. This machine has no graphics card, so it draws those passes in software; on a PC with one, Chrome does them on the card. The only cheaper versions change the picture (lower resolution) or use a canvas filter, which stalls a real graphics card (an earlier lesson). So the machine is the limit here, not the game, and nothing was changed. Worth a check on your PC: Settings > FPS COUNTER in a four-fighter fight.

## Waiting on you
- Easy "way home": keep it on? (our call, on)
- Gentler Normal, frenzy fills faster, Hexer's doll, Space Q W E keys: all drafts, off.
- Breaks: should the floor ever wait for a newcomer?
- The new attack drawings: they're only on the toy link until you say yes.

## Our mistake tonight
"Way home" shipped in 0.2.67 to 0.2.69 with its main piece off, because our tests switched it on by hand and never looked at the shipped default. Fixed in 0.2.70, and tests/defaults.js now checks every default against the notes on every build.
