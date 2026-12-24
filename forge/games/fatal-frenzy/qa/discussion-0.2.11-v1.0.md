# Fatal Frenzy · run-through discussion · toy 0.2.11 · v1.0 (13 Dec 2026, draft for his calls)

Measured against his cult classic vision v1.1 (vision/) and the master QA framework v1.0 (qa/). Data: qa/selfplay-v0.2.11.json (18 scripted matches + 36-match bot round robin) and a story pass: 6 four-way matches on hard, all bots (numbers below). Screens: toy/v0.2/proof/screens-v0.2.11/.

## Story pass: six 4-way matches on hard
| Cast | Length | Hits | X-ray hits | Frenzies | Finishers | Third-party interrupts | Lead changes | Edge saves | Longest string |
|---|---|---|---|---|---|---|---|---|---|
| ass rush rock ward | 54 s | 307 | 214 | 12 | 5 | 51 | 16 | 5 | 19 |
| grap hex echo boun | 96 s | 176 | 75 | 12 | 7 | 16 | 24 | 3 | 11 |
| rush anch ass hex | 73 s | 251 | 124 | 15 | 8 | 21 | 19 | 8 | 24 |
| boun ward grap rock | 57 s | 184 | 105 | 12 | 5 | 36 | 18 | 5 | 8 |
| echo ass anch rush | 59 s | 171 | 88 | 9 | 5 | 31 | 15 | 9 | 11 |
| hex rock boun grap | 65 s | 173 | 96 | 12 | 3 | 30 | 11 | 8 | 7 |

## Talk items (what I saw · what it means against the vision · what I'd do · his call)
1. **The signature is everywhere.** X-ray fires on 40–70% of hits, about 12 frenzies and 5 finishers a minute. Pillar 4 says players should feel something special coming; right now it never stops. Draft: three tiers. Crunch (a bone flicker, no lights-out) for near-death hits; the full lights-out x-ray only for frenzy enders, kill launches and finishers; frenzy fills slower the more players there are. **Q1.**
2. **Matches are over in about a minute.** 4 fighters × 3 lives gone in 54–96 s. No time for escalation or comebacks. Draft: tune damage/knockback so a 4-way runs 2–3 min and heat builds across it. **Q2.**
3. **Party chaos already works.** 16–51 third-party interrupts, 11–24 lead changes, 3–9 edge saves per match. This is pillar 2 showing up on its own. Keep it; build around it.
4. **Mashing still wins too easily (danger 2).** Every fighter wins on easy by mashing; Rushdown's mash is his best play. Draft: mashing gives a fun default string; timing and direction unlock the better routes and the big damage; hard bots punish mashers. **Q3.**
5. **The seven have no identity yet (pillar 3).** One picture each, one shared string. Each needs a movement trait, a rhythm and "a particular kind of satisfaction". Co-create with him one fighter at a time. **Q4.**
6. **Readability (danger 1).** In 4-way frames the % numbers stack (two 999%s), name tags overlap, and the frenzy banner, FINISHED and 999% fight for the screen. Draft: one big moment owns the screen, everything else ducks. Internal fix.
7. **Sound: the vision vs his 13 Dec calls.** Vision: dark electronic, industrial textures, distorted bass, aggressive rhythm. 13 Dec: "ethereal energy vibe not some industrial vibe", "bright but not harsh or distorted", "bright and wet". **Q5.** (Sound stays paused until Wed 16 Dec 9 AM.)
8. **Content vs quality (danger 3).** Seven placeholder fighters is more content, not better. The big build should raise the bar of the core before adding anything new. **Q6.**

## Questions for him
- Q1 Should the full x-ray become rarer so it lands bigger (crunch for near-death hits, the full beat for frenzy enders, kill launches and finishers)?
- Q2 How long should a 4-way match last on a night with mates? (draft 2–3 min)
- Q3 Mashing gets a fun default string, timing unlocks the good stuff: agree?
- Q4 For each of the seven: what's the feeling of playing them, in a line? (or I draft one line each for him to change)
- Q5 Sound: dark industrial music with ethereal, bright hit sounds, or one direction for both?
- Q6 Big build order: signature + pacing → identity of the seven → depth (timing, block/punish, bot brains) → balance + full QA. Right order?

## Draft milestone plan (after his answers; each one shipped and playable)
- M1 Signature + pacing: x-ray tiers, frenzy rate by player count, match length, one-moment-owns-the-screen.
- M2 Identity of the seven: own string, heavy, rhythm, movement trait, real animation frames.
- M3 Depth: timing routes vs mash, block/punish design, per-fighter bot brains, edge-guarding.
- M4 Balance + QA: round robin, the full framework + the vision's six pillars, his play notes.
