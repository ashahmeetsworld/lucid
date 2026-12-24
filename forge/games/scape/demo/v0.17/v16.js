// =====================================================================================================================
// v0.16 · ONE STYLE (v16.js). His note on v0.15: "with my grass and other parts of the outland, youve gone back to the
// splotchiness... it looks like camo print" / "fences should like this [ref]... this is again part of the 3/4 isometric view rule" /
// "similarly paths should look like this" / "some parts of the world dont feel consistent visually".
// So the outlands are brought onto the ranch and the haven's own look:
//   · ground: one calm grass tone per country (the ranch's own 639f44 by the farms, drifting gently darker toward the old woods),
//     hand-placed sprigs, flowers and pebbles; no noise patches, no worn-earth stains, no forest-shade blotches
//   · roads: smooth curves (centripetal Catmull-Rom through the old points), one clean fill, a dark bank lip on the far edge,
//     a crisp light lip on the near edge, a dark grass rim all round; wheel ruts as clean lines on the roads and tracks
//   · water: smooth banks, a clean foam line, glints as hand-placed dashes
//   · paving: flags laid in rows that step on the 3/4 diagonal, each with a lit top-left and a dark bottom-right edge
//   · fences: every run redrawn in 3/4 (chunky posts with a lit top and a dark side face, rails that step along the run and
//     cast a small shadow) for horizontal, vertical and diagonal runs; the grey wire fences, the gates, the pickets,
//     the bridge posts and the broken fence too
//   · the old top-down boulders and pebbles are swapped for the 3/4 ones (rock15 / boulder15)
// =====================================================================================================================
const V16_ATLAS_H = 230;
// ---- smooth roads and water: every polyline becomes a centripetal Catmull-Rom curve, cut into ~6 px pieces ----------------
function v16Smooth(P, step = 6) {
  if (P.length < 3) return P.map(p => p.slice());
  const out = [P[0].slice()], E = [[2 * P[0][0] - P[1][0], 2 * P[0][1] - P[1][1]], ...P, [2 * P[P.length - 1][0] - P[P.length - 2][0], 2 * P[P.length - 1][1] - P[P.length - 2][1]]];
  for (let i = 1; i < E.length - 2; i++) {
    const p0 = E[i - 1], p1 = E[i], p2 = E[i + 1], p3 = E[i + 2], L = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), n = Math.max(1, Math.round(L / step));
    const tj = (a, b) => Math.pow(Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-3, .5);
    const t0 = 0, t1 = t0 + tj(p0, p1), t2 = t1 + tj(p1, p2), t3 = t2 + tj(p2, p3);
    for (let k = 1; k <= n; k++) { const t = t1 + (t2 - t1) * k / n;
      const L_ = (a, b, ta, tb) => [(tb - t) / (tb - ta) * a[0] + (t - ta) / (tb - ta) * b[0], (tb - t) / (tb - ta) * a[1] + (t - ta) / (tb - ta) * b[1]];
      const A1 = L_(p0, p1, t0, t1), A2 = L_(p1, p2, t1, t2), A3 = L_(p2, p3, t2, t3), B1 = L_(A1, A2, t0, t2), B2 = L_(A2, A3, t1, t3), C = L_(B1, B2, t1, t2);
      out.push(k === n ? p2.slice() : C); } }
  return out;
}
{ const roads = [];
  // the main road meets the ranch's own track (10-14 px wide at x 2448-2462 on the ranch picture's top edge) and the haven's own
  // path (50 px wide at x 2390-2439 on the haven picture's bottom edge): it narrows / widens into each over its last ~100 px
  const taper = (r, y, hw) => r.id !== 'main' ? hw : y > 4560 ? hw - 4 * wlClamp((y - 4560) / 100, 0, 1) : y < 830 ? hw + 14 * wlClamp((830 - y) / 80, 0, 1) : hw;
  for (const r of WL_ROADS) { const pts = r.id === 'main' ? r.pts.map((p, i) => i === 0 ? [2455, 4668] : i === r.pts.length - 2 ? [2412, 800] : i === r.pts.length - 1 ? [2414, 744] : p) : r.id === 'east' ? r.pts.map((p, i) => i === r.pts.length - 1 ? [9200, 1996] : p) : r.pts;
    const S = v16Smooth(pts); for (let i = 0; i < S.length - 1; i++) roads.push({ax: S[i][0], ay: S[i][1], bx: S[i + 1][0], by: S[i + 1][1], hw: taper(r, (S[i][1] + S[i + 1][1]) / 2, WL_HW[r.k]), k: r.k, road: r.id}); }
  for (const [P, hw] of [[WL_CREEK, WL_CREEK_HW], [WL_RIVER, 20]]) { const S = v16Smooth(P, 8); for (let i = 0; i < S.length - 1; i++) roads.push({ax: S[i][0], ay: S[i][1], bx: S[i + 1][0], by: S[i + 1][1], hw, k: 'creek'}); }
  WL_SEGS.length = 0; for (const s of roads) WL_SEGS.push(s); }
// the class of one ground pixel (v0.15's classes, but every edge is a clean shape: no noise wobble on roads, water or ponds)
function wlClass(x, y, segs) {
  if (inHole(x, y)) return 5;
  if (x >= LANE.x0 && x < LANE.x1 && y >= LANE.yb - 8 && y < LANE.y1) return 8;
  if ((x > 2700 && x < 3300 && y > 600 && y < 700) || (x > 8900 && x < 10000 && y > 690 && y < 2000)) { const pv = paveAt(x, y); if (pv) return pv.k === 'cob' ? 9 : 10; }
  for (const p of WL_PLANKS) if (x >= p[0] && x <= p[2] && y >= p[1] && y <= p[3]) return 4;
  let road = 99, water = 99;
  for (const s of segs) { const d = segD(x, y, s.ax, s.ay, s.bx, s.by) - s.hw; if (s.k === 'creek') { if (d < water) water = d; } else if (d < road) road = d; }
  for (const p of WL_PONDS) { const dx = x - p.x, dy = y - p.y; if (Math.abs(dx) > p.rx * 1.2 || Math.abs(dy) > p.ry * 1.2) continue; const a = Math.atan2(dy / p.ry, dx / p.rx), lobe = 1 + .05 * Math.sin(3 * a + p.x * .01) + .03 * Math.sin(5 * a + p.y * .01);   // a hand-drawn shape: two gentle lobes, never noise
    const e = Math.sqrt((dx / p.rx) ** 2 + (dy / p.ry) ** 2) / lobe; const d = (e - 1) * Math.min(p.rx, p.ry); if (d < water) water = d; }
  if (water < 0) { if (road < 0 && Math.hypot(x - WASHED[0], y - WASHED[1]) > 26) return 4; return 2; }
  if (road < 0) return 1;
  for (const f of WL_FIELDS) if (x >= f.x0 && x < f.x1 && y >= f.y0 && y < f.y1) {
    if (f.k === 'wheat') { const e = Math.min(x - f.x0, f.x1 - 1 - x, y - f.y0), rag = 1 + (wlH(x >> 2, y >> 3, 91) * 4 | 0);   // a hand-cut ragged edge (per 4 px), not noise
      if (e < rag - 1) return 0; if (y - f.y0 < 2 && ((x - f.x0 + 1) % 4) !== 2) return 0; return 6; }
    return f.k === 'orchard' ? 7 : 3; }
  return 0;
}
// ---- the grass: one tone per country (+ the sprigs' light and dark), drifting smoothly; the ranch's own green by the farms -------
const WL_PAL16 = [   // base, sprig light, sprig dark / rim, forest floor
  ['639f44', '7cb944', '4f8a3a', '4a8238'], ['619c43', '79b543', '4d873a', '467e36'], ['72a046', '8cb850', '5c8a3a', '527c36'],
  ['5a9640', '72ae4a', '467e38', '3e7236'], ['4c8644', '62a052', '3a6e3c', '33623a']].map(r => r.map(hexC));
function wlPal16(t) { const i = Math.min(3, Math.floor(t)), k = t - i; return WL_PAL16[0].map((_, j) => WL_PAL16[i][j].map((v, c) => Math.round(v + (WL_PAL16[i + 1][j][c] - v) * k))); }
// a sprig: hand-drawn little grass marks on a jittered 11 x 9 grid (four shapes, light or dark), never a repeated stamp row
const SPRIGS = [[[0, 0], [1, -1], [2, 0]], [[0, 0], [0, -1], [2, 0], [3, -1]], [[0, 0], [1, -1], [1, -2], [2, 0], [3, -1]], [[0, 0], [2, -1], [1, 0]]];
function sprig16(x, y) {
  const cx = Math.floor(x / 11), cy = Math.floor(y / 9), h = wlH(cx, cy, 133); if (h > .3) return 0;
  const tx = cx * 11 + 2 + (wlH(cx, cy, 134) * 6 | 0), ty = cy * 9 + 3 + (wlH(cx, cy, 135) * 4 | 0), sh = SPRIGS[(wlH(cx, cy, 136) * 4) | 0], dx = x - tx, dy = y - ty;
  for (const [a, b] of sh) if (a === dx && b === dy) return h < .12 ? 2 : 1;
  return 0;
}
// a pebble: two light pixels on one dark (rare, hand-placed feel)
function pebble16(x, y) {
  const cx = Math.floor(x / 37), cy = Math.floor(y / 29), h = wlH(cx, cy, 141); if (h > .22) return 0;
  const tx = cx * 37 + 4 + (wlH(cx, cy, 142) * 28 | 0), ty = cy * 29 + 4 + (wlH(cx, cy, 143) * 20 | 0), dx = x - tx, dy = y - ty;
  if (dy === 0 && (dx === 0 || dx === 1)) return 1; if (dy === 1 && (dx === 0 || dx === 1)) return 2; return 0;
}
// a pebble on a path: a lit stone and its dark underside
function pathPeb16(x, y) {
  const cx = Math.floor(x / 23), cy = Math.floor(y / 17), h = wlH(cx, cy, 151); if (h > .28) return 0;
  const tx = cx * 23 + 3 + (wlH(cx, cy, 152) * 16 | 0), ty = cy * 17 + 3 + (wlH(cx, cy, 153) * 10 | 0), dx = x - tx, dy = y - ty;
  if (dy === 0 && dx >= 0 && dx <= (h < .1 ? 1 : 0)) return 1; if (dy === 1 && dx >= 0 && dx <= (h < .1 ? 1 : 0)) return 2; return 0;
}
// paths: one clean fill (the ranch's own dirt), its lips and its rut lines; the old country's trails a touch darker, same family
const P16 = {fill: hexC('c7a165'), lit: hexC('d3af71'), side: hexC('aa844d'), lip: hexC('7e5d35'), rut: hexC('b48e56'), peb: hexC('ece0c4'), pebd: hexC('8e6c42')};
const P16W = {fill: hexC('bc9a62'), lit: hexC('cca86c'), side: hexC('a07c48'), lip: hexC('6e5232'), rut: hexC('a2844e'), peb: hexC('d8ccb4'), pebd: hexC('7a6040')};
// paving: flags laid in rows that step on the 3/4 diagonal (each row shifted 3 px), each flag with a lit top and left, a dark
// bottom and right, one flat fill (two stone tones, picked per flag, never noise)
function cityFlag(x, y) {
  const row = Math.floor(y / 7), r = y - row * 7, off = (row * 3) % 12, u = ((x + off) % 12 + 12) % 12, col = Math.floor((x + off) / 12), h = hvH(col, row, 33) % 10;
  const fill = h < 6 ? LANE_SS[3] : LANE_SS[2];
  if (r === 6 || u === 11) return LANE_SS[1];                 // the joint (dark)
  if (r === 5 || u === 10) return [fill[0] * .86 | 0, fill[1] * .86 | 0, fill[2] * .86 | 0];   // the flag's shaded bottom / right lip
  if (r === 0 || u === 0) return LANE_SS[4];                  // its lit top / left lip
  return fill;
}
// ---- one ground chunk (day colours) ---------------------------------------------------------------------------------------------
function wlChunkDay(ci, cj) {
  const S_ = WL.CH, x0 = ci * S_, y0 = cj * S_, P = 10, CW = S_ + 2 * P, CHh = S_ + 2 * P;
  const segs = segsNear(x0 - 14, y0 - 14, x0 + S_ + 14, y0 + S_ + 14, 8);
  const cls = new Uint8Array(CW * CHh);
  for (let j = 0; j < CHh; j++) for (let i = 0; i < CW; i++) cls[j * CW + i] = wlClass(x0 + i - P, y0 + j - P, segs);
  const C = (i, j) => cls[(j + P) * CW + i + P];
  const id = new ImageData(S_, S_), d = id.data;
  const rsegs = segs.filter(s => s.k === 'road' || s.k === 'track');
  for (let j = 0; j < S_; j++) for (let i = 0; i < S_; i++) {
    const x = x0 + i, y = y0 + j, c = C(i, j), o = (j * S_ + i) * 4; let col = null;
    if (c === 5) { d[o + 3] = 0; continue; }
    if (c === 8) { col = laneCol(x, y); d[o] = col[0]; d[o + 1] = col[1]; d[o + 2] = col[2]; d[o + 3] = 255; continue; }
    const t = wlBiome(x, y), wild = t > 3.2;
    if (c === 0 || c === 7) {
      const pal = wlPal16(t), deep = false;   // v0.16: one calm tone everywhere (no forest-floor patches: the canopies and their shadows give the depth)
      col = deep ? pal[3] : pal[0];
      const sp = sprig16(x, y); if (sp) col = sp === 1 ? (deep ? pal[2] : pal[1]) : pal[2];
      if (!deep) { const pb = pebble16(x, y); if (pb) col = pb === 1 ? [0xb4, 0xae, 0x9c] : [0x6a, 0x64, 0x58]; }
      // the dark rim: round every path, under every bank, field, wheat and plank edge (a clean 1-2 px band)
      const up = C(i, j - 1), up2 = C(i, j - 2), lf = C(i - 1, j), rt = C(i + 1, j), dn = C(i, j + 1);
      const hard = q => q === 1 || q === 9 || q === 10;
      if (hard(up) || hard(lf) || hard(rt) || hard(dn)) col = pal[2];
      else if (hard(up2)) col = [pal[2][0] + pal[0][0] >> 1, pal[2][1] + pal[0][1] >> 1, pal[2][2] + pal[0][2] >> 1];
      if (up === 2 || up === 3) col = pal[2];
      if (up2 === 6 && up === 6) col = pal[2]; else if (up === 6 || up2 === 6) col = [Math.max(0, pal[2][0] - 10), Math.max(0, pal[2][1] - 12), Math.max(0, pal[2][2] - 6)];
      if (c === 0 && (up === 4 || up2 === 4)) col = pal[2];
      if (c === 7 && ((x >> 2) + (y >> 2)) % 9 === 0 && wlH(x >> 2, y >> 2, 3) < .3) col = pal[1];
      if (!deep && t < 3) { const fl = wlFlower(x, y); if (fl) col = fl; }
      col = holeTint(col, pal[0], x, y);
    } else if (c === 1) {
      const Q = wild ? P16W : P16; col = Q.fill;
      const pq = q => q === 1 || q === 4 || q === 5, upP = pq(C(i, j - 1)), dnP = pq(C(i, j + 1)), lfP = pq(C(i - 1, j)), rtP = pq(C(i + 1, j));
      if (rsegs.length) { let bd = 99, bs = null; for (const s of rsegs) { const dd = segD(x, y, s.ax, s.ay, s.bx, s.by); if (dd < bd) { bd = dd; bs = s; } }   // two clean wheel ruts
        if (bs && Math.abs(bd - bs.hw * .45) < .6) col = Q.rut; }
      const pb = pathPeb16(x, y); if (pb) col = pb === 1 ? Q.peb : Q.pebd;
      if (!upP) col = Q.lip;                                          // the far bank's dark lip
      else if (!dnP) col = Q.lit;                                     // the near edge: a crisp light lip
      else if (!lfP || !rtP) col = Q.side;
    } else if (c === 2) {
      const a1 = C(i, j - 1) !== 2, a2 = C(i, j - 2) !== 2, a3 = C(i, j - 3) !== 2, a4 = C(i, j - 4) !== 2;
      const W_ = WL_WATER;
      const b1 = C(i, j + 1) !== 2, b2 = C(i, j + 2) !== 2, b3 = C(i, j + 3) !== 2, b4 = C(i, j + 4) !== 2;
      const nearPl = C(i, j - 1) === 4 || C(i, j - 2) === 4 || C(i, j - 3) === 4, shPl = C(i - 1, j) === 4 || C(i - 2, j) === 4 || C(i - 3, j) === 4 || C(i, j - 4) === 4 || C(i, j - 5) === 4 || C(i, j - 6) === 4;
      const st = wlH(x >> 2, (y + (x >> 2)) >> 1, 93) < .45;
      col = a1 ? WL_BANKN[0] : a2 ? WL_BANKN[1] : a3 ? WL_WSH : a4 ? WL_FOAM : W_[0];
      if (nearPl) col = C(i, j - 1) === 4 ? WL_PLANK[1] : C(i, j - 2) === 4 ? [0x4a, 0x2c, 0x18] : [0x2a, 0x1a, 0x0e];
      else if (!a1 && !a2 && b1) col = st ? WL_STONEB[2] : WL_BANKS[2];
      else if (!a1 && !a2 && b2) col = st ? WL_STONEB[1] : WL_BANKS[1];
      else if (!a1 && !a2 && b3) col = st ? WL_STONEB[0] : WL_BANKS[0];
      else if (!a1 && !a2 && b4) col = W_[3];
      else if (shPl && !a1) col = WL_WSH;
      if (!a1 && !a2 && !a3 && !a4 && !b1 && !b2 && !b3 && !b4 && !nearPl && !shPl) {
        const sideL = C(i - 1, j) !== 2, sideR = C(i + 1, j) !== 2;
        if (sideL && C(i - 1, j) !== 4) col = WL_BANKN[1]; else if (sideR) col = WL_FOAM;
        else { const deep = C(i, j - 9) === 2 && C(i, j + 6) === 2 && C(i - 8, j) === 2 && C(i + 8, j) === 2; col = deep ? W_[1] : W_[0]; if (wild && deep) col = W_[3];
          const gx = Math.floor(x / 19), gy = Math.floor(y / 11), gh = wlH(gx, gy, 17);   // glints: short hand-placed dashes
          if (gh < .35) { const tx = gx * 19 + 3 + (wlH(gx, gy, 18) * 10 | 0), ty = gy * 11 + 3 + (wlH(gx, gy, 19) * 6 | 0); if (y === ty && x >= tx && x < tx + 3 + (gh < .15 ? 2 : 0)) col = W_[2]; } }
      }
    } else if (c === 3) {
      const F_ = WL_FIELDS.find(q => x >= q.x0 && x < q.x1 && y >= q.y0 && y < q.y1), r = F_ ? (y - F_.y0) % 9 : y % 9;
      col = r === 0 ? [0x9a, 0x72, 0x48] : r === 1 ? WL_SOIL[2] : r < 4 ? WL_SOIL[0] : r < 6 ? [0x4a, 0x32, 0x1c] : WL_SOIL[1];
      if (C(i, j - 1) !== 3) col = [0x9a, 0x72, 0x48]; if (C(i, j + 1) !== 3 || C(i, j + 2) !== 3) col = [0x3a, 0x26, 0x16]; else if (C(i, j + 3) !== 3) col = [0x5a, 0x3c, 0x22];
    } else if (c === 6) {
      const F_ = WL_FIELDS.find(q => x >= q.x0 && x < q.x1 && y >= q.y0 && y < q.y1); col = wheatCol(x, y, F_);
      if (C(i, j + 1) !== 6) col = [0x5a, 0x40, 0x1c]; else if (C(i, j + 2) !== 6 || C(i, j + 3) !== 6 || C(i, j + 4) !== 6) col = ((x + (y >> 1)) % 3 === 0) ? [0x8a, 0x6a, 0x2a] : ((x % 3) === 1 ? [0xc0, 0x9a, 0x3e] : [0xa8, 0x86, 0x34]);
    } else if (c === 9 || c === 10) {
      const ox = x % 1792, oy = y;
      if (c === 10) { col = cityFlag(x, y); const pv = q => q === 9 || q === 10;
        if (!pv(C(i, j + 1))) col = LANE_CB[0]; else if (!pv(C(i, j + 2))) col = LANE_CB[1]; else if (!pv(C(i, j + 3))) col = LANE_CB[4];
        else if (!pv(C(i - 1, j)) || !pv(C(i + 1, j)) || !pv(C(i, j - 1))) col = LANE_CB[3]; }
      else { const q = laneCobble(ox, oy); col = q[0] === 'c' ? LANE_CB[+q[1]] : LANE_SS[+q[1]]; }
      if (C(i, j - 1) !== c && C(i, j - 1) !== 9 && C(i, j - 1) !== 10) col = LANE_DK;
    } else if (c === 4) {
      const r = y % 4; col = r === 3 ? WL_PLANK[3] : r === 0 ? WL_PLANK[2] : (x * 13 + (y >> 2) * 7) % 23 === 0 ? WL_PLANK[1] : WL_PLANK[0];
      if (C(i, j + 1) !== 4) col = WL_PLANK[3];
      if (C(i - 1, j) === 2 || C(i - 1, j) === 0) col = WL_PLANK[3]; else if (C(i - 2, j) === 2) col = WL_PLANK[2];
      if (C(i + 1, j) === 2 || C(i + 1, j) === 0) col = WL_PLANK[3]; else if (C(i + 2, j) === 2) col = WL_PLANK[1];
    }
    d[o] = col[0]; d[o + 1] = col[1]; d[o + 2] = col[2]; d[o + 3] = 255;
  }
  return id;
}
// ---- fences in 3/4 ------------------------------------------------------------------------------------------------------------------
// palettes: o outline, d dark (shade side), m mid, l lit side, c the lit top cap; rails r1 lit top / r2 underside
const FPAL = {
  rail: {o: '#41331d', d: '#7e512c', m: '#a56f3b', l: '#cb924c', c: '#e3b26a', r1: '#cb924c', r2: '#8e5c30', H: 13, rails: [4, 9], kind: 'rail'},
  old: {o: '#2a2626', d: '#5a524e', m: '#7e7470', l: '#a39a90', c: '#c8c0b2', r1: '#c4c8d0', r2: '#5a5e66', H: 13, rails: [5, 10], kind: 'wire'},
  picket: {o: '#5a5048', d: '#b8b0a0', m: '#e2dccc', l: '#f6f0e0', c: '#fffaf0', r1: '#e2dccc', r2: '#9a9284', H: 11, rails: [6], kind: 'rail'},
};
const FSH = 'rgba(20,34,12,.30)';   // the small shadow a rail or a post casts on the grass
function v16Paint(x_, X0, Y0, Wd) {
  const out = {}; let cx = 0, cy = 0, rowH = 0;
  const mk = (name, w, h, ax, ay, fn, extra) => {
    const buf = new Array(w * h).fill(null);
    const S = {px(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < w && y < h) buf[y * w + x] = c; },
      sh(x, y) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < w && y < h && !buf[y * w + x]) buf[y * w + x] = FSH; },
      rect(x, y, ww, hh, c) { for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) S.px(x + i, y + j, c); }};
    fn(S);
    if (cx + w > Wd) { cx = 0; cy += rowH + 2; rowH = 0; }
    if (cy + h > V16_ATLAS_H) console.warn('v16: atlas full at', name);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = buf[y * w + x]; if (!c) continue; x_.clearRect(X0 + cx + x, Y0 + cy + y, 1, 1); x_.fillStyle = c; x_.fillRect(X0 + cx + x, Y0 + cy + y, 1, 1); }
    out[name] = {r: [X0 + cx, Y0 + cy, w, h], a: [ax, ay], b: [], s: null, g: false, pix: true, noSh: true, ...(extra || {})};
    cx += w + 2; rowH = Math.max(rowH, h);
  };
  // a post, foot at (px, py): 3 px wide (lit / mid / shade side) inside a dark outline, a lit top cap two rows deep
  const post = (S, px, py, F, Hh = F.H, shadow = true) => {
    if (shadow) { for (let k = 0; k < 3; k++) { S.sh(px + 2 + k, py); S.sh(px + 3 + k, py + 1); } }
    S.rect(px - 2, py - Hh - 1, 5, Hh + 2, F.o);
    for (let y = py - Hh; y <= py; y++) { S.px(px - 1, y, F.l); S.px(px, y, F.m); S.px(px + 1, y, F.d); }
    S.px(px - 1, py - Hh, F.c); S.px(px, py - Hh, F.c); S.px(px + 1, py - Hh, F.l); S.px(px - 1, py - Hh + 1, F.c); S.px(px, py - Hh + 1, F.l);
    if (F.kind === 'rail' && F !== FPAL.picket) S.px(px, py - Hh + 5, F.d);   // a knot
  };
  // a picket: 3 px plank with a pointed lit top
  const picket = (S, px, py, F) => { S.sh(px + 2, py + 1); S.sh(px + 3, py + 1);
    S.rect(px - 2, py - F.H + 1, 5, F.H, F.o); S.px(px, py - F.H, F.o); S.px(px - 1, py - F.H, F.o); S.px(px + 1, py - F.H, F.o); S.px(px, py - F.H - 1, F.o);
    for (let y = py - F.H + 1; y < py; y++) { S.px(px - 1, y, F.l); S.px(px, y, F.m); S.px(px + 1, y, F.d); } S.px(px, py - F.H, F.c); S.px(px - 1, py - F.H + 1, F.c); };
  // the rails from post A (ax, ay) to the next post (ax + sx, ay + sy): they step along the run, lit on top, dark under, with a shadow
  const rails = (S, ax, ay, sx, sy, F) => {
    const shallow = Math.abs(sx) >= Math.abs(sy);
    for (const hgt of F.rails) {
      const wire = F.kind === 'wire';
      if (shallow) { const n = Math.abs(sx), dir = Math.sign(sx);
        const ys = []; for (let c = 0; c <= n; c++) ys.push(ay - hgt + Math.round(sy * c / n) + (wire ? (c > n * .25 && c < n * .75 ? 1 : 0) : 0));
        for (let c = 1; c < n; c++) { const x = ax + c * dir, fy = ay + Math.round(sy * c / n); S.sh(x + 1, fy + 1 + (hgt > 6 ? 1 : 0)); }
        if (!wire) for (let c = 1; c < n; c++) { const x = ax + c * dir, y = ys[c], yp = ys[c - 1]; for (let yy = Math.min(y, yp) - 1; yy <= Math.max(y, yp) + 2; yy++) S.px(x, yy, F.o); }
        for (let c = 1; c < n; c++) { const x = ax + c * dir, y = ys[c]; if (wire) { S.px(x, y, F.r1); S.px(x, y + 1, F.r2); } else { S.px(x, y, F.r1); S.px(x, y + 1, F.r2); } } }
      else { const n = Math.abs(sy), dir = Math.sign(sy);
        // a run going back (N-S): the rail is seen from above, a lit top strip with its shade side; its shadow falls to the right
        for (let r = 1; r < n; r++) { const y = ay - hgt + r * dir, x = ax + Math.round(sx * r / n); S.sh(x + 5, y + hgt - 1); S.sh(x + 6, y + hgt - 1); }
        if (hgt !== F.rails[F.rails.length - 1]) continue;   // seen from above the rails stack: one strip
        // the rail is nailed to the posts' east face: a strip beside the posts (lit top, shade side), its shadow just east of it
        for (let r = 0; r <= n; r++) { const y = ay - hgt + r * dir, x = ax + 3 + Math.round(sx * r / n); if (!wire) { S.px(x - 1, y, F.o); S.px(x + 2, y, F.o); S.px(x, y, F.r1); S.px(x + 1, y, F.r2); } else { S.px(x, y, F.r1); S.px(x + 1, y, F.r2); } } } }
  };
  // every fence section the map needs (one sprite per distinct step), a lone post, and the gate posts
  const steps = new Set();
  for (const F of WL_FENCES) for (let i = 0; i < F.pts.length - 1; i++) for (const st of fenceSteps16(F.pts[i], F.pts[i + 1], F.k)) steps.add(F.k + ':' + st.sx + ':' + st.sy);
  for (const key of steps) { const [k, sx_, sy_] = key.split(':'), sx = +sx_, sy = +sy_, F = FPAL[k];
    const xa = Math.min(0, sx) - 3, xb = Math.max(0, sx) + 6, ya = Math.min(0, sy) - F.H - 3, yb = Math.max(0, sy) + 3, w = xb - xa + 1, h = yb - ya + 1;
    mk('f16_' + key, w, h, -xa, -ya, S => { const ax = -xa, ay = -ya; rails(S, ax, ay, sx, sy, F); post(S, ax, ay, F); }); }
  for (const k of ['rail', 'old']) mk('f16post_' + k, 9, FPAL[k].H + 6, 3, FPAL[k].H + 3, S => post(S, 3, FPAL[k].H + 3, FPAL[k]));
  mk('f16gatepost', 11, 22, 4, 19, S => { const F = {...FPAL.rail, H: 16}; post(S, 4, 19, F); S.px(4, 1, F.o); S.px(3, 2, F.c); S.px(4, 2, F.c); S.px(5, 2, F.l); });
  mk('f16bpost', 8, 10, 2, 7, S => post(S, 2, 7, {...FPAL.rail, H: 6}));
  // the locked gate on the dam paddock: two tall posts, three rails, a brace, a chain and a padlock
  mk('f16locked', 34, 22, 15, 19, S => { const F = FPAL.rail, ax = 2, bx = 28, fy = 19;
    for (let x = ax + 1; x < bx; x++) { S.sh(x + 1, fy + 1); }
    for (const h of [3, 8, 13]) { for (let x = ax + 1; x < bx; x++) { S.px(x, fy - h - 1, F.o); S.px(x, fy - h, F.r1); S.px(x, fy - h + 1, F.r2); S.px(x, fy - h + 2, F.o); } }
    for (let k = 0; k < 24; k++) { const x = ax + 2 + k, y = fy - 3 - Math.round(k * .42); S.px(x, y, F.d); }
    post(S, ax, fy, {...F, H: 16}); post(S, bx, fy, {...F, H: 16});
    S.rect(14, 8, 3, 4, '#5a5e66'); S.px(15, 9, '#c8ccd8'); S.px(15, 7, '#8a8e96'); S.px(14, 7, '#8a8e96'); S.px(16, 7, '#8a8e96'); });
  // a run of pickets (Kindlewick's cottage fronts), 64 wide, front-on, lit tops, a rail behind, a shadow under
  mk('f16picket', 68, 16, 33, 13, S => { const F = FPAL.picket, fy = 13;
    for (let x = 1; x < 66; x++) { S.px(x, fy - 7, F.o); S.px(x, fy - 6, F.r1); S.px(x, fy - 5, F.r2); S.px(x, fy - 4, F.o); S.sh(x + 1, fy + 1); }
    for (let x = 3; x < 66; x += 5) picket(S, x, fy, F); });
  // the broken fence by the empty cabin: one good post, a leaning one, a fallen one; a rail still up, a rail hanging
  mk('f16frag', 40, 22, 6, 18, S => { const F = FPAL.rail, fy = 18;
    for (let x = 7; x < 20; x++) { S.px(x, fy - 10, F.o); S.px(x, fy - 9, F.r1); S.px(x, fy - 8, F.r2); S.px(x, fy - 7, F.o); S.sh(x + 1, fy + 1); }
    for (let k = 0; k < 14; k++) { const x = 20 + k, y = fy - 9 + Math.round(k * .55); S.px(x, y - 1, F.o); S.px(x, y, F.r1); S.px(x, y + 1, F.r2); S.px(x, y + 2, F.o); }
    for (let x = 8; x < 18; x++) { S.px(x, fy - 5, F.o); S.px(x, fy - 4, F.r1); S.px(x, fy - 3, F.r2); S.px(x, fy - 2, F.o); }
    post(S, 6, fy, F); post(S, 19, fy, {...F, H: 11});
    for (let x = 30; x < 38; x++) { S.px(x, fy - 2, F.o); S.px(x, fy - 1, F.l); S.px(x, fy, F.d); S.px(x, fy + 1, F.o); S.sh(x + 1, fy + 2); } S.px(37, fy - 1, F.c); });
  // ---- rocks and boulders, redrawn like the ranch's own: a chunky block with a flat foot, a lit top plane, a mid front face, a
  // dark right side, dark edge lines between the faces, a warm dark outline (replaces v0.15's egg-shaped rock15 / boulder15)
  const RK = {o: '#3e3222', hi: '#d8d0aa', top: '#b8b496', fr: '#98937c', fr2: '#86826c', sd: '#6e6a5a', base: '#5a5648', moss: '#7a9a4a', moss2: '#5a7a3a'};
  const rock16 = (name, w, h, seed, mossy) => { const v = WL_IDX[name] || {};
    mk(name, w + 2, h + 2, (w >> 1) + 1, h, S => { const cx_ = w / 2 + 1, cy_ = h / 2 + 1, chip = wlH(seed, 1, 7) < .5;
      const inside = (x, y) => { const nx = (x + .5 - cx_) / (w / 2), ny = (y + .5 - cy_) / (h / 2), e = ny > 0 ? 6 : 2.4; if (Math.abs(nx) ** 2.6 + Math.abs(ny) ** e > 1) return false;
        if (chip && nx > .55 && ny < -.45) return false; if (!chip && nx < -.6 && ny < -.5) return false; return true; };
      const ridge = x => Math.round(1 + h * .42 - (x - cx_) * .18), side = y => Math.round(w * .64 + 1 + (y - h * .5) * .12);
      for (let y = 0; y < h + 2; y++) for (let x = 0; x < w + 2; x++) { if (!inside(x, y)) continue;
        const yr = ridge(x), xs = side(y); let c;
        if (y < yr) c = (y < yr - Math.max(2, h * .22) && x < cx_) ? RK.hi : RK.top;
        else if (x >= xs) c = RK.sd; else c = y > h - 1 ? RK.fr2 : RK.fr;
        if (y >= h) c = RK.base;
        if ((y === yr && x > 2 && x < xs) || (x === xs && y >= yr && y < h)) c = RK.o;   // the edge lines
        if (mossy && y < yr - 1 && wlH(x >> 1, y, seed + 3) < .55 && x < xs) c = wlH(x, y, seed + 4) < .5 ? RK.moss : RK.moss2;
        S.px(x, y, c); }
      // the outline
      const add = []; for (let y = -1; y < h + 3; y++) for (let x = -1; x < w + 3; x++) if (!inside(x, y) && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => inside(x + dx, y + dy))) add.push([x, y]);
      for (const [x, y] of add) S.px(x, y, RK.o);
    }, {b: v.b || [], s: v.s || ['blob', 1, 0, (w >> 1) + 1, 2], pix: false, noSh: false}); };
  [[10, 7], [14, 9], [12, 8], [17, 10], [9, 6], [15, 8]].forEach(([w, h], i) => rock16('rock15_' + i, w, h, 200 + i, i % 3 === 1));
  [[30, 20], [24, 17], [34, 22], [22, 15]].forEach(([w, h], i) => rock16('boulder15_' + i, w, h, 220 + i, i !== 2));
  // the seam where the main road meets the ranch's own track: the ranch picture's top row closes its track with an outline; one row of
  // the track drawn over it so the two run on without a line
  { const row = ['639f44', '7e5d35', 'd3af71', 'aa844d', 'd3af71', 'd3af71', 'd3af71', 'd3af71', 'd3af71', 'd3af71', 'aa844d', 'aa844d', 'd3af71', '7e5d35', '8ac155'];
    mk('seam16', 15, 1, 0, 0, S => row.forEach((c, i) => S.px(i, 0, '#' + c))); }
  // ---- small toadstools at the ranch's scale (the old ones stood as tall as the boy's head)
  const MU = [['#c8403a', '#e86a5a'], ['#c87a3a', '#e8a860'], ['#b89a6a', '#dcc08a']];
  MU.forEach(([cap, lit], v) => mk('mush16_' + v, 9, 9, 4, 7, S => { S.sh(5, 8); S.sh(6, 8); S.sh(7, 8);
    S.rect(3, 4, 3, 4, '#3e3222'); S.px(4, 5, '#f0e6d0'); S.px(4, 6, '#d8ccb0'); S.px(4, 7, '#d8ccb0');
    S.rect(1, 1, 7, 4, '#3e3222'); S.rect(2, 0, 5, 1, '#3e3222'); S.rect(2, 1, 5, 3, cap); S.px(3, 1, lit); S.px(2, 2, lit); S.px(4, 1, lit); if (v === 0) { S.px(5, 2, '#f6eee0'); S.px(3, 3, '#f6eee0'); } S.rect(1, 4, 7, 1, '#3e3222'); }));
  return out;
}
// the posts along one fence run: rounded positions, the step to the next post per section (a handful of distinct steps)
function fenceSteps16(A, B, k) {
  const [ax, ay] = A, [bx, by] = B, L = Math.hypot(bx - ax, by - ay), steep = Math.abs(by - ay) > Math.abs(bx - ax);
  const n = Math.max(1, Math.round(L / (steep ? 22 : 12))), pts = [];
  for (let q = 0; q <= n; q++) pts.push([Math.round(ax + (bx - ax) * q / n), Math.round(ay + (by - ay) * q / n)]);
  const out = []; for (let q = 0; q < n; q++) out.push({x: pts[q][0], y: pts[q][1], sx: pts[q + 1][0] - pts[q][0], sy: pts[q + 1][1] - pts[q][1], last: false});
  out.push({x: pts[n][0], y: pts[n][1], sx: 0, sy: 0, last: true}); return out;
}
// v0.16: one diagonal run (the wheat at the neighbour's, fenced along its south-east side down to the lane's verge)
WL_FENCES.push({k: 'rail', pts: [[1442, 4646], [1530, 4704], [1640, 4672]]});
// the swimming hole reaches the jetty (it stood on dry grass), and the road to Kindlewick runs on under the gate's arch
WL_PONDS.push({x: 1628, y: 1492, rx: 34, ry: 12});
// place every run (replaces v0.15's flat rail / railv / old / oldv sprites; keeps their names, so the breakable ones still break)
function v16Fences() {
  wlAdd('seam16', WL_HOLES.ranch.x + 448, WL_HOLES.ranch.y);
  for (const F of WL_FENCES) for (let i = 0; i < F.pts.length - 1; i++) {
    const [ax, ay] = F.pts[i], [bx, by] = F.pts[i + 1], L = Math.hypot(bx - ax, by - ay), P_ = fenceSteps16(F.pts[i], F.pts[i + 1], F.k);
    const gapAt = (x, y) => (F.gaps || []).some(([gx, gy, gr]) => Math.hypot(x - gx, y - gy) <= gr + 6);
    for (let q = 0; q < P_.length; q++) { const p = P_[q], x = p.x, y = p.y;
      if (gapAt(x, y)) { if ((F.gaps || []).some(([gx, gy, gr]) => gr > 0 && Math.abs(Math.hypot(x - gx, y - gy) - gr - 6) < 6)) { const o = wlAdd(F.k === 'old' ? 'oldpost' : 'gatepost', x, y); if (o) o.I = WL_IDX[F.k === 'old' ? 'f16post_old' : 'f16gatepost']; } continue; }
      if (p.last && i < F.pts.length - 2) continue;   // the corner post comes with the next leg
      const nextGap = !p.last && gapAt(x + p.sx, y + p.sy), key = p.last || nextGap ? 'f16post_' + F.k : 'f16_' + F.k + ':' + p.sx + ':' + p.sy;
      const o = wlAdd(F.k === 'old' ? 'old' : 'rail', x, y, {tag: 'fence'}); if (o) o.I = WL_IDX[key] || WL_IDX['f16post_' + F.k]; koSet(x, y, 8);
      if (!p.last) for (let q2 = 0; q2 < Math.hypot(p.sx, p.sy); q2 += 2) cgSet(Math.round(x + p.sx / Math.hypot(p.sx, p.sy) * q2), Math.round(y + p.sy / Math.hypot(p.sx, p.sy) * q2)); } }
}
// after the atlas: the old flat props point at their 3/4 drawings (names kept, collision shapes kept)
function v16Alias() {
  const swap = (from, to) => { const A_ = WL_IDX[from], B_ = WL_IDX[to]; if (!A_ || !B_) return; WL_IDX[from] = {...B_, b: A_.b && A_.b.length ? A_.b : B_.b}; };
  for (let k = 0; k < 4; k++) swap('rock_' + k, 'rock15_' + [0, 1, 3, 4][k]);
  swap('boulder_0', 'boulder15_0'); swap('boulder_1', 'boulder15_2');
  swap('picket', 'f16picket'); swap('fencefrag', 'f16frag'); swap('locked', 'f16locked'); swap('bpost', 'f16bpost'); swap('gatepost', 'f16gatepost');
  for (let v = 0; v < 3; v++) swap('mush_' + v, 'mush16_' + v);
  swap('oldpost', 'f16post_old'); swap('railpost', 'f16post_rail'); swap('rail', 'f16_rail:12:0'); swap('old', 'f16_old:12:0');
}
// ---- the old east gate, in 3/4 (shut: three rails, a brace, the wire; open: swung back toward you) -----------------------------------
function drawGate(a, b, t) {
  const n = NIGHTNESS[a] * (1 - t) + NIGHTNESS[b] * t, [gx, gy] = FK.gate, C = n > .5 ? GATE_N : GATE_C;
  const cap = n > .5 ? '#c4c0e0' : '#e3b26a', lit = n > .5 ? C.lit : '#cb924c', mid = n > .5 ? C.wood : '#a56f3b', dk = n > .5 ? C.dark : '#7e512c', o = C.o;
  const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const post = x => { R(x + 2, gy, 4, 2, 'rgba(20,34,12,.3)'); R(x - 2, gy - 23, 5, 25, o); R(x - 1, gy - 22, 1, 23, lit); R(x, gy - 22, 1, 23, mid); R(x + 1, gy - 22, 1, 23, dk); R(x - 1, gy - 22, 2, 2, cap); R(x + 1, gy - 22, 1, 1, lit); };
  post(gx - 16);
  if (!story.called) {
    R(gx - 13, gy + 1, 29, 1, 'rgba(20,34,12,.3)');
    for (const ry of [gy - 18, gy - 11, gy - 4]) { R(gx - 14, ry - 1, 29, 4, o); R(gx - 14, ry, 29, 1, lit); R(gx - 14, ry + 1, 29, 1, mid); }
    g.fillStyle = dk; for (let k = 0; k < 26; k++) g.fillRect(gx - 13 + k, gy - 4 - Math.round(k * .55), 2, 1);
    g.fillStyle = C.wire; for (let k = 0; k < 5; k++) g.fillRect(gx + 11 + (k % 2), gy - 15 + k * 2, 3, 1);
    R(gx - 5, gy - 16, 10, 7, C.sign); R(gx - 5, gy - 16, 10, 1, o); R(gx - 5, gy - 10, 10, 1, o); R(gx + 5, gy - 15, 1, 6, dk);
  } else {
    for (const ry of [gy - 18, gy - 11, gy - 4]) for (let k = 0; k < 16; k++) { const x = gx - 15 - k, y = ry + Math.round(k * .5);
      R(x, y - 1, 1, 4, o); R(x, y, 1, 1, lit); R(x, y + 1, 1, 1, mid); }
    for (let k = 0; k < 16; k++) R(gx - 14 - k, gy + 2 + Math.round(k * .5), 1, 1, 'rgba(20,34,12,.3)');
    R(gx - 34, gy - 11, 5, 21, o); R(gx - 33, gy - 10, 1, 19, lit); R(gx - 32, gy - 10, 2, 19, mid); R(gx - 33, gy - 10, 2, 1, cap);
    g.fillStyle = C.wire; g.fillRect(gx - 31, gy - 12, 2, 1); g.fillRect(gx - 30, gy - 11, 1, 2);
  }
  post(gx + 16);
}
// the outlands' woods, scrub and long grass recoloured into the ranch's green family (no teal, plum, grey-olive or ochre canopies)
function v16Recolour(x_) {
  const hsl = (r, g_, b) => { r /= 255; g_ /= 255; b /= 255; const mx = Math.max(r, g_, b), mn = Math.min(r, g_, b), l = (mx + mn) / 2, d = mx - mn; if (!d) return [0, 0, l];
    const s_ = d / (1 - Math.abs(2 * l - 1)); let h = mx === r ? ((g_ - b) / d) % 6 : mx === g_ ? (b - r) / d + 2 : (r - g_) / d + 4; return [(h * 60 + 360) % 360, s_, l]; };
  const rgb = (h, s_, l) => { const c = (1 - Math.abs(2 * l - 1)) * s_, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2; const [r, g_, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
    return [Math.round((r + m) * 255), Math.round((g_ + m) * 255), Math.round((b + m) * 255)]; };
  const CW = x_.canvas.width, tc = document.createElement('canvas'); tc.width = CW; tc.height = x_.canvas.height; const tg = tc.getContext('2d', {willReadFrequently: true}); tg.drawImage(x_.canvas, 0, 0);
  const all = tg.getImageData(0, 0, CW, tc.height), D = all.data, done = new Set();
  const RX = /^(oak_(wild|deep|wood|scrub|gold|plum)|pine_(wildpine|spruce|scrubpine)|bush_(wild|wood|scrub)|grass_(wild|wood|scrub))_/;
  for (const k in WL_IDX) { if (!RX.test(k)) continue; const [sx, sy, w, h] = WL_IDX[k].r, key = sx + ',' + sy; if (done.has(key)) continue; done.add(key);
    const gold = /^oak_gold|^grass_scrub/.test(k);
    for (let yy = sy; yy < sy + h; yy++) for (let xx = sx; xx < sx + w; xx++) { const i = (yy * CW + xx) * 4; if (!D[i + 3]) continue; let [H, S, L] = hsl(D[i], D[i + 1], D[i + 2]);
      if (S < (/^grass_/.test(k) ? .03 : .1) || L < .07 || H < 35 || H > 200) continue;           // outlines, trunks and blossoms keep their colour
      if (gold) { H = 84 + (H - 49) * .35; S = Math.min(1, S * 1.05); L = Math.max(.12, L * .94); } else { H = 116 + (H - 116) * .3; S = Math.min(1, Math.max(S, .3)); L = Math.min(.8, L * 1.12 + .015); }
      const c = rgb((H + 360) % 360, S, L); D[i] = c[0]; D[i + 1] = c[1]; D[i + 2] = c[2]; } }
  x_.putImageData(all, 0, 0);
}
function v16Hooks() { return {get WATL() { return WATL; }, WL_IDX, wlClass, WL_SEGS, WL_FENCES}; }
