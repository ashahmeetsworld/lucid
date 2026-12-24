#!/usr/bin/env python3
"""weld.py <v0.50 build> <out.html> <version>: pass 2, the valley (eps 4-5) and the first haven on top of v0.50."""
import sys, pathlib, re, base64
src, out, ver = sys.argv[1:4]; D = pathlib.Path(__file__).parent; h = pathlib.Path(src).read_text(encoding='utf-8')
def swap(a, b):
    global h
    assert h.count(a) == 1, (a[:90], h.count(a)); h = h.replace(a, b)
MARK = '\n// =====================================================================================================================\n// v0.19 · SOUND, FIRST PASS (s19.js)'
m = (D / 'kp2.js').read_text(encoding='utf-8'); assert h.count(MARK) == 1 and 'kp2.js' not in h; h = h.replace(MARK, '\n' + m + MARK)
# the recordings: new one-shots, the haven's music on its own lane and hill, and the camp fire under the roots can be heard
swap("  return {hold: (on, fin) => {", "  return {one, load, hold: (on, fin) => {")
swap("    return null;                                                      // the outlands: world sounds only", "    if (typeof ward51 === 'function' && ward51()) return 'music/haven';   // v0.51: the same town, outside its square\n    return null;                                                      // the outlands: world sounds only")
swap("      if (s === 'wild' && typeof CAMP17 === 'object' && CAMP17.on) return [CAMP17.x, CAMP17.y];", "      if (s === 'wild' && typeof CAMP17 === 'object' && CAMP17.on) return [CAMP17.x, CAMP17.y];\n      if (s === 'wild' && typeof campOn37 === 'function' && campOn37()) return [CAMP37.x, CAMP37.y];")
swap('"Crickets Ambient Noise – loopable" by Wolfgang_ (CC0)', '"Crickets Ambient Noise – loopable" by Wolfgang_ (CC0) · Birds by sgo.75, Dekpi and D4XX, hammer by aidansamuel, drain by nigelcoop, stones by iwanPlays, crust by Luisa_Sanchez (all CC0)')
tags = ''.join(f'<script type="text/plain" id="snd:sfx/{p.stem}">{base64.b64encode(p.read_bytes()).decode()}</script>\n' for p in sorted((D / 'snd').glob('*.mp3')))
a = '<script type="text/plain" id="snd:amb/creek-loop">'; swap(a, tags + a)
tag = re.findall(r'demo v[\d.]+</div>', h); assert len(tag) == 1; h = h.replace(tag[0], f'demo v{ver}</div>'); pathlib.Path(out).write_text(h, encoding='utf-8'); print('ok', out, len(h))
