# SEATS FIX Y (25 Dec 2026). python3 weldY.py <in.html> <out.html>
# Ep 9: the two empty seats at the third fire could be walked past. Ep 10 never started and the clearing above stayed empty.
# Now the fourth stair turns him round: the view leans to the fire, it crackles, and he walks back down. The goal then names it with a line the game already had.
import sys
s = open(sys.argv[1], encoding='utf-8').read(); assert 'SEATS FIX Y' not in s
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
rep("s === 3 ? 'Somebody up here is fighting the same thing.' : ''; }", "s === 3 ? (X39.turnY ? 'Sit down for a minute.' : 'Somebody up here is fighting the same thing.') : ''; }")
rep("{ const w0 = water28; water28 = function () { if (scene !== 'wild' || !on39() || !in39(hero.x, hero.y)) return w0();", """// ---- SEATS FIX Y: nobody climbs on without sitting down first
function turnY39() { X39.busy = true; hero.moving = false; X39.turnY = 1; const x0 = hero.x, y0 = hero.y - 14, e = k => k * k * (3 - 2 * k), [fx, fy] = FIRE39[2], sy = hero.y; hero.dir = 2;
  runCut([{at: 0, dur: 1, during: k => { X38.pan = [x0 + (fx - x0) * .7 * e(k), y0 + (fy - y0) * .7 * e(k)]; }},
    {at: .7, fn: () => { v17Audio('fire'); for (let k = 0; k < 18; k++) puff(fx + (Math.random() - .5) * 8, fy - 8, (Math.random() - .5) * 26, -26 - Math.random() * 34, 'rgba(255,190,90,A)', 0, 0, 1.3, 1); questSync(); }},
    {at: 1.7, dur: 1.5, during: (k, dt) => { hero.dir = 0; hero.moving = true; hero.y = Math.min(984, hero.y + 46 * dt); X38.pan = [x0 + (fx - x0) * .7 * (1 - e(k)), y0 + (fy - y0) * .7 * (1 - e(k)) + (hero.y - sy) * e(k)]; }},
    {at: 3.3, fn: () => { hero.moving = false; hero.dir = 2; X38.pan = null; X39.busy = false; questSync(); }}]); }
{ const st = story13After; story13After = function (dt) { st(dt); if (scene !== 'wild' || hero.y > 934 || hero.y < 560 || hero.x < 860 || hero.x > 1330 || !has4() || r4().done9 || (r4().s9 || 0) !== 3 || !calm39()) return;
  if (hero.x > 1150 && hero.x < 1250 && hero.y > 880) return turnY39(); if (hero.y < 860) { hero.x = 1200; hero.y = 984; X39.turnY = 1; snapCam(); questSync(); } }; }      // the second is only for a save made up there before this
{ const w0 = water28; water28 = function () { if (scene !== 'wild' || !on39() || !in39(hero.x, hero.y)) return w0();""")
open(sys.argv[2], 'w', encoding='utf-8').write(s)
