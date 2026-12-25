#!/usr/bin/env python3
"""weldV.py <in.html> <out.html>: LAG FIX V (camp, haven wall, every night scene). Stores pictures the engine used to draw square by square on every frame,
skips what is off the screen, and lights each character's cell once instead of reading its pixels back every frame. Safe to run twice."""
import sys
s = open(sys.argv[1], encoding='utf-8').read()
if 'LAG FIX V' in s: open(sys.argv[2], 'w', encoding='utf-8').write(s); print('already in'); sys.exit()
def r(a, b):
    global s; assert s.count(a) == 1, (s.count(a), a[:90]); s = s.replace(a, b)
HELP = r"""// LAG FIX V · draw it once, keep the picture. bakeV(key, fn): fn paints with plain fillRects; the first time they go to a picture of their own, afterwards the picture is drawn.
const BAKEV = new Map();
function bakeV(key, fn) { let B = BAKEV.get(key);
  if (B === undefined) { const L = [], al = g.globalAlpha, fr = g.fillRect; g.globalAlpha = 1; g.fillRect = (x, y, w, h) => { if (w > 0 && h > 0) L.push(g.fillStyle, g.globalAlpha, Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }; try { fn(); } finally { delete g.fillRect; if (g.fillRect !== fr) g.fillRect = fr; g.globalAlpha = al; }
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (let i = 0; i < L.length; i += 6) { x0 = Math.min(x0, L[i + 2]); y0 = Math.min(y0, L[i + 3]); x1 = Math.max(x1, L[i + 2] + L[i + 4]); y1 = Math.max(y1, L[i + 3] + L[i + 5]); }
    if (L.length) { const c = document.createElement('canvas'); c.width = x1 - x0; c.height = y1 - y0; const q = c.getContext('2d'); for (let i = 0; i < L.length; i += 6) { q.fillStyle = L[i]; q.globalAlpha = L[i + 1]; q.fillRect(L[i + 2] - x0, L[i + 3] - y0, L[i + 4], L[i + 5]); } B = {c, x: x0, y: y0}; } else B = null;
    if (BAKEV.size > 160) BAKEV.clear(); BAKEV.set(key, B); }
  if (B) g.drawImage(B.c, B.x, B.y); }
// one cell of a sheet, already lit for this hour and these lamps. The light is stepped finely (1/64 of the night, 1/48 of a lamp), so it looks the same and is kept.
const LITV = new WeakMap(), litV = document.createElement('canvas'), litVg = litV.getContext('2d', {willReadFrequently: true});
function litCell(q, src, sx, sy, w, h, n, warm, hx) { let M = LITV.get(src); if (!M) LITV.set(src, M = new Map()); n = Math.round(n * 64) / 64; let k = sx + ',' + sy + ',' + w + ',' + h + ',' + n, wm = null;
  if (warm) for (const l of warm) if (l[2] > .02) { const z = Math.round(Math.min(.6, l[2]) * 48) / 48; if (z > 0) { (wm = wm || []).push([l[0] < hx ? -1 : 1, 0, z]); k += (l[0] < hx ? '<' : '>') + z.toFixed(2); } }
  let c = M.get(k); if (!c) { if (litV.width !== w || litV.height !== h) { litV.width = w; litV.height = h; } litVg.clearRect(0, 0, w, h); litVg.imageSmoothingEnabled = false; litVg.drawImage(src, sx, sy, w, h, 0, 0, w, h); rampSprite(litVg, w, h, n, wm, 0);
    c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(litV, 0, 0); if (M.size > 500) M.clear(); M.set(k, c); }
  q.drawImage(c, 0, 0); return c; }
"""
r("// a sprite on its own small canvas: night ramp per pixel (warm on the side facing a lamp), then a 1px dark outline\n", HELP + "// a sprite on its own small canvas: night ramp per pixel (warm on the side facing a lamp), then a 1px dark outline\n")
# characters lit at night
r("hg.drawImage(sheets.day, col * 16, hero.dir * 28, 16, 28, 0, 0, 16, 28); rampSprite(hg, 16, 28, hvN, warm, hx);", "litCell(hg, sheets.day, col * 16, hero.dir * 28, 16, 28, hvN, warm, hx);")
r("cg.drawImage(SH.day, P.f * fw, hero.dir * fh, fw, fh, 0, 0, fw, fh); rampSprite(cg, fw, fh, hvN, warm, hx);", "litCell(cg, SH.day, P.f * fw, hero.dir * fh, fw, fh, hvN, warm, hx);")
r("  tcg.globalAlpha = 1; tcg.drawImage(imgs.day || imgs[a], sx, sy, w, h, 0, 0, w, h);       // the day cell through the night ramp, outlined\n  rampSprite(tcg, w, h, hvN, null, 0); g.drawImage(tcv, dx, dy);", "  g.drawImage(litCell(tcg, imgs.day || imgs[a], sx, sy, w, h, hvN, null, 0), dx, dy);       // the day cell through the night ramp, outlined")
r("mcg.drawImage(I.day, col * S_.w, p.dir * S_.h, S_.w, S_.h, 0, 0, S_.w, S_.h); rampSprite(mcg, S_.w, S_.h, Math.min(1, n * 1.05), n18Warmth(x, y, n), x);", "litCell(mcg, I.day, col * S_.w, p.dir * S_.h, S_.w, S_.h, Math.min(1, n * 1.05), n18Warmth(x, y, n), x);")
# the end of the hill's wall: 1,869 squares a frame, on the screen or not
r("d: () => endWall37(n)}", "d: () => { const n_ = Math.round(n * 50) / 50; bakeV('endw' + n_, () => endWall37(n_)); }}")
# the dead wires: only the part on the screen
r("for (let k = 0; k <= N; k++) { const u = k / N; g.fillStyle = n > .5 ? 'rgba(150,150,190,.55)' : 'rgba(58,52,70,.8)'; g.fillRect(", "g.fillStyle = n > .5 ? 'rgba(150,150,190,.55)' : 'rgba(58,52,70,.8)'; for (let k = 0; k <= N; k++) { const u = k / N, X_ = ax + (bx - ax) * u, Y_ = ay + (by - ay) * u; if (X_ < cx - 2 || X_ > cx + W + 2 || Y_ < cy - 24 || Y_ > cy + H + 24) continue; g.fillRect(")
# lamp glow in the haven's street: a kept disc, and only where it can be seen
r("  for (const [k, a2] of [[1, al * .55], [.62, al]]) { const RX = rx * k, RY = Math.max(1, Math.round(ry * k)); g.fillStyle = `rgba(${rgb},${a2.toFixed(3)})`;\n    for (let j = -RY; j <= RY; j++) { const hw = Math.round(RX * Math.sqrt(Math.max(0, 1 - (j / (RY + .5)) ** 2))); if (hw > 0) g.fillRect(Math.round(x) - hw, Math.round(y) + j, hw * 2 + 1, 1); } }",
  "  const ga = g.globalAlpha, X = Math.round(x), Y = Math.round(y);\n  for (const [k, a2] of [[1, al * .55], [.62, al]]) { const RX = rx * k, RY = Math.max(1, Math.round(ry * k)), key = RX.toFixed(2) + ',' + RY + ',' + rgb; let c = DISCV.get(key);\n    if (!c) { const m = Math.max(1, Math.round(RX)); c = document.createElement('canvas'); c.width = m * 2 + 1; c.height = RY * 2 + 1; c.mx = m; const q = c.getContext('2d'); q.fillStyle = `rgb(${rgb})`; for (let j = -RY; j <= RY; j++) { const hw = Math.round(RX * Math.sqrt(Math.max(0, 1 - (j / (RY + .5)) ** 2))); if (hw > 0) q.fillRect(m - hw, RY + j, hw * 2 + 1, 1); } if (DISCV.size > 200) DISCV.clear(); DISCV.set(key, c); }\n    g.globalAlpha = ga * Math.min(1, a2); g.drawImage(c, X - c.mx, Y - RY); }\n  g.globalAlpha = ga;")
s = s.replace("const BAKEV = new Map();", "const BAKEV = new Map(), DISCV = new Map();")
r("HV.emit.forEach(([x, y], i) => { const fk", "HV.emit.forEach(([x, y], i) => { if (x < cx - 8 || x > cx + W + 8 || y < cy - 8 || y > cy + H + 8) return; const fk")
# the little lamp in his hand; the stones at the foot of the gap
r("function lamp1Px(P, x, y, lit) { const C = LAMP1_C[lit > .5 ? 'night' : 'day']; for (", "const LAMPV = new Map();\nfunction lamp1Px(P, x, y, lit) { const nk = lit > .5 ? 'night' : 'day', C = LAMP1_C[nk]; let L = LAMPV.get(P); if (!L) LAMPV.set(P, L = {}); if (!L[nk]) { const c0 = L[nk] = document.createElement('canvas'); c0.width = Math.max(...P.map(r => r.length)); c0.height = P.length; const q = c0.getContext('2d'); for (let j = 0; j < P.length; j++) for (let i = 0; i < P[j].length; i++) { const c = P[j][i]; if (c !== '.') { q.fillStyle = C[c]; q.fillRect(i, j, 1, 1); } } } g.drawImage(L[nk], x, y); return; for (")
r("d: () => { for (const q of RUB51) if (q.k > .22) stone51(", "d: () => bakeV('rub' + Math.round(n * 12), () => { for (const q of RUB51) if (q.k > .22) stone51(")
r("q.k > .8 ? 8 : 6, q.k > .5 ? 5 : 4, n, q.k); }}); }; }", "q.k > .8 ? 8 : 6, q.k > .5 ? 5 : 4, n, q.k); })}); }; }")
# point in a footprint: the same sum without making four little arrays per edge (2.3 of the dam's 5 ms)
r("function inPoly(x, y, p) { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [xi, yi] = p[i], [xj, yj] = p[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; }",
  "function inPoly(x, y, p) { let c = false; for (let i = 0, n = p.length, j = n - 1; i < n; j = i++) { const yi = p[i][1], yj = p[j][1]; if ((yi > y) !== (yj > y)) { const xi = p[i][0]; if (x < (p[j][0] - xi) * (y - yi) / (yj - yi) + xi) c = !c; } } return c; }")
# the little hand-drawn sprites: kept once painted, per palette, side and hour
r("  const w = rows[0].length, h = rows.length; chg.clearRect(0, 0, 48, 40);\n", "  const w = rows[0].length, h = rows.length, n = Math.round(chNight() * 64) / 64; let M = PIXV.get(rows); if (!M) PIXV.set(rows, M = new Map()); let key = (flip ? 'f' : '') + n; for (const c in pal) key += c + pal[c]; let K = M.get(key); if (!K) { chg.clearRect(0, 0, 48, 40);\n")
r("const n = chNight(); if (n > .02) { chg.globalCompositeOperation = 'source-atop'; chg.fillStyle = `rgba(26,30,72,${(n * .58).toFixed(3)})`; chg.fillRect(0, 0, w, h); chg.globalCompositeOperation = 'source-over'; }\n",
  "if (n > .02) { chg.globalCompositeOperation = 'source-atop'; chg.fillStyle = `rgba(26,30,72,${(n * .58).toFixed(3)})`; chg.fillRect(0, 0, w, h); chg.globalCompositeOperation = 'source-over'; }\n  K = document.createElement('canvas'); K.width = Math.min(48, w); K.height = Math.min(40, h); K.getContext('2d').drawImage(CH_TMP, 0, 0); if (M.size > 80) M.clear(); M.set(key, K); }\n")
r("  g.drawImage(CH_TMP, 0, 0, w, h, Math.round(x - dw / 2), Math.round(y - dh + 1), dw, dh);\n", "  g.drawImage(K, 0, 0, w, h, Math.round(x - dw / 2), Math.round(y - dh + 1), dw, dh);\n")
r("function pixBlit(rows, pal,", "const PIXV = new WeakMap();\nfunction pixBlit(rows, pal,")
open(sys.argv[2], 'w', encoding='utf-8').write(s); print('LAG FIX V in', len(s))
