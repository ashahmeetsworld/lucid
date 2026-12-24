#!/usr/bin/env python3
"""weld.py <v0.42 build> <out.html> <version> <art dir>: add round 8 (kr8a..kr8e.js) on top of the live build, with its pictures (made by art/*.py)."""
import sys, pathlib, re, json, base64
src, out, ver, art = sys.argv[1:5]; D = pathlib.Path(__file__).parent; art = pathlib.Path(art)
h = pathlib.Path(src).read_text(encoding='utf-8'); m = ''.join(p.read_text(encoding='utf-8') for p in sorted(D.glob('kr8?.js')))
names = ['cove8', 'cove8n', 'first8', 'back8', 'land8', 'back8f', 'wide8', 'ship80', 'ship81', 'ship82', 'paper80', 'paper81', 'paper82', 'marks8', 'leaf8', 'crate8', 'palm80', 'palm81', 'soup8', 'rock80', 'rock81', 'rock82', 'rock83']
b = {n: base64.b64encode((art / f'{n}.png').read_bytes()).decode() for n in names}
assert m.count('/*ART8*/{}') == 1 and m.count('/*COVE8*/{}') == 1; m = m.replace('/*ART8*/{}', json.dumps(b)).replace('/*COVE8*/{}', (art / 'cove8.json').read_text())
def swap(a, b):
    global h
    assert h.count(a) == 1, (a[:90], h.count(a)); h = h.replace(a, b)
swap("hollow7: 'the hollow, under Kindlewick'", "hollow7: 'the hollow, under Kindlewick', sea8: 'on the boat, at night'")
swap("P(e.out ? 'coil' : 'coilkid',", "P(e.out || has8() ? 'coil' : 'coilkid',")   # nobody's hiding in the rope any more
# speed: after dark every villager was relit pixel by pixel, every frame (15 frames a second at the pier with twenty of them). Keep each relit picture instead.
swap("fcg18.clearRect(0, 0, F.w + 2, F.h + 2); fcg18.save(); if (f.face < 0)", "const W18 = n18Warmth(x, y, n), K18 = [f.sheet2 ? 1 : 0, f.row, f.f, f.face < 0 ? 1 : 0, Math.round(n * 20), ...(W18 || []).filter(l => l[2] > .02).map(l => (l[0] < x ? 'l' : 'r') + Math.round(l[2] * 10)).sort()].join(), H18 = LIT18.get(K18); if (H18) { g.drawImage(H18, x - (f.face < 0 ? F.w - F.ox : F.ox) - 1, y + hop - F.oy - 1); return; }\n    fcg18.clearRect(0, 0, F.w + 2, F.h + 2); fcg18.save(); if (f.face < 0)")
swap("rampSprite(fcg18, F.w + 2, F.h + 2, Math.min(1, n * 1.05), n18Warmth(x, y, n), x);", "rampSprite(fcg18, F.w + 2, F.h + 2, Math.min(1, n * 1.05), W18, x); { const c = document.createElement('canvas'); c.width = F.w + 2; c.height = F.h + 2; c.getContext('2d').drawImage(fcv18, 0, 0); if (LIT18.size > 700) LIT18.clear(); LIT18.set(K18, c); }")
swap("const rampCache = {};", "const rampCache = {}, LIT18 = new Map();")
# speed: the ship's warm night look was a live filter on every sail, every frame. Filter each picture once per step of the light and keep it.
swap("g.save(); if (n > .05) g.filter = `brightness(${(1 - .3 * n).toFixed(2)}) saturate(${(1 - .08 * n).toFixed(2)})`;\n  g.drawImage(S.cv, Math.round(x - S.ax), Math.round(y - S.ay)); g.restore(); };", "const q = Math.round(n * 24) / 24; let C = S.cv; if (q > .05) { C = S.warm8 && S.wq8 === q ? S.warm8 : null; if (!C) { C = document.createElement('canvas'); C.width = S.cv.width; C.height = S.cv.height; const cg = C.getContext('2d'); cg.filter = `brightness(${(1 - .3 * q).toFixed(2)}) saturate(${(1 - .08 * q).toFixed(2)})`; cg.drawImage(S.cv, 0, 0); S.warm8 = C; S.wq8 = q; } }\n  g.drawImage(C, Math.round(x - S.ax), Math.round(y - S.ay)); };")
swap("const spr47d = nt24(function (name, x, y, sy0, sy1) { const S = ART47[name]; if (!S) return; x = Math.round(x - S.ax); y = Math.round(y - S.ay);\n  if (sy0 == null) g.drawImage(S.cv, x, y); else g.drawImage(S.cv, 0,", "const spr47d = (function (name, x, y, sy0, sy1) { const S = ART47[name]; if (!S) return; x = Math.round(x - S.ax); y = Math.round(y - S.ay);\n  const q = Math.round(chNight() * 24) / 24; let C = S.cv; if (q > .05) { C = S.cool8 && S.cq8 === q ? S.cool8 : null; if (!C) { C = document.createElement('canvas'); C.width = S.cv.width; C.height = S.cv.height; const cg = C.getContext('2d'); cg.filter = `brightness(${(1 - .52 * q).toFixed(2)}) saturate(${(1 - .5 * q).toFixed(2)}) hue-rotate(${Math.round(18 * q)}deg)`; cg.drawImage(S.cv, 0, 0); S.cool8 = C; S.cq8 = q; } }\n  if (sy0 == null) g.drawImage(C, x, y); else g.drawImage(C, 0,")
swap("glow(x, y, r, 'rgba(240,56,32,A)', a * k);", "glow(x, y, r, 'rgba(240,56,32,A)', a * k * (has8() ? .6 : 1));")
MARK = '\n// =====================================================================================================================\n// v0.19 · SOUND, FIRST PASS (s19.js)'
assert h.count(MARK) == 1 and 'kr8a.js' not in h; h = h.replace(MARK, '\n' + m + MARK)
tag = re.findall(r'demo v[\d.]+</div>', h); assert len(tag) == 1, tag; h = h.replace(tag[0], f'demo v{ver}</div>')
pathlib.Path(out).write_text(h, encoding='utf-8'); print('ok', out, len(h))
