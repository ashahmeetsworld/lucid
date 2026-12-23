#!/usr/bin/env python3
"""weld.py <live.html> <out.html> <version>: add round 4 (kr4a..kr4e.js + art) on top of the live build, bump the tagline.
Art first: cd art && python3 land39.py && python3 kit39.py && python3 deco39.py"""
import sys, pathlib, re, base64
src, out, ver = sys.argv[1:4]; D = pathlib.Path(__file__).parent
h = pathlib.Path(src).read_text(encoding='utf-8'); m = ''.join((D / f).read_text(encoding='utf-8') for f in sorted(p.name for p in D.glob('kr4?.js')))
b64 = lambda p: base64.b64encode((D / 'art' / p).read_bytes()).decode()
for k, v in {'__CL39__': (D / 'art/deco39.json').read_text(), '__KIT39_IDX__': (D / 'art/kit39.json').read_text(), '__LAND39_PNG__': b64('land39.png'), '__KIT39_PNG__': b64('kit39.png'), '__RNG39_PNG__': b64('ranger8-bandage-A.png'), '__FOLK39_PNG__': b64('folk39.png')}.items():
    assert m.count(k) == 1, (k, m.count(k)); m = m.replace(k, v)
MARK = '\n// =====================================================================================================================\n// v0.19 · SOUND, FIRST PASS (s19.js)'
assert h.count(MARK) == 1, h.count(MARK); assert 'kr4a.js' not in h
h = h.replace(MARK, '\n' + m + MARK)
# round 3's stopgap comes out: the Arrow Tree goes back where it stood, and no old arrows lead out of the valley
for a, b in [('const PHASE = h =>', 'let PHASE = h =>'),
             ('const TREE33 = {x: 1010, y: 1958};', 'const TREE33 = {x: 2440, y: 3780};'),
             ('MARKS32.splice(0, MARKS32.length, [516, 2050], [540, 2008], [590, 1986], [690, 1994], [800, 1990], [910, 1984]);', '')]:
    assert h.count(a) == 1, a; h = h.replace(a, b)
tag = re.findall(r'demo v[\d.]+</div>', h); assert len(tag) == 1, tag
h = h.replace(tag[0], f'demo v{ver}</div>')
pathlib.Path(out).write_text(h, encoding='utf-8'); print('ok', out, len(h))
