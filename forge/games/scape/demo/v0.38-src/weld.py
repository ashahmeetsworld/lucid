#!/usr/bin/env python3
"""weld.py <live.html> <out.html> <version>: add round 3 (kr3a..kr3e.js + art/kit38) on top of the live build, bump the tagline."""
import sys, pathlib, re, base64
src, out, ver = sys.argv[1:4]; D = pathlib.Path(__file__).parent
h = pathlib.Path(src).read_text(encoding='utf-8'); m = ''.join((D / f).read_text(encoding='utf-8') for f in sorted(p.name for p in D.glob('kr3?.js')))
if (D / 'art/kit38.png').exists():
    b64 = lambda p: base64.b64encode((D / 'art' / p).read_bytes()).decode()
    m = m.replace('__KIT38_IDX__', (D / 'art/kit38.json').read_text()).replace('__KIT38_PNG__', b64('kit38.png')).replace('__KIT38_GLOW__', b64('glow38.png'))
MARK = '\n// =====================================================================================================================\n// v0.19 · SOUND, FIRST PASS (s19.js)'
assert h.count(MARK) == 1, h.count(MARK); assert 'kr3a.js' not in h
h = h.replace(MARK, '\n' + m + MARK)
# until round 4: the Arrow Tree and the camp under it stand on the hill behind the town, on the way out of the valley
OLD = 'const TREE33 = {x: 2440, y: 3780};'; assert h.count(OLD) == 1; h = h.replace(OLD, 'const TREE33 = {x: 1010, y: 1958};')
tag = re.findall(r'demo v[\d.]+</div>', h); assert len(tag) == 1, tag
h = h.replace(tag[0], f'demo v{ver}</div>')
pathlib.Path(out).write_text(h, encoding='utf-8'); print('ok', out, len(h))
