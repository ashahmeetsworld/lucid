#!/usr/bin/env python3
"""weld.py <live build> <out.html> <version>: the cliff country lifted (eps 9 to 13), on top of any build from v0.52 on."""
import sys, pathlib, re, base64
src, out, ver = sys.argv[1:4]; D = pathlib.Path(__file__).parent; h = pathlib.Path(src).read_text(encoding='utf-8')
MARK = '\n// =====================================================================================================================\n// v0.19 · SOUND, FIRST PASS (s19.js)'
b64 = lambda p: base64.b64encode((D / 'art' / p).read_bytes()).decode()
b64q = lambda p: base64.b64encode(p.read_bytes()).decode()
sys.path.insert(0, str(D / '../v0.39-src/art')); from pal39 import IDX
m = ''.join((D / f).read_text(encoding='utf-8') for f in sorted(q.name for q in D.glob('k[cd]*.js'))).replace('__CRAG53_IDX__', (D / 'art/crag53.json').read_text()).replace('__CRAG53_PNG__', b64('crag53.png')).replace('__CLIFFOLK_PNG__', b64('cliffs.png')).replace('__FAR53__', (D / 'art/far53.json').read_text()).replace('__FAR53_IMGS__', ','.join(repr('data:image/png;base64,' + b64(f)) for f in ('far53_0.png', 'far53_1.png', 'far53_2.png', 'far53_3.png', 'far53_c.png', 'far53_mask.png', 'far53_mist.png'))).replace('__WOOD__', str(IDX['wood']))
START, END = '\n// <kc1>\n', '\n// </kc1>\n'
if START in h: h = h[:h.index(START)] + h[h.index(END) + len(END):]                 # welding again over an older cliff piece replaces it
DK = D / '../../build/depth'; o40, n54 = b64q(D / '../v0.40-src/art/sheet40.png'), b64q(D / 'art/sheet55.png')                       # the ground: the depth kit's sheet with its ruler cuts broken (edge54.py) and the open side of the third shelf (far53.py), plus its solid rock steps
if h.count(o40) == 1: h = h.replace(o40, n54)
elif n54 not in h:                                                                                                                     # some older sheet of ours or the kit's
    o53 = next((o for o in (b64q(D / 'art/sheet54.png'), b64q(DK / 'sheet53.png')) if h.count(o) == 1), None); assert o53, 'the cliff ground sheet in this build is not one I know'; h = h.replace(o53, n54)
cj = (DK / 'cliff.js').read_text(encoding='utf-8')
if cj.split('\n', 1)[0] not in h: m = cj + '\n' + m
assert h.count(MARK) == 1; h = h.replace(MARK, START + m + END + MARK)
tag = re.findall(r'demo v[\d.]+</div>', h); assert len(tag) == 1; h = h.replace(tag[0], f'demo v{ver}</div>'); pathlib.Path(out).write_text(h, encoding='utf-8'); print('ok', out, len(h))
