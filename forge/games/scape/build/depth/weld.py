#!/usr/bin/env python3
"""weld.py <build.html> <out.html> pond|port|cliff [more...]: lays depth-kit modules on top of any build from v0.52 on (before the sound block).
Run it once per module per build; it refuses a build that already carries the module. Never touches the version tag."""
import sys, pathlib, base64
D = pathlib.Path(__file__).parent; MARK = '\n// =====================================================================================================================\n// v0.19 · SOUND, FIRST PASS (s19.js)'
h = pathlib.Path(sys.argv[1]).read_text(encoding='utf-8'); assert h.count(MARK) == 1
for m in sys.argv[3:]:
    if m == 'cliff':                                                          # the finished ground sheet takes the old one's place; cliff.js makes its ledges solid
        b64 = lambda p: base64.b64encode(p.read_bytes()).decode(); old = b64(D.parents[1] / 'demo/v0.40-src/art/sheet40.png'); assert h.count(old) == 1, 'this build no longer carries sheet40.png: run cliff.py on its own sheet'
        h = h.replace(old, b64(D / 'sheet53.png'))
    s = (D / f'{m}.js').read_text(encoding='utf-8'); head = s.split('\n', 1)[0]; assert head not in h, m + ' is already in this build'
    if m == 'pond': assert s.count('/*POND53*/') == 1; s = s.replace('/*POND53*/', base64.b64encode((D / 'pond53.png').read_bytes()).decode())
    h = h.replace(MARK, '\n' + s + MARK)
pathlib.Path(sys.argv[2]).write_text(h, encoding='utf-8'); print('ok', sys.argv[2], len(h))
