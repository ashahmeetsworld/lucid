# Fatal Frenzy · Master QA Framework v1.0
His framework, pasted 13 Dec 2026 03:00 AEDT (thread "Restart Fatal Frenzy in step with Studio Book", message cmsg_01EvukBspV7K88oSPSkUTN9W74zHQ2jfJ1XrAiciy5qhX4). It's the permanent QA basis for the whole game. The full text, including the v2 "implementation-independent" re-prompt (Parts 1–8), is in that message. This file is the working copy. Forge copy: reference game names stripped (the private copy in project files keeps them).

## His distinction (his words)
We're testing two things at once:
1. **Execution:** does the game work, feel responsive, read clearly and behave as intended?
2. **Excellence:** is it distinctive, satisfying, expressive and capable of becoming something players genuinely love?

"A game can pass its technical checks and still be mediocre. This framework should catch both."

Ultimate benchmark: "Can someone pick up Fatal Frenzy, have an incredible time within their first five minutes, and then spend the next five hours trying to get better?"

## 01 Five headline checks
1. **Feel:** does every action feel immediate, satisfying and physically convincing?
2. **Depth:** does combat reward timing, spacing, decisions and mastery beyond button-mashing?
3. **Identity:** does every fighter feel genuinely different, recognisable and worth learning?
4. **Spectacle:** does the game create spectacular, readable, memorable moments without sacrificing gameplay?
5. **Addiction:** does the experience make players want another match, another character and another chance to get better?

## 02 Reference DNA (benchmarks, never copy)
- **Platform fighters**: movement freedom; emergent interactions; character expression; stage awareness; spectacle and impact; accessibility with depth.
- **Traditional fighters**: meaningful neutral; risk and reward; combo expression; character mastery; competitive readability; skill expression through decisions.
- **2D action and boss fights**: exceptional feedback; distinctive encounters; movement as expression; telegraphing and anticipation; escalating spectacle; learnable mastery.
- **Couch-party games**: immediate participation; social unpredictability; shared spectacle; comeback potential; low entry barrier; replayability.

## 03 The 100 questions (answer PASS / PARTIAL / FAIL by playing the build)
**D1 Moment-to-moment feel**
1. Movement responds immediately to directional press and release.
2. Jumps, dashes, dodges and aerial moves each have a distinct physical feel.
3. Movement keeps enough momentum to feel expressive without being hard to control.
4. Every successful attack gets an immediate, satisfying audiovisual response.
5. Hit-stop communicates impact strength without feeling frozen.
6. Lights, heavies and specials have clearly different weight and impact.
7. Knockback feels proportional to the attack, accumulated damage and victim state.
8. Players can tell being hit, blocking, dodging, grabbing and landing a hit apart.
9. Gameplay stays continuous through attacks, frenzy, x-ray and finishers.
10. The finisher's slow-motion zoom is dramatic while the fight still feels live.

**D2 Fighting dynamics and depth**
11. Controlling distance and position creates real advantages.
12. Attacks have distinguishable ranges, active areas and commitment.
13. Players can bait an attack and punish its recovery.
14. Safe, unsafe and punishable attacks become apparent through play.
15. Input order and timing create different combo routes.
16. Skilled players can extend or optimise combos through timing, not just holding attack.
17. Opponents have meaningful ways to escape, interrupt or defend extended combos.
18. Aerial combat allows juggling, interception and directional control.
19. Players can pressure, edge-guard and intercept recovering opponents.
20. Off-stage recovery needs deliberate decisions, not one button.

**D3 Fighter identity and differentiation**
21. Fighters are recognisable by silhouette alone.
22. Each fighter's movement communicates their combat personality.
23. Each fighter has a recognisable attack rhythm and preferred distance.
24. Each fighter's basic string differs in speed, reach, commitment and progression.
25. Each fighter has a signature mechanic that changes how they approach combat.
26. Each fighter has a clear strength that doesn't make the rest of the kit irrelevant.
27. Each fighter has a meaningful weakness opponents can learn to exploit.
28. Animations, effects and attack properties reinforce the personality.
29. Each fighter captures its inspiration's appeal without feeling like a copy.
30. After a few matches, players can say what makes each fighter uniquely enjoyable.
- Assassin: are blink positioning, blade-tip sweet spots, delayed routes and pogo each meaningful?
- Rushdown: do relentless pressure, flurry chains, multi-hit heavies, the steerable tornado and the glide create a genuinely different rhythm?

**D4 Roster balance and counter loop**
31. Each fighter has a viable way to engage every archetype.
32. Hunters have meaningful tools against Twisters.
33. Twisters have meaningful tools against Holders.
34. Holders have meaningful tools against Hunters.
35. Class advantages shape matchups without making any feel unwinnable.
36. Each fighter's strongest moves have identifiable counterplay.
37. No single attack is so effective that the rest of the moveset stops mattering.
38. Players can escape repetitive patterns, infinite-looking combos and oppressive loops.
39. Matchup balance shifts with player skill, positioning and decisions.
40. Every fighter shows a viable path to victory across repeated matches.

**D5 Accessibility and skill ceiling**
41. A first-time player understands the objective and takes part in their first match.
42. New players land satisfying attacks and combos without advanced techniques.
43. Repeatedly pressing the main attack is enjoyable without making other inputs pointless.
44. Experienced players get noticeably better results through sequencing and timing.
45. Directional input meaningfully changes specials.
46. Block, dodge and grab are understandable without memorising instructions.
47. One player can comfortably run the full keyboard scheme with both hands.
48. ⚠ "Two players sharing a keyboard" CLASHES with his 12 Dec rule (one keyboard = one player). Working version: keyboard and controller players together get no conflicts or missed simultaneous presses.
49. Keyboard and controller match in responsiveness, functions and actions.
50. Visual or tutorial guidance helps new players understand advanced mechanics as they meet them.

**D6 Bots and difficulty**
51. An Easy bot is an enjoyable opponent for someone still learning.
52. Easy allows experimenting without constant punishment.
53. Normal mixes attacking, defending, positioning and recovery reasonably.
54. Normal punishes obvious mistakes often enough to encourage improvement.
55. Hard shows better spacing, timing and attack choice than Normal.
56. Hard bots punish unsafe attacks and predictable combo attempts.
57. Hard bots are aware of edge pressure, recovery chances and off-stage threats.
58. Bots behave differently across fighter archetypes.
59. Bots use frenzy, heavies, specials and other high-impact mechanics properly.
60. Higher difficulty feels smarter and more threatening, not just faster or unfair.

**D7 Readability and VFX**
61. All four fighters are identifiable in a chaotic four-player exchange.
62. Each neon rim colour stays distinguishable against the arena and other fighters.
63. The brightness order holds: arena darkest, fighters next, major effects brightest.
64. Active attacks, incoming attacks and dangerous effects are distinguishable in combat.
65. Damage %, starbursts, speed lines and RGB split reinforce impact without hiding gameplay.
66. The colour-keeping invert communicates impact without fighters or attacks vanishing.
67. ⚠ The x-ray clearly reveals the victim's skeleton through the body without gore. (His original x-ray idea includes broken bones, no gore, so the cracks stay. Check: no blood or gore.)
68. The radiograph-blue room is a recognisable x-ray moment that doesn't hide the stage or other fighters for too long.
69. Effects escalate with match intensity rather than starting at maximum.
70. At maximum four-player intensity, players can still tell who attacked, who was hit and what happened.

**D8 Match flow and pacing**
71. Three minutes allows meaningful exchanges without matches feeling long.
72. Three lives give real stakes without over-punishing early mistakes.
73. Draining the bar and breaking a fighter is a clear, satisfying path to elimination.
74. The switch from normal combat to broken is understandable and consequential.
75. Frenzy fills at a rate that feels earned but not rare.
76. Frenzy creates a noticeable, temporary shift in power and match dynamics.
77. Arena effect escalation reflects intensity without overwhelming.
78. Simultaneous fights in four-player matches are exciting chaos, still followable.
79. Comebacks come from positioning, decisions and match events, not arbitrary advantages.
80. Sudden death is tense and decisive, and the finisher is a climax without interrupting play.

**D9 Aesthetic cohesion and world fit**
81. The arena reads as a noir metropolis built upward over a glowing psychic abyss.
82. The black art-deco hall feels distinctive, not a generic fighting-game background.
83. The stained glass is a memorable focal point that doesn't compete with the fighters.
84. Lighting reinforces the order: environment, then fighters, then psychic effects.
85. Fighters feel part of the world while keeping their identities.
86. Rim colours, silhouettes and animation styles share one visual universe.
87. Psychic energy effects feel like they come from the world and its fiction.
88. Attack animations, impacts and environment reactions share one visual language.
89. The pixel art keeps its painterly quality in fast movement and intense combat.
90. Nothing visual, audio or presentational feels generic, disconnected or off-identity.

**D10 Stickiness and the masterpiece test**
91. After a match, players want another without being pushed.
92. Matches produce different interactions and outcomes.
93. Players can name at least one memorable moment from recent matches.
94. Players develop fighter preferences based on playstyle.
95. Unexpected interactions, combos, recoveries and eliminations make moments players want to share.
96. The x-ray is a signature moment players associate with Fatal Frenzy.
97. Finishers, frenzies and map-shaking moves excite beyond their mechanical value.
98. Casual and experienced players can enjoy playing together.
99. After several matches, players keep discovering mechanics, interactions or techniques.
100. Next to other platform fighters, there's something distinctive enough to choose this one.

## 04 Protocol (never run all 100 except for a release candidate)
| Build type | Primary (full) | Secondary (selected) |
|---|---|---|
| New fighter | 1, 2, 3, 4 | 5, 7, 8, 10 |
| Combat tuning pass | 1, 2, 4, 5 | 6, 7, 8, 10 |
| New arena | 7, 8, 9 | 1, 2, 10 |
| VFX pass | 1, 7, 8, 9 | 3, 10 |
| Bot AI update | 2, 4, 5, 6 | 8, 10 |
| Controls update | 1, 2, 5 | 6, 7 |
| Match rules update | 2, 4, 6, 8 | 5, 7, 10 |
| Performance update | 1, 5, 7, 8 | 9, 10 |
| Release candidate | all 10 | full regression |

Standard conditions: 2, 3 and 4 players; human and AI; easy/normal/hard; the playable fighters; keyboard and controller; 3 min, 3 lives, standard arena; normal, frenzy and sudden death; edge pressure, combos, recovery, finisher. Repeat critical tests: intermittent ≠ pass.

## 05 Scoring
Each tested dimension scores 1–5: 1 unacceptable, 2 weak, 3 competent, 4 strong, 5 exceptional (needs evidence).
- **PASS:** average 4.0–5.0.
- **CONDITIONAL PASS:** 3.0–3.9.
- **FAIL:** below 3.0.

Any dimension scoring 1, or any critical bug, fails the build. Score the current build, not planned improvements. Untested dimensions are N/A and stay out of the average.

## 06 Report template
Every report has these parts:
1. Build info: version, date, type, tester, changes.
2. Overall: score, verdict, summary, whether the intended improvements landed.
3. Dimension table: score and status.
4. Per-dimension findings: what works, issues, 1–3 most valuable fixes, evidence.
5. Critical issues: blockers, major, minor.
6. Top three priority fixes.
7. Final verdict: what improved, what needs work, what's required before the next milestone, what to protect from regression.

## How Claude runs it
- **Harness:** the automated self-play (toy/v0.2/tests/selfplay.js, masher + tactician scripts, the difficulty × bot-count matrix, bot-vs-bot), frame data from the MOVES table, the test suites, and screenshots.
- **His play notes:** questions about feel in the hands (D1 latency feel, D10 stickiness) can't be fully answered by scripts. Claude marks those "needs his play" instead of guessing.
