#!/usr/bin/env python3
"""weld.py <live build> <out.html> <version>: Kindlewick lifted (eps 14-19). Goes on top of any build from v0.52 on; run it again on whatever is newest."""
import sys, pathlib, re, base64
src, out, ver = sys.argv[1:4]; D = pathlib.Path(__file__).parent; h = pathlib.Path(src).read_text(encoding='utf-8')
MARK = '\n// =====================================================================================================================\n// v0.19 · SOUND, FIRST PASS (s19.js)'
assert h.count(MARK) == 1
A, Z = '\n/*KK1*/\n', '\n/*KK1 END*/\n'
if A in h: h = h[:h.index(A)] + h[h.index(Z) + len(Z):]                                    # an older copy of this one comes out first
art = ','.join('%s:"%s"' % (f.stem, base64.b64encode(f.read_bytes()).decode()) for f in sorted((D / 'art').glob('*.png')))
m = (D / 'kk1.js').read_text(encoding='utf-8'); assert m.count('/*ARTKK*/{}') == 1; m = m.replace('/*ARTKK*/{}', '{' + art + '}')
h = h.replace(MARK, A + m + Z + MARK)
tag = re.findall(r'demo v[\d.]+</div>', h); assert len(tag) == 1; h = h.replace(tag[0], f'demo v{ver}</div>'); pathlib.Path(out).write_text(h, encoding='utf-8'); print('ok', out, len(h))
