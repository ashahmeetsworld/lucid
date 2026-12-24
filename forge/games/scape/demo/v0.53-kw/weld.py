#!/usr/bin/env python3
"""weld.py <live build> <out.html> <version>: Kindlewick lifted (eps 14-19). Goes on top of any build from v0.52 on; run it again on whatever is newest."""
import sys, pathlib, re, base64
src, out, ver = sys.argv[1:4]; D = pathlib.Path(__file__).parent; h = pathlib.Path(src).read_text(encoding='utf-8')
MARK = '\n// =====================================================================================================================\n// v0.19 · SOUND, FIRST PASS (s19.js)'
assert h.count(MARK) == 1
A, Z = '\n/*KK1*/\n', '\n/*KK1 END*/\n'
if A in h: h = h[:h.index(A)] + h[h.index(Z) + len(Z):]                                    # an older copy of this one comes out first
PATCH = [   # the bun seller was behind the cart and the third bun behind the great lamp: the whole trade now happens at the cart's open left corner
 ("home7('bun6', CART18[0], CART18[1] - 13, 1)", "home7('bun6', CART18[0] - 45, CART18[1] + 4, 1)"),
 ("b.x = C.x; b.y = C.y - 13; W6.delete(b); go40hero([C.x + 12, C.y + 18], 1, 50); send7('ranger', [[C.x - 4, C.y + 42]], 50, 1);", "b.x = C.x - 45; b.y = C.y + 4; W6.delete(b); go40hero([C.x - 19, C.y + 16], 2, 50); send7('ranger', [[C.x + 20, C.y + 40]], 50, 2);"),
 ("toss6('bun', [C.x, C.y - 34], [C.x - 14, C.y + 22]", "toss6('bun', [C.x - 36, C.y - 10], [C.x + 14, C.y + 24]"),
 ("toss6('bun', [C.x, C.y - 34], [hero.x, hero.y - 18], () => v17Audio('coin'))}, {at: 1.1,", "toss6('bun', [C.x - 36, C.y - 10], [hero.x, hero.y - 18], () => { v17Audio('coin'); go40hero([C.x + 6, C.y + 26], 2, 50); })}, {at: 1.1,"),
 ("send7('witch', [[C.x + 40, C.y + 44], [C.x + 38, C.y + 24]], 46, 2)}, {at: 2.1, fn: () => { Xt7.third", "send7('witch', [[C.x - 6, C.y + 46], [C.x - 17, C.y + 13]], 60, 2)}, {at: 2.1, fn: () => { Xt7.third"),
 ("away6('bun6'); pin7('witch', C.x + 38, C.y + 24, 3);", "away6('bun6'); pin7('witch', C.x - 17, C.y + 13, 2);"),
 ("g.fillStyle = `rgba(240,255,180,${(.35 + .65 * p).toFixed(2)})`; g.fillRect(x, y, 2, 2); glow(x + 1, y + 1, 15, 'rgba(200,255,130,A)', .18 + .3 * p);", "fflyK(x, y, p);"),
 ("glow(R.x, R.y - 12, 40, 'rgba(255,230,180,A)', .14 * k); g.globalAlpha = k; drawMember(R, 'dusk', 'dusk', 0);", "glow(R.x, R.y - 4, 34, 'rgba(255,214,150,A)', .2 * k); emberK(k); g.globalAlpha = k * .5; drawMember(R, 'dusk', 'dusk', 0);"),
 ("i > 4 ? 748 : 764 + Math.abs(i - 2) * 2]], 34)", "i > 4 ? 748 : 760 - Math.abs(i - 2) * 3]], 34)"),
 ("send7('ranger', [[4546, 994]], 60, 2)", "send7('ranger', [[4586, 997]], 60, 2)"),
 ("g.fillStyle = '#2a2230'; g.fillRect(x - 4 + q, y - 4, 9, 8); g.fillStyle = '#f4f0e4'; g.fillRect(x - 3 + q, y - 3, 7, 6); g.fillStyle = '#c8c0b0'; g.fillRect(x - 3 + q, y + 1, 7, 2);", "clothK(x + q, y, Xt7.wipe.t, s);"),
 ("pic6('bun', C.x + 26, C.y - 42 + 0 * Xt7.third.k);", "0;"),
 # potential round: stars in the rain pool instead of painted over the grass; the firefly comes over the water; the lamp maker's shelf gets time to answer
 ("(.1 + .16 * W_ + .3 * (q.f || 0)) * k);", "(.1 + .16 * W_ - .04 * (q.f || 0)) * k);"),
 ("glow(F6.maker7.x, F6.maker7.y - 14, 26, 'rgba(255,190,100,A)', .5);", "glow(F6.maker7.x, F6.maker7.y - 14, 26, 'rgba(255,190,100,A)', .2);"),
 ("if (X6t.stars > 0) { const sk =", "if (X6t.stars > 0) skyPoolK(X6t.stars); if (0) { const sk ="),
 ("if (X6t.ff > 0) { const k = X6t.ff, x = Math.round(SEAT16[0]", "if (X6t.ff > 0) fcomeK(X6t.ff); if (0) { const k = X6t.ff, x = Math.round(SEAT16[0]"),
 ("runCut([{at: 2, dur: 3, during: k => { X6t.ff = k; }}, {at: 2, fn: () => v17Audio('wires')}, {at: 6.6,", "runCut([{at: 1.4, dur: 6.6, during: k => { X6t.ff = k; }}, {at: 1.6, fn: () => v17Audio('wires')}, {at: 4.7, fn: () => v17Audio('drip')}, {at: 8.6,"),
 ("{at: 7.6, fn: () => toss6('lant', [m.x, m.y - 14], [hero.x, hero.y - 14], () => { Xt7.has = 0; v17Audio('coin'); })}, {at: 9, fn: () => say2([['maker7', 'Who did", "{at: 6.4, fn: () => { go6('maker7', [[452, 119], [452, 160], [398, 170]], 62, m => { m.face = -1; }); }}, {at: 9.8, fn: () => toss6('lant', [m.x - 6, m.y - 14], [hero.x + 6, hero.y - 14], () => { Xt7.has = 0; Xt7.back = 1; v17Audio('bell'); hero.dir = 0; Xt7.fl = .35; })}, {at: 10.2, dur: 2, during: k => { Xt7.fl = .35 * (1 - k); }}, {at: 16.8, fn: () => say2([['maker7', 'Who did"),
 ("if (q.f > 0) star51(f.x + 7, 70, 3, (1 - Math.abs(q.f * 2 - 1)) * .6 * k);", "0;"),
 ("{at: 11, fn: () => { hush39(); say2([['ranger', 'You can put it back up.", "{at: 12.6, fn: () => { hush39(); say2([['ranger', 'You can put it back up."),
 ("f => { f.x = -900; v17Audio('thud'); }", "f => homeK(f)"),
 ("'Right under it, they go. Then along, then home.', 'A door shuts. Then you hear them put the bolt across.',", "'Right under it, they go. Then along, then home.', '',"),
 ("if (q && n < 8) say(['Right", "if (q && n < 8 && n % 4 !== 1) say(['Right"),
 ("21 + Math.sin(anim * 4 + q[2]) * 1.5]", "21 + Math.sin(anim * 4 + q[2]) * 1.5, .62]"),
 ("if (f.pool) X6t.pools.push([f.x, f.y, f.pool]);", "if (f.pool) X6t.pools.push([f.x, f.y, f.pool, .6]);"),
 ("runCut([{at: .7, fn: () => { const r = rr7(); r.done18 = 1;", "runCut([{at: .3, dur: 2.6, during: pan6(4524, 1010)}, {at: 5.2, dur: 1.4, during: home6()}, {at: 6.8, fn: () => { const r = rr7(); r.done18 = 1;"),
 ("SPOT16 = [3902, 1546], SEAT16 = [3919, 1548];", "SPOT16 = [3931, 1503], SEAT16 = [3949, 1504];"),
 ("X6t.cover = true; X6t.darkTo = .62;", "X6t.cover = true; X6t.darkTo = .52;"),

 # eps 14 and 17: one moth goes free, he looks back down the street he lit, the flowers open ahead of him
 ("() => { X6t.full = 2; r.pile = 1; X39.busy = false; questSync(); }); }}]); };", "() => { X6t.full = 2; r.pile = 1; alive14(() => { X39.busy = false; questSync(); }); }); }}]); };"),
 ("crowdGo14(); say('Every lamp in the street. The whole town\\'s going in to the square.', 3.4); }", "crowdGo14(); X39.busy = true; road14(() => { X39.busy = false; say('Every lamp in the street. The whole town\\'s going in to the square.', 3.4); questSync(); rest6('r6-lamp'); }); return; }"),
 ("for (const [x, y, k] of HYD17) put('hyd' + k, x, y, 34, 22, 3);", "hydK(put, items_, in_);"),
 # ep 18, no room: it's night by the time they get to the lane; the door shuts on them and the lane goes out
 ("s <= 1 ? 16.6 : s <= 3 ? 17.6 : 19.6, s === 4 ? .5 : .25)", "s <= 1 ? 16.6 : s <= 3 ? 17.6 : 20.9, s === 4 ? 1.2 : .25)"),
 ("s <= 1 ? 16.6 : s <= 3 ? 17.6 : 20.9,", "s <= 1 ? 17.5 : s <= 3 ? 17.6 : 20.9,"),
 ("out6to(GAP17[0], GAP17[1] + 20, 16.4)", "out6to(GAP17[0], GAP17[1] + 20, 17.4)"), ("{x: 4720, y: 92, dir: 0, hour: 16.4}", "{x: 4720, y: 92, dir: 0, hour: 17.4}"),
 ("go6(h, [[x, y + 1]], 30, h => { away6('host6'); v17Audio('crate'); });\n        const S = V51.snf", "go6(h, [[x, y + 1]], 30, h => { away6('host6'); v17Audio('crate'); X6t.shutK = anim; LANK.forEach((p, i) => setTimeout(() => ep18On() && douse7(...p), 900 + i * 420)); });\n        const S = V51.snf"),

 ("d: () => { const x = INN18[0] - 12, y = INN18[1] - 40; g.fillStyle = '#1a1014'; g.fillRect(x, y, 26, 13); g.fillStyle = '#e8d8b0'; g.fillRect(x + 1, y + 1, 24, 11); g.fillStyle = '#7a2a22'; g.font = 'bold 8px monospace'; g.textAlign = 'center'; g.fillText('FULL', x + 13, y + 9); g.textAlign = 'left'; }", "d: signK"),
 ("if (p[2] && Math.abs(p[0] - hero.x) < 420 && Math.abs(p[1] - hero.y) < 300)", "if (p[2] && Math.abs(p[0] - cam.x - W / 2) < 420 && Math.abs(p[1] - cam.y - H / 2) < 300)"),   # lamps are drawn where the view is, not only round him
]
h = h.replace('s <= 1 ? 17.5 : s <= 3 ? 17.6 : 20.9,', 's <= 1 ? 16.6 : s <= 3 ? 17.6 : 20.9,')   # so the two steps of that patch run again cleanly
for a, b in PATCH:
    if h.count(b) == 1 and h.count(a) == 0 and b not in ('0;',): continue
    if a not in h and b == '0;': continue
    assert h.count(a) == 1, (h.count(a), a[:80]); h = h.replace(a, b)
art = ','.join('%s:"%s"' % (f.stem, base64.b64encode(f.read_bytes()).decode()) for f in sorted((D / 'art').glob('*.png')) if not f.stem.startswith(('im7_', 'im51_')))
for f in sorted((D / 'art').glob('im7_*.png')):                                         # rooms under the town, painted again by under.py
    h, k = re.subn(r'"%s": "iVBOR[^"]+"' % f.stem[4:], lambda m: '"%s": "%s"' % (f.stem[4:], base64.b64encode(f.read_bytes()).decode()), h); assert k == 1, (f.stem, k)
h, k = re.subn(r'hill51:"iVBOR[^"]+"', lambda m: 'hill51:"%s"' % base64.b64encode((D / 'art' / 'im51_hill51.png').read_bytes()).decode(), h); assert k == 1   # hill.py
h, k = re.subn(r'gap51:"iVBOR[^"]+"', lambda m: 'gap51:"%s"' % base64.b64encode((D / 'art' / 'im51_gap51.png').read_bytes()).decode(), h); assert k == 1   # gapwall.py
m = (D / 'kk1.js').read_text(encoding='utf-8'); assert m.count('/*ARTKK*/{}') == 1; m = m.replace('/*ARTKK*/{}', '{' + art + '}')
h = h.replace(MARK, A + m + Z + MARK)
tag = re.findall(r'demo v[\d.]+</div>', h); assert len(tag) == 1; h = h.replace(tag[0], f'demo v{ver}</div>'); pathlib.Path(out).write_text(h, encoding='utf-8'); print('ok', out, len(h))
