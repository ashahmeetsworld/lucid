# Fatal Frenzy · our crew · v1.0 (25 Dec 2026)
The shared method is forge/studio/TEAM.md, the briefs are forge/studio/team/BRIEFS.md. This file is only what is ours. Goal: his play mark at 8/10 by 1 Feb 2027 (his deadline).
Status: set up, no build round run with it yet. The build is running again since 26 Dec, 01:34 AEDT (his call).

| Role | Uses here |
|---|---|
| Lead | the build thread. Joins, ships, reports |
| Makers | one each: a fighter · effects · the arena · menus and sound. The nine share one engine file, so only the lead edits toy/v0.2/index.html; makers hand over their piece |
| Players | feel.js, feel-newcomer.js, feel-child.js, rr.js, mash.js, then **turns.js** (does the fight go anywhere) |
| Eye | **blind.js** (old v new, versions hidden, three fights) + **lineup.js** (all fighters, unnamed) + ANCHORS.md. look.js stays as the floor under the effects |
| Reader | **lineup.js** sheets and qa/windup-silhouettes (wind.js), names hidden. Asks his question: does a new player using this fighter badly still act like them? |
| Breaker | keys, combos, mouse, routes, rules, tut, soak |
| Keeper | READINESS section 8 locks, check_fresh.py, deck, notes, ANCHORS.md |

## The round
Card with a written guess of his marks > make > Players + Breaker > Eye + Reader > fix > judge again > he plays > log guess against mark in CALIBRATION.md > change one check, prove it on the old build.
Potential rounds first, execution rounds second (his 25 Dec: "first get potential to 10/10, and then focus on 10/10 for execution"). A potential round may lose up to 1 point of execution.

## What we need from him
One board of ten short clips a round: potential and execution out of 10, plus one word if something is off. Clips, not stills, because this is a fight. His marks become the next known answers. Made with `toy/v0.2/tests/board.js`.
**Board 1 is up (25 Dec, toy 0.2.40), waiting on his marks:** https://claude.ai/artifact/AYJx7idU7ZBjsjvTHcaN4o. They save in its database, collection `ratings`, one document per clip (c01 to c10: potential, execution, note). Our judges' guesses were written first: qa/clip-boards/board-1/guesses.json. When he marks, compare, log it in CALIBRATION.md, and add the clips to ANCHORS.md.

## Open right now
`turns.js` fails every kind of scripted player on every full feel test from 0.2.18 to 0.2.39. A turning point is a frenzy, a guard broken, a finisher or a life lost. Longest stretch without one, in the first 90 seconds: 10 to 17 s on 0.2.11 (23 s for the experimenter, who also fails there); 30 to 73 s since, four-player fights included. The rounds got longer (his 18 Dec call, 3 to 5 minutes) and less happens in them. look.js can't see it because the effects are still firing. No fix here: it goes to the brief. The 20 s limit is our guess until he marks it.
