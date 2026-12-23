# Adds Hearing to Dungeon Mode's list on top of the live build. Nothing else in the build is touched (checked below).
# python3 weld-hearing.py <live index.html> <OUT-hearing.html> <out.html> <label> <old ver> <new ver>
import base64, sys
live, hea, out, label, v0, v1 = sys.argv[1:7]; s = open(live, encoding='utf-8').read(); b = base64.b64encode(open(hea, 'rb').read()).decode()
tag = '<script type="text/plain" id="smlSrc">'; assert s.count(tag) == 1 and 'heaSrc' not in s
s2 = s.replace(tag, f'<script type="text/plain" id="heaSrc">{b}</script>\n' + tag, 1)
i = s2.index("'smlSrc']];"); s2 = s2[:i] + f"'smlSrc'], [{label!r}, 'heaSrc']];" + s2[i + len("'smlSrc']];"):]
assert s2.count(f'demo v{v0}</div>') == 1; s2 = s2.replace(f'demo v{v0}</div>', f'demo v{v1}</div>')
undo = s2.replace(f'<script type="text/plain" id="heaSrc">{b}</script>\n', '').replace(f", [{label!r}, 'heaSrc']", '').replace(f'demo v{v1}</div>', f'demo v{v0}</div>'); assert undo == s   # the old build is still in there, byte for byte
open(out, 'w', encoding='utf-8').write(s2); print('ok', len(s), '->', len(s2))
