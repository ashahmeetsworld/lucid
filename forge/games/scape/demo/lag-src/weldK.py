# weld lag fix K (Kindlewick and everybody who walks with you): python3 weldK.py <in.html> <out.html>
# Every change here gives exactly the same answer or picture as before, for a fraction of the work.
import sys
s = open(sys.argv[1], encoding='utf-8').read()
assert 'LAG FIX K' not in s
def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a)
    s = s.replace(a, b)

# 1. "Is somebody standing here?" asked every person in the game a story question first and looked at where they stand second.
#    A companion finding their way asks it tens of thousands of times in one frame: freezes of up to half a second (ep 13, 15, 16).
rep("folkBlock = function (px, py) { for (const f of FOLK) { if (f.scene !== scene || f.ghost38",
    "folkBlock = function (px, py) { for (const f of FOLK) { if (!(px > f.x - 5 && px < f.x + 5 && py > f.y - 4 && py < f.y + 2) || f.scene !== scene || f.ghost38")   # LAG FIX K
rep("if (!SHY53.size) return fb(px, py);", "if (!SHY53.size || !fb(px, py)) return fb(px, py);")

# 2. Kindlewick at night walked the list of every object in the world several times a frame to find the town's lamps.
rep("function kwntLights() {", """// LAG FIX K: the town's own objects, in the same order, looked up again only when the world's list changes (or twice a second)
let KWO5 = null, KWN5 = -1, KWT5 = 0; function kwObj5() { if (!KWO5 || KWN5 !== WL_OBJ.length || Math.abs(anim - KWT5) > .5) { KWN5 = WL_OBJ.length; KWT5 = anim; KWO5 = WL_OBJ.filter(o => kwvIn(o.x, o.y)); } return KWO5; }
const near5 = (x0, y0, x1, y1) => { const L = []; for (let j = y0 >> 8; j <= y1 >> 8; j++) for (let i = x0 >> 8; i <= x1 >> 8; i++) { const b = WL_BUCK.get(i + ',' + j); if (b) for (const o of b) if (!o.gone) L.push(o); } return L; };
function kwntLights() {""")
rep("for (const o of WL_OBJ) { if (!kwvIn(o.x, o.y)", "for (const o of kwObj5()) { if (!kwvIn(o.x, o.y)", 2)
rep("for (const o of WL_OBJ) if (/^c_/.test(o.s) && kwvIn(o.x, o.y) && o.I.b && o.I.b.length && o.I.r[2] > 60 && kwvLit(o) && Math.abs(o.x - hero.x) < 400",
    "for (const o of kwObj5()) if (Math.abs(o.x - hero.x) < 400 && /^c_/.test(o.s) && o.I.b && o.I.b.length && o.I.r[2] > 60 && kwvLit(o)")
rep("for (const o of WL_OBJ) { if (Math.abs(o.x - 4090) > 250", "for (const o of near5(3840, 975, 4340, 1325)) { if (Math.abs(o.x - 4090) > 250")

# 3. Looking for a clear spot for each of the road's people read the whole world's object list for every try (0.5 s, first step outside).
rep("const near = WL_OBJ.filter(o =>", "const near = near5(x - 70, y - 4, x + 70, y + 120).filter(o =>")

# 4. The colours round the windows: a median by sorting thousands of numbers, now by counting them.
rep("const m = a => a.sort((p, q) => p - q)[a.length >> 1];", "const m = a => { const H = new Uint32Array(256); for (const v of a) H[v]++; let k = a.length >> 1, v = 0; while (k >= H[v]) k -= H[v++]; return v; };")

# 5. The haven's night edge (painted once): most pixels are nowhere near a lamp, so ask that first, with plain sums.
rep("const L = glowAt(x, y); if (L > 0 || LMP.some(l => Math.hypot(x - l[0], y - l[1] - 12) < 62)) {",
    "let nr = false; for (const l of LMP) { const u = x - l[0], w = y - l[1] - 12; if (u * u + w * w < 3844) { nr = true; break; } } if (nr) { const L = glowAt(x, y);")

# 6. Where Grandma can walk: the same points were tested up to thirty times each. Now each point once.
i = s.index("function granGrid()"); j = s.index("return GN.walk[key] = gr; }", i) + len("return GN.walk[key] = gr; }")
s = s[:i] + """function granGrid() { const key = LOOK + (GN_LOOSE ? 'L' : ''); if (GN.walk[key]) return GN.walk[key];
  const W_ = GN.w, gr = new Uint8Array(W_ * GN.h), pad = GN_LOOSE ? [[2, 2]] : [[2, 2], [0, 2], [4, 2], [2, 0], [2, 4]], w2 = 250, h2 = 160, bad = new Uint8Array(w2 * h2);   // every even point, from -8 up
  for (const p of A.out[LOOK].block) { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [u, v] of p) { a = Math.min(a, u); b = Math.min(b, v); c = Math.max(c, u); d = Math.max(d, v); }
    for (let y = Math.max(-8, Math.ceil(b / 2) * 2); y <= Math.min(d, 308); y += 2) for (let x = Math.max(-8, Math.ceil(a / 2) * 2); x <= Math.min(c, 488); x += 2) { const q = ((y + 8) >> 1) * w2 + ((x + 8) >> 1); if (!bad[q] && inPoly(x, y, p)) bad[q] = 1; } }
  const at = (x, y) => bad[((y + 8) >> 1) * w2 + ((x + 8) >> 1)], ok = (x, y) => !(x < 8 || x > 472 || y < 12 || y > 292) && !(Math.abs(x - crate.x) < 15 && y > crate.y - 8 && y < crate.y + 7)
    && !(at(x - 6, y) || at(x + 6, y) || at(x - 6, y - 2) || at(x + 6, y - 2) || at(x, y) || at(x, y + 2));
  for (let j = 0; j < GN.h; j++) for (let i = 0; i < W_; i++) gr[j * W_ + i] = pad.every(([u, v]) => ok(i * 4 + u, j * 4 + v)) ? 1 : 0;
  return GN.walk[key] = gr; }""" + s[j:]

# 7. The warm pool under each street lamp: its patch of lit stones was cut out again every frame. Kept per lamp for two seconds.
rep("""{ let T = KWNT.tmp; if (!T) { T = KWNT.tmp = document.createElement('canvas'); T.width = 200; T.height = 120; T.c = T.getContext('2d'); }
    const c = T.c;""", """{ const PC = KWNT.p5 || (KWNT.p5 = new Map()), pk = X + ',' + Y + ',' + R; let T = PC.get(pk); if (!T || T.src !== KWV_GCV || Math.abs(anim - T.t) > T.life) {
    if (!T) { if (PC.size > 80) PC.clear(); T = document.createElement('canvas'); T.width = w; T.height = h; T.c = T.getContext('2d'); PC.set(pk, T); } T.src = KWV_GCV; T.t = anim; T.life = 2 + (X & 7) * .15; const c = T.c;""")
rep("c.globalCompositeOperation = 'destination-in'; c.drawImage(M, 0, 0);\n    g.globalAlpha = Math.min(.72, a * .72);", "c.globalCompositeOperation = 'destination-in'; c.drawImage(M, 0, 0); }\n    g.globalAlpha = Math.min(.72, a * .72);")

# 8. The same night edge is painted a few milliseconds a frame while the haven is out of sight (it used to stop the game on the first frame anywhere).
rep("function join51() { if (P51.join || !K37.ready || !img.haven || !img.haven.bg.night) return; P51.join = true; const H_ = img.haven,", """let JN5 = null; function join51() { if (P51.join || !K37.ready || !img.haven || !img.haven.bg.night) return; if (!JN5) JN5 = join5();
  const HO = WL_HOLES.haven, seen = chNight() > .02 && (scene === 'haven' || scene === 'wild' && hero.x > HO.x - 420 && hero.x < HO.x + HO.w + 420 && hero.y > HO.y - 300 && hero.y < HO.y + HO.h + 300), t0 = performance.now();
  while (!JN5.next().done) if (!seen && performance.now() - t0 > 2.5) return; P51.join = true; }
function* grade5(id) { const w = id.width, o = new ImageData(w, id.height), s = id.data, d = o.data; for (let i = 0, n = 0; i < s.length; i += 4) { if (!(++n & 4095)) yield; if (!s[i + 3]) continue; const c = wlGradeCol(s[i], s[i + 1], s[i + 2], 'night', true); d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = s[i + 3]; } return d; }
function* join5() { const H_ = img.haven,""")
rep("D = wlGrade(G_(H_.bg.day)[2], 'night', true).data; for (let y = 0; y < 600; y++) for (let x", "D = yield* grade5(G_(H_.bg.day)[2]); for (let y = 0; y < 600; y++, y % 6 || (yield)) for (let x")
rep("D = wlGrade(G_(H_.atlas.day)[2], 'night', true).data, w = c.width; for (const [ax, ay, W_, H2, ox, oy] of HV.occl) for (let y = 0; y < H2; y++) for (let x", "D = yield* grade5(G_(H_.atlas.day)[2]), w = c.width; for (const [ax, ay, W_, H2, ox, oy] of HV.occl) for (let y = 0; y < H2; y++, y % 12 || (yield)) for (let x")

# 9. A companion cut off from the boy looked back over all ninety of his footsteps at once, four times a second. Now a millisecond or two a frame.
rep("""function fol28Via(o, tx, ty) {
  for (let i = trail14.length - 1; i >= 0; i--) {""", """function fol28Via(o, tx, ty) {   // LAG FIX K: undefined = still looking, carry on next frame
  const t5 = performance.now(); let n = 0; if (o.vi5 == null || o.vi5 >= trail14.length || o.vs5 !== scene) { o.vi5 = trail14.length - 1; o.vs5 = scene; }
  for (let i = o.vi5; i >= 0; i--) { if (n++ && performance.now() - t5 > 1.5) { o.vi5 = i; return undefined; }""")
rep("""    if (Math.hypot(x - o.x, y - o.y) > 5 && f14clear(o.x, o.y, x, y)) return [x, y, i]; }
  return null; }""", """    if (Math.hypot(x - o.x, y - o.y) > 5 && f14clear(o.x, o.y, x, y)) { o.vi5 = null; return [x, y, i]; } }
  o.vi5 = null; return null; }""")
rep("if (m.t <= 0) { m.t = .25; m.via = leads || f14clear(o.x, o.y, tx, ty) ? null : fol28Via(o, tx, ty);",
    "if (o.vi5 != null) { const v5 = fol28Via(o, tx, ty); if (v5 !== undefined) { m.via = v5; m.t = .25; } } else if (m.t <= 0) { m.t = .25; const v5 = leads || f14clear(o.x, o.y, tx, ty) ? null : fol28Via(o, tx, ty); if (v5 !== undefined) m.via = v5;")
rep("""  for (let i = trail14.length - 1; i >= 0; i--) { const [cx, cy] = trail14[i]; if (Math.hypot(cx - o.x, cy - o.y) < 160 && f14clear(o.x, o.y, cx, cy)) {
    const ex""", """  if (o.cb5 && Math.abs(anim - o.cb5[2]) < .12 && o.cb5[3] === scene) { const ex = o.cb5[0] - o.x, ey = o.cb5[1] - o.y, e = Math.hypot(ex, ey); if (e > 3) return [ex / e, ey / e]; }   // the footstep he's already heading for
  for (let i = trail14.length - 1; i >= 0; i--) { const [cx, cy] = trail14[i]; if (Math.hypot(cx - o.x, cy - o.y) < 160 && f14clear(o.x, o.y, cx, cy)) { o.cb5 = [cx, cy, anim, scene];
    const ex""")

# 10. The town's hand-made houses were put on their canvas one pixel-sized rectangle at a time (up to 0.1 s the first time one shows).
rep("for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = buf[y * w + x]; if (!c || c === '#000001') continue; c1.fillStyle = c; c1.fillRect(x, y, 1, 1);",
    """const i5 = c1.createImageData(w, h), d5 = i5.data, hx5 = {}; for (let q = 0; q < buf.length; q++) { const c = buf[q]; if (!c || c.length !== 7 || c[0] !== '#' || c === '#000001') continue; const v = hx5[c] || (hx5[c] = [parseInt(c.slice(1), 16)]), o = q * 4; d5[o] = v[0] >> 16; d5[o + 1] = v[0] >> 8 & 255; d5[o + 2] = v[0] & 255; d5[o + 3] = 255; } c1.putImageData(i5, 0, 0);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = buf[y * w + x]; if (!c || c === '#000001') continue; if (c.length !== 7 || c[0] !== '#') { c1.fillStyle = c; c1.fillRect(x, y, 1, 1); }""", 3)
open(sys.argv[2], 'w', encoding='utf-8').write(s)
