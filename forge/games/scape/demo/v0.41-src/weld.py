#!/usr/bin/env python3
"""weld.py <v0.40 build> <out.html> <version>: add round 6 (kr6a..kr6e.js) on top of the live build. No new sheets: the town's own art, plus small things drawn in code."""
import sys, pathlib, re
src, out, ver = sys.argv[1:4]; D = pathlib.Path(__file__).parent
h = pathlib.Path(src).read_text(encoding='utf-8'); m = ''.join(p.read_text(encoding='utf-8') for p in sorted(D.glob('kr6?.js')))
def swap(a, b):
    global h
    assert h.count(a) == 1, (a[:90], h.count(a)); h = h.replace(a, b)
# a street lamp can be out
swap("lit = n > .3, I0 = dk('#16141c'), I1 = dk('#2c2a36'), I2 = dk('#4c4a5a');\n  g.fillStyle = 'rgba(16,12,30,.35)'; g.fillRect(x - 5, y, 11, 2);", "lit = n > .3 && !(typeof out6 === 'function' && out6(x, y)), I0 = dk('#16141c'), I1 = dk('#2c2a36'), I2 = dk('#4c4a5a');\n  g.fillStyle = 'rgba(16,12,30,.35)'; g.fillRect(x - 5, y, 11, 2);")
swap("for (const [x, y] of KWNT.posts) L.push([x, y - 1, 50, 1]);", "for (const [x, y] of KWNT.posts) if (!out6(x, y)) L.push([x, y - 1, 50, 1]);")
swap("for (const [x, y] of KWNT.posts) if (Math.abs(x - hero.x) < 400", "for (const [x, y] of KWNT.posts) if (!out6(x, y) && Math.abs(x - hero.x) < 400")
swap("for (const e of INTERACT.wild) { try { const x = typeof e.x === 'function' ? e.x() : e.x, y = typeof e.y === 'function' ? e.y() : e.y; if (kwvIn(x, y)) pts.push([x, y]); } catch (er) {} }\n  const old = ", "for (const e of INTERACT.wild) { if (e.six) continue; try { const x = typeof e.x === 'function' ? e.x() : e.x, y = typeof e.y === 'function' ? e.y() : e.y; if (kwvIn(x, y)) pts.push([x, y]); } catch (er) {} }\n  const old = ")
swap("cottage: 'inside, an orchard cottage'", "cottage: 'inside, a room for travellers'")
swap("for (const o of vis) if (o.I.g) { const [sx, sy, w, h] = o.I.r, [ax, ay] = o.I.a; g.drawImage(WGLOW, sx, sy, w, h, o.x - ax, o.y - ay, w, h); }\n    g.globalAlpha = 1;", "for (const o of vis) if (o.I.g && !(o.s === 'lamppost' && (o.y === 1600 || (typeof out6 === 'function' && out6(o.x, o.y))))) { const [sx, sy, w, h] = o.I.r, [ax, ay] = o.I.a; g.drawImage(WGLOW, sx, sy, w, h, o.x - ax, o.y - ay, w, h); }\n    g.globalAlpha = 1;")
MARK = '\n// =====================================================================================================================\n// v0.19 · SOUND, FIRST PASS (s19.js)'
assert h.count(MARK) == 1 and 'kr6a.js' not in h; h = h.replace(MARK, '\n' + m + MARK)
tag = re.findall(r'demo v[\d.]+</div>', h); assert len(tag) == 1, tag; h = h.replace(tag[0], f'demo v{ver}</div>')
pathlib.Path(out).write_text(h, encoding='utf-8'); print('ok', out, len(h))
