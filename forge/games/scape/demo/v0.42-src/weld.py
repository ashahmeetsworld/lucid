#!/usr/bin/env python3
"""weld.py <v0.41 build> <out.html> <version> <art dir>: add round 7 (kr7a..kr7e.js) on top of the live build, with its pictures (made by art/*.py)."""
import sys, pathlib, re, json, base64
src, out, ver, art = sys.argv[1:5]; D = pathlib.Path(__file__).parent; art = pathlib.Path(art)
h = pathlib.Path(src).read_text(encoding='utf-8'); m = ''.join(p.read_text(encoding='utf-8') for p in sorted(D.glob('kr7?.js')))
names = ['vista7', 'gap7', 'ivy7', 'relief0', 'relief1', 'relief2', 'hyd0', 'hyd1', 'hyd2', 'hyd3', 'hyd4', 'cart7f', 'cart7b', 'hatch7a', 'hatch7b', 'caskopen', 'cellar7', 'road7', 'hollow7', 'views', 'kid']
b = {n: base64.b64encode((art / f'{n}.png').read_bytes()).decode() for n in names}
assert m.count('/*ART7*/{}') == 1 and m.count('/*ROOMS7*/{}') == 1; m = m.replace('/*ART7*/{}', json.dumps(b)).replace('/*ROOMS7*/{}', (art / 'rooms7.json').read_text())
def swap(a, b):
    global h
    assert h.count(a) == 1, (a[:90], h.count(a)); h = h.replace(a, b)
swap("cottage: 'inside, a room for travellers'", "cottage: 'inside, a room for travellers', cellar7: 'a cellar in Kindlewick', road7: 'the old road, under Kindlewick', hollow7: 'the hollow, under Kindlewick'")
swap("for (const s of STR25) if (!dn6(s)) hole(", "for (const s of STR25) if (!dn6(s) && !(has7() && (rr7().out || {})[kL6(4380, 1139)])) hole(")   # when they put the street out, the strings go too
HOLD = "for (const e of INTERACT.wild) { const x = typeof e.x === 'function' ? e.x() : e.x, y = typeof e.y === 'function' ? e.y() : e.y; if (kwvIn(x, y)) pts.push([x, y]); }"
assert h.count(HOLD) == 3; h = h.replace(HOLD, HOLD.replace('{ const x', '{ if (e.seven) continue; const x'))   # the town builder leaves gaps round old spots, not round ours
MARK = '\n// =====================================================================================================================\n// v0.19 · SOUND, FIRST PASS (s19.js)'
assert h.count(MARK) == 1 and 'kr7a.js' not in h; h = h.replace(MARK, '\n' + m + MARK)
tag = re.findall(r'demo v[\d.]+</div>', h); assert len(tag) == 1, tag; h = h.replace(tag[0], f'demo v{ver}</div>')
pathlib.Path(out).write_text(h, encoding='utf-8'); print('ok', out, len(h))
