# As built · valley lift 2, v0.67 (25 Dec 2026)
A POTENTIAL round on episodes 4 to 8. No story line, lock or save changed. Everything marked DRAFT is ours, for Ashah to judge.

- Ep 4, the pond (DRAFT): when the crack comes through, the wishing coins on the pond floor slide into it one by one. One stops on the edge. The boy can catch it ("to catch it") and it goes into the tub with the fish.
- Ep 5, the guard (DRAFT): the kind guard steps between the boy and the second guard's light. Their shadow is the way home: the player walks to the gap inside it. Nothing to fail.
- Ep 6, the saw (DRAFT): the wall is full of birds. At the first stroke they leave, nearest first. In the morning after the hill, one is back, on the hill's own chimney.
- Ep 7, turned away (DRAFT): the gatehouse windows go out one, two, three behind the cart. The next night five doors answer them.
- Ep 8, the hill (DRAFT): once it stops, all five doors light up together, with figures passing behind the glass. The slips read as one hillside. In the morning, knock on a door and something knocks back. Stovepipes smoke.
- Also: the mudslide comes over the wall itself, tree lines, the caravan's trees, the cart of doors, slumped sleepers.

Weld onto any newer build: demo/v0.53-valley-src/strip.py then weld.py. Play tests: qa/jobs p4k, p5, p67, p7, p8.

# Valley lift 3, v0.74 (25 Dec 2026)
(Lift 2 above went live as v0.68.) All DRAFT, for Ashah to judge.
- Ep 8, the camp: the mud has become one calm grassy step along the wall, with the five front doors standing in it like little hill homes. Bulbs from door to door, lamps, quilts on a line, one trodden lane. Seen first at 5:12am. Poles, wires, puddles and planks are gone.
- Ep 5, the guard: a second lamp (red hood and cape) finds the boy and holds on him up close; only then the kind guard steps in and their shadow falls over him.
- Ep 4, the square: eight townsfolk of their own (grocer, cafe regular, sweeper, gardener, button seller, a child in a yellow raincoat, a baker, a neighbour). Three come out to look when the pond goes. Five cloth koi on a line hang still while the pond is empty and swim again once the fish are safe. One sun, one shadow direction, warm morning light. The new looks and shadows also show in eps 1 to 3; no line or play there changed.
- Left for a finish round: the big sawn root at the camp sits at a different angle; the camp's green top could use more texture; beats-book pictures for eps 4 to 8 not swapped yet.

# Valley scale fix, v0.80 (25 Dec 2026)
DRAFT, for Ashah to judge. valley scale fix = Catalyst v0.80, 25 Dec 5:28am AEDT. Castle wall over four people tall, towers and gatehouse to match; the ep 6 gap reads: one unbroken root, boarded shut, clutter gone. Reviewer finish/potential: wall 7/8.5, camp at dawn 7/9, gap 5/7 before it was rebuilt, not re-scored. Real keys eps 4 to 8, no errors; 64 story jumps open. Left: beats-book pictures for eps 4 to 8.

# The tree and the camp at night, v0.84 and v0.87 (25 Dec 2026)
DRAFT, for Ashah to judge. valley, last two pieces before the freeze, 25 Dec. v0.84 (10:49am AEDT): the tree in the broken wall redrawn as a real old tree in flower, the town's blossom and light through the gap (one review before the redraw: finish 6, potential 7; the new tree not scored). v0.87 (11:10am AEDT): the camp at night, town lanterns behind the boards, long fire shadows, sparks (not scored). Real keys: eps 5, 6, 7 on the tree build, eps 5 and 8 on the night build; 64 story jumps open. The root's flowers turn amber once it is sawn. Source: demo/v0.53-valley-src (kc1.js parts H and I, art/wall53.py grip()). Left: beats-book pictures for eps 4 to 8.

# Feel test, episodes 4 to 8 (25 Dec 2026)
SHIPPED v0.92: episode 6's three goals say which way to go.
PARKED, on forge, NOT shipped (source demo/v0.53-valley-src/kc1.js):
- Part K, tested by a full run of episode 8: holding the hill, the mud comes on a little slower each time it gets past him (down to 45%). Ship first.
- Part L, NOT finished: a small blue bird that flies ahead, lands, looks back and waits (ep 6, ep 8 morning), so the way reads without words. First test: it appears and waits; the test walker stopped at (1556, 2871) while following it, so check what blocks him by the tree. Not tried in episode 8.
To re-weld on a newer build, the strip pair is the v0.92 build and the live build it was welded on.
Read with all text hidden: episodes 4, 5 and the night camp read; episode 6's start is the worst (nothing on screen says west), then the ep 8 morning (nothing points to the note by the gate).
Every nearby prompt at seven story points answers, and pick-ups give something.

## Parked state, 25 Dec 12:46pm AEDT (this replaces the Part L note above). Ship after 2:30am Saturday 26 Dec, nothing shipped since v0.92
- Part K, easier hill hold: tested by a full run of episode 8. Ready.
- Part L, guide bird: now keeps to walkable paths. Followed with real keys on a build welded on v0.98 parts, by a test player that only walks towards the bird: episode 6 start to the sawing 11 s; on to the old men's tree 8 s; back to the camp root it arrives, but the root still needs its own prompt pressed; episode 8 morning it got to (1056, 2922), about 70 px short of the note, after 70 s, so something slows him near the neighbours at x 1106 to 1150: move that path lower first.
- NOT yet tested: the bird on the newest live build, all 64 jumps, continuing an existing save, full runs of episodes 6 and 8 with the bird in, how the chirp sounds, frame rate.
- Test tools now in demo/v0.53-valley-src: bird2.js (follow the bird; paths to the build are written inside), wander.js (touch every prompt).

## v0.99.36 (25 Dec 2026, evening): bird and rooms, DRAFT
- A small bird lands just ahead and waits in ep 6 (to the sawing, the old men's tree, back to camp) and on ep 8's morning (to the note by the gate).
- The first haven's hall, store, inn, library and cafe are repainted for day, dusk and night. No new words.
