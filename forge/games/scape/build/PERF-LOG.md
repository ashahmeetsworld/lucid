# Scape PERF LOG (living; shared by the lag threads). Read before picking the next fix.
Per round: what we thought, what it really was, before/after, what changes next round.

## Rules learned so far
- Measure the scene the player is in, from the way he arrives, at the time of day he plays it. Check the jump title before trusting a number (ep 12/14 were first measured on the wrong scenes: my own jump ids landed elsewhere with a menu open).
- Test scripts: pressing Enter on the title opens the New game slot picker and it STAYS open after loadGame(); call slotClose() after loadGame() or every key goes to the menu (found by the map-walk helper, 25 Dec). Earlier lag numbers may be partly menu time.
- Don't run two frame-timing jobs at once on this 4-core box (one showed 21 lag frames from contention).
- This box has no GPU: drawImage/getImageData readbacks look different on a real card (readbacks hurt MORE there). Count stalls and readbacks, not just ms.
- "No spikes in havens" was WRONG: my probe only ran eps 5-9 outdoors at the time. Ashah lagged on a haven street at night (root-cause thread: n18HavenEdge does canvas self-copy + getImageData every frame). Probe every scene type, day and night, not only where the last bug was.

## Rounds
1. v0.99.4 (lag fix 1). Thought: ground chunks painted on view (200-360 ms each). Real: yes, but pre-paint only ran while he stood still, and only the day paint; the night/dusk grading still ran on view. Gain modest.
2. v0.99.6 (lag fix 2). Pre-grade the ground in the lights it is drawn in, ahead of his walk, one piece per beat; lit cache 72 -> 150. Ep 5 stealth worst frame 783 -> 233 ms, ep 8 hill 867 -> 350 ms (single serial runs). Next: the first paint of any piece still costs a frame; bake or slice it.
