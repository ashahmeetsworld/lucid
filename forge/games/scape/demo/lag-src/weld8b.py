# LAG FIX 8 (ranch thread, 25 Dec 2026): python3 weld8b.py <in.html> <out.html> [ver], after weld7.
# A save that loads indoors, at the ranch or in a haven used to do the crowd sweep (about 60 ms) the first time the open map was drawn, mid-walk.
# Now it runs 12 ticks after the load, inside the dark. Saves that load outdoors keep the old moment (their first frame).
import sys
s = open(sys.argv[1], encoding='utf-8').read(); assert 'LAG FIX 8 ' not in s
m = "{ const ve1 = v17Every; v17Every = function (dt) { iw31Fix(); return ve1(dt); }; }"
assert s.count(m) == 1
s = s.replace(m, m + "\n{ let n = 0; const ve8 = v17Every; v17Every = function (dt) { const r = ve8(dt); if (!POST26.done && !TITLE && ++n === 12 && scene !== 'wild') { const k = scene; scene = 'wild'; try { post26Fix(); k38Init(); } finally { scene = k; } } return r; }; }   // LAG FIX 8 ")
open(sys.argv[2], 'w', encoding='utf-8').write(s)
