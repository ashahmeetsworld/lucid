#!/usr/bin/env python3
"""weld_dungeons.py <newest live build> <out.html> <version> [mine=mine.html] [shrine=shrine.html] ["old text=>new text" ...]
Puts a new mine and / or shrine page into any build from v0.52 on, for Dungeon Mode AND the story (both read the same page), and leaves the rest alone.
mine.html = dungeon/d2-hearing/keys/build_mine.py · shrine.html = dungeon/d3-smell/keys/build_shrine.py. The swaps are for the Dungeon Mode list."""
import sys, re, base64, pathlib
src, out, ver = sys.argv[1:4]; h = pathlib.Path(src).read_text(encoding='utf-8')
for a in sys.argv[4:]:
    if a.startswith(('mine=', 'shrine=')):
        k, f = a.split('=', 1); b = base64.b64encode(pathlib.Path(f).read_bytes()).decode(); h, n = re.subn(r'(id="%s">)[^<]*(<)' % {'mine': 'heaSrc', 'shrine': 'smlSrc'}[k], lambda q: q.group(1) + b + q.group(2), h); assert n == 1
    else: x, y = a.split('=>'); assert h.count(x) == 1, (x, h.count(x)); h = h.replace(x, y)
t = re.findall(r'demo v[\d.]+</div>', h); assert len(t) == 1; h = h.replace(t[0], f'demo v{ver}</div>'); pathlib.Path(out).write_text(h, encoding='utf-8'); print('ok', out, len(h))
