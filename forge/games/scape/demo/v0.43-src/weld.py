#!/usr/bin/env python3
"""weld.py <v0.42 build> <out.html> <version> <art dir>: add round 8 (kr8a..kr8e.js) on top of the live build, with its pictures (made by art/*.py)."""
import sys, pathlib, re, json, base64
src, out, ver, art = sys.argv[1:5]; D = pathlib.Path(__file__).parent; art = pathlib.Path(art)
h = pathlib.Path(src).read_text(encoding='utf-8'); m = ''.join(p.read_text(encoding='utf-8') for p in sorted(D.glob('kr8?.js')))
names = ['cove8', 'cove8n', 'first8', 'back8', 'land8', 'back8f', 'wide8', 'ship80', 'ship81', 'ship82', 'paper80', 'paper81', 'paper82', 'marks8', 'leaf8', 'crate8', 'rock80', 'rock81', 'rock82', 'rock83']
b = {n: base64.b64encode((art / f'{n}.png').read_bytes()).decode() for n in names}
assert m.count('/*ART8*/{}') == 1 and m.count('/*COVE8*/{}') == 1; m = m.replace('/*ART8*/{}', json.dumps(b)).replace('/*COVE8*/{}', (art / 'cove8.json').read_text())
def swap(a, b):
    global h
    assert h.count(a) == 1, (a[:90], h.count(a)); h = h.replace(a, b)
swap("hollow7: 'the hollow, under Kindlewick'", "hollow7: 'the hollow, under Kindlewick', sea8: 'on the boat, at night'")
swap("P(e.out ? 'coil' : 'coilkid',", "P(e.out || has8() ? 'coil' : 'coilkid',")   # nobody's hiding in the rope any more
MARK = '\n// =====================================================================================================================\n// v0.19 · SOUND, FIRST PASS (s19.js)'
assert h.count(MARK) == 1 and 'kr8a.js' not in h; h = h.replace(MARK, '\n' + m + MARK)
tag = re.findall(r'demo v[\d.]+</div>', h); assert len(tag) == 1, tag; h = h.replace(tag[0], f'demo v{ver}</div>')
pathlib.Path(out).write_text(h, encoding='utf-8'); print('ok', out, len(h))
