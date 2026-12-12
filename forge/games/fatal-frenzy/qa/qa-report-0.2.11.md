# Fatal Frenzy QA report · toy 0.2.11 · all nine in · v1.0 (13 Dec 2026, draft for discussion)

Basis: the master QA framework v1.0 (qa/master-qa-framework-v1.0.md). Build type: roster pass. Lean run (his ask: "dont do too many playtests"):
18 scripted matches (each fighter: masher on easy, tactician on hard, 1 bot) + a 36-match bot round robin on hard. Raw data: qa/selfplay-v0.2.11.json.

## Verdict: 3.0 / 5, CONDITIONAL. The fight engine holds nine fighters; the seven new ones are placeholders that work but don't yet have a soul.

| Dimension | Score | Why |
|---|---|---|
| Feel (responsiveness, weight) | 3.5 | Same 1-frame inputs for all nine. The seven have no real animation, so heavies don't *look* heavy. |
| Depth (casual floor, expert ceiling) | 3 | Every fighter wins on easy by mashing (9/9). On hard only 2 of 9 win with a basic plan. Ceiling only exists for Assassin + Rushdown. |
| Identity (do they feel different?) | 2.5 | Seven share one generic Space/E string. Only their Q specials differ. |
| Spectacle (x-ray, invert, finisher) | 4 | X-ray lines up joint to joint on all nine (rig check proof). |
| Balance (bot round robin, hard) | 2.5 | Rocket rider 8–0, Assassin 7–1 … Anchor 2–6, Echo 0–8. |

## What the matches showed (fighter by fighter)

- **Assassin, Rushdown**: still the reference pair. Rushdown mash still strings 28 hits on easy (avg 11): mashing carries him more than anyone.
- **Grappler**: wins on hard (grabs land) but never combos (max 2, long gaps). Feels like one move at a time.
- **Anchor**: hardly lands on hard (17 hits in 52 s). The anchor throw and reel are slow to pay off without a plan.
- **Bouncer**: lowest hit count of all. The whip and barge work, but there's no reason to stay close or far.
- **Warden**: wins on hard, but 29 of 48 hits came from the barrier touching people. The wall is doing the fighting.
- **Hexer**: weakest for a basic player (7 hits in 51 s on hard). Curse and float need a plan the generic string doesn't give.
- **Echo**: 0–8 in the bot round robin. The copy moves (place / swap / recall) do nothing unless someone thinks about them.
- **Rocket rider**: 8–0. The flame trail and ride rush are too strong and hard to punish.

## Everything that needs development (grouped)

1. **Animation for the seven**: today each is one approved picture leaned and squashed. Each needs real frames (idle, run, jump, light, heavy, special, hurt), like Assassin and Rushdown got.
2. **Own Space strings + heavies for the seven**: no two fighters may share a string, heavy or rhythm (standing rule). Seven currently break it.
3. **Kit fixes**: Warden wall damage, rocket rider flame + ride, Echo copy, Hexer curse payoff, Anchor reel payoff.
4. **Per-fighter bot brains + edge-guarding** (carried from 0.2.10): bots play every kit with one brain, so Echo and Hexer look broken.
5. **Block and frame design** (carried): every move is −9 or worse on block; no readable "safe vs punishable".
6. **Mash ceiling**: decide how far mashing should carry each fighter (Rushdown is the outlier).
7. **Frenzy + map-shake per fighter**: in the sim as drafts, untested by eye.
8. **Tutorial**: doesn't teach routes, breakout, punishes, or the other seven.
9. **Sound**: paused until Wed 16 Dec 9 AM (his call).

## Questions to brainstorm (his calls)

1. Which fighter gets the full treatment next? Your earlier order was Bouncer, Warden, Hexer.
2. Rocket rider: always riding (an air fighter), or does the rider hop off to fight on foot?
3. Echo's copy: a ghost that replays your last moves, or a decoy you place and swap with?
4. Warden's wall: pure defence (blocks, reflects), or should it hurt?
5. Mashing: should it carry every fighter equally on easy, or should some (Grappler, Hexer) reward timing over mashing?
6. For the big set-and-forget build: animation first (looks), kits first (feel), or bots + balance first (fair fights)?
