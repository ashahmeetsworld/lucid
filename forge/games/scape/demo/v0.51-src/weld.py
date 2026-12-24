#!/usr/bin/env python3
"""weld.py <live build> <out.html> <version> [mine.html]: every close-up, first-person shot and full-screen picture in Act 1 played in the game's own
view instead. Goes on top of any build from v0.50 on. mine.html = dungeon/d2-hearing/keys/build_mine.py (the Ranger's moment)."""
import sys, pathlib, re, json, base64
src, out, ver = sys.argv[1:4]; D = pathlib.Path(__file__).parent; h = pathlib.Path(src).read_text(encoding='utf-8')
MARK = '\n// =====================================================================================================================\n// v0.19 · SOUND, FIRST PASS (s19.js)'
art = ','.join('%s:"%s"' % (f.stem, base64.b64encode(f.read_bytes()).decode()) for f in sorted((D / 'art').glob('*.png')))
m = (D / 'kv1.js').read_text(encoding='utf-8'); assert m.count('/*ART51*/{}') == 1; m = re.sub(r'\nwindow\.__kv1 = .*', '', m).replace('/*ART51*/{}', '{' + art + '}')
assert h.count(MARK) == 1 and 'kv1.js' not in h; h = h.replace(MARK, '\n' + m + MARK)
if len(sys.argv) > 4: h, n = re.subn(r'(id="heaSrc">)[^<]*(<)', lambda q: q.group(1) + base64.b64encode(pathlib.Path(sys.argv[4]).read_bytes()).decode() + q.group(2), h); assert n == 1
# the pictures nothing draws any more
def drop(name, keys):
    global h
    q = re.search(r'const %s = \{\}; for \(const \[k, v\] of Object.entries\((\{.*?\})\)' % name, h); d = json.loads(q.group(1)); assert all(k in d for k in keys), name
    h = h[:q.start(1)] + json.dumps({k: v for k, v in d.items() if k not in keys}) + h[q.end(1):]
drop('IM8', ['first8', 'back8', 'land8', 'back8f', 'wide8', 'ship80', 'ship81', 'ship82', 'paper80', 'paper81', 'paper82', 'marks8', 'leaf8', 'crate8', 'palm80', 'palm81', 'soup8'])
tag = re.findall(r'demo v[\d.]+</div>', h); assert len(tag) == 1; h = h.replace(tag[0], f'demo v{ver}</div>'); pathlib.Path(out).write_text(h, encoding='utf-8'); print('ok', out, len(h))
