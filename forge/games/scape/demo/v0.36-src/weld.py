#!/usr/bin/env python3
"""weld.py <live.html> <out.html> <version>: add kr1.js on top of the live build, bump the tagline. Nothing else changes."""
import sys, pathlib, re
src, out, ver = sys.argv[1:4]
h = pathlib.Path(src).read_text(encoding='utf-8'); m = (pathlib.Path(__file__).parent / 'kr1.js').read_text(encoding='utf-8')
MARK = '\n// =====================================================================================================================\n// v0.19 · SOUND, FIRST PASS (s19.js)'
assert h.count(MARK) == 1, h.count(MARK); assert 'kr1.js' not in h
h = h.replace(MARK, '\n' + m + MARK)
tag = re.findall(r'demo v[\d.]+</div>', h); assert len(tag) == 1, tag
h = h.replace(tag[0], f'demo v{ver}</div>')
pathlib.Path(out).write_text(h, encoding='utf-8'); print('ok', out, len(h))
