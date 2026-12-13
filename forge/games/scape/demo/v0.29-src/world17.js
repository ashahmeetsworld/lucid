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
  // v0.20: the side cliffs wander (never a ruled line); the wander fades to nothing at each end so the corners still meet
  const wv = (base, a0, a1, amp, ph, minZero) => a => { const e = Math.sin(Math.PI * wlClamp((a - a0) / (a1 - a0), 0, 1)); let w = amp * Math.sin(a / 140 + ph) + amp * .4 * Math.sin(a / 47 + ph * 2); if (minZero) w = Math.abs(w); return base + w * e; };
  const CL = [
    v17MakeCliff('h', 'n', 0, WL.w - 1, c1, 1),                                                                  // Low Plains | Terraces, Heath
    v17MakeCliff('h', 'n', 3300, 5900, v17Line([[3300, 1652], [3700, 1662], [4100, 1648], [4500, 1658], [4900, 1642], [5300, 1660], [5900, 1650]]), 2),   // Terraces, Hollow | Pond Country
    v17MakeCliff('v', 'e', 0, 1652, wv(3300, 0, 1652, 26, .7, true), 3),                                                              // Terraces | Pond Country (west side)
    v17MakeCliff('v', 'e', 1650, Math.round(c1(5900)), wv(5900, 1650, Math.round(c1(5900)), 34, 1.9), 4),                                           // the Hollow | the Heath
    v17MakeCliff('h', 's', 5900, 6900, wv(1650, 5900, 6900, 14, .4), 5),                                                           // Pond Country | the Heath (a back rim)
    v17MakeCliff('v', 'e', 0, 1650, wv(6900, 0, 1650, 34, 2.6), 6),                                                              // Pond Country | the Heath (the east road's stair)
    v17MakeCliff('v', 'e', 260, 2300, wv(8450, 260, 2300, 36, 1.1), 7),                                                            // the Orchard Step | the High Plateau (the grand stair)
    v17MakeCliff('h', 'n', 8450, WL.w - 1, v17Line([[8450, 2300], [9000, 2310], [9600, 2296], [10240, 2306]]), 8),   // the plateau's south face
    v17MakeCliff('h', 's', 7600, WL.w - 1, v17Line([[7600, 236], [8200, 228], [8800, 240], [9400, 232], [10240, 238]]), 9)];   // the sea edge
  // stairs where a road crosses, falls where water does (sampled through the face's middle)
  for (const c of CL) { const n = c.a1 - c.a0 + 1;
    for (let u = 0; u < n; u++) { const a = c.a0 + u; let x, y;
      if (c.dir === 'h') { x = a; y = c.hi === 'n' ? c.E[u] + (c.F[u] >> 1) : c.E[u]; } else { y = a; x = c.E[u] - (V17_SW >> 1); }
      const cl = wlClass(x, y, segsNear(x - 1, y - 1, x + 1, y + 1, 30)); c.ST[u] = cl === 1 || cl === 4 ? 1 : cl === 2 ? 2 : 0; }
    for (const v of [1, 2]) { const runs = []; let s = -1; for (let u = 0; u <= n; u++) { const on = u < n && c.ST[u] === v; if (on && s < 0) s = u; if (!on && s >= 0) { runs.push([s, u - 1]); s = -1; } }
      const ext = v === 1 ? 10 : 4; for (const [s0, s1] of runs) { for (let u = Math.max(0, s0 - ext); u <= Math.min(n - 1, s1 + ext); u++) if (!c.ST[u] || c.ST[u] === v) c.ST[u] = v;
        if (v === 1) { const m = (s0 + s1) >> 1, e = c.E[m], f = c.F[m]; for (let u = Math.max(0, s0 - ext); u <= Math.min(n - 1, s1 + ext); u++) { c.E[u] = e; c.F[u] = f; } } } } }   // v0.19: a stair is cut square: one straight top edge, straight treads
  // the lookout's ledge: a stair down to the creek from the lookout bench, and one by the washed-out bridge
  V17_CL = CL; return CL;
}
function v17Lv(x, y) {
  // v0.19 s2: the step colours change under their cliff's own (wavy) line, not along a ruled y: no straight seam on the ground above a lip
  const CL_ = V17_CL || v17Build(), cy_ = (i, x) => { const c = CL_[i], u = Math.max(0, Math.min(c.E.length - 1, Math.round(x) - c.a0)); return c.E[u] + (c.hi === 'n' ? c.F[u] >> 1 : 0); };
  const cx_ = (i, y, d) => { const c = CL_[i]; if (y < c.a0 || y > c.a1) return d; return c.E[Math.round(y) - c.a0] - (V17_SW >> 1); };
  if (x > cx_(6, y, 8450) && y < (x >= CL_[7].a0 ? cy_(7, x) : 2300) && y > 236) return 4;
  if (x > 7600 && y < cy_(8, x)) return 5;                               // the sea
  const c = CL_[0], u = Math.max(0, Math.min(c.E.length - 1, Math.round(x)));
  if (y > c.E[u] + c.F[u]) return 0;
  const rim = x >= 5900 && x <= 6900 ? CL_[4].E[Math.round(x) - 5900] : 1650;
  if (x > cx_(5, y, 6900) || (x > cx_(3, y, 5900) && y > rim)) return 3;
  if (x > cx_(2, y, 3300) && y < (x < 5900 ? cy_(1, x) : rim)) return 2;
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
  : c.a1 >= y0 && c.a0 <= y1 && (c.EMX || (c.EMX = Math.max(...c.E))) + 4 >= x0 - 20 && (c.EMN || (c.EMN = Math.min(...c.E))) - 20 <= x1 + 20); }
// ---- the rock (one family for every step: warm sandstone in the light, cool in the shade) -------------------------------------------
const RK = {lip: hexC('d6a878'), l: hexC('bc8a5a'), m: hexC('9a6a42'), d: hexC('7a4e30'), s: hexC('5e3a26'), ln: hexC('3a2218'), ft: hexC('2a1810'), moss: hexC('5e9a3c'), mossd: hexC('3e7230')};   // outlands v1: n4 / n3 / n71 warm earth rock
const RKST = {lit: hexC('dcc09a'), tr: hexC('bc9c74'), rs: hexC('8a6c4c'), ed: hexC('5a4030')};
const FALL = {a: hexC('8ae6e4'), b: hexC('52c8d2'), c: hexC('34a2bc'), f: hexC('f0fffc'), e: hexC('1e5e78')};   // outlands v1: n4 / n71 falls
const mulC = (c, k) => [c[0] * k | 0, c[1] * k | 0, c[2] * k | 0];
const RKT = ['dcae7c', 'c29262', 'a6764c', '8a5c3a', '6c462e', '4e3222'].map(hexC);   // warm light -> cool shade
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
  // v0.19: a stair cut into the rock, seen in 3/4: a cheek wall each side (lit cap, a shaded inner face on the left, a lit one on the
  // right, a dark outline), the left cheek's shadow across the treads, and treads with a lit nose, a top, a cool riser and a dark crease
  const c = q.c, d = q.d, fh = q.fh, u = q.u, n = c.ST.length;
  let dl = 11, dr = 11; for (let i = 1; i <= 11; i++) { if (dl > 10 && c.ST[Math.max(0, u - i)] !== 1) dl = i - 1; if (dr > 10 && c.ST[Math.min(n - 1, u + i)] !== 1) dr = i - 1; }
  if (u - dl <= 0) dl = 11; if (u + dr >= n - 1) dr = 11;
  if (d >= fh - 1) return dl < 7 || dr < 7 ? RK.ft : RKST.ed;                                 // the dark ground line at the foot
  if (dl < 7) { if (dl === 0) return RK.ln; if (d < 2) return RK.lip; if (dl < 4) return d % 11 === 10 ? RK.ln : d % 11 === 0 ? RK.lip : RK.l; if (dl === 6) return RK.ln; return d % 11 === 10 ? RK.ln : RKT[4]; }   // left cheek: cap lit, inner face in shade
  if (dr < 7) { if (dr === 0) return RK.ln; if (d < 2) return RK.lip; if (dr < 4) return d % 11 === 10 ? RK.ln : d % 11 === 0 ? RK.l : RK.m; if (dr === 6) return RK.ln; return d % 11 === 10 ? RK.d : RKT[0]; }   // right cheek: inner face catches the light
  if (d < 2) return RKST.lit;                                                                 // the lit top lip of the stair
  const r = d % 6; let col = r === 0 ? RKST.lit : r < 3 ? RKST.tr : r < 5 ? RKST.rs : RKST.ed;  // a lit nose, the tread, the riser, the crease
  if (dl < 10 && r !== 5) col = r === 0 ? RKST.tr : RKST.rs;                                     // the left cheek's shadow on the treads
  if (dr === 7 && r === 0) col = RKST.tr;
  return col;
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
function v17StairInner(q) { const c = q.c, u = q.u; for (let i = -9; i <= 9; i++) if (c.ST[Math.max(0, Math.min(c.ST.length - 1, u + i))] !== 1) return false; return true; }
// ---- ground colour per step --------------------------------------------------------------------------------------------------
const V17_PAL = {   // base, sprig light, sprig dark / rim, floor
  0: ['96aa44', 'b4c25a', '768a36', '6e8032'], 1: ['5ea24a', '79bd52', '4a8a40', '447e3c'], 2: ['4f9a5c', '68b46a', '3c8050', '36744a'],
  3: ['7d8a58', 'a08ca4', '62704a', '5a6844'], 33: ['93a24e', 'acba5c', '74863c', '6a7c38'], 4: ['b2a454', 'c8b866', '928444', '867a3e']};
// v0.20: each area its own ground (board: rain wood, stone glade, pink ruin forest, orange badlands, swamp, dark wood, pale fells)
Object.assign(V17_PAL, {cherry: ['8aa86a', 'a6c27e', '6c8c58', '627e52'], hollow: ['3c8862', '56a276', '2c6e52', '26644a'], glade: ['6c9e6c', '8ebc86', '567e5c', '4e7456'],
  swamp: ['52683e', '6e8450', '3c5234', '344a30'], bad: ['c28a4e', 'd8a664', '9e6a3e', '925e38'], south: ['3e6c48', '568856', '2e583c', '2a503a'], plateau: ['b0b08e', 'c8c8a4', '90927a', '868870']});
for (const k in V17_PAL) V17_PAL[k] = V17_PAL[k].map(hexC);
// a soft, wavy border (never a ruled line): how far past a line x0 this point is, 0..1 over a 260 px blend
const v20Wob = (x, y) => 90 * Math.sin(y / 173 + 1.3) + 45 * Math.sin(y / 61 + x / 400) + 22 * Math.sin(x / 47 + y / 90);
const v20K = (x, y, x0, bw = 260) => wlClamp((x + v20Wob(x, y) - x0 + bw / 2) / bw, 0, 1);
function v20Glade(x, y) { const d = Math.hypot(x - WL_CIRC_C[0], y - WL_CIRC_C[1]); return wlClamp((520 + v20Wob(y, x) * .7 - d) / 180, 0, 1); }
const v20Lerp = (A, B, k) => k <= 0 ? A : k >= 1 ? B : A.map((c, j) => c.map((v, i) => Math.round(v + (B[j][i] - v) * k)));
// which area a point is in (for trees, flecks and density): 'plains' 'cherry' 'hollow' 'glade' 'swamp' 'bad' 'south' 'plateau' 'sea'
function v20Biome(x, y, lv) {
  lv = lv === undefined ? v17Lv(x, y) : lv;
  if (lv === 5) return 'sea'; if (lv === 4) return 'plateau'; if (lv === 2) return 'swamp';
  if (lv === 3) return v20K(x, y, 7300) > .5 ? 'south' : 'bad';
  if (lv === 0) return v20K(x, y, 3500) > .5 ? 'south' : 'plains';
  if (v20Glade(x, y) > .5) return 'glade'; return v20K(x, y, 3300) > .5 ? 'hollow' : 'cherry';
}
const V20_FL = {dry: [hexC('f0cc84'), hexC('a87040')], rust: hexC('8a4a2e'), reed: [hexC('3a4e2e'), hexC('8a9a5a')], wet: [hexC('a8e0d0'), hexC('6cbcac')],
  flower: [hexC('f4f4e8'), hexC('f0d878')], pale: [hexC('dcdcc4'), hexC('a4a690')], leaf: [hexC('b0783c'), hexC('7a5a30')]};
const V17_PINK = [hexC('f4b8cc'), hexC('dc8aa8')], V17_HEATHER = [hexC('c098c0'), hexC('9a6aa0')];
function v17Pal(x, y, t) {
  const base = wlPal16(t), lv = v17Lv(x, y); if (lv === 5) return base;
  let P = V17_PAL[lv], w = .88;
  if (lv === 1) { P = v20Lerp(V17_PAL.cherry, V17_PAL.hollow, v20K(x, y, 3300)); const g = v20Glade(x, y); if (g > 0) P = v20Lerp(P, V17_PAL.glade, g); }
  else if (lv === 2) P = V17_PAL.swamp; else if (lv === 4) P = V17_PAL.plateau;
  else if (lv === 3) P = v20Lerp(V17_PAL.bad, V17_PAL.south, v20K(x, y, 7300, 320));
  else if (lv === 0) P = v20Lerp(V17_PAL[0], V17_PAL.south, v20K(x, y, 3500, 320));
  if (lv === 0) w = .9 * wlClamp((Math.hypot(x - 2240, y - 4810) - 220) / 380, 0, 1);   // v0.19: the plains' own gold-green, stronger   // by the ranch the ranch's own green
  return base.map((c, j) => c.map((v, i) => Math.round(v + (P[j][i] - v) * w)));
}
function v17Sprig(x, y, lv, col, pal) {     // the step's own flecks: fallen petals on the terraces, heather on the heath
  const cx = Math.floor(x / 11), cy = Math.floor(y / 9), h = wlH(cx, cy, 133);
  if (lv === 1 && x < 3300 && h < .3 && wlH(cx, cy, 181) < .5 && v17CherryZone(x, y)) return V17_PINK[h < .12 ? 1 : 0];
  const b = v20Biome(x, y, lv), h2 = wlH(cx, cy, 182);
  if (b === 'bad' && h < .3) return h2 < .4 ? V20_FL.dry[h < .12 ? 1 : 0] : h2 < .55 ? V20_FL.rust : col;          // dry grass, a rusty fleck
  if (b === 'swamp' && h < .3 && h2 < .45) return V20_FL.reed[h < .12 ? 1 : 0];                                     // dark reeds
  if (b === 'hollow' && h < .3 && h2 < .25) return V20_FL.wet[h < .12 ? 1 : 0];                                     // a wet glint in the moss
  if (b === 'glade' && h < .3 && h2 < .35) return V20_FL.flower[h < .1 ? 1 : 0];                                    // small white flowers
  if (b === 'plateau' && h < .3 && h2 < .4) return V20_FL.pale[h < .12 ? 1 : 0];                                    // bleached grass
  if (b === 'south' && h < .3 && h2 < .3) return V20_FL.leaf[h < .12 ? 1 : 0];                                      // fallen leaves
  return col;
}
// trees: blossom on the terraces, more open on the heath and the plateau, none on a cliff
function v17Forest(x, y) {
  const lv = v17Lv(x, y), b = v20Biome(x, y, lv); let cut = {bad: .5, plateau: .3, swamp: .1, glade: .3, hollow: -.06, south: -.04, sea: 3}[b] || 0;
  if (y < 300 && x > 7500) cut += 3;
  const q = v17CliffAt(x, y + 6, V17_CL || v17Build()) || v17CliffAt(x, y, V17_CL) || v17CliffAt(x, y - 8, V17_CL); if (q) cut += 3;
  return cut;
}
// v0.19: cherries are their own trees now, and few: a grove round the cherry stair and a ring of them outside the haven's wall
function v17CherryZone(x, y) {
  if (Math.hypot(x - 2560, y - 3400) < 320) return true;
  const H = HAVEN_W, ex = Math.max(H.x0 - x, 0, x - H.x1), ey = Math.max(H.y0 - y, 0, y - H.y1), e = Math.hypot(ex, ey);
  return e > 20 && e < 340 && y > H.y1 - 40;
}
function v17TreeKind(x, y) { const lv = v17Lv(x, y); if (lv === 1 && x < 3300 && v17CherryZone(x, y) && wlH(x, y, 191) < .5) return 'cherry17_' + (wlH(x, y, 192) * 3 | 0);
  const b = v20Biome(x, y, lv), h = wlH(x, y, 193), v = wlH(x, y, 194) * 5 | 0, v3 = v % 3;
  if (b === 'hollow') return h < .5 ? 'rain20_' + v3 : h < .75 ? 'pine_spruce_' + v3 : 'oak_deep_' + v;
  if (b === 'swamp') return h < .6 ? 'willow20_' + v3 : h < .7 ? 'dead20_' + v3 : 'oak_deep_' + v;
  if (b === 'bad') return 'dead20_' + v3;
  if (b === 'south') return h < .4 ? 'oak_deep_' + v : h < .8 ? 'pine_wildpine_' + v3 : 'oak_wild_' + v;
  if (b === 'plateau') return h < .6 ? 'pine_scrubpine_' + v3 : 'dead20_' + v3;
  if (b === 'glade') return h < .6 ? 'oak_wood_' + v : 'rain20_' + v3;
  return null; }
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

// ---- the old highway, decades gone: faded slabs, a broken ghost of a centre line, potholes holding rain or weeds, edges crumbled
// back into the grass in ragged bites, and grass pushing up through every joint and crack (all placed by hand-rules per bay, no noise)
const HW = {a: hexC('8a847a'), b: hexC('7e786f'), l: hexC('a8a294'), d: hexC('645e56'), cr: hexC('4c463f'), ln: hexC('c8bc96'), lnd: hexC('a69e86'),
  wd: hexC('6e9a44'), wl: hexC('94bc56'), wk: hexC('4e7a38'), pw: hexC('5e8290'), pwl: hexC('a4c8cc'), pwd: hexC('3e5866'), mud: hexC('5a4a3a')};
const V17_HWSEG = () => WL_SEGS.filter(s => s.k === 'hwy');
let V17_HWS = null;
function v17Hwy(x, y, C, i, j, pal) {
  const pq = q => q === 11, G = pal || [HW.wd, HW.wl, HW.wk];
  if (!pq(C(i, j - 1)) && !pq(C(i, j - 2))) return HW.cr;
  // nearest centre line: along (down the road) and across (signed, + = east)
  const segs = V17_HWS || (V17_HWS = V17_HWSEG()); let bd = 99, bs = null, bt = 0, sx = 1;
  for (const s of segs) { const dx = s.bx - s.ax, dy = s.by - s.ay, L = dx * dx + dy * dy, t = L ? ((x - s.ax) * dx + (y - s.ay) * dy) / L : 0, tc = Math.max(0, Math.min(1, t)), ex = s.ax + dx * tc - x, ey = s.ay + dy * tc - y, dd = Math.hypot(ex, ey); if (dd < bd) { bd = dd; bs = s; bt = tc; sx = ex < 0 ? 1 : -1; } }
  const along = bs ? Math.round(bs.ay + (bs.by - bs.ay) * bt) : y, across = bd * sx, bay = Math.floor(along / 23), k = ((along % 23) + 23) % 23;
  const edge = 15 - Math.abs(across);                                   // px in from the road's edge
  // 1 crumbled edges: each 7 px of edge, on each side, a hand-cut bite 0-7 px deep (deeper bites every few metres)
  const side = across < 0 ? 0 : 1, bi = Math.floor(along / 7), bh = wlH(bi, side, 251), bite = bh < .3 ? 0 : bh < .55 ? 2 : bh < .8 ? 4 : 7;
  const step = [0, 1, 1, 0, 0, -1, 0][((along % 7) + 7) % 7], bw = Math.max(0, bite + (bite ? step : 0));
  if (edge < bw) { const tf = ((x * 3 + y) % 5 === 0); return tf ? G[1] : G[0]; }                      // grass has the edge back
  if (edge < bw + 1) return across < 0 ? HW.l : HW.d;                                                     // the broken lip of the slab
  if (edge < bw + 2 && wlH(bi, side, 252) < .5) return HW.cr;                                             // a crack along the break
  // 2 potholes: one in most bays, sat off the line; rain in some, weeds and mud in the rest
  if (wlH(bay, 7, 253) < .62) { const pc = along - k + 11 + ((wlH(bay, 8, 254) * 6 | 0) - 3), pa = (wlH(bay, 9, 255) - .5) * 18, rx = 3 + (wlH(bay, 10, 256) * 4 | 0), ry = 2 + (wlH(bay, 11, 257) * 2 | 0);
    const ex = (across - pa) / rx, ey = (along - pc) / ry, e = ex * ex + ey * ey;
    if (e < 1.7) { const wet = wlH(bay, 12, 258) < .5;
      if (e >= 1) return ey < -.2 || ex < -.4 ? HW.d : HW.l;                                              // the rim: shaded far wall, lit near edge
      if (ey < -.45) return HW.cr;                                                                          // the hole's own shadow under its top-left wall
      if (wet) return (ey < 0 && ex > -.2 && ex < .5) ? HW.pwl : ey > .5 ? HW.pwd : HW.pw;                 // standing rain, a sky glint
      return ((Math.round(across) + along) % 3 === 0) ? G[1] : ey > .3 ? HW.mud : G[0]; } }
  // 3 the slabs: poured in bays, each bay faded a touch differently
  let col = wlH(bay, 3, 241) < .5 ? HW.a : HW.b;
  if (k === 0) { const tx = Math.round(across) + 15; return (wlH(bay, tx >> 2, 259) < .45) ? (tx % 4 === 1 ? G[1] : G[0]) : HW.cr; }   // the joint: grass in it
  if (k === 1 && wlH(bay, (Math.round(across) + 15) >> 2, 259) < .45 && (Math.round(across) & 1)) return G[2];
  // 4 the centre line: a ghost of a dash here and there, flaked
  if (Math.abs(across) < 1 && wlH(bay, 4, 242) < .45 && k > 4 && k < 15) return (k + Math.round(along / 3)) % 4 === 0 ? col : k === 5 ? HW.ln : HW.lnd;
  // 5 cracks: hand-cut zigzags off the joints, each with weeds pushing out of it
  if (wlH(bay, 5, 243) < .7) { const cx0 = Math.round((wlH(bay, 6, 244) - .5) * 22), zx = cx0 + [0, 1, 1, 2, 1, 1, 0, -1, -1, 0, 1, 2, 2, 3, 3, 2][k % 16], ax = Math.round(across);
    if (ax === zx && k < 16) return k < 4 || (k > 8 && k < 11) ? G[0] : HW.cr; if (ax === zx + 1 && k < 16) return k < 3 ? G[1] : k % 4 === 1 ? HW.l : col; if (ax === zx - 1 && k === 1) return G[2]; }
  // a lit top lip where the slab meets the north, a shaded south edge
  if (!pq(C(i, j - 1))) return HW.l; if (!pq(C(i, j + 1))) return HW.d;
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

// ---- v0.19 s2: the creek crossing under the cherry stair, drawn as one piece ------------------------------------------------------
// a plank bridge in 3/4 squared to the path (the road now runs straight north-south over the creek), rails with lit tops and dark
// sides, posts standing on a dark ground line, the water's cool shadow under the deck's lee; and the stair's cheek walls stood up
// as parapets that sort with the boy, so the wall in front of him covers him
let V17_BR = null;
function v17BrInit() {
  if (V17_BR) return V17_BR; const x = 2622; let y0 = 0, y1 = 0;
  for (let y = 3440; y < 3600; y++) { const c = wlClass(x, y, segsNear(x - 1, y - 1, x + 1, y + 1, 30)); if (c === 4 || c === 2) { if (!y0) y0 = y; y1 = y; } else if (y0) break; }
  if (!y0) { y0 = 3482; y1 = 3522; }
  const B = {x, y0: y0 - 6, y1: y1 + 5, wy0: y0, wy1: y1, st: null};
  const cl = (V17_CL || v17Build()).find(c => c.dir === 'h' && c.hi === 'n' && c.a0 <= 2560 && c.a1 >= 2660);
  if (cl) { let u = 2600 - cl.a0, s0 = -1, s1 = -1; for (let k = 0; k < 120 && s0 < 0; k++) for (const d of [k, -k]) if (cl.ST[u + d] === 1 && s0 < 0) { u += d; s0 = s1 = u; }
    if (s0 >= 0) { while (cl.ST[s0 - 1] === 1) s0--; while (cl.ST[s1 + 1] === 1) s1++; B.st = {xl: cl.a0 + s0, xr: cl.a0 + s1, top: cl.E[s0], foot: cl.E[s0] + cl.F[s0]}; } }
  V17_BR = B; return B;
}
const BRC = {ol: '#4a2c22', lit: '#f0c486', hi: '#d8a062', m: '#b07a48', d: '#865838', sh: '#5e4040', wsh: 'rgba(28,64,88,.42)', fo: '#d8f4ee', gl: '#3e3032'};
function v17BrDeck() {
  const B = v17BrInit(), x0 = B.x - 15, x1 = B.x + 14, R = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  R(BRC.wsh, x1 + 1, B.wy0, 4, B.wy1 - B.wy0 + 1); R(BRC.wsh, x0 + 3, B.y1 + 1, x1 - x0, 2);          // the deck's shadow on the water (light from the top left)
  const f = Math.floor(anim * 6) % 6;                                                                   // the water slipping under: a few hand-set foam marks, moving
  for (const [dx, dy] of [[-4, 6], [-6, 15], [-3, 24], [-5, 33]]) if (B.wy0 + dy < B.wy1 - 1) { R(BRC.fo, x0 + dx - ((f + dy) % 3), B.wy0 + dy, 2, 1); R(BRC.fo, x1 + 6 + ((f + dy) % 3), B.wy0 + dy + 2, 2, 1); }
  R(BRC.ol, x0, B.y0, x1 - x0 + 1, B.y1 - B.y0 + 1);                                                    // the outline
  const knots = [3, 11, 7, 19, 14, 5, 22, 9, 17, 2, 12, 20];
  for (let y = B.y0 + 1, k = 0; y < B.y1 - 2; y += 4, k++) { const sh = k % 3 === 1 ? 1 : 0;            // planks across the way, each 4 px: lit edge, two mid, a cool seam
    R(BRC.hi, x0 + 1 + sh, y, x1 - x0 - 1 - sh, 1); R(BRC.m, x0 + 1, y + 1, x1 - x0 - 1, 2); R(BRC.sh, x0 + 1, y + 3, x1 - x0 - 1, 1);
    R(BRC.lit, x0 + 2 + sh, y, 6 + (k % 4), 1); R(BRC.d, x0 + 1 + knots[k % 12], y + 1, 2, 1);                // a sun-bleached end; a knot
    R(BRC.d, x0 + 3, y + 1, 1, 1); R(BRC.d, x1 - 3, y + 1, 1, 1); }                                     // the nails over the stringers
  R(BRC.d, x0 + 1, B.y0 + 1, 2, B.y1 - B.y0 - 2); R(BRC.sh, x1 - 2, B.y0 + 1, 2, B.y1 - B.y0 - 2);         // the stringers: the left one lit, the right in shade
  R(BRC.hi, x0 + 1, B.y0 + 1, 1, B.y1 - B.y0 - 2);
  R(BRC.d, x0 + 1, B.y1 - 2, x1 - x0 - 1, 2); R(BRC.gl, x0, B.y1, x1 - x0 + 1, 1);                      // the deck's front face and its ground line
}
function v17BrPost(x, y, top) {   // a post standing on its foot (x, y): lit left, cool right, a lit cap, the ground line round its foot
  const R = (c, xx, yy, w, h) => { g.fillStyle = c; g.fillRect(xx, yy, w, h); };
  R(BRC.gl, x - 3, y, 7, 1); R('rgba(40,30,40,.3)', x + 2, y - 1, 4, 2);
  R(BRC.ol, x - 2, y - 12, 5, 12); R(BRC.hi, x - 1, y - 11, 1, 10); R(BRC.m, x, y - 11, 1, 10); R(BRC.sh, x + 1, y - 11, 1, 10); R(BRC.lit, x - 1, y - 12, 2, 1);
  if (top) R(BRC.fo, x - 3, y + 1, 2, 1);
}
function v17BrRail(x, ya, yb) {   // the rail between two posts: a lit top and a dark side
  const R = (c, xx, yy, w, h) => { g.fillStyle = c; g.fillRect(xx, yy, w, h); };
  R(BRC.ol, x - 2, ya - 10, 5, yb - ya + 3); R(BRC.lit, x - 1, ya - 10, 3, yb - ya); R(BRC.d, x - 1, yb - 10, 3, 1);
  R(BRC.sh, x + 1, ya - 9, 1, yb - ya - 1);
}
function v17Parapet(xl, top, foot, left) {   // a cheek wall of the stair stood up 6 px above the lip: cap lit, inner face (left: shade, right: lit)
  const R = (c, x, y, w, h) => { g.fillStyle = `rgb(${c})`; g.fillRect(x, y, w, h); }, h = foot - top;
  R(RK.ln, xl, top - 6, 7, h + 6);
  R(RK.lip, xl + 1, top - 5, 5, 2); R(RK.l, xl + 1, top - 3, 5, 2);
  for (let y = top - 1; y < foot - 1; y++) { const r = (y - top + 11) % 11;
    if (left) { R(r === 10 ? RK.ln : RK.l, xl + 1, y, 3, 1); R(r === 10 ? RK.ln : RKT[4], xl + 4, y, 2, 1); }
    else { R(r === 10 ? RK.ln : RKT[0], xl + 1, y, 2, 1); R(r === 10 ? RK.d : RK.m, xl + 3, y, 3, 1); } }
  R(RK.ft, xl - 1, foot - 1, 9, 2);
}
function v17CrossItems(out) {
  if (scene !== 'wild') return; const B = v17BrInit(); if (Math.abs(hero.x - B.x) > 700 || Math.abs(hero.y - B.y0) > 500) return;
  out.push({x: B.x, y: B.y0 - 40, hw: 18, hh: 1, d: v17BrDeck});
  const ys = [B.y0 + 2, (B.y0 + B.y1) >> 1, B.y1]; for (const px of [B.x - 15, B.x + 15]) for (let i = 0; i < 3; i++) { const y = ys[i];
    out.push({x: px, y, hw: 3, hh: 12, d: () => { if (i) v17BrRail(px, ys[i - 1], y); v17BrPost(px, y, i === 1); }}); }
  if (B.st) { const S = B.st; out.push({x: S.xl + 3, y: S.foot, hw: 4, hh: S.foot - S.top + 6, d: () => v17Parapet(S.xl, S.top, S.foot, true)});
    out.push({x: S.xr - 3, y: S.foot, hw: 4, hh: S.foot - S.top + 6, d: () => v17Parapet(S.xr - 6, S.top, S.foot, false)}); }
}

// v0.20: the dry areas keep their ground bare: most green clumps and bushes stay out of the badlands and the pale fells
wlAdd = (orig => function (s, x, y, o) {
  if (V17_ON && s && /^dead20_/.test(s) && v20Biome(x, y) === 'bad' && wlH(x, y, 402) < .72) return null;   // a lone bent tree, not a thicket
  if (V17_ON && s && /^(grass_|bush_)/.test(s)) { const b = v20Biome(x, y); if ((b === 'bad' || b === 'plateau') && wlH(x, y, 401) < (s[0] === 'g' ? .75 : .95)) return null; }
  return orig(s, x, y, o); })(wlAdd);
