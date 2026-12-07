// =====================================================================================================================
// v0.17 · THE CLIMB (world17.js): the steps, their cliffs, stairs and falls; the ground's colour per step; the ruins kit.
// Art rulebook (same as the ranch and the haven): 3/4 camera, light from the top-left, coloured outlines (never black), 3-4 tone
// ramps (warm light, cool shade), a lit lip on every top edge and a dark line where things meet the ground, a soft ground shadow,
// chunky soft shapes, the same pixel scale, texture placed by hand (column blocks and strata, never noise).
// =====================================================================================================================
// ---- the steps ------------------------------------------------------------------------------------------------------------
// 0 the Low Plains · 1 the Cherry Terraces and the Hollow · 2 Pond Country · 3 the Heath and the Orchard Step · 4 the High Plateau
const V17_FH = 52, V17_SW = 12;
let V17_CL = null;                                   // the cliffs, built on first use (after v16 has smoothed the roads)
function v17CreekY(x) { const P = WL_CREEK; for (let i = 0; i < P.length - 1; i++) if (x >= P[i][0] && x <= P[i + 1][0]) { const k = (x - P[i][0]) / ((P[i + 1][0] - P[i][0]) || 1); return P[i][1] + (P[i + 1][1] - P[i][1]) * k; } return P[P.length - 1][1]; }
function v17Line(P) { return x => { for (let i = 0; i < P.length - 1; i++) if (x >= P[i][0] && x <= P[i + 1][0]) { const k = (x - P[i][0]) / ((P[i + 1][0] - P[i][0]) || 1); return P[i][1] + (P[i + 1][1] - P[i][1]) * k; } return x < P[0][0] ? P[0][1] : P[P.length - 1][1]; }; }
// a cliff: dir 'h' (runs east-west; hi 'n' = the high ground is north and the face hangs south of the edge; hi 's' = a back rim)
// or 'v' (runs north-south; hi 'e' / 'w'). E[u] is the edge at each unit along it, with a hand-cut jag in 5-13 px blocks.
function v17MakeCliff(dir, hi, a0, a1, fn, seed, fh) {
  const n = a1 - a0 + 1, E = new Float32Array(n), F = new Uint8Array(n), ST = new Uint8Array(n);
  let u = 0, k = 0; while (u < n) { const w = 5 + (wlH(k, seed, 161) * 9 | 0), off = [0, 0, -1, 1, -1, 0, 1, -2][wlH(k, seed, 162) * 8 | 0], dh = (wlH(k, seed, 163) * 5 | 0) - 2;
    for (let i = 0; i < w && u < n; i++, u++) { E[u] = Math.round(fn(a0 + u)) + off; F[u] = (fh || V17_FH) + dh; } k++; }
  const CK = new Uint16Array(n), CA = new Uint8Array(n), CW = new Uint8Array(n);   // the rock's columns (buttresses), 6-14 px wide
  for (let u = 0, i = 0; u < n; i++) { const w = 9 + (wlH(i, seed, 171) * 14 | 0); for (let j = 0; j < w && u < n; j++, u++) { CK[u] = i; CA[u] = j; CW[u] = w; } }
  return {dir, hi, a0, a1, E, F, ST, seed, CK, CA, CW};
}
function v17Build() {
  if (V17_CL) return V17_CL;
  // the creek cliff: follows the creek's north bank, smoothed (a moving minimum, then a moving average), 73 px above the water
  const xs = []; for (let x = 0; x <= WL.w; x += 8) xs.push(v17CreekY(x));
  const mn = xs.map((_, i) => Math.min(...xs.slice(Math.max(0, i - 15), i + 16))), av = mn.map((_, i) => { const s = mn.slice(Math.max(0, i - 20), i + 21); return s.reduce((a, b) => a + b, 0) / s.length; });
  const c1 = x => { const i = Math.min(av.length - 2, Math.max(0, Math.floor(x / 8))), k = x / 8 - i; return av[i] + (av[i + 1] - av[i]) * k - 85; };
  const CL = [
    v17MakeCliff('h', 'n', 0, WL.w - 1, c1, 1),                                                                  // Low Plains | Terraces, Heath
    v17MakeCliff('h', 'n', 3300, 5900, v17Line([[3300, 1652], [3700, 1662], [4100, 1648], [4500, 1658], [4900, 1642], [5300, 1660], [5900, 1650]]), 2),   // Terraces, Hollow | Pond Country
    v17MakeCliff('v', 'e', 0, 1652, () => 3300, 3),                                                              // Terraces | Pond Country (west side)
    v17MakeCliff('v', 'e', 1650, Math.round(c1(5900)), () => 5900, 4),                                           // the Hollow | the Heath
    v17MakeCliff('h', 's', 5900, 6900, () => 1650, 5),                                                           // Pond Country | the Heath (a back rim)
    v17MakeCliff('v', 'e', 0, 1650, () => 6900, 6),                                                              // Pond Country | the Heath (the east road's stair)
    v17MakeCliff('v', 'e', 260, 2300, () => 8450, 7),                                                            // the Orchard Step | the High Plateau (the grand stair)
    v17MakeCliff('h', 'n', 8450, WL.w - 1, v17Line([[8450, 2300], [9000, 2310], [9600, 2296], [10240, 2306]]), 8),   // the plateau's south face
    v17MakeCliff('h', 's', 7600, WL.w - 1, v17Line([[7600, 236], [8200, 228], [8800, 240], [9400, 232], [10240, 238]]), 9)];   // the sea edge
  // stairs where a road crosses, falls where water does (sampled through the face's middle)
  for (const c of CL) { const n = c.a1 - c.a0 + 1;
    for (let u = 0; u < n; u++) { const a = c.a0 + u; let x, y;
      if (c.dir === 'h') { x = a; y = c.hi === 'n' ? c.E[u] + (c.F[u] >> 1) : c.E[u]; } else { y = a; x = c.E[u] - (V17_SW >> 1); }
      const cl = wlClass(x, y, segsNear(x - 1, y - 1, x + 1, y + 1, 30)); c.ST[u] = cl === 1 || cl === 4 ? 1 : cl === 2 ? 2 : 0; }
    for (const v of [1, 2]) { const runs = []; let s = -1; for (let u = 0; u <= n; u++) { const on = u < n && c.ST[u] === v; if (on && s < 0) s = u; if (!on && s >= 0) { runs.push([s, u - 1]); s = -1; } }
      for (const [s0, s1] of runs) for (let u = Math.max(0, s0 - 4); u <= Math.min(n - 1, s1 + 4); u++) if (!c.ST[u] || c.ST[u] === v) c.ST[u] = v; } }
  // the lookout's ledge: a stair down to the creek from the lookout bench, and one by the washed-out bridge
  V17_CL = CL; return CL;
}
function v17Lv(x, y) {
  if (x > 8450 && y < 2300 && y > 236) return 4;
  if (y < 236 && x > 7600) return 5;                               // the sea
  const c = (V17_CL || v17Build())[0], u = Math.max(0, Math.min(c.E.length - 1, Math.round(x)));
  if (y > c.E[u] + c.F[u]) return 0;
  if (x > 6900 || (x > 5900 && y > 1650)) return 3;
  if (x > 3300 && y < 1650) return 2;
  return 1;
}
// what part of a cliff a ground pixel is: null, or {c, u, k: 'lip'|'face'|'foot'|'shade'|'rim', d (depth into it), st (0 rock, 1 stair, 2 fall)}
function v17CliffAt(x, y, list) {
  for (const c of list) {
    if (c.dir === 'h') { if (x < c.a0 || x > c.a1) continue; const u = x - c.a0, e = c.E[u], st = c.ST[u];
      if (c.hi === 'n') { const dy = y - e, fh = c.F[u];
        if (dy >= -2 && dy < 0) return {c, u, k: 'lip', d: dy, st};
        if (dy >= 0 && dy < fh) return {c, u, k: 'face', d: dy, fh, st};
        if (dy >= fh && dy < fh + 5) return {c, u, k: 'shade', d: dy - fh, st}; }
      else { const dy = y - e; if (dy >= -1 && dy <= 2) return {c, u, k: 'rim', d: dy, st}; } }
    else { if (y < c.a0 || y > c.a1) continue; const u = y - c.a0, e = c.E[u], st = c.ST[u], dx = c.hi === 'e' ? e - x : x - e;
      if (dx >= -2 && dx < 0) return {c, u, k: 'lip', d: dx, st};
      if (dx >= 0 && dx < V17_SW) return {c, u, k: 'face', d: dx, fh: V17_SW, st};
      if (dx >= V17_SW && dx < V17_SW + 4) return {c, u, k: 'shade', d: dx - V17_SW, st}; } }
  return null;
}
function v17CliffsNear(x0, y0, x1, y1) { return (V17_CL || v17Build()).filter(c => c.dir === 'h' ? c.a1 >= x0 && c.a0 <= x1 && Math.min(...c.E.subarray(Math.max(0, x0 - c.a0), Math.max(1, Math.min(c.E.length, x1 - c.a0 + 1)))) - 4 <= y1 && Math.max(...c.E.subarray(Math.max(0, x0 - c.a0), Math.max(1, Math.min(c.E.length, x1 - c.a0 + 1)))) + 50 >= y0
  : c.a1 >= y0 && c.a0 <= y1 && c.E[0] + 4 >= x0 - 20 && c.E[0] - 20 <= x1 + 20); }
// ---- the rock (one family for every step: warm sandstone in the light, cool in the shade) -------------------------------------------
const RK = {lip: hexC('ead4a0'), l: hexC('cdb07e'), m: hexC('ad8e62'), d: hexC('88704e'), s: hexC('66584a'), ln: hexC('4e3e30'), ft: hexC('3e3228'), moss: hexC('6e9a44'), mossd: hexC('4e7a38')};
const RKST = {lit: hexC('e0ceaa'), tr: hexC('bca684'), rs: hexC('8a765a'), ed: hexC('5c4c3c')};
const FALL = {a: hexC('9ee0d6'), b: hexC('6cc6ba'), c: hexC('4aa8a2'), f: hexC('f0fff8'), e: hexC('2e7a78')};
const mulC = (c, k) => [c[0] * k | 0, c[1] * k | 0, c[2] * k | 0];
const RKT = ['e2c896', 'caad7a', 'ae8f62', '8c6f4c', '6c5c4c', '544a42'].map(hexC);   // warm light -> cool shade
function v17RockCol(q, x, y) {
  // stacked blocks: each column (buttress) is split into blocks of 7-13 px; upper blocks warm and lit, lower ones cool;
  // every block gets a lit top and left edge, a shaded right side and a dark crack under it (all placed by hand-rules, no noise)
  const c = q.c, vert = c.dir === 'v', d = q.d, fh = q.fh;
  const k = c.CK[q.u], a = c.CA[q.u], w = c.CW[q.u], shadeSide = vert && c.hi === 'w';
  if (d >= fh - 1) return RK.ft;                                          // the dark line where it meets the ground
  if (d < 1) return RK.lip;                                               // the lit lip
  let top = -(wlH(k, c.seed, 174) * 6 | 0), r = 0, bh = 0;
  while (true) { bh = 7 + (wlH(k, r, c.seed + 175) * 7 | 0); if (top + bh > d) break; top += bh; r++; if (r > 20) break; }
  const b = d - top, fd = d / fh, hv = wlH(k, r, c.seed + 176);
  let t = fd < .3 ? (hv < .5 ? 0 : 1) : fd < .6 ? (hv < .4 ? 1 : 2) : fd < .85 ? (hv < .5 ? 2 : 3) : 4;
  if (shadeSide) t = Math.min(5, t + 1);
  if (b === bh - 1) return RK.ln;                                         // the crack under each block
  if (a === w - 1) return RK.ln;                                          // the joint between columns
  if (b === 0) t = Math.max(0, t - 1);                                    // the block's lit top
  else if (a === 0) t = Math.max(0, t - 1);                               // its lit left edge
  else if (a >= w - 3) t = Math.min(5, t + 1);                            // its shaded right side
  if (b === bh - 2 && a > 1 && a < w - 2) t = Math.min(5, t + 1);         // a little shadow under its belly
  if (fd > .9) t = Math.max(t, 4);
  return RKT[t];
}
function v17StairCol(q, x, y) {
  const c = q.c, d = q.d, fh = q.fh, along = c.dir === 'v' ? y : x, u = q.u;
  const L = c.ST[Math.max(0, u - 2)] !== 1 || c.ST[Math.max(0, u - 1)] !== 1, R = c.ST[Math.min(c.ST.length - 1, u + 2)] !== 1 || c.ST[Math.min(c.ST.length - 1, u + 1)] !== 1;
  if (L) return c.dir === 'v' ? RKST.lit : RKST.lit; if (R) return RKST.ed;                // the kerbs: lit on the left, dark on the right
  if (d >= fh - 1) return RKST.rs;
  const r = d % 5; return r === 0 ? RKST.lit : r === 4 ? RKST.rs : RKST.tr;                  // treads: a lit nose, a face, a dark riser
}
function v17FallCol(q, x, y) {
  const c = q.c, d = q.d, fh = q.fh, u = q.u;
  const edge = c.ST[Math.max(0, u - 1)] !== 2 || c.ST[Math.min(c.ST.length - 1, u + 1)] !== 2; if (edge) return FALL.e;
  if (d < 2) return FALL.f; if (d >= fh - 4) return (x + d) % 3 ? FALL.f : FALL.a;          // the lip pours over; spray at the foot
  const s = (x * 7 + (x >> 2) * 3) % 9; return s === 0 ? FALL.f : s < 3 ? FALL.a : s < 6 ? FALL.b : FALL.c;
}
// the ground painter asks this for every pixel (after its own colour): rock, stair, fall, lip, or the face's shadow on the ground
function v17Ground(x, y, col, list, pal) {
  const q = v17CliffAt(x, y, list); if (!q) return col;
  if (q.k === 'lip') return q.st === 2 ? FALL.f : q.st === 1 ? col : q.d === -1 ? [Math.min(255, col[0] * 1.12 + 14 | 0), Math.min(255, col[1] * 1.1 + 12 | 0), Math.min(255, col[2] * 1.02 + 4 | 0)] : col;
  if (q.k === 'rim') { if (q.st === 1) return col; return q.d === -1 ? RK.ln : q.d === 0 ? RK.lip : q.d === 1 ? RK.l : RK.m; }
  if (q.k === 'shade') { if (q.st === 2) return col; const k = .8 + q.d * .04; return mulC(col, k); }
  if (q.st === 1) return v17StairCol(q, x, y); if (q.st === 2) return v17FallCol(q, x, y);
  // a tuft of moss over the lip here and there (hand-placed per column)
  if (q.d < 4 && q.c.hi === 'n' && wlH(x >> 2, q.c.seed, 175) < .18 && q.d <= (wlH(x >> 2, 1, 176) * 4 | 0)) return q.d === 0 ? RK.moss : RK.mossd;
  return v17RockCol(q, x, y);
}
function v17Block(px, py) {
  const q = v17CliffAt(px, py, V17_CL || v17Build()); if (!q) return false;
  if (q.st === 1) return q.k === 'lip' || q.k === 'face' ? !v17StairInner(q) : false;
  if (q.k === 'face' || q.k === 'rim') return true;
  if (q.k === 'lip') return q.d >= -1;
  return false;
}
function v17StairInner(q) { const c = q.c, u = q.u; for (let i = -3; i <= 3; i++) if (c.ST[Math.max(0, Math.min(c.ST.length - 1, u + i))] !== 1) return false; return true; }
// ---- ground colour per step --------------------------------------------------------------------------------------------------
const V17_PAL = {   // base, sprig light, sprig dark / rim, floor
  0: ['96aa44', 'b4c25a', '768a36', '6e8032'], 1: ['5ea24a', '79bd52', '4a8a40', '447e3c'], 2: ['4f9a5c', '68b46a', '3c8050', '36744a'],
  3: ['7d8a58', 'a08ca4', '62704a', '5a6844'], 33: ['93a24e', 'acba5c', '74863c', '6a7c38'], 4: ['b2a454', 'c8b866', '928444', '867a3e']};
for (const k in V17_PAL) V17_PAL[k] = V17_PAL[k].map(hexC);
const V17_PINK = [hexC('f4b8cc'), hexC('dc8aa8')], V17_HEATHER = [hexC('c098c0'), hexC('9a6aa0')];
function v17Pal(x, y, t) {
  const base = wlPal16(t), lv = v17Lv(x, y); if (lv === 5) return base;
  let P = V17_PAL[lv === 3 && x > 7300 ? 33 : lv], w = lv === 1 ? .55 : .85;
  if (lv === 3) { const k = wlClamp((x - 7150) / 300, 0, 1); const A = V17_PAL[3], B = V17_PAL[33]; P = A.map((c, j) => c.map((v, i) => Math.round(v + (B[j][i] - v) * k))); }
  if (lv === 0) w = .9 * wlClamp((Math.hypot(x - 2240, y - 4810) - 220) / 380, 0, 1);   // v0.19: the plains' own gold-green, stronger   // by the ranch the ranch's own green
  return base.map((c, j) => c.map((v, i) => Math.round(v + (P[j][i] - v) * w)));
}
function v17Sprig(x, y, lv, col, pal) {     // the step's own flecks: fallen petals on the terraces, heather on the heath
  const cx = Math.floor(x / 11), cy = Math.floor(y / 9), h = wlH(cx, cy, 133);
  if (lv === 1 && x < 3300 && h < .3 && wlH(cx, cy, 181) < .22) return V17_PINK[h < .12 ? 1 : 0];
  if (lv === 3 && x < 7300 && h < .3 && wlH(cx, cy, 182) < .5) return V17_HEATHER[h < .12 ? 1 : 0];
  return col;
}
// trees: blossom on the terraces, more open on the heath and the plateau, none on a cliff
function v17Forest(x, y) {
  const lv = v17Lv(x, y); let cut = lv === 3 && x < 7300 ? .3 : lv === 4 ? .25 : lv === 2 ? .08 : lv === 5 ? 3 : 0;
  if (y < 300 && x > 7500) cut += 3;
  const q = v17CliffAt(x, y + 6, V17_CL || v17Build()) || v17CliffAt(x, y, V17_CL) || v17CliffAt(x, y - 8, V17_CL); if (q) cut += 3;
  return cut;
}
function v17TreeKind(x, y) { const lv = v17Lv(x, y); if (lv === 1 && x < 3300 && wlH(x, y, 191) < .34) return 'cherry17_' + (wlH(x, y, 192) * 3 | 0); return null; }
function v17KeepOut() {   // the cliffs keep things off them (and a little clear of their top edges)
  for (const c of V17_CL || v17Build()) { const n = c.a1 - c.a0 + 1;
    for (let u = 0; u < n; u += 6) { const a = c.a0 + u;
      if (c.dir === 'h') { const e = c.E[u], f = c.hi === 'n' ? c.F[u] : 3; for (let dy = -8; dy <= f + 2; dy += 6) koSet(a, e + dy, 4); }
      else { const e = c.E[u]; for (let dx = -6; dx <= V17_SW + 4; dx += 6) koSet(c.hi === 'e' ? e - dx : e + dx, a, 4); } } }
  for (let i = WL_PLACES.length - 1; i >= 0; i--) { const [, x, y] = WL_PLACES[i]; if (v17CliffAt(x, y, V17_CL) || v17CliffAt(x, y - 4, V17_CL)) WL_PLACES.splice(i, 1); }
  // v0.19: clear ground round the plains' wrecks, the dead ends and the bus, so no tree stands in front of them
  for (const [cx, cy, r] of [[1700, 4630, 44], [1590, 4300, 44], [1520, 3990, 40], [V19_ENDS.leanto[0], V19_ENDS.leanto[1], 56], [V19_ENDS.tyres[0], V19_ENDS.tyres[1], 44], [V19_ENDS.shrine[0], V19_ENDS.shrine[1], 44], [1440, 4420, 70]]) {
    for (let x = cx - r; x <= cx + r; x += 8) for (let y = cy - r - 20; y <= cy + r; y += 8) koSet(x, y, 4);
    for (let i = WL_PLACES.length - 1; i >= 0; i--) { const [k, x, y] = WL_PLACES[i]; if (Math.hypot(x - cx, y - cy) < r && !/17(_[0-9])?$|^lantern15$|^bench$/.test(k)) WL_PLACES.splice(i, 1); } }
  // clear yards: the grocer's gate stall and its cart, the shed's front, the Ranger's camp under the back wall
  for (const [x0, y0, x1, y1] of [[2220, 856, 2342, 940], [2920, 120, 3010, 190], [2940, 40, 3020, 92]]) { for (let x = x0; x <= x1; x += 8) for (let y = y0; y <= y1; y += 8) koSet(x, y, 4);
    for (let i = WL_PLACES.length - 1; i >= 0; i--) { const [k, x, y] = WL_PLACES[i]; if (x > x0 && x < x1 && y > y0 && y < y1 && !/^(stall15|shedx17)$/.test(k)) WL_PLACES.splice(i, 1); } }
}
function v17Region(x, y) {
  const near = (px, py, r) => Math.hypot(x - px, y - py) < r, lv = v17Lv(x, y);
  if (inCity(x, y) || inHavenW(x, y)) return null;
  if (lv === 5 || (lv === 4 && y < 420)) return 'The sea edge';
  if (lv === 0) { if (near(1420, 4420, 200)) return 'The bus on the old highway'; if (near(V19_ENDS.leanto[0], V19_ENDS.leanto[1], 90)) return 'A lean-to of car doors'; if (near(V19_ENDS.tyres[0], V19_ENDS.tyres[1], 90)) return 'The tyre lookout'; if (near(V19_ENDS.shrine[0], V19_ENDS.shrine[1], 90)) return 'A little shrine'; if (Math.abs(x - v17HwX(y)) < 110 && y > 3420 && y < 5130) return 'The old highway'; if (near(1150, 4700, 330)) return 'The empty farm';
    if (near(2500, 3768, 160)) return 'The upturned car'; if (near(DAM.x, DAM.y, 260)) return 'The dam'; if (x > 3500) return 'The south forest edge'; return null; }
  if (lv === 1) { if (near(2060, 3450, 150)) return 'The ledge lookout'; if (near(2560, 3420, 120)) return 'The cherry stair'; if (x > 3300) return near(WL_CIRC_C[0], WL_CIRC_C[1], 560) ? 'The old stones' : 'The Hollow'; return null; }
  if (lv === 2) { if (near(3910, 400, 260)) return 'The swallowed mall'; if (near(4300, 1040, 300)) return 'The humming mound'; if (near(4180, 1640, 140)) return 'The old gate'; return 'Pond Country'; }
  if (lv === 3) { if (near(6520, 2360, 260)) return 'The heath'; if (Math.abs(x - 6900) < 60 && Math.abs(y - 1150) < 80) return 'The heath stair'; return null; }
  if (lv === 4) { if (Math.abs(x - 8450) < 90 && Math.abs(y - 1450) < 120) return 'The grand stair'; if (near(10110, 2180, 200)) return 'The overpass on the fells'; if (!inCity(x, y) && x > 10000) return 'The far fells'; return null; }
  return null;
}

// ---- the old highway: cracked asphalt, a faded centre line, weeds in the cracks, its edges crumbling into the grass ------------------
const HW = {a: hexC('7e7a74'), b: hexC('706c68'), l: hexC('9a958c'), d: hexC('57534f'), cr: hexC('48443f'), ln: hexC('d8c890'), lnd: hexC('b0a47a'), wd: hexC('6e9a44')};
const V17_HWSEG = () => WL_SEGS.filter(s => s.k === 'hwy');
let V17_HWS = null;
function v17Hwy(x, y, C, i, j) {
  const pq = q => q === 11, up = pq(C(i, j - 1)), dn = pq(C(i, j + 1)), lf = pq(C(i - 1, j)), rt = pq(C(i + 1, j));
  if (!up) return HW.cr; if (!dn) return HW.l; if (!lf || !rt) return HW.d;
  // slabs: the road was poured in bays; each bay a touch different, joints between
  const segs = V17_HWS || (V17_HWS = V17_HWSEG()); let bd = 99, bs = null, bt = 0;
  for (const s of segs) { const dx = s.bx - s.ax, dy = s.by - s.ay, L = dx * dx + dy * dy, t = L ? ((x - s.ax) * dx + (y - s.ay) * dy) / L : 0, tc = Math.max(0, Math.min(1, t)), ex = s.ax + dx * tc - x, ey = s.ay + dy * tc - y, dd = Math.hypot(ex, ey); if (dd < bd) { bd = dd; bs = s; bt = tc; } }
  const along = bs ? Math.round((bs.ay + (bs.by - bs.ay) * bt) * 1) : y, bay = Math.floor(along / 23);
  let col = wlH(bay, 3, 241) < .5 ? HW.a : HW.b;
  if (((along % 23) + 23) % 23 === 0) col = HW.cr;
  if (bd < 1 && ((along % 14) + 14) % 14 < 7 && wlH(bay, 4, 242) < .7) col = ((along % 14) + 14) % 14 === 0 ? HW.ln : HW.lnd;   // the centre line, half worn away
  // cracks: hand-cut zigzags from the bay joints (per bay, one or none)
  if (wlH(bay, 5, 243) < .55) { const cx0 = Math.round((bs ? bs.ax + (bs.bx - bs.ax) * bt : x) + (wlH(bay, 6, 244) - .5) * 18), k = ((along % 23) + 23) % 23, zx = cx0 + [0, 1, 1, 2, 1, 1, 0, -1, -1, 0, 1, 2, 2, 3][k % 14];
    if (x === zx && k < 14) return k < 2 || k > 11 ? HW.wd : HW.cr; if (x === zx + 1 && k < 14 && k % 4 === 1) return HW.l; }
  return col;
}
V17_ON = true;
// ---- the v15 stops, re-toned (spec 5 tone fixes): friendly-farm stops become ruins and outlander things; the far end of the old
// south-west lane is the highway now, so those stops move onto it
function v17Remap(road, s, k) {
  if (road === 'swlane' && s >= 1400) { road = 'hwy'; s = s - 1300; }
  const K = {haywagon: 'wreck', milkshed: 'wreck2', stall: 'ruinsign', fencemend: 'polepair'}[k] || k;
  return [road, s, K];
}
function v17K15(k) {
  if (k === 'wreck') return {props: [['car17_0', 0, 0], ['tyres17', 30, 6]], r: 24, label: 'to look', act(n) { const s = S17();
    if (!items.has('toycar17') && !s.kids) return say2([['boy', 'A car, sunk to its windows. The glovebox has rusted open.'], ['boy', 'Inside: a toy car. Red. One wheel missing.']], () => { items.add('toycar17'); saveGame('toycar'); });
    say2([['boy', ['A car, sunk to its windows. Grass growing through the steering wheel.', 'Somebody\'s stripped the mirrors. The scavenger, probably.'][n % 2]]]); }};
  if (k === 'wreck2') return {props: [['car17_1', 0, 0]], r: 22, label: 'to look', act(n) {
    if (!items.has('battery17') && !S17().batt) return say2([['boy', 'Another car in the ground, bonnet up like a mouth. A battery, still in it. Heavy for its size.']], () => { items.add('battery17'); S17().batt = true; saveGame('battery'); });
    say2([['boy', 'A car in the ground, bonnet up. Nothing left in it now.']]); }};
  if (k === 'ruinsign') return {props: [['sign17', 0, 0], ['rock15_1', 14, 4]], lines: ['A sign to a town that isn\'t there. Someone has scratched the name off and written another. That one isn\'t there either.']};
  if (k === 'polepair') return {props: [['pole17_0', 0, 0], ['wire15', -16, 4]], r: 18, lines: ['A dead power pole. The wire runs off into the grass and stops, joined to nothing.']};
  return null;
}
