# weld the big-stair fix, end of ep 12 (Ashah, 25 Dec 2026 5:21pm AEDT: "it jolts and no more dialogue so it's not clear what happens next or where to go"):
# python3 weldT.py <in.html> <out.html>. Patches any built page and carries nothing else. No new lines: the goal reuses one the game already has.
import sys
s = open(sys.argv[1], encoding='utf-8').read(); assert 'STAIR FIX T' not in s
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
rep("""runCut([{at: 0, dur: 1.2, during: k => { X40.veil = 1 - k; X38.pan = [PS40[0] + (hero.x - PS40[0]) * E3(k), PS40[1] - 52 + (hero.y - 14 - PS40[1] + 52) * E3(k)]; }}, {at: 1.3, fn: () => { X38.pan = null; X40.veil = 0; X39.busy = false; X40.pin = null; r.s12 = 6;""",
"""/* STAIR FIX T: he says it, a breath, he turns and goes down; the view goes to where he means, then comes back */ runCut([{at: 1, dur: 1.6, during: k => { X40.veil = 1 - k; }}, {at: 1, fn: () => { const R = RG40(); if (R) { if (!X40.pin) pin40(R.x, R.y, 0); send40([[2940, 284], LEAD40[0]], 46, null, 3); } }}, {at: 2, dur: 2.2, during: pan40(PS40[0], PS40[1] - 52, 3000, 560)}, {at: 6, dur: 2, during: k => { X38.pan = [3000 + (hero.x - 3000) * E3(k), 560 + (hero.y - 14 - 560) * E3(k)]; }}, {at: 8.1, fn: () => { X38.pan = null; X40.veil = 0; X39.busy = false; r.s12 = 6;""")
rep("hero.y < 420 ? 'Another way. He didn\\'t want to say it.' : s >= 2 ?", "s === 0 || s >= 2 ?")
a = "window.__slot = {SLOT, slotKey, slotCur, slotUse, slotFilled, slotLabel, ev: s => eval(s)};\n"
rep(a, r"""// STAIR FIX T. From the foot of the stair the Ranger goes ahead, back along the road and down to the rails, waiting for the boy at each bend; the stair up is
// shut once they've turned back (it only went into the dark). It reads the story state, so a save already standing there gets it too.
{ let at = -1, T = 0, y1 = 0; const st = story13After; story13After = function (dt) { st(dt); if (hero.y < 236 && hero.y > 60 && scene === 'wild' && Math.abs(hero.x - PS40[0]) < 130 && has5() && r5().done12 && !r5().done13 && inRoad40()) { if (hero.y < y1 && y1 - hero.y < 12) hero.y = Math.min(y1, 236); } y1 = hero.y;
    if (!has5() || scene !== 'wild' || !ep13On() || !inRoad40() || s13() || X40.stop || hero.x < 2380) { at = -1; return; }
    const R = RG40(); if (!R || cut || convo || X39.busy) return; if (PK22.cur) { if (at >= 0) { X40.pin = null; at = -1; } return; }
    if (at < 0) { let b = 1e9; LEAD40.forEach((p, i) => { const d = Math.hypot(hero.x - p[0], hero.y - p[1]); if (d < b) { b = d; at = i; } }); if (hero.y < 290 && hero.x > 2860) at = 0; pin40(R.x, R.y, 3); send40([LEAD40[at]], 58, null, 3); return; }
    if (!X40.pin) { at = -1; return; } if (X40.pin.go) return; T -= dt; if (T > 0) return; T = .15; const P = X40.pin; P.dir = dir8(hero.x - P.x, hero.y - P.y);
    if (at < LEAD40.length - 1 && Math.hypot(hero.x - P.x, hero.y - P.y) < 74) { at++; send40([LEAD40[at]], 66, null, null); } }; }
""" + a)
rep("function pass40() {", "const LEAD40 = [[2872, 270], [2750, 277], [2620, 284], [2500, 291], [2424, 298], [2410, 382], [2414, 454], [2472, 500], [2562, 538]];\nfunction pass40() {")
open(sys.argv[2], 'w', encoding='utf-8').write(s)
