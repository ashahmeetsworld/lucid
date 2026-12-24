#!/usr/bin/env python3
"""weld.py <live build> <out.html> <version>: pass 2, the end of the valley, on top of any build from v0.52 on."""
import sys, pathlib, re, json, base64
src, out, ver = sys.argv[1:4]; D = pathlib.Path(__file__).parent; h = pathlib.Path(src).read_text(encoding='utf-8')
MARK = '\n// =====================================================================================================================\n// v0.19 · SOUND, FIRST PASS (s19.js)'
A = {'wall53': 'wall53', 'wall53_glow': 'wall53-glow', 'slip53': 'slip53', 'slip53_glow': 'slip53-glow', 'guards': 'guards', 'valley': 'valley', 'valley2': 'valley2'}
art = ','.join('%s:"%s"' % (k, base64.b64encode((D / 'art' / (f + '.png')).read_bytes()).decode()) for k, f in A.items())
m = (D / 'kc1.js').read_text(encoding='utf-8'); kit = '' if 'function folkKit(' in h else (D / 'folk-draw.js').read_text(encoding='utf-8')
m = m.replace('/*ART53*/{}', '{' + art + '}').replace('/*MAP53*/{}', json.dumps({k: json.load(open(D / 'art' / (k + '.json'))) for k in ('wall53', 'slip53')})).replace('/*FOLKKIT*/', kit)
assert h.count(MARK) == 1 and 'const C53 = ' not in h; h = h.replace(MARK, '\n' + m + MARK)
tag = re.findall(r'demo v[\d.]+</div>', h); assert len(tag) == 1; h = h.replace(tag[0], f'demo v{ver}</div>'); pathlib.Path(out).write_text(h, encoding='utf-8'); print('ok', out, len(h))
