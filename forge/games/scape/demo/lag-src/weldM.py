# weld the cliff mist fix (Ashah's video, 25 Dec 2026 4:58pm AEDT): python3 weldM.py <in.html> <out.html>
# The banks had a dead-flat top and chequered ends, and slid out over the drop. Now: lumpy, tapered banks (still baked once, one draw each),
# and none within reach of the drop's edge. Fewer draws than before, never more. Patches a built page, so it carries nothing else.
import sys
s = open(sys.argv[1], encoding='utf-8').read()
assert 'MIST FIX M' not in s
def cut(a, b, new):
    global s
    assert s.count(a) == 1, (s.count(a), a); i = s.index(a); j = s.index(b, i); s = s[:i] + new + s[j:]
cut("const MIST_C = (() => {", "\nconst MISTT = {};", """// MIST FIX M: uneven banks that thin out to nothing at both ends; four flat tones, no chequer, no straight line
const MIST_C = (() => { const L = [], R = (i, v, k) => Math.abs(Math.sin(i * 12.9898 + v * 78.233 + k * 37.719) * 43758.5453) % 1; for (let v = 0; v < 4; v++) { const w = 150, h = 30, c = document.createElement('canvas'); c.width = w; c.height = h; const q = c.getContext('2d'), id = q.createImageData(w, h), P = [];
  for (let i = 0; i < 9; i++) { const u = (i + .5) / 9, m = Math.sin(u * Math.PI); P.push([14 + u * 122 + (R(i, v, 1) - .5) * 10, 19 - m * 3 + (R(i, v, 2) - .5) * 9, 11 + m * 12 + R(i, v, 3) * 8, 2.5 + m * 5 + R(i, v, 4) * 4]); }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let d = 0; for (const [a, b, rx, ry] of P) { const e = 1 - Math.hypot((x - a) / rx, (y - b) / ry); if (e > 0) d += e * (1.1 - d * .5); } d += (Math.sin(x * .31 + v * 2 + y * .5) + Math.sin(x * .13 - y * .9 + v)) * .045; d *= Math.min(1, x / 34, (w - 1 - x) / 34, y / 5, (h - 1 - y) / 5); const o = (y * w + x) * 4, A = d > 1.02 ? 158 : d > .76 ? 118 : d > .46 ? 78 : d > .18 ? 40 : 0; if (A) { id.data[o] = id.data[o + 1] = id.data[o + 2] = 255; id.data[o + 3] = A; } } q.putImageData(id, 0, 0); L.push(c); } return L; })();
const mistOff = (x, y) => y > 960 && y < 1580 ? Math.max(0, Math.min(1, (x - 84 - edgeC(Math.max(1011, Math.min(1515, y)))) / 50)) : 1;   // 0 over the drop and its edge""")
a = "const am = al * Math.min(1, Math.max(0, (n - .2) * 2.2)); if (am > .03) items_.push({x, y: y + dy + 9, hw: 78"
assert s.count(a) == 1
s = s.replace(a, a.replace("(n - .2) * 2.2));", "(n - .2) * 2.2)) * mistOff(x, y + dy);"))
open(sys.argv[2], 'w', encoding='utf-8').write(s)
