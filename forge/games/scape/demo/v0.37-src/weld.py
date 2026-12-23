#!/usr/bin/env python3
"""weld.py <live.html> <out.html> <version>: add round 2 (kr2a..kr2d.js + the art kit) on top of the live build, bump the tagline."""
import sys, pathlib, re, base64, json, io
src, out, ver = sys.argv[1:4]; D = pathlib.Path(__file__).parent
h = pathlib.Path(src).read_text(encoding='utf-8'); m = ''.join((D / f).read_text(encoding='utf-8') for f in sorted(p.name for p in D.glob('kr2?.js')))
b64 = lambda p: base64.b64encode((D / 'art' / p).read_bytes()).decode()
m = m.replace('__KIT37_IDX__', (D / 'art/kit37.json').read_text()).replace('__KIT37_PNG__', b64('kit37.png')).replace('__KIT37_GLOW__', b64('glow37.png'))
MARK = '\n// =====================================================================================================================\n// v0.19 · SOUND, FIRST PASS (s19.js)'
assert h.count(MARK) == 1, h.count(MARK); assert 'kr2.js' not in h
h = h.replace(MARK, '\n' + m + MARK)
tag = re.findall(r'demo v[\d.]+</div>', h); assert len(tag) == 1, tag
h = h.replace(tag[0], f'demo v{ver}</div>')
pathlib.Path(out).write_text(h, encoding='utf-8'); print('ok', out, len(h))
