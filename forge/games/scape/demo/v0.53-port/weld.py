#!/usr/bin/env python3
"""weld.py <live build> <out.html> <version>: the port and the crossing, pass 2 (kp8.js + art/*.png). Goes on top of any build from v0.52 on."""
import sys, pathlib, re, base64
src, out, ver = sys.argv[1:4]; D = pathlib.Path(__file__).parent; h = pathlib.Path(src).read_text(encoding='utf-8')
MARK = '\n// =====================================================================================================================\n// v0.19 · SOUND, FIRST PASS (s19.js)'
art = ','.join('%s:"%s"' % (f.stem, base64.b64encode(f.read_bytes()).decode()) for f in sorted((D / 'art').glob('*.png')))
m = (D / 'kp8.js').read_text(encoding='utf-8'); assert m.count('/*ARTP8*/{}') == 1; m = m.replace('/*ARTP8*/{}', '{' + art + '}')
def swap(a, b):
    global h
    assert h.count(a) == 1, (a[:90], h.count(a)); h = h.replace(a, b)
# the little one gets up from the table to take the gap (he used to start out on the water)
swap("at6('kid8', 5262, 3590, 1); }}", "at6('kid8', 5272, 3648, 1); }}")
swap("go6('kid8', [[5280, 3600], [5297, 3611]], 44,", "go6('kid8', [[5286, 3643], [5297, 3611]], 44,")
# the string of lights that came down across the supper table
swap('span(XPOST47[0][0] - 12, XPOST47[0][1] - 47, 5236, 3700 - 20, 6, 2); }', 'if (!(has8() && s20_() >= 4)) span(XPOST47[0][0] - 12, XPOST47[0][1] - 47, 5236, 3700 - 20, 6, 2); }')
# the crossing: three kinds of each rock; sails that let the lamps glow through without going to glass; the leaflet's shapes at their own size
swap("pic8('rock8' + q.n, x", "pic8('rock8' + q.n + (q.v || ''), x"); swap("(on ? .38 : 1)", "(on ? .8 : 1)"); swap("const s = 1.1 - .35 * Q.sh, put", "const s = 1, put"); swap("g.globalAlpha = .82 * Q.sh;", "g.globalAlpha = .8 * Q.sh;")
swap("[-40, 214]], who: null}", "[-54, 212]], who: null}"); swap("X - 6 - Math.abs(i - 20) * 3 + (i % 3)", "X + 3 - Math.abs(i - 20) * 2 + (i % 3)")
assert h.count(MARK) == 1 and 'kp8.js' not in h; h = h.replace(MARK, '\n' + m + MARK)
tag = re.findall(r'demo v[\d.]+</div>', h); assert len(tag) == 1; h = h.replace(tag[0], f'demo v{ver}</div>'); pathlib.Path(out).write_text(h, encoding='utf-8'); print('ok', out, len(h))
