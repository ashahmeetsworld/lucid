# the story: the shrine starts at the room you got to, too
if N >= 2:
    swap("w.eval('entStart(); d3Over", "w.eval((rr7().room9 && rr7().room9 !== 'r1' ? 'kStart(\"' + rr7().room9 + '\")' : 'entStart()') + '; d3Over")
    swap("r.done17 = 1; r.s18 = 0; hearts = HMAX;", "r.done17 = 1; delete r.room9; r.s18 = 0; hearts = HMAX;")
# from piece 4 you've met her in there, so the card only owns up to what's still missing
if N == 4: swap("cardText = 'The rest of the shrine is still being built, and so is who they meet in it. This is where they come out: three of them.';", "cardText = 'The rest of the shrine is still being built. This is where they come out: three of them.';")
# from piece 5 the shrine plays to its end: no card, straight back out into the light
if N >= 5:
    swap("{at: .4, fn: () => { cardText = 'The rest of the shrine is still being built, and so is who they meet in it. This is where they come out: three of them.'; }}, {at: 6.4, fn: () => { cardText = ''; }}, {at: 7, fn:", "{at: .4, fn:")
    swap("placeCompanions(true); const w = W7(); if (w) { w.x = GAP17[0] + 46; w.y = GAP17[1] + 24; w.dir = 0; } blackout = 1; }}, {at: 7.4, dur: 1.6, during: k => { blackout = 1 - k; }}, {at: 9.2, fn:", "placeCompanions(true); const w = W7(); if (w) { w.x = GAP17[0] + 46; w.y = GAP17[1] + 24; w.dir = 0; } blackout = 1; }}, {at: .8, dur: 1.6, during: k => { blackout = 1 - k; }}, {at: 2.6, fn:")
