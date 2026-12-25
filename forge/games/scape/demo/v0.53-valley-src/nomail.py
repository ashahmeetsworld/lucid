#!/usr/bin/env python3
"""nomail.py <in.html> <out.html>: the letterboxes that came alive at night are gone (Ashah, 25 Dec: "make sure they get completely removed").
Two places made them: a random pack in the dark anywhere in the outlands after the dog's death (nightStep), and three at the bus woman's lamp (lamp23Step).
Letterboxes that are scenery stay. Lighting her lamp never needed the fight. Safe to run twice."""
import sys
s = open(sys.argv[1], encoding='utf-8').read(); MARK = '// NO LETTERBOXES'
if MARK not in s:
    a = s.index("  // spawn: sparse; one small pack at a time, only out in the dark, never in the light\n"); b = s.index("  for (const m of P) { if (m.st === 'still') continue; m.t -= dt;", a)
    assert b - a < 1600 and s[a:b].count('P.push(') == 1; s = s[:a] + "  " + MARK + ": the random night pack that used to be made here is removed\n" + s[b:]
    a = s.index("  if (!LAMP23.pack && NIGHT17.pack.every(m => m.st === 'still')) { LAMP23.pack = 1;"); b = s.index("rattling toward the bus.', 3); }\n", a) + len("rattling toward the bus.', 3); }\n")
    assert b - a < 700; s = s[:a] + s[b:]
    t = ", ['bus', 'They come up the road on nights like this. Rattling.']"; assert s.count(t) == 1; s = s.replace(t, '')
    assert s.count('NIGHT17.pack.push(') == 0
open(sys.argv[2], 'w', encoding='utf-8').write(s); print('no letterboxes')
