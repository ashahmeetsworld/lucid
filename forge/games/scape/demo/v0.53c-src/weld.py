#!/usr/bin/env python3
"""weld.py <live build> <out.html> <version>: the cliff country lifted (eps 9 to 13), on top of any build from v0.52 on."""
import sys, pathlib, re, base64
src, out, ver = sys.argv[1:4]; D = pathlib.Path(__file__).parent; h = pathlib.Path(src).read_text(encoding='utf-8')
MARK = '\n// =====================================================================================================================\n// v0.19 · SOUND, FIRST PASS (s19.js)'
b64 = lambda p: base64.b64encode((D / 'art' / p).read_bytes()).decode()
sys.path.insert(0, str(D / '../v0.39-src/art')); from pal39 import IDX
m = ''.join((D / f).read_text(encoding='utf-8') for f in sorted(q.name for q in D.glob('kc*.js'))).replace('__CRAG53_IDX__', (D / 'art/crag53.json').read_text()).replace('__CRAG53_PNG__', b64('crag53.png')).replace('__CLIFFOLK_PNG__', b64('cliffs.png')).replace('__WOOD__', str(IDX['wood']))
START, END = '\n// <kc1>\n', '\n// </kc1>\n'
if START in h: h = h[:h.index(START)] + h[h.index(END) + len(END):]                 # welding again over an older cliff piece replaces it
assert h.count(MARK) == 1; h = h.replace(MARK, START + m + END + MARK)
tag = re.findall(r'demo v[\d.]+</div>', h); assert len(tag) == 1; h = h.replace(tag[0], f'demo v{ver}</div>'); pathlib.Path(out).write_text(h, encoding='utf-8'); print('ok', out, len(h))
