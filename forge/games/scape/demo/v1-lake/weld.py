#!/usr/bin/env python3
"""weld.py <live build> <out.html> <version>: the way from the mine to Kindlewick. Goes on top of any build from v0.99.26 on. Run mkdeco.py and lake.py first if the land changes."""
import sys, pathlib, re, base64, json
src, out, ver = sys.argv[1:4]; D = pathlib.Path(__file__).parent; h = pathlib.Path(src).read_text(encoding='utf-8')
MARK = '\n// =====================================================================================================================\n// v0.19 · SOUND, FIRST PASS (s19.js)'; assert h.count(MARK) == 1
A, Z = '\n/*KL1*/\n', '\n/*KL1 END*/\n'
if A in h: h = h[:h.index(A)] + h[h.index(Z) + len(Z):]
J = json.load(open(D / 'lake.json')); js = (D / 'kl1.js').read_text(encoding='utf-8') + (D / 'kl2.js').read_text(encoding='utf-8') + (D / 'fly17.js').read_text(encoding='utf-8')
for k, v in {'__MOUTH__': json.dumps(J['mouth']), '__GW__': str(J['gw']), '__GH__': str(J['gh']), '__GRID__': J['grid'], '__CLOUDS__': base64.b64encode((D / 'clouds.png').read_bytes()).decode(), '__TALL__': json.dumps(J['tall'], separators=(',', ':')), '__DECO__': (D / 'deco.json').read_text(), '__PNG__': base64.b64encode((D / 'lake.png').read_bytes()).decode()}.items(): js = js.replace(k, v)
h = h.replace(MARK, A + js + Z + MARK)
for a, b in [("hero.x > 3700 && hero.x < 5420 && hero.y > -60 && hero.y < 1800;", "(hero.x > 3700 && hero.x < 5420 && hero.y > -60 && hero.y < 1800 || typeof lkSee === 'function' && lkSee());"),
             ("vw(items_, a, b, t, n); if (!town6()) return; const top", "vw(items_, a, b, t, n); if (!town6() && !(typeof lkSee === 'function' && lkSee() && cam.x + W > 4060)) return; const top"),
             ("if (scene !== 'wild' || !inCity(hero.x, hero.y) && Math.hypot(hero.x - 4460, hero.y - 1640) > 400) return;\n    const near = (x, y, r) => Math.abs(x - hero.x) < r && Math.abs(y - hero.y) < r * .75;",
              "const at = typeof lkSee === 'function' && lkSee() && X38.pan ? X38.pan : [hero.x, hero.y]; if (scene !== 'wild' || !inCity(at[0], at[1]) && Math.hypot(at[0] - 4460, at[1] - 1640) > 400) return;\n    const lkm = at[0] === hero.x ? 1 : 1.7, near = (x, y, r) => Math.abs(x - at[0]) < r * lkm && Math.abs(y - at[1]) < r * .75 * lkm;"),
             ("else if (ep14On()) hr6(dt, 19.2);", "else if (ep14On()) hr6(dt, typeof lkHour === 'function' ? lkHour() : 19.2);"),
             ("need = best ? bd : 0; if (best) return best; }", "need = best ? bd : 0; if (best) return best; if (!sv && typeof lkWant === 'function') { const q = lkWant(); if (q) { need = 999; return q; } } }")]:
    if b not in h: assert h.count(a) == 1, a; h = h.replace(a, b)
# ---- Kindlewick's leftovers: the dome from our angle, street strings above heads, the house at the foot of the square cut away instead of smeared
H51 = base64.b64encode((D / 'hill51.png').read_bytes()).decode(); h, k = re.subn(r'hill51:"[A-Za-z0-9+/=]+"', lambda m: f'hill51:"{H51}"', h); assert k == 1, k
for a, b in [("fair = !!K25().fair25, top = y - 30,", "fair = !!K25().fair25, tall = y > 860 && y < 1510 && x0 > 4240 && x1 < 4580 ? 43 : 30, top = y - tall,"),
             ("g.fillRect(px, top, 2, 30); g.fillStyle = dk('#6a6a78'); g.fillRect(px, top, 1, 29);", "g.fillRect(px, top, 2, tall); g.fillStyle = dk('#6a6a78'); g.fillRect(px, top, 1, tall - 1);"),
             ("hw: (s[2] - s[0]) / 2, hh: 32, d: () => str25Draw(s)", "hw: (s[2] - s[0]) / 2, hh: 46, d: () => str25Draw(s)"),
             ("? .2 : 1; X6t.hf =", "? 0 : 1; X6t.hf ="),
             ("d0(); g.globalAlpha = 1 - al; g.drawImage(c, Math.round(bh.x - 48 - cam.x) + Math.round(cam.x), Math.round(bh.y - 104 - cam.y) + Math.round(cam.y)); g.globalAlpha = 1; };",
              "d0(); const X0 = Math.round(bh.x - 48 - cam.x) + Math.round(cam.x), Y0 = Math.round(bh.y - 104 - cam.y) + Math.round(cam.y), CT = 78; g.globalAlpha = 1 - al; g.drawImage(c, 0, 0, 100, CT, X0, Y0, 100, CT); const nn = chNight(), dk = q => nn > .2 ? nDim25(q, nn) : q; g.fillStyle = dk('#d8c8a8'); g.fillRect(X0 + 11, Y0 + CT, 75, 1); g.fillStyle = dk('#8a7660'); g.fillRect(X0 + 11, Y0 + CT + 1, 75, 2); g.fillStyle = dk('#2a2030'); g.fillRect(X0 + 11, Y0 + CT + 3, 75, 1); g.globalAlpha = 1; };")]:
    if b not in h: assert h.count(a) == 1, (h.count(a), a[:80]); h = h.replace(a, b)
tag = re.findall(r'demo v[\d.]+</div>', h)
if len(tag) == 1: h = h.replace(tag[0], f'demo v{ver}</div>')
else: print('no version tag found:', len(tag))
pathlib.Path(out).write_text(h, encoding='utf-8'); print('ok', out, len(h))
