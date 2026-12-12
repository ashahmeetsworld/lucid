# QA report · toy 0.2.10 · combat tuning pass
**Build:** 0.2.10 (forge d46eed3, Catalyst shipped) · 13 Dec 2026 · type: combat tuning pass · tester: Claude (automated self-play + frame data + suites). His hands still to come.
**Changes evaluated:** combo decay + breakout, Rushdown flurry/tornado tuning, Assassin lunge recovery, bots that punish and escape, x-ray rate limit on lights.
**Framework:** master-qa-framework-v1.0.md. Combat tuning pass = D1, D2, D4, D5 in full, plus D6 in full (the bots changed), and selected D7, D8, D10.

## Overall: 3.4 / 5 · CONDITIONAL PASS
Execution is solid: inputs are instant, the fight never pauses, and the infinite is gone. Excellence isn't there yet. Two problems hold it back: blocking flattens the safe/unsafe game, and bots don't fight like their fighters. The intended improvements landed. Hard now beats scripted players 8 of 12 (it was 3 of 12), easy stays 12 of 12 for the player, and the longest string fell from 46 to 28 hits.

| Dim | Score | Status |
|---|---|---|
| D1 Feel | 4 | PASS |
| D2 Depth | 3 | PARTIAL |
| D3 Identity | N/A (not a fighter build) | – |
| D4 Balance | 3 | PARTIAL |
| D5 Access + ceiling | 3 | PARTIAL |
| D6 Bots | 3 | PARTIAL |
| D7 Readability (selected) | 4 | PASS |
| D8 Flow (selected) | 4 | PASS |
| D9 World | N/A | – |
| D10 Stickiness | N/A (needs his play) | – |

## Findings
**D1 Feel: 4.** Walk and attack respond on the first frame, and a jump leaves the ground after 3 frames of squat (measured). Hit-stop separates weights: lights 1–3, Assassin heavies 8–9, launches 8. Nothing ever freezes, and the finisher slow-mo is approved. Issue (Q6): Rushdown's heavies are multi-hit with 3 hit-stop and 3–4 damage a hit, so they read as fast, not heavy, until the last hit. Fix: a bigger final hit (hit-stop 7+, flash) on every Rushdown heavy.

**D2 Depth: 3.**
- Works: input order and timing change routes (Q15, 16 routes tested). Long strings now have an escape (Q17: decay + breakout at hit 16). Aerial chase routes exist (Q18).
- Issue Q13/Q14: every move is −9 or worse on block (frame data below). Blocking is a universal answer, and "safe vs unsafe" never shows up in play.
- Issue Q19/Q20: recovery is generous (Rushdown has 4 jumps + glide), and nobody, bots included, edge-guards yet.
- Fix: lights roughly −2 to 0 on block, heavies and specials −15 or worse with a clear block spark. Bots and players get a reason to go off-stage.

**D4 Balance: 3.**
- Works: Q38. There's no lock any more.
- Issue Q37: the tornado is still Rushdown's most-used move for the scripted skilled player.
- Issue Q40: in bot hands on hard, the Assassin beats the Rushdown 10–0. On the player side it's mixed: the Rushdown masher still wins 2 of 3 on hard.
- Cause: bots run one shared brain. The Rushdown bot barely uses his tornado spacing, glide or drill.
- Fix: per-fighter bot brains, then re-measure before touching numbers.

**D5 Access + ceiling: 3.**
- Works: Q42/43. Pure Space-mashing wins all easy matches and lands satisfying strings. On the Assassin, timing pays (Q44): the skilled script lands about twice the hits per press of the masher (0.28 vs 0.15).
- Issue Q44: on the Rushdown, mashing is about as efficient as skill (0.39 vs 0.31 hits per press), so his ceiling isn't visible yet.
- Issue Q50: the tutorial doesn't teach late routes, breakout or block punishes.
- Issue Q48 clashes with your one-keyboard-one-player rule, so it's reworded in the framework.
- Issue Q49: controllers are only tested with a fake pad.

**D6 Bots: 3.**
- Works: Q51–56. Easy is beatable while learning, normal punishes about a third of whiffs, and hard punishes 85% and slips out of strings.
- Issue Q57: there's no edge-guarding.
- Issue Q58: bots barely play differently by fighter.
- Issue Q59: frenzy is popped as soon as it's full.

**D7 (selected) 4.** Q67/68: the x-ray is the fighter's own skeleton with no gore, and the radiograph beat lasts 6–18 ticks then clears. Light-hit x-rays are now capped at one per 40 ticks per victim. Q70 (four players at max intensity) is not yet checked by eye.

**D8 (selected) 4.** Matches end by stocks in 45–105 s, well inside 3 minutes (Q71). Each player pops frenzy about 3 times a match (Q75). Easy bot-vs-bot goes to time, which is fine for easy.

## Critical issues
- **Blockers:** none. Every suite passes.
- **Major:** blocking flattens risk/reward (D2). Bots aren't fighter-specific (D4/D6).
- **Minor:** Rushdown heavies lack weight on the final hit. The tutorial is missing the new mechanics.

## Top three fixes
1. **Per-fighter bot brains** plus edge-guarding (D4, D6, D2-Q19).
2. **Block frame design:** lights near-safe, heavies and specials clearly punishable, with a readable block spark (D2-Q13/14).
3. **Rushdown's ceiling and weight:** a timed "cut" ender on the flurry that rewards rhythm over mashing, and a heavy final hit on every Rushdown heavy (D1-Q6, D5-Q44).

## Protect from regression
Instant input, the never-pause rule, the x-ray beat and finisher, the two rhythms (Assassin 13–27-frame gaps at about 5 damage a hit, Rushdown 5–7 frames at about 2.5), and easy staying fun for mashers.

## Frame data (on block, worst case: hit on the first active frame)
Assassin: c1 −11, c2 −12, c3 −19, c4 −20, lunge −22, delayed pierce −16, low −14, heavies −19 to −27, blink −17.
Rushdown: c1 −10, low −9, dash −14, jab ender −16, heavies −23 to −25, tornado −57, drill −23.
