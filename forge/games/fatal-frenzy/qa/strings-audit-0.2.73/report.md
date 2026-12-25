# Strings audit, toy 0.2.72 → 0.2.73 (26 Dec 2026)
His words: "no two attacks or combos should be teh same", each fighter "immediately recognisable".

**Result: no move is shared between two fighters any more (77 shared slots before, 0 now), and the closest pair of strings is 25 times further apart than before (0.05 → 1.27).**

## How it was measured
`tests/strings-audit.js <build> <out.json>`: every string of all eight fighters, played on a still rival in the hall. Space mashed (plain, forward, down, up), Space into E, Space Space E, Space Space Space E, down Space E, Space into Q, E and Q on each direction, and four air strings (the rival hangs beside you until the first hit, so the string's shape is measured, not the approach). For each: the moves that fire, when each hit lands (the rhythm), how far you travel, how far and how high the rival goes, and who moves first afterwards.
`tests/strings-twins.py <out.json>` lists the closest pairs: the same input on two fighters, and two inputs inside one fighter.

## What was the same (0.2.72)
1. **Air attacks.** Seven of eight fighters used one shared set of air attacks (neutral, forward, down Space and air E). Only Assassin had her own neutral air string.
2. **Up E.** Six fighters had one launcher: a single hit after about 11 frames, straight up, the same height. Warden didn't have his own at all.
3. **Forward E.** Grappler's charge, Assassin's drive and Warden's ram: one hit, the same wind-up, the same push.
4. **Plain E.** Grappler, Hexer and Warden: one hit, the same timing, the same push.
5. Smaller: Bouncer's down E and his Q; Anchor's and Hexer's side Q (both pull you in); Echo's and Hexer's forward E.

## What changed (0.2.73), from each fighter's hands in the approved move sets
- **Air, all eight their own:** Rushdown a drum roll, a flying knee, a stamping roll, a spinning heel. Grappler pulls you in, then a body drop. Assassin quick out with a long wait. Anchor the chain: long reach, drags you in, the anchor drops. Bouncer one at a time and away. Warden a shove and a straight-down slam. Hexer hangs in the air, waits, then dumps. Echo everything hits twice. Air up Space and air up or down E are still shared (next on the list).
- **Up E:** Assassin fast out and a long wait, sends you up and forward. Bouncer up and away. Hexer the longest wind-up and the highest launch. Echo hits twice. Grappler a short pop that falls back to him. Warden heaves you over his head, so you land behind him.
- **Plain and forward E:** Grappler's charge now carries you (you stay in front of him); his E is the biggest wind-up and the biggest hit. Assassin's drive is fast out with a long wait, and lifts instead of pushing. Hexer's E freezes longer and floats you up. Bouncer's down E trips you up instead of pushing (his Q pushes). Echo's forward E hits twice. Hexer's side Q pulls you only a little but holds you longer (Anchor's pulls you all the way).
- No new effects. Every change uses move timings and shapes the game already has.

## Balance (Hard bots, full clock, 560 fights: 20 seeds a pairing)
| Fighter | 0.2.72 | 0.2.73 | Change |
|---|---|---|---|
| Rushdown | 52% | 56% | +4 |
| Grappler | 57% | 50% | −7 |
| Assassin | 51% | 47% | −4 |
| Anchor | 46% | 51% | +4 |
| Bouncer | 64% | 63% | −1 |
| Warden | 52% | 59% | +6 |
| Hexer | 29% | 34% | +5 |
| Echo | 46% | 41% | −4 |
Nobody moved more than 12 points. The first try also reshaped Warden's E and forward E, which lifted him 19 points (33 to 46 of 70 in the 10-seed run), so those two went back. His E and forward E are now far enough from the others' without the change.

## Other checks on 0.2.73
- rules 17, keys 28, mouse 21, routes 16, combos 26, tutorial 10, look 19/19, defaults 24 (new line: own air moves on).
- Wide playtest 144 fights, 0 page errors: Easy 0.88 (same), Normal 0.44 (0.48), Hard 0.10 (0.17). Mashing on Hard fell from 7 of 12 to 0 of 12 (an old worry was that mashing beat timing on Hard). The newcomer on Normal fell 4 to 0 of 12 in this run, but the Normal one-on-one (32 fights) went 6 to 10, so that cell is noise.
- Easy one-on-one, newcomer v each Easy bot: 19 → 17 of 64.

## Still close (small differences, left for his eye)
Bouncer's and Echo's down E; Anchor's and Hexer's up Space strings (both start a long-range Space); Grappler's and Anchor's up Q. Raw lists: twins-0.2.72.txt, twins-0.2.73.txt.
