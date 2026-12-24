// =====================================================================================================================
// v0.21 · THE NEW LAND (w21.js). The world is read from the land blueprint (gen21.py: season.py V4 rasterised): a 2 px grid of
// level (0 plains / hollow / bay, 1 terrace, 2 pond country and the lower heath, 3 upper heath and the spur, 4 plateau), area,
// and bits (water, woods, road, highway). Cliffs are worked out from the levels: wherever higher ground lies to the north the rock
// face hangs south of its edge (V17_FH tall), east and west edges get side faces (V17_SW wide), the back edges a rim. Roads cut
// stairs through faces, water pours over as falls. The old Climb's helpers are replaced here (same names, later wins).
// =====================================================================================================================
// the face's jag: the top edge of a south face steps in hand-cut blocks of 5-13 px (never a smooth line)
function c21Edge(x, y) {   // returns [edgeY, highLevel] of the nearest higher ground straight north within the face's reach, or null
  const l = lv21(x, y);
  for (let d = 1; d <= V17_FH + 6; d++) { const l2 = lv21(x, y - d); if (l2 > l) return [y - d + 1, l2]; if (l2 < l) return null; }
  return null;
}
function c21Road(x, y) { return (bits21(x, y) & 12) !== 0; }
let C21W = null;   // the rivers on a 4 px grid (for falls)
function c21Wet(x, y) {
  if (bits21(x, y) & 1) return true;
  if (!C21W) { C21W = new Uint8Array((WL.w >> 2) * (WL.h >> 2)); for (const s of WL_SEGS) { if (s.k !== 'creek') continue; const L = Math.hypot(s.bx - s.ax, s.by - s.ay), n = Math.ceil(L / 2);
      for (let i = 0; i <= n; i++) { const cx = s.ax + (s.bx - s.ax) * i / n, cy = s.ay + (s.by - s.ay) * i / n; for (let dy = -s.hw; dy <= s.hw; dy += 2) for (let dx = -s.hw; dx <= s.hw; dx += 2) { if (dx * dx + dy * dy > s.hw * s.hw) continue; const X = (cx + dx) >> 2, Y = (cy + dy) >> 2; if (X >= 0 && Y >= 0 && X < WL.w >> 2 && Y < WL.h >> 2) C21W[Y * (WL.w >> 2) + X] = 1; } } } }
  x |= 0; y |= 0; if (x < 0 || y < 0 || x >= WL.w || y >= WL.h) return false; return C21W[(y >> 2) * (WL.w >> 2) + (x >> 2)] === 1;
}
function c21StairH(x, e) { for (let i = -10; i <= 10; i += 2) { const X = x + i; if (c21Road(X, e - 3) || c21Road(X, e + (V17_FH >> 1)) || c21Road(X, e + V17_FH + 3)) return true; } return false; }
function c21FallH(x, e) { return c21Wet(x, e - 4) && c21Wet(x, e + V17_FH + 4); }
// what part of a cliff a pixel is: null, or {c, u, k: 'lip'|'face'|'foot'|'shade'|'rim', d, fh, st (0 rock, 1 stair, 2 fall)}
function c21At(x, y) {
  x |= 0; y |= 0; const l = lv21(x, y);
  // on the high side: the lip over a south face, the rim over a north drop
  if (lv21(x, y + 1) < l) return {c: C21.h, u: x, k: 'lip', d: -1, st: c21StairH(x, y + 1) ? 1 : c21FallH(x, y + 1) ? 2 : 0};
  if (lv21(x, y + 2) < l) return {c: C21.h, u: x, k: 'lip', d: -2, st: c21StairH(x, y + 2) ? 1 : c21FallH(x, y + 2) ? 2 : 0};
  for (let d = 1; d <= 3; d++) if (lv21(x, y - d) < l) { const st = c21Road(x, y) || c21Road(x, y - 4) ? 1 : c21Wet(x, y - 4) ? 2 : 0; return {c: C21.h, u: x, k: 'rim', d: d - 2, st}; }
  // the south face below higher ground
  const E = c21Edge(x, y);
  if (E) { const d = y - E[0], fh = V17_FH * Math.min(2, E[1] - l); const st = c21StairH(x, E[0]) ? 1 : c21FallH(x, E[0]) ? 2 : 0;
    if (d < fh) return {c: C21.h, u: x, k: 'face', d, fh, st, e: E[0]};
    if (d < fh + 5) return {c: C21.h, u: x, k: 'shade', d: d - fh, st, e: E[0]}; }
  // side faces: higher ground just east or west
  for (let d = 1; d <= V17_SW + 4; d++) {
    const le = lv21(x + d, y), lw = lv21(x - d, y);
    if (le > l || lw > l) { const hi = le > l ? 'e' : 'w', st = c21Road(x, y) || c21Road(x + (hi === 'e' ? d + 4 : -d - 4), y) ? 1 : c21Wet(x, y) ? 2 : 0;
      if (d <= V17_SW) return {c: C21[hi], u: y, k: 'face', d: V17_SW - d, fh: V17_SW, st, side: true};
      return {c: C21[hi], u: y, k: 'shade', d: d - V17_SW - 1, st, side: true}; }
    if (le < l && lw < l) break;
  }
  return null;
}
// ---- the old helpers, now read off the land
V17_CL = [];
function v17Build() { return V17_CL; }
function v17CliffsNear(x0, y0, x1, y1) { return [1]; }
function v17CliffAt(x, y, list) { return c21At(x, y); }
function v17Lv(x, y) { return lv21(x, y); }
function v17CreekY(x) { const P = WL_CREEK; for (let i = 0; i < P.length - 1; i++) if (x >= P[i][0] && x <= P[i + 1][0]) { const k = (x - P[i][0]) / ((P[i + 1][0] - P[i][0]) || 1); return P[i][1] + (P[i + 1][1] - P[i][1]) * k; } return P[P.length - 1][1]; }
function c21StairCol(q, x, y) {
  const d = q.d, fh = q.fh; let dl = 11, dr = 11;
  for (let i = 1; i <= 11; i++) { if (dl > 10) { const a = c21At(x - i, y); if (!a || a.st !== 1) dl = i - 1; } if (dr > 10) { const b = c21At(x + i, y); if (!b || b.st !== 1) dr = i - 1; } }
  if (d >= fh - 1) return dl < 7 || dr < 7 ? RK.ft : RKST.ed;
  if (dl < 7) { if (dl === 0) return RK.ln; if (d < 2) return RK.lip; if (dl < 4) return d % 11 === 10 ? RK.ln : d % 11 === 0 ? RK.lip : RK.l; if (dl === 6) return RK.ln; return d % 11 === 10 ? RK.ln : RKT[4]; }
  if (dr < 7) { if (dr === 0) return RK.ln; if (d < 2) return RK.lip; if (dr < 4) return d % 11 === 10 ? RK.ln : d % 11 === 0 ? RK.l : RK.m; if (dr === 6) return RK.ln; return d % 11 === 10 ? RK.d : RKT[0]; }
  if (d < 2) return RKST.lit; const r = d % 6; let col = r === 0 ? RKST.lit : r < 3 ? RKST.tr : r < 5 ? RKST.rs : RKST.ed;
  if (dl < 10 && r !== 5) col = r === 0 ? RKST.tr : RKST.rs; return col;
}
function c21FallCol(q, x, y) {
  const d = q.d, fh = q.fh; const L = c21At(x - 1, y), R = c21At(x + 1, y); if (!L || L.st !== 2 || !R || R.st !== 2) return FALL.e;
  if (d < 2) return FALL.f; if (d >= fh - 4) return (x + d) % 3 ? FALL.f : FALL.a;
  const s = (x * 7 + (x >> 2) * 3) % 9; return s === 0 ? FALL.f : s < 3 ? FALL.a : s < 6 ? FALL.b : FALL.c;
}
function v17Ground(x, y, col, list, pal) {
  const q = c21At(x, y); if (!q) return col;
  if (q.k === 'lip') return q.st === 2 ? FALL.f : q.st === 1 ? col : q.d === -1 ? [Math.min(255, col[0] * 1.12 + 14 | 0), Math.min(255, col[1] * 1.1 + 12 | 0), Math.min(255, col[2] * 1.02 + 4 | 0)] : col;
  if (q.k === 'rim') { if (q.st) return col; return q.d === -1 ? RK.ln : q.d === 0 ? RK.lip : RK.l; }
  if (q.k === 'shade') { if (q.st === 2) return col; return mulC(col, .8 + q.d * .04); }
  if (q.st === 1) return c21StairCol(q, x, y); if (q.st === 2) return c21FallCol(q, x, y);
  const fc = w21Face(q, x, y); if (fc) return fc;
  return v17RockCol(q, x, y);
}
function v17Block(px, py) {
  const q = c21At(px, py); if (!q) return false;
  if (q.st === 1) { if (q.k === 'shade' || q.k === 'rim') return false; let n = 0; for (let i = -8; i <= 8; i += 4) { const a = c21At(px + i, py); if (a && a.st === 1) n++; } return n < 5; }
  if (q.k === 'face' || q.k === 'rim') return true;
  if (q.k === 'lip') return q.d >= -1;
  return false;
}
// ---- areas: each its own ground, blended softly at the borders
Object.assign(V17_PAL, {plains: V17_PAL[0], beach: ['e0cc9c', 'f0e0b4', 'c8b486', 'bca87a'].map(hexC), haven: V17_PAL[1], gold: ['d0aa52', 'e4c46c', 'b8903e', 'a8823a'].map(hexC),
  grey: ['a4a498', 'bcbcb0', '8a8a80', '7e7e74'].map(hexC), pale: ['c4c6aa', 'dcdcc4', 'a8aa90', '9c9e86'].map(hexC)});
function v20Biome(x, y, lv) { return bio21(x + (wlN(x, y, 40, 7) - .5) * 24, y + (wlN(x, y, 40, 8) - .5) * 24); }
function v17Pal(x, y, t) {
  const base = wlPal16(t); const acc = [[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]]; let n = 0;
  for (const [dx, dy] of W21_OFF) { const P = V17_PAL[bio21(x + dx, y + dy)] || V17_PAL.plains; for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) acc[j][i] += P[j][i]; n++; }
  const P = acc.map(c => c.map(v => v / n));
  let w = .88; const dr = Math.hypot(x - WR.x - WR.w / 2, y - WR.y - WR.h / 2); if (dr < 600) w = .9 * wlClamp((dr - 220) / 380, 0, 1);   // by the ranch the ranch's own green
  return base.map((c, j) => c.map((v, i) => Math.round(v + (P[j][i] - v) * w)));
}
function wlBiome(x, y) { let t = 0; for (const [dx, dy] of W21_OFF) t += L21_T[bio21(x + dx * 2, y + dy * 2)] || 1.5; t /= W21_OFF.length;
  const dr = Math.hypot(x - WR.x - WR.w / 2, y - WR.y - WR.h / 2); if (dr < 500) t = t + (.4 - t) * wlClamp(1 - (dr - 200) / 300, 0, 1); return wlClamp(t, 0, 4.4); }
function wlForest(x, y, t) {
  let n = 0; for (const [dx, dy] of W21_OFF) if (bits21(x + dx * .6, y + dy * .6) & 2) n++;
  let f = n / W21_OFF.length - .5 + (wlN(x, y, 60, 5) - .5) * .25;
  if (lv21(x, y) === 0 && bits21(x, y) & 1) f -= 1;
  for (const k in WL_HOLES) { const H_ = WL_HOLES[k], dx = Math.max(H_.x - x, 0, x - H_.x - H_.w), dy = Math.max(H_.y - y, 0, y - H_.y - H_.h), d = Math.hypot(dx, dy); if (d < 80) f += (80 - d) / 80 * .95; }
  if (inCity(x, y) || inHavenW(x, y)) f -= 1.2;
  return f;
}
function v17Forest(x, y) { const q = c21At(x, y + 6) || c21At(x, y) || c21At(x, y - 8); return q ? 3 : 0; }
function v17CherryZone(x, y) { const b = bio21(x, y); return b === 'cherry' || b === 'haven'; }
function v17KeepOut() {
  for (let y = 0; y < WL.h; y += 6) for (let x = 0; x < WL.w; x += 6) { const q = c21At(x, y); if (q || c21At(x, y + 8)) koSet(x, y, 4); }
  for (let i = WL_PLACES.length - 1; i >= 0; i--) { const [, x, y] = WL_PLACES[i]; if (c21At(x, y) || c21At(x, y - 4) || (bits21(x, y) & 1)) WL_PLACES.splice(i, 1); }
}
// ---- what a ground pixel is: 0 grass, 1 road, 2 water, 3 field, 4 planks / bridge, 5 a window, 6 wheat, 7 orchard, 8 the lane, 9/10 paving, 11 highway
function wlClass (x, y, segs) {   // (spaced: the v16 patch renames the first plain one)
  if (inHole(x, y)) return 5;
  if (x >= LANE.x0 && x < LANE.x1 && y >= LANE.yb - 8 && y < LANE.y1) return 8;
  if (inCity(x, y) || inHavenW(x, y)) { const pv = paveAt(x, y); if (pv) return pv.k === 'cob' ? 9 : 10; }
  for (const p of WL_PLANKS) if (x >= p[0] && x <= p[2] && y >= p[1] && y <= p[3]) return 4;
  let road = 99, rk = null;
  let water = (bits21(x, y) & 1) ? -1 : 99;
  for (const s of segs) { const d = segD(x, y, s.ax, s.ay, s.bx, s.by) - s.hw; if (s.k === 'creek') { if (d < water) water = d; } else if (d < road) { road = d; rk = s.k; } }
  if (water < 0) return road < 0 ? 4 : 2;                                    // a road over water crosses on planks
  if (road < 0) return rk === 'hwy' ? 11 : 1;
  for (const f of WL_FIELDS) if (x >= f.x0 && x < f.x1 && y >= f.y0 && y < f.y1) {
    if (f.k === 'wheat') { const e = Math.min(x - f.x0, f.x1 - 1 - x, y - f.y0), rag = 1 + (wlH(x >> 2, y >> 3, 91) * 4 | 0);
      if (e < rag - 1) return 0; if (y - f.y0 < 2 && ((x - f.x0 + 1) % 4) !== 2) return 0; return 6; }
    return f.k === 'orchard' ? 7 : 3; }
  return 0;
}
// ---- the falls, found once from the land: every column where a south face carries water (for the live foam and spray)
let F21 = null;
function f21List() {
  if (F21) return F21; F21 = [];
  for (let y = 4; y < WL.h - 4; y += 2) for (let x = 0; x < WL.w; x += 2) {
    const l = lv21(x, y); if (lv21(x, y + 2) >= l) continue;
    const e = y + 1; if (!c21FallH(x, e)) continue; const q = c21At(x, e + 4); const fh = q && q.fh ? q.fh : V17_FH; F21.push([x, e, fh]); }
  return F21;
}
function f21Foam(cx, cy, W, H) {
  for (const [x, e, fh] of f21List()) { if (x < cx - 4 || x > cx + W + 4 || e > cy + H + 10 || e + fh < cy - 10) continue;
    for (let xx = x; xx < x + 2; xx++) { if (xx % 3) continue;
      for (let k = 0; k < 3; k++) { const ph = ((anim * 1.6 + wlH(xx, k, 251)) % 1), y = e + 2 + ph * (fh - 4); g.fillStyle = `rgba(240,255,250,${(.8 - ph * .4).toFixed(2)})`; g.fillRect(xx, Math.round(y), 1, 2); }
      if (Math.random() < .05) puff(xx, e + fh + 1, (Math.random() - .5) * 20, -10, 'rgba(230,250,250,A)', 0, 0, .5, 1); }
    // the plunge (n4, n71): a churning white band where the fall meets the pool, and the rings it pushes out
    for (let xx = x - 1; xx < x + 3; xx++) { const ph = (anim * 2.2 + wlH(xx, e, 253)) % 1, b = e + fh + (ph * 3 | 0);
      g.fillStyle = `rgba(244,255,255,${(.9 - ph * .5).toFixed(2)})`; g.fillRect(xx, b - 1, 1, 2);
      if ((xx & 3) === 0) { const r = (anim * 6 + wlH(xx, e, 254) * 9) % 9; g.fillStyle = `rgba(220,250,250,${(.5 - r / 18).toFixed(2)})`; g.fillRect(xx - 1, Math.round(e + fh + 3 + r), 3, 1); } } }
}
// ---- place names, read off the new land (blueprint places + levels + areas)
const R21 = [['The bus on the old highway', 312, 3960, 200], ['The empty farm', 240, 3600, 280], ['The windmill', 480, 3456, 160], ['The upturned car', 1050, 2992, 120],
  ['The dam', 1800, 3360, 240], ['The ledge lookout', 2040, 3144, 150], ['The old stones', 2664, 2472, 420], ['The swallowed mall', 840, 1608, 260], ['The humming mound', 2640, 1440, 300],
  ['A cabin in the woods', 360, 1248, 220], ['The old gate', 3600, 1728, 160], ['The lighthouse', 4704, 2112, 220], ['The overpass', 4128, 2664, 200], ['The roadhouse', 5232, 2040, 200],
  ['The orchard', 5832, 960, 300], ['The far fells', 6048, 288, 400], ['The tunnel mouth', 5544, 1824, 160], ['A campfire', 4056, 2760, 120]];
function v17Region(x, y) {
  if ((typeof inCity === 'function' && inCity(x, y)) || (typeof inHavenW === 'function' && inHavenW(x, y))) return null;
  for (const [n, px, py, r] of R21) if (Math.hypot(x - px, y - py) < r) return n;
  if (typeof V19_ENDS !== 'undefined') { const E = {leanto: 'A lean-to of car doors', tyres: 'The tyre lookout', shrine: 'A little shrine'}; for (const k in E) if (V19_ENDS[k] && Math.hypot(x - V19_ENDS[k][0], y - V19_ENDS[k][1]) < 90) return E[k]; }
  if (bits21(x, y) & 8 || bits21(x, y + 20) & 8 || bits21(x, y - 20) & 8) return 'The old highway';
  const b = bio21(x, y), lv = lv21(x, y);
  if (b === 'beach') return 'The bay'; if (b === 'swamp') return 'Pond Country'; if (b === 'hollow') return 'The Hollow'; if (b === 'glade') return 'The glade';
  if (b === 'cherry') return 'The cherry slopes'; if (b === 'bad') return 'The badlands'; if (b === 'grey') return 'The grey reaches'; if (b === 'pale') return 'The pale ground';
  if (b === 'gold') return 'The heath'; if (b === 'plateau') return 'The high plateau'; if (b === 'south') return 'The south forest edge';
  return lv >= 2 ? 'The heath' : null;
}
function wlRegion (x, y) {   // (spaced: make_r anchors on the plain one)
  const r = v17Region(x, y); if (r) return r;
  if (typeof inHavenW === 'function' && inHavenW(x, y)) return 'The haven';
  if (typeof inCity === 'function' && inCity(x, y)) return 'Kindlewick';
  if (Math.hypot(x - 1152, y - 3600) < 420) return 'Grandma\'s paddocks';
  if (Math.hypot(x - J2[0], y - J2[1]) < 160) return 'The crossroads';
  if (Math.hypot(x - 917, y - 2850) < 140) return 'The haven gate';
  return 'The outlands';
}
// ---- v0.21 r2: the rock reads as tall weathered faces, not stacked bricks. Each buttress (one column, one top) is rounded: a lit
// left flank, a shaded right one, a deep fissure or a soft seam between buttresses; a ledge or two of strata, the odd vertical crack,
// hand-placed speckle; warm at the top, cool at the foot.
function v17RockCol(q, x, y) {
  const c = q.c, vert = c.dir === 'v', d = q.d, fh = q.fh, u = Math.max(0, Math.min(c.CK.length - 1, q.u | 0));
  const k = c.CK[u], a = c.CA[u], w = c.CW[u], seed = c.seed, shadeSide = vert && c.hi === 'w';
  if (d >= fh - 1) return RK.ft;
  if (d < 1) return RK.lip;
  if (d < 2) return RK.l;
  const fd = d / fh; let t = fd < .22 ? 0 : fd < .45 ? 1 : fd < .7 ? 2 : fd < .88 ? 3 : 4;
  if (shadeSide) t++;
  const deep = wlH(k, 1, seed + 181) < .55;
  if (a === w - 1) return deep ? RK.ln : RKT[Math.min(5, t + 2)];
  if (a === w - 2 && deep) return RKT[Math.min(5, t + 2)];
  const s = a / Math.max(1, w - 1);
  if (s < .18) t--; else if (s > .72) t++;
  const L1 = 9 + (wlH(k, 2, seed + 182) * 12 | 0), L2 = L1 + 14 + (wlH(k, 3, seed + 183) * 10 | 0);
  const la = wlH(k, 4, seed + 184) * w | 0, lb = la + 3 + (wlH(k, 5, seed + 185) * (w - 2) | 0);
  for (const L of [L1, L2]) if (L < fh - 6 && a >= la && a <= lb) { if (d === L) return RK.ln; if (d === L + 1) { t--; break; } if (d === L - 1) { t++; break; } }
  if (wlH(k, 6, seed + 186) < .35) { const ca = 2 + (wlH(k, 7, seed + 187) * (w - 4) | 0), c0 = 4 + (wlH(k, 8, seed + 188) * 10 | 0), c1 = c0 + 8 + (wlH(k, 9, seed + 189) * 14 | 0);
    if (a === ca && d >= c0 && d <= c1) return RKT[Math.min(5, t + 2)]; if (a === ca + 1 && d >= c0 && d <= c1) t--; }
  const h = wlH(x, y, 190); if (h < .05) t++; else if (h > .96) t--;
  return RKT[Math.max(0, Math.min(5, t))];
}
// nothing grows on the rock: once the world is built, grass, blooms and bushes standing on a cliff face are cleared
(function c21Clear() { if (typeof WL_READY === 'undefined' || !WL_READY) return setTimeout(c21Clear, 300);
  for (const o of WL_OBJ) { if (o.gone || !/grass|bloom|bush|tuft|flower|reed/.test(o.s || o.tag || '')) continue; const q = c21At(o.x, o.y); if (q && (q.k === "face" || q.k === "lip")) { o.x = -9999; o.y = -9999; } } })();
// ---- outlands v1: the ground painter (v16's, with the n4 / p13 / n86 turf, the badlands' crust (p11) and deep water with lily pads (n1, n4, p13))
wlChunkDay = function (ci, cj) {
  const S2 = WL.CH, x0 = ci * S2, y0 = cj * S2, P = 14, CW = S2 + 2 * P, CHh = S2 + 2 * P;
  const segs = segsNear(x0 - 14, y0 - 14, x0 + S2 + 14, y0 + S2 + 14, 8);
  const cls = new Uint8Array(CW * CHh);
  for (let j = 0; j < CHh; j++) for (let i = 0; i < CW; i++) cls[j * CW + i] = wlClass(x0 + i - P, y0 + j - P, segs);
  const Cc = (i, j) => cls[(j + P) * CW + i + P];
  const id = new ImageData(S2, S2), d = id.data;
  const rsegs = segs.filter(s => s.k === 'road' || s.k === 'track'), CL17 = V17_ON ? v17CliffsNear(x0 - 2, y0 - 2, x0 + S2 + 2, y0 + S2 + 2) : [];
  for (let j = 0; j < S2; j++) for (let i = 0; i < S2; i++) {
    const x = x0 + i, y = y0 + j, c = Cc(i, j), o = (j * S2 + i) * 4; let cq = null;
    if (c === 5) { d[o + 3] = 0; continue; }
    if (c === 8) { cq = laneCol(x, y); d[o] = cq[0]; d[o + 1] = cq[1]; d[o + 2] = cq[2]; d[o + 3] = 255; continue; }
    const t = wlBiome(x, y), wild = t > 3.2;
    if (c === 0 || c === 7) {
      const pl = V17_ON ? v17Pal(x, y, t) : wlPal16(t), deep = false;   // v0.16: one calm tone everywhere (no forest-floor patches: the canopies and their shadows give the depth)
      cq = deep ? pl[3] : pl[0];
      const sp = sprig16(x, y); if (sp) cq = sp === 1 ? (deep ? pl[2] : pl[1]) : pl[2]; if (sp && V17_ON) cq = v17Sprig(x, y, v17Lv(x, y), cq, pl);
      if (!deep) { const pb = pebble16(x, y); if (pb) cq = pb === 1 ? [0xb4, 0xae, 0x9c] : [0x6a, 0x64, 0x58]; }
      // the dark rim: round every path, under every bank, field, wheat and plank edge (a clean 1-2 px band)
      const up = Cc(i, j - 1), up2 = Cc(i, j - 2), lf = Cc(i - 1, j), rt = Cc(i + 1, j), dn = Cc(i, j + 1);
      const hard = q => q === 1 || q === 9 || q === 10 || q === 11;
      if (hard(up) || hard(lf) || hard(rt) || hard(dn)) cq = pl[2];
      else if (hard(up2)) cq = [pl[2][0] + pl[0][0] >> 1, pl[2][1] + pl[0][1] >> 1, pl[2][2] + pl[0][2] >> 1];
      if (up === 2 || up === 3) cq = pl[2];
      if (up2 === 6 && up === 6) cq = pl[2]; else if (up === 6 || up2 === 6) cq = [Math.max(0, pl[2][0] - 10), Math.max(0, pl[2][1] - 12), Math.max(0, pl[2][2] - 6)];
      if (c === 0 && (up === 4 || up2 === 4)) cq = pl[2];
      if (c === 7 && ((x >> 2) + (y >> 2)) % 9 === 0 && wlH(x >> 2, y >> 2, 3) < .3) cq = pl[1];
      cq = w21Grass(x, y, cq, pl);
      if (!deep && t < 3) { const fl = wlFlower(x, y); if (fl) cq = fl; }
      cq = holeTint(cq, pl[0], x, y);
    } else if (c === 1) {
      const Q = wild ? P16W : P16; cq = Q.fill;
      const pq = q => q === 1 || q === 4 || q === 5, upP = pq(Cc(i, j - 1)), dnP = pq(Cc(i, j + 1)), lfP = pq(Cc(i - 1, j)), rtP = pq(Cc(i + 1, j));
      if (rsegs.length) { let bd = 99, bs = null; for (const s of rsegs) { const dd = segD(x, y, s.ax, s.ay, s.bx, s.by); if (dd < bd) { bd = dd; bs = s; } }   // two clean wheel ruts
        if (bs && Math.abs(bd - bs.hw * .45) < .6) cq = Q.rut; }
      const pb = pathPeb16(x, y); if (pb) cq = pb === 1 ? Q.peb : Q.pebd;
      if (!upP) cq = Q.lip;                                          // the far bank's dark lip
      else if (!dnP) cq = Q.lit;                                     // the near edge: a crisp light lip
      else if (!lfP || !rtP) cq = Q.side;
    } else if (c === 2) {
      const a1 = Cc(i, j - 1) !== 2, a2 = Cc(i, j - 2) !== 2, a3 = Cc(i, j - 3) !== 2, a4 = Cc(i, j - 4) !== 2;
      const W_ = WL_WATER;
      const b1 = Cc(i, j + 1) !== 2, b2 = Cc(i, j + 2) !== 2, b3 = Cc(i, j + 3) !== 2, b4 = Cc(i, j + 4) !== 2;
      const nearPl = Cc(i, j - 1) === 4 || Cc(i, j - 2) === 4 || Cc(i, j - 3) === 4, shPl = Cc(i - 1, j) === 4 || Cc(i - 2, j) === 4 || Cc(i - 3, j) === 4 || Cc(i, j - 4) === 4 || Cc(i, j - 5) === 4 || Cc(i, j - 6) === 4;
      const st = wlH(x >> 2, (y + (x >> 2)) >> 1, 93) < .45;
      cq = a1 ? WL_BANKN[0] : a2 ? WL_BANKN[1] : a3 ? WL_WSH : a4 ? WL_FOAM : W_[0];
      if (nearPl) cq = Cc(i, j - 1) === 4 ? WL_PLANK[1] : Cc(i, j - 2) === 4 ? [0x4a, 0x2c, 0x18] : [0x2a, 0x1a, 0x0e];
      else if (!a1 && !a2 && b1) cq = st ? WL_STONEB[2] : WL_BANKS[2];
      else if (!a1 && !a2 && b2) cq = st ? WL_STONEB[1] : WL_BANKS[1];
      else if (!a1 && !a2 && b3) cq = st ? WL_STONEB[0] : WL_BANKS[0];
      else if (!a1 && !a2 && b4) cq = W_[3];
      else if (shPl && !a1) cq = WL_WSH;
      if (!a1 && !a2 && !a3 && !a4 && !b1 && !b2 && !b3 && !b4 && !nearPl && !shPl) {
        const sideL = Cc(i - 1, j) !== 2, sideR = Cc(i + 1, j) !== 2;
        if (sideL && Cc(i - 1, j) !== 4) cq = WL_BANKN[1]; else if (sideR) cq = WL_FOAM;
        else { const deep = Cc(i, j - 9) === 2 && Cc(i, j + 6) === 2 && Cc(i - 8, j) === 2 && Cc(i + 8, j) === 2; cq = deep ? W_[1] : W_[0]; if (wild && deep) cq = W_[3];
          const gx = Math.floor(x / 19), gy = Math.floor(y / 11), gh = wlH(gx, gy, 17);   // glints: short hand-placed dashes
          if (gh < .35) { const tx = gx * 19 + 3 + (wlH(gx, gy, 18) * 10 | 0), ty = gy * 11 + 3 + (wlH(gx, gy, 19) * 6 | 0); if (y === ty && x >= tx && x < tx + 3 + (gh < .15 ? 2 : 0)) cq = W_[2]; } }
      }
      cq = w21Water(x, y, i, j, Cc, cq, wild);
    } else if (c === 11) { cq = v17Hwy(x, y, Cc, i, j, V17_ON ? v17Pal(x, y, t) : wlPal16(t));
    } else if (c === 3) {
      const F_ = WL_FIELDS.find(q => x >= q.x0 && x < q.x1 && y >= q.y0 && y < q.y1), r = F_ ? (y - F_.y0) % 9 : y % 9;
      cq = r === 0 ? [0x9a, 0x72, 0x48] : r === 1 ? WL_SOIL[2] : r < 4 ? WL_SOIL[0] : r < 6 ? [0x4a, 0x32, 0x1c] : WL_SOIL[1];
      if (Cc(i, j - 1) !== 3) cq = [0x9a, 0x72, 0x48]; if (Cc(i, j + 1) !== 3 || Cc(i, j + 2) !== 3) cq = [0x3a, 0x26, 0x16]; else if (Cc(i, j + 3) !== 3) cq = [0x5a, 0x3c, 0x22];
    } else if (c === 6) {
      const F_ = WL_FIELDS.find(q => x >= q.x0 && x < q.x1 && y >= q.y0 && y < q.y1); cq = wheatCol(x, y, F_);
      if (Cc(i, j + 1) !== 6) cq = [0x5a, 0x40, 0x1c]; else if (Cc(i, j + 2) !== 6 || Cc(i, j + 3) !== 6 || Cc(i, j + 4) !== 6) cq = ((x + (y >> 1)) % 3 === 0) ? [0x8a, 0x6a, 0x2a] : ((x % 3) === 1 ? [0xc0, 0x9a, 0x3e] : [0xa8, 0x86, 0x34]);
    } else if (c === 9 || c === 10) {
      const ox = x % 1792, oy = y;
      if (c === 10) { cq = cityFlag(x, y); const pv = q => q === 9 || q === 10;
        if (!pv(Cc(i, j + 1))) cq = LANE_CB[0]; else if (!pv(Cc(i, j + 2))) cq = LANE_CB[1]; else if (!pv(Cc(i, j + 3))) cq = LANE_CB[4];
        else if (!pv(Cc(i - 1, j)) || !pv(Cc(i + 1, j)) || !pv(Cc(i, j - 1))) cq = LANE_CB[3]; }
      else { const q = laneCobble(ox, oy); cq = q[0] === 'c' ? LANE_CB[+q[1]] : LANE_SS[+q[1]]; }
      if (Cc(i, j - 1) !== c && Cc(i, j - 1) !== 9 && Cc(i, j - 1) !== 10) cq = LANE_DK;
    } else if (c === 4) {
      const r = y % 4; cq = r === 3 ? WL_PLANK[3] : r === 0 ? WL_PLANK[2] : (x * 13 + (y >> 2) * 7) % 23 === 0 ? WL_PLANK[1] : WL_PLANK[0];
      if (Cc(i, j + 1) !== 4) cq = WL_PLANK[3];
      if (Cc(i - 1, j) === 2 || Cc(i - 1, j) === 0) cq = WL_PLANK[3]; else if (Cc(i - 2, j) === 2) cq = WL_PLANK[2];
      if (Cc(i + 1, j) === 2 || Cc(i + 1, j) === 0) cq = WL_PLANK[3]; else if (Cc(i + 2, j) === 2) cq = WL_PLANK[1];
    }
    if (CL17.length) cq = v17Ground(x, y, cq, CL17);
    d[o] = cq[0]; d[o + 1] = cq[1]; d[o + 2] = cq[2]; d[o + 3] = 255;
  }
  return id;
};
// =====================================================================================================================
// OUTLANDS v1 (13 Dec 2026): the open land redrawn from his board, section 3 (the outlands) and 2 (home country), with n86 (tile kit)
// as the craft ref. Cliffs: n4 / n3 / n71 warm earth rock under a ragged turf lip, ivy hanging down. Falls: n4 / n71 (a churning
// plunge). Water: n1 / n4 / p13 (shallow to deep, lily pads). Turf: n4 / p13 / n86 (drifts, blades). Badlands: p11 (crust and
// cracks). The haven's wall: n1's cut stone, n73's ivy, n77's slate. Dead trees: p11's brown snags.
// =====================================================================================================================
const W21_MIX = (a, b, k) => [a[0] + (b[0] - a[0]) * k | 0, a[1] + (b[1] - a[1]) * k | 0, a[2] + (b[2] - a[2]) * k | 0];
const W21_VINE = {st: hexC('2e5a2a'), lf: hexC('4e8e3a'), lt: hexC('7ebc56'), fl: hexC('f0d8f0')};
const W21_CRUST = {lt: hexC('c8a684'), md: hexC('b49474'), dk: hexC('7a4a2a'), ck: hexC('8c5530'), ck2: hexC('a86c3c')};
// ---- the face: a ragged turf lip over the rock (1-5 px, rounded, a dark underside and its shadow line), ivy strands, moss
function w21Ovh(x) { const k = Math.floor(x / 3); return 1 + (wlH(k, 0, 331) * 3.4 | 0) + (x % 3 === 1 && wlH(k, 1, 336) < .6 ? 1 : 0); }
function w21Face(q, x, y) {
  const d = q.d;
  if (q.side) { if (d > 2 && wlH(y >> 1, x >> 3, 337) < .05) return RK.mossd; return null; }
  const P = V17_PAL[bio21(x, y - d - 3)] || V17_PAL.plains, oh = w21Ovh(x);
  if (d < oh) return d === oh - 1 ? W21_MIX(P[2], [20, 30, 16], .45) : d === 0 && (x & 1) ? P[1] : P[0];
  if (d === oh) return RK.ln;
  if (d === oh + 1 && wlH(x, 2, 338) < .5) return RK.s;
  for (let k = -1; k <= 1; k++) { const xx = x + k; if (xx & 1) continue; const vx = xx >> 1, vh = wlH(vx, 0, 332); if (vh >= .085) continue;
    const L = 5 + (wlH(vx, 1, 333) * (q.fh * .75) | 0), o2 = w21Ovh(xx); if (d < o2 || d > o2 + L) continue;
    const r = d - o2;
    if (k === 0) return r === L ? W21_VINE.lf : r % 5 === 4 ? W21_VINE.lf : W21_VINE.st;
    if (k === -1 && (r + vx) % 4 === 1) return r % 8 === 1 && vh < .02 ? W21_VINE.fl : W21_VINE.lf;
    if (k === 1 && (r + vx) % 4 === 3) return W21_VINE.lt; }
  if (d < oh + 4 && wlH(x >> 2, 11, 175) < .16 && d - oh <= (wlH(x >> 2, 1, 176) * 4 | 0)) return d === oh + 1 ? RK.moss : RK.mossd;
  return null;
}
// ---- the turf: broad sunlit drifts and darker hollows, then short blades on a jittered 6 x 5 grid with the odd lit tip (n86, n4)
function w21Grass(x, y, col, pal) {
  if (col !== pal[0]) return col;
  const b = bio21(x, y);
  if (b === 'bad') return w21Crust(x, y, col, pal);
  const n = wlN(x, y, 52, 301) * .65 + wlN(x, y, 19, 302) * .35; let c = col;
  if (n > .66) c = W21_MIX(pal[0], pal[1], .42); else if (n < .32) c = W21_MIX(pal[0], pal[2], .38);
  const gx = Math.floor(x / 6), gy = Math.floor(y / 5), h = wlH(gx, gy, 303);
  if (h < .5) { const tx = gx * 6 + 1 + (wlH(gx, gy, 304) * 4 | 0), ty = gy * 5 + 1 + (wlH(gx, gy, 305) * 3 | 0);
    if (x === tx && (y === ty || y === ty + 1)) return W21_MIX(c, pal[2], .7);
    if (h < .22 && x === tx + 1 && y === ty) return W21_MIX(c, pal[2], .5);
    if (h < .18 && x === tx && y === ty - 1) return W21_MIX(c, pal[1], .75); }
  return c;
}
// ---- the badlands (p11): orange dirt, pale raised crust in scalloped plates with a dark rim, and little cracks
function w21Crust(x, y, col, pal) {
  const m = (X, Y) => wlN(X, Y, 42, 311) * .7 + wlN(X, Y, 9, 312) * .3 - .04;
  const v = m(x, y);
  if (v > .6) { const up = m(x, y - 1) <= .6, dn = m(x, y + 1) <= .6, sd = m(x - 1, y) <= .6 || m(x + 1, y) <= .6;
    if (up || sd) return W21_CRUST.dk; if (dn) return W21_CRUST.dk; if (m(x, y + 2) <= .6) return W21_MIX(W21_CRUST.md, W21_CRUST.dk, .5);
    if (m(x, y - 2) <= .6) return W21_CRUST.lt; return wlH(x, y, 313) < .04 ? W21_CRUST.lt : W21_CRUST.md; }
  const gx = Math.floor(x / 15), gy = Math.floor(y / 11), h = wlH(gx, gy, 314);
  if (h < .45) { const tx = gx * 15 + 2 + (wlH(gx, gy, 315) * 8 | 0), ty = gy * 11 + 2 + (wlH(gx, gy, 316) * 6 | 0), dx = x - tx, dy = y - ty;
    const sh = h < .15 ? [[0, 0], [1, 1], [2, 1], [3, 0], [4, 0], [2, 2]] : h < .3 ? [[0, 1], [1, 0], [2, 0], [3, 1]] : [[0, 0], [1, 1], [2, 1]];
    for (const [a, b] of sh) if (a === dx && b === dy) return W21_CRUST.ck;
    for (const [a, b] of sh) if (a === dx && b + 1 === dy) return W21_CRUST.ck2; }
  const n = wlN(x, y, 40, 317); if (n > .7) return W21_MIX(pal[0], pal[1], .35); if (n < .3) return W21_MIX(pal[0], pal[2], .3);
  return col;
}
// ---- water: shallow at the banks, deeper and bluer out in the middle (dithered steps, never rings), lily pads in drifts
const W21_W = {sh: hexC('5ec6c2'), md: hexC('44aebc'), dp: hexC('3696b0'), dd: hexC('2c809e'), pad: hexC('4a9a46'), padl: hexC('7cc45a'), pado: hexC('1e5236'), padsh: hexC('2a8098'), fl: hexC('f6b2cc'), flc: hexC('fff0a0')};
function w21Water(x, y, i, j, C, col, wild) {
  if (col !== WL_WATER[0] && col !== WL_WATER[1] && col !== WL_WATER[3]) return col;
  const w = (a, b) => C(i + a, j + b) === 2;
  let s = 0; for (const r of [4, 8, 13]) s += w(0, -r) + w(0, r) + w(-r, 0) + w(r, 0);
  const ck = (x + y) & 1; let c = s < 8 ? W21_W.sh : s === 8 ? (ck ? W21_W.sh : W21_W.md) : s < 11 ? W21_W.md : s === 11 ? (ck ? W21_W.md : W21_W.dp) : W21_W.dp;
  if (s === 12) { const dn = wlN(x, y, 120, 318) * .75 + wlN(x, y, 30, 319) * .25; if (wild || dn < .36 || (dn < .4 && ck)) c = W21_W.dd; else if (dn > .66 || (dn > .62 && ck)) c = W21_W.md; }
  // lily pads: 7 x 5 rounded leaves with a notch, a lit top, a dark rim and a soft shadow; a pink flower on the odd one
  if (s >= 9) { const lx = Math.floor(x / 12), ly = Math.floor(y / 9);
    for (const [ox, oy] of [[0, 0], [-1, 0], [0, -1], [-1, -1]]) { const gx = lx + ox, gy = ly + oy, lh = wlH(gx, gy, 321);
      if (lh > .5 || wlN(gx * 12, gy * 9, 110, 322) < .64 + (s === 12 ? .1 : 0)) continue;
      const big = wlH(gx, gy, 327), rx2 = big < .3 ? 16 : big < .7 ? 11 : 7, ry2 = rx2 * .4;
      const cx = gx * 12 + 6 + ((wlH(gx, gy, 323) - .5) * 6 | 0), cy = gy * 9 + 4 + ((wlH(gx, gy, 326) - .5) * 3 | 0), dx = x - cx, dy = y - cy, e = dx * dx / rx2 + dy * dy / ry2;
      if (e <= 1) { const fl = lh < .09; if (fl && dy === -1 && (dx === 0 || dx === -1)) return dx === 0 ? W21_W.flc : W21_W.fl; if (fl && dy === -2 && dx === 0) return W21_W.fl;
        const nr = wlH(gx, gy, 324) < .5 ? 1 : -1; if (dy === 0 && dx * nr >= 1) return c;
        if (e > .62) return dy >= 0 ? W21_W.pado : W21_W.pad; return dy < 0 && dx < 1 ? W21_W.padl : W21_W.pad; }
      if (e <= 1.7 && dy > 0) c = W21_W.padsh; } }
  return c;
}
// ---- the haven's wall (n1's cut stone, n73's ivy, n77's slate): irregular courses of squared stones, each lit top-left and shaded
// bottom-right in a dark mortar bed; ivy climbing from the foot; chunky merlons with lit caps; slate cones in scalloped rows
const W21_ST = {o: '#2c2620', mo: '#4a4038', s: ['#8a7e6c', '#9a8e7a', '#a89c86', '#7c705e', '#948a7c'], hi: '#c6baa0', sh: '#665a4a', moss: '#5e8a3a', mossd: '#3e6a2e',
  ivy: ['#2e5a2a', '#4a8a3a', '#78b856'], sl: ['#2a2a44', '#3c3c5e', '#525278', '#6e6e96', '#8a8ab0'], gold: '#e0b850', wood: ['#3a2416', '#6a4428', '#8e6038', '#b08050']};
function w21Paint(x_) {
  const X0 = 0, Y0 = 1540; let cx = 0;
  const P = (x, y, c) => { x_.fillStyle = c; x_.fillRect(X0 + x, Y0 + y, 1, 1); };
  const reg = (name, w, h, ax, ay, extra) => { WL_IDX[name] = {r: [X0 + cx, Y0, w, h], a: [ax, ay], b: [], s: null, g: false, pix: true, ...(extra || {})}; cx += w + 2; };
  x_.clearRect(X0, Y0, 1024, 236);
  // a face of irregular squared stones; ivy (0..1) creeping up from the foot
  const face = (ox, oy, w, h, seed, ivy = 0, wx = 0) => {
    let y = 0, row = 0; const rows = [];
    while (y < h) { const rh = Math.min(h - y, 5 + (wlH(row, seed, 401) * 3 | 0)); rows.push([y, rh]); y += rh; row++; }
    rows.forEach(([ry, rh], r) => { let x = -((wlH(r, seed, 402) * 8) | 0), k = 0;
      while (x < w) { const sw = 6 + (wlH(r * 31 + k, seed, 403) * 7 | 0), base = W21_ST.s[(wlH(r * 31 + k, seed, 404) * 5) | 0];
        for (let yy = ry; yy < ry + rh; yy++) for (let xx = Math.max(0, x); xx < Math.min(w, x + sw); xx++) {
          const u = xx - x, v = yy - ry; let c = base;
          if (v === rh - 1 || u === sw - 1) c = W21_ST.mo; else if (v === 0 || u === 0) c = W21_ST.hi; else if (v === rh - 2 || u === sw - 2) c = W21_ST.sh;
          else if (wlH(xx + wx, yy, seed + 405) < .07) c = W21_ST.sh;
          if (yy > h - 4 && c !== W21_ST.mo && wlH(xx + wx, yy, seed + 406) < .4) c = wlH(xx, yy, seed + 407) < .5 ? W21_ST.moss : W21_ST.mossd;
          P(ox + xx, oy + yy, c); }
        x += sw; k++; } });
    if (ivy > 0) for (let xx = 0; xx < w; xx++) { const top = h - (ivy * h * (.35 + .65 * Math.abs(Math.sin((xx + wx) / 5.3 + seed) * Math.cos((xx + wx) / 13.1))) | 0);
      for (let yy = Math.max(0, top); yy < h; yy++) { const hh = wlH(xx + wx, yy, seed + 408); if (yy === top && hh < .5) continue;
        P(ox + xx, oy + yy, yy === top || hh < .2 ? W21_ST.ivy[2] : hh < .6 ? W21_ST.ivy[1] : W21_ST.ivy[0]); } }
  };
  const merlons = (ox, oy, w, ph = 0) => { for (let x = 0; x < w; x++) { const u = (x + ph) % 8, m = u < 5; if (!m) { for (let y = 0; y < 5; y++) P(ox + x, oy + y, y === 4 ? W21_ST.sh : '#6e6454'); P(ox + x, oy + 5, W21_ST.o); continue; }
    for (let y = 0; y < 6; y++) P(ox + x, oy + y, y === 0 ? W21_ST.hi : u === 0 ? W21_ST.o : u === 4 ? W21_ST.o : y === 1 ? '#b8ac94' : u === 3 ? W21_ST.sh : W21_ST.s[1]); } };
  const walk = (ox, oy, w, h) => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const row = y >> 1, u = (x + row * 3) % 7; P(ox + x, oy + y, u === 6 ? W21_ST.sh : y === 0 ? W21_ST.hi : wlH(x >> 2, row, 409) < .3 ? W21_ST.s[0] : W21_ST.s[2]); } };
  // hwallh_N: 32 wide, as wallh (a back parapet, the wall-walk, front merlons, a 24 px face, a dark foot), three variants so runs never stamp
  for (let v = 0; v < 3; v++) { const o = cx;
    for (let x = 0; x < 32; x++) { P(o + x, 0, W21_ST.o); P(o + x, 1, W21_ST.s[0]); }
    walk(o, 2, 32, 4); merlons(o, 6, 32, v * 3);
    for (let x = 0; x < 32; x++) { const u = (x + v * 3) % 8; if (u >= 5) { P(o + x, 10, W21_ST.sh); P(o + x, 11, W21_ST.s[0]); } else { P(o + x, 10, W21_ST.s[0]); P(o + x, 11, W21_ST.sh); } }
    face(o, 12, 32, 24, 3 + v * 7, v === 2 ? .7 : v === 1 ? .22 : 0, v * 32);
    for (let x = 0; x < 32; x++) { P(o + x, 12, W21_ST.o); P(o + x, 36, W21_ST.o); }
    reg('hwallh_' + v, 32, 37, 16, 36); }
  // hwallv: a north-south run from above (a walkway between merlon rows) with its east face in shade; hwallvend with a face below
  { const o = cx; for (let y = 0; y < 16; y++) for (let x = 0; x < 12; x++) P(o + 4 + x, y, (x + (y >> 1) * 3) % 7 === 6 ? W21_ST.sh : W21_ST.s[2]);
    for (const px of [0, 16]) for (let y = 0; y < 16; y++) { const m = (y % 8) < 5, u = y % 8; for (let x = 0; x < 4; x++) P(o + px + x, y, m ? (u < 3 ? (x === 0 ? W21_ST.hi : '#b8ac94') : (x === 3 ? W21_ST.o : W21_ST.s[1])) : (u === 5 ? W21_ST.o : W21_ST.sh)); }
    for (let y = 0; y < 16; y++) { P(o, y, W21_ST.o); P(o + 4, y, W21_ST.mo); P(o + 15, y, W21_ST.mo); }
    for (let y = 0; y < 16; y++) for (let x = 0; x < 8; x++) { const row = (y / 5) | 0, r = y % 5, u = (x + (row % 2) * 3) % 6, k = wlH(row, ((x + (row % 2) * 3) / 6) | 0, 411);
      P(o + 20 + x, y, x === 7 || x === 0 ? W21_ST.o : r === 4 || u === 5 ? '#2e2822' : k < .4 ? W21_ST.sh : '#7a6e5c'); if (wlH(x, y, 412) < .12) P(o + 20 + x, y, W21_ST.ivy[0]); }
    x_.fillStyle = 'rgba(20,14,40,.34)'; x_.fillRect(X0 + o + 28, Y0, 5, 16); x_.fillStyle = 'rgba(20,14,40,.16)'; x_.fillRect(X0 + o + 33, Y0, 3, 16);
    reg('hwallv', 36, 16, 10, 15); }
  { const o = cx; for (let y = 0; y < 12; y++) for (let x = 0; x < 20; x++) P(o + x, y, x === 0 || x === 19 ? W21_ST.o : x === 1 ? W21_ST.hi : x === 18 ? W21_ST.sh : (x + (y >> 1) * 3) % 7 === 6 ? W21_ST.sh : W21_ST.s[2]);
    face(o, 12, 20, 24, 17, .3, 7); for (let x = 0; x < 20; x++) { P(o + x, 12, W21_ST.o); P(o + x, 36, W21_ST.o); } reg('hwallvend', 20, 37, 10, 36); }
  // htower: 40 wide + an 8 px east side in shade; a slate cone in scalloped rows (n77), a gold finial, battlements, arrow slits, ivy at the foot
  { const o = cx, w = 40;
    for (let y = 0; y < 26; y++) { const half = Math.round((y + 1) / 26 * 22); for (let x = 20 - half; x < 20 + half; x++) { const u = x - (20 - half), row = y >> 2, sc = (x + (row % 2) * 2) % 4;
      let c = W21_ST.sl[u < 3 ? 4 : u < half * .7 ? 3 : u < half * 1.3 ? 2 : 1]; if (y % 4 === 3 && sc !== 0) c = W21_ST.sl[0]; else if (y % 4 === 3) c = W21_ST.sl[1];
      if (u === 0 || x === 19 + half) c = W21_ST.sl[0]; P(o + x, y, c); } }
    P(o + 20, 0, W21_ST.gold); P(o + 19, 0, W21_ST.gold); for (let x = 0; x < w; x++) P(o + x, 25, '#1e1e30');
    merlons(o, 26, w, 2); walk(o, 32, w, 4); face(o, 36, w, 40, 9, .45, 0);
    for (let y = 46; y < 58; y++) { P(o + 19, y, W21_ST.o); P(o + 20, y, '#140e0a'); P(o + 21, y, W21_ST.sh); } for (let y = 52; y < 62; y++) { P(o + 9, y, '#140e0a'); P(o + 30, y, '#140e0a'); P(o + 10, y, W21_ST.sh); P(o + 31, y, W21_ST.sh); }
    for (let y = 26; y < 77; y++) { P(o, y, W21_ST.o); P(o + w - 1, y, W21_ST.o); } for (let x = 0; x < w; x++) P(o + x, 76, W21_ST.o);
    for (let x = 0; x < 8; x++) { const lift = (x + 1) >> 1;
      for (let y = 30 - lift; y < 77 - lift; y++) { const row = (y / 5) | 0, c = y === 30 - lift ? W21_ST.s[0] : y < 36 - lift ? W21_ST.sh : (y % 5 === 4 || (x + row) % 6 === 5) ? '#2e2822' : wlH(x >> 2, row, 413) < .5 ? W21_ST.sh : '#5a4e40'; P(o + w + x, y, c); }
      P(o + w + x, 77 - lift, W21_ST.o); P(o + w + x, 29 - lift, W21_ST.o); }
    for (let y = 26; y < 77; y++) P(o + w + 8, y - 4, W21_ST.o);
    reg('htower', w + 9, 77, 20, 76, {tw: true}); }
  // hgatearch: 72 wide: a round arch of radiating voussoirs and a keystone over a see-through passage, the gates swung back
  { const o = cx, w = 72, h = 54; merlons(o, 0, w, 1); walk(o, 6, w, 5); face(o, 11, w, h - 11, 11, .25, 40); for (let x = 0; x < w; x++) { P(o + x, 11, W21_ST.o); P(o + x, h - 1, W21_ST.o); }
    const inA = (x, y) => { const ry = y - 16, rx = x - 36; return ry > 10 || (rx * rx) / 576 + ((ry - 10) ** 2) / 100 < 1; };
    for (let y = 8; y < h; y++) for (let x = 6; x < 66; x++) { if (inA(x, y)) continue; const rx = x - 36, ry = y - 26, e = (rx * rx) / (31 * 31) + (ry * ry) / (17 * 17);
      if (y < 42 && e < 1 && ry < 2) { const a = Math.atan2(ry, rx), seg = Math.floor((a + Math.PI) / (Math.PI / 9)), edge = Math.abs(((a + Math.PI) / (Math.PI / 9)) - seg - .5) > .42 || e > .9;
        P(o + x, y, edge ? W21_ST.o : (seg % 2 ? '#b0a48c' : '#9c907a')); } }
    for (let y = 9; y < 17; y++) for (let x = 32; x < 41; x++) P(o + x, y, x === 32 || x === 40 || y === 9 || y === 16 ? W21_ST.o : x === 33 || y === 10 ? '#d4c8ae' : '#b4a88e');
    for (let y = 16; y < h; y++) for (let x = 12; x < 60; x++) { if (!inA(x, y)) continue; x_.clearRect(X0 + o + x, Y0 + y, 1, 1); const ry = y - 16;
      const vault = ry < 22, side = x < 17 || x > 54;
      if (side && ry < 34) P(o + x, y, x < 17 ? (x === 12 ? W21_ST.o : x < 15 ? W21_ST.wood[(y % 6 === 0) ? 0 : 2] : W21_ST.wood[1]) : (x === 59 ? W21_ST.o : x > 56 ? W21_ST.wood[1] : W21_ST.wood[(y % 6 === 0) ? 0 : 2]));
      else if (vault) P(o + x, y, (ry % 5 === 0) ? '#2a221c' : ry < 8 ? '#120e0c' : '#1c1612'); }
    for (let x = 17; x < 55; x++) P(o + x, 38, '#5a4e40');
    reg('hgatearch', w, h, 36, h - 1, {arch: [12, 60]}); }
  { const o = cx, w = 40, h = 40; merlons(o, 0, w, 3); walk(o, 6, w, 4); face(o, 10, w, h - 10, 13, .35, 90); for (let x = 0; x < w; x++) { P(o + x, 10, W21_ST.o); P(o + x, h - 1, W21_ST.o); }
    for (let y = 16; y < h; y++) for (let x = 8; x < 32; x++) { const ry = y - 16, rx = x - 20; if (ry > 8 || rx * rx / 144 + ((ry - 8) ** 2) / 64 < 1) { x_.clearRect(X0 + o + x, Y0 + y, 1, 1); if (ry < 14) P(o + x, y, ry % 4 === 0 ? '#2a221c' : '#16120e'); }
      else if (rx * rx / 196 + ((ry - 8) ** 2) / 100 < 1) P(o + x, y, '#a89c86'); }
    reg('hpostern', w, h, 20, h - 1, {arch: [8, 32]}); }
  // dead trees (p11): the bleached snags become brown wood with a dark outline
  for (const k in WL_IDX) { if (!/^dead20_|^snag_/.test(k)) continue; const [sx, sy, sw, sh] = WL_IDX[k].r; const id = x_.getImageData(sx, sy, sw, sh), D = id.data;
    for (let i = 0; i < D.length; i += 4) { if (!D[i + 3]) continue; const L = (D[i] * .3 + D[i + 1] * .59 + D[i + 2] * .11) / 255, sat = Math.max(D[i], D[i + 1], D[i + 2]) - Math.min(D[i], D[i + 1], D[i + 2]);
      if (sat > 60) continue; const r = L > .8 ? [0xb0, 0x7a, 0x48] : L > .62 ? [0x8e, 0x5c, 0x34] : L > .42 ? [0x6a, 0x40, 0x24] : L > .25 ? [0x4a, 0x2c, 0x18] : [0x2a, 0x18, 0x0e]; D[i] = r[0]; D[i + 1] = r[1]; D[i + 2] = r[2]; }
    x_.putImageData(id, sx, sy); }
}
v16Recolour = (f => x_ => { f(x_); w21Paint(x_); })(v16Recolour);
// ---- after the world is grown: the haven gets its own wall; the land's lakes and rivers get reeds, cattails and stones at the
// edges, the plunge pools rocks (n4, n1); open meadow a little fuller (p13, n4). Nothing added here blocks a step.
function w21AfterGen() {
  const hv = (x, y) => x >= HAVEN_W.x0 - 30 && x <= HAVEN_W.x1 + 30 && y >= HAVEN_W.y0 - 30 && y <= HAVEN_W.y1 + 30;
  const sw = {wallv: 'hwallv', wallvend: 'hwallvend', tower: 'htower', gatearch: 'hgatearch', postern: 'hpostern'};
  for (const o of WL_OBJ) { if (!hv(o.x, o.y)) continue; let n = null;
    if (o.s === 'wallh') n = 'hwallh_' + ((wlH(o.x >> 5, o.y, 421) * 3) | 0); else if (sw[o.s]) n = sw[o.s];
    if (n && WL_IDX[n]) { o.s = n; o.I = WL_IDX[n]; } }
  const add = [], put = (s, x, y, o) => { const I = WL_IDX[s]; if (!I) return; add.push({s, x: Math.round(x), y: Math.round(y), f: !!(o && o.f), I, tag: o && o.tag}); };
  const wet = (x, y) => (bits21(x, y) & 1) !== 0, open = (x, y) => !wet(x, y) && !c21At(x, y) && !c21At(x, y + 6) && !inHole(x, y) && !(bits21(x, y) & 12) && !inCity(x, y) && !inHavenW(x, y);
  // shore: walk the land's water on a 10 px grid; where the bank is (water just north or south), a reed bed, a cattail or a stone
  for (let y = 12; y < WL.h - 12; y += 10) for (let x = 12; x < WL.w - 12; x += 10) {
    const jx = x + ((wlH(x, y, 431) - .5) * 8 | 0), jy = y + ((wlH(x, y, 432) - .5) * 6 | 0);
    const n = wet(jx, jy - 8) || wet(jx, jy + 7) || wet(jx - 9, jy) || wet(jx + 9, jy); if (!n || !open(jx, jy)) continue;
    const h = wlH(jx, jy, 433), b = bio21(jx, jy); if (b === 'bad' || b === 'pale' || b === 'grey') continue;
    if (h < .34) { const k = (wlH(jx, jy, 434) * 3) | 0; put('reeds_' + k, jx, jy, {f: h < .17}); if (h < .2) put('reeds_' + ((k + 1) % 3), jx + 5, jy + 2, {f: h > .1}); }
    else if (h < .4) put('grass_' + (b === 'beach' ? 'scrub' : 'wood') + '_' + ((wlH(jx, jy, 435) * 4) | 0), jx, jy, {f: h < .37, tag: 'grass'});
    else if (h < .43 && b !== 'beach') put('fern15_' + ((wlH(jx, jy, 436) * 3) | 0), jx, jy, {f: h < .415, tag: 'under'});
    else if (h < .45) put('bloom', jx, jy, {tag: 'flower'}); }
  // the plunge pools: a few round stones standing in the water at the foot of each fall
  const seen = new Set(); for (const [x, e, fh] of f21List()) { const k = (x >> 5) + ',' + (e >> 5); if (seen.has(k)) continue; seen.add(k);
    for (let i = 0; i < 3; i++) { const rx = x + ((wlH(x, e, 441 + i) - .5) * 40 | 0), ry = e + fh + 10 + (wlH(x, e, 444 + i) * 16 | 0); if (wet(rx, ry) && wet(rx, ry - 6)) put('rock15_' + ((wlH(rx, ry, 447) * 6) | 0), rx, ry, {f: i % 2 === 1}); } }
  // open meadow: a touch fuller (clumps and blooms on a sparse grid where nothing stands)
  for (let y = 30; y < WL.h - 20; y += 26) for (let x = 30; x < WL.w - 30; x += 26) { const jx = x + ((wlH(x, y, 451) - .5) * 18 | 0), jy = y + ((wlH(x, y, 452) - .5) * 14 | 0), h = wlH(jx, jy, 453);
    if (h > .22 || !open(jx, jy) || koAt(jx, jy) || pgAt(jx, jy)) continue; const b = bio21(jx, jy); if (b === 'pale' || b === 'grey') continue; const t = wlBiome(jx, jy);
    if (b === 'bad') { if (h < .08) put('grass_scrub_' + ((wlH(jx, jy, 454) * 4) | 0), jx, jy, {tag: 'grass'}); else if (h < .1) put('grass_wild_' + ((wlH(jx, jy, 455) * 4) | 0), jx, jy, {tag: 'grass'}); continue; }
    if (h < .1) put('grass_' + gset(t) + '_' + ((wlH(jx, jy, 456) * 4) | 0), jx, jy, {f: h < .05, tag: 'grass'}); else if (h < .16) put('bloom', jx, jy, {tag: 'flower'}); else if (h < .18 && t > 2.4) put('mush_' + ((wlH(jx, jy, 457) * 3) | 0), jx, jy); }
  for (const o of add) { WL_OBJ.push(o); const k = (o.x >> 8) + ',' + (o.y >> 8); let b = WL_BUCK.get(k); if (!b) WL_BUCK.set(k, b = []); b.push(o); }
  W21_ADDED = add.length;
}
let W21_ADDED = 0;
wlGen = (f => function () { f(); w21AfterGen(); })(wlGen);
// ---- outlands v1: the rock as n4 / n3 draw it: rounded columns (lit left flank, body, shaded right flank, a dark seam between),
// short broken ledges that make blocks, not long strata; the foot in shade; speckle and the odd streak for grain
v17RockCol = function (q, x, y) {
  const c = q.c, vert = c.dir === 'v', d = q.d, fh = q.fh, u = Math.max(0, Math.min(c.CK.length - 1, q.u | 0));
  const k = c.CK[u], a = c.CA[u], w = c.CW[u], seed = c.seed, shadeSide = vert && c.hi === 'w';
  if (d >= fh - 1) return RK.ft;
  if (d < 1) return RK.lip;
  const deep = wlH(k, 1, seed + 181) < .6;
  if (a === w - 1) return deep ? RK.ln : RKT[5];
  if (a === w - 2 && deep) return RKT[5];
  const s = a / Math.max(1, w - 1); let t = s < .16 ? 0 : s < .42 ? 1 : s < .74 ? 2 : 3;
  if (d < 3 && s < .7) t = Math.max(0, t - 1);
  const fd = d / fh; if (fd > .6) t++; if (fd > .86) t++;
  if (shadeSide) t++;
  const L1 = 8 + (wlH(k, 2, seed + 182) * 14 | 0), L2 = L1 + 12 + (wlH(k, 3, seed + 183) * 12 | 0);
  const la = wlH(k, 4, seed + 184) * (w - 3) | 0, lb = la + 3 + (wlH(k, 5, seed + 185) * (w - 3) | 0);
  for (const L of [L1, L2]) if (L < fh - 6 && a >= la && a <= lb) { if (d === L) return RK.ln; if (d === L + 1) { t = Math.max(0, t - 2); break; } if (d === L - 1 && a > la) { t++; break; } }
  if (wlH(k, 6, seed + 186) < .3) { const ca = 2 + (wlH(k, 7, seed + 187) * (w - 4) | 0), c0 = 3 + (wlH(k, 8, seed + 188) * 10 | 0), c1 = c0 + 6 + (wlH(k, 9, seed + 189) * 12 | 0);
    if (a === ca && d >= c0 && d <= c1) return RKT[Math.min(5, t + 2)]; }
  const h = wlH(x, y, 190); if (h < .07) t++; else if (h > .95) t--;
  if (wlH(x, k, 191) < .12 && (y + (x >> 1)) % 7 < 3) t++;
  return RKT[Math.max(0, Math.min(5, t))];
};
// =====================================================================================================================
// OUTLANDS v2 (13 Dec 2026, review r1 fixes in order). 1 the face is one rock mass (n4, n3): overlapping boulders 1.5-3 tiles
// wide drawn in world space (they cross the old column edges), deep red-brown, near-black crevices, lit top-left, moss over the
// top third pouring down in tongues. 2 the lip runs as one grassy ramp across a diagonal (no 1-column steps; paint only, the
// walk grid is unchanged). 6 one-curtain falls (n71): light lip, streaks, a bright core, dark wet sides, churn, mist, vines
// either side. 8 shores: foam at the edge, dark water under the banks, rocks. 9 flower drifts and berry bushes in the fields
// (p13, p14). 10 p11's stepped crust plates. 4 one tree family (n86). 5 a navy-violet night with lit edges. 7 the haven wall.
// =====================================================================================================================
const W22R = ['c88a5e', 'aa6642', '8c4c32', '6e3826', '52281c', '381a12', '1e0d0a'].map(hexC);
const W22M = ['8cc452', '68a640', '4a8634', '326426', '24481e'].map(hexC);
const W22F = {lip: hexC('f6fffc'), core: hexC('dcf8f4'), lt: hexC('a8e6ea'), md: hexC('64bccf'), dk: hexC('3a8aa8'), wet: hexC('1c3c4a'), churn: hexC('ecfcfc'), ch2: hexC('bfe8ee')};
// boulders: a weighted cell field in world space; returns [gap to the next boulder, x and y from this boulder's middle (scaled)]
function w22Boulder(x, y) {
  const cx = Math.floor(x / 24), cy = Math.floor(y / 15); let f1 = 1e9, f2 = 1e9, bx = 0, by = 0, id = 0;
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const gx = cx + i, gy = cy + j;
    const px = gx * 24 + 3 + wlH(gx, gy, 601) * 18, py = gy * 15 + 2 + wlH(gx, gy, 602) * 11, sz = .8 + wlH(gx, gy, 603) * .7;
    const dx = (x - px) / sz, dy = (y - py) * 1.45 / sz, dd = Math.sqrt(dx * dx + dy * dy);
    if (dd < f1) { f2 = f1; f1 = dd; bx = dx; by = dy; id = gx * 131 + gy; } else if (dd < f2) f2 = dd; }
  return [f2 - f1, bx, by, id];
}
function w22RockAt(x, y, d, fh, side) {
  if (d >= fh - 1) return W22R[6];
  const [gap, bx, by, id] = w22Boulder(x, y);
  if (gap < 1.3) return W22R[6];
  if (gap < 2.4) return (bx + by < 0) ? W22R[5] : W22R[4];
  const r = 11; let t = 2 + (bx * .5 + by * .85) / r * 2.2;
  if (gap < 4.2 && bx + by < -2) t -= 1.3;
  if (gap < 3.6 && bx + by > 2) t += .9;
  const fd = d / fh; t += fd > .55 ? (fd - .55) * 4.4 : 0; if (side) t += .8;
  const h = wlH(x, y, 604); if (h < .06) t += 1; else if (h > .95) t -= 1;
  if (wlH(id, 0, 605) < .3 && ((x + y * 2) % 9 === 0)) t += 1;
  return W22R[Math.max(0, Math.min(5, Math.round(t)))];
}
// the moss blanket over the top third, pouring over the lip in tongues
function w22Moss(x, d, fh) {
  const base = fh * (.16 + .14 * wlN(x, 0, 17, 611)), k = x >> 2, tg = wlH(k, 0, 612) < .32 ? (wlH(k, 1, 613) * fh * .32) * (1 - Math.abs(((x & 3) - 1.5) / 2.2)) : 0;
  const m = base + tg; if (d >= m) return null;
  if (d >= m - 1) return W22M[4]; if (d >= m - 2.2) return W22M[3];
  const h = wlH(x, d, 614); return d < 2 ? (h < .5 ? W22M[0] : W22M[1]) : h < .18 ? W22M[0] : h < .7 ? W22M[1] : W22M[2];
}
// the visual top of a south face: a ramp between neighbouring columns' edges, never above the walk grid's edge
const W22E = new Map();
function w22NEdge(xn, e) { let best = null;
  for (let k = 0; k <= 26; k++) for (const yy of [e - 1 + k, e - 1 - k]) { if (lv21(xn, yy) > lv21(xn, yy + 1)) { best = yy + 1; return best; } }
  return best; }
function w22EdgeV(x, e) {
  const c = C21.h, u = Math.max(0, Math.min(c.CK.length - 1, x | 0)), a = c.CA[u], w = c.CW[u], xs = u - a, key = xs * 8192 + e;
  let v = W22E.get(key);
  if (!v) { const eL = w22NEdge(xs - 1, e), eR = w22NEdge(xs + w, e);
    v = [Math.max(e, eL == null || Math.abs(eL - e) > 26 ? e : eL), Math.max(e, eR == null || Math.abs(eR - e) > 26 ? e : eR)];
    W22E.set(key, v); if (W22E.size > 60000) W22E.clear(); }
  return Math.max(e, Math.round(v[0] + (v[1] - v[0]) * (a + .5) / w));
}
// how far a column is from the edge of the fall it belongs to (and how wide that fall is); and how near a fall a rock column is
const W22FW = new Map();
function w22FallSpan(x, e) { const key = x * 8192 + e; let v = W22FW.get(key);
  if (!v) { let l = 0, r = 0; while (l < 40 && c21FallH(x - l - 1, e)) l++; while (r < 40 && c21FallH(x + r + 1, e)) r++; v = [l, r]; W22FW.set(key, v); if (W22FW.size > 60000) W22FW.clear(); }
  return v; }
function w22NearFall(x, e) { const key = -(x * 8192 + e) - 1; let v = W22FW.get(key);
  if (v === undefined) { v = 0; for (let k = 1; k <= 7; k++) if (c21FallH(x - k, e) || c21FallH(x + k, e)) { v = k; break; } W22FW.set(key, v); }
  return v; }
c21FallCol = function (q, x, y) {
  const d = q.d, fh = q.fh, e = q.e != null ? q.e : y - d, [l, r] = w22FallSpan(x, e), wd = l + r + 1;
  if (l === 0 || r === 0) return W22F.wet;
  const u = (l + .5) / wd, core = 1 - Math.abs(u * 2 - 1);
  if (d < 2) return W22F.lip; if (d === 2) return W22F.core;
  if (d >= fh - 5) { const h = wlH(x, d, 621); return d >= fh - 2 ? (h < .6 ? W22F.churn : W22F.ch2) : h < .35 ? W22F.churn : h < .7 ? W22F.ch2 : W22F.lt; }
  const st = wlH(x, 0, 622), seg = wlH(x, (d + (st * 40 | 0)) / 9 | 0, 623);
  let t = core * 2.6 + st * 1.1 + (seg < .25 ? .9 : seg > .85 ? -.7 : 0) - .4; if (l < 2 || r < 2) t -= 1.2;
  return t > 2.7 ? W22F.core : t > 1.9 ? W22F.lt : t > 1 ? W22F.md : W22F.dk;
};
v17Ground = function (x, y, col, list, pal) {
  const q = c21At(x, y); if (!q) return col;
  if (q.k === 'lip') return q.st === 2 ? W22F.lip : q.st === 1 ? col : q.d === -1 ? [Math.min(255, col[0] * 1.12 + 14 | 0), Math.min(255, col[1] * 1.1 + 12 | 0), Math.min(255, col[2] * 1.02 + 4 | 0)] : col;
  if (q.k === 'rim') { if (q.st) return col; return q.d === -1 ? W22R[5] : q.d === 0 ? W22M[1] : W22M[2]; }
  if (q.k === 'shade') { if (q.st === 2) return col; return mulC(col, .74 + q.d * .05); }
  if (q.st === 1) return c21StairCol(q, x, y); if (q.st === 2) return c21FallCol(q, x, y);
  if (q.side) { const m = q.d < 2 ? W22M[1] : null; return m || w22RockAt(x, y, q.d, q.fh, q.c.hi === 'w' || q.c.hi === 'e'); }
  const e = q.e != null ? q.e : y - q.d, ev = w22EdgeV(x, e), d2 = y - ev, fh2 = q.fh - (ev - e);
  if (d2 < 0) { const P = V17_PAL[bio21(x, ev - 6)] || V17_PAL.plains; return d2 === -1 ? W21_MIX(P[2], [20, 30, 16], .45) : (x & 1) && d2 === -2 ? P[1] : P[0]; }
  const fc = w21Face(Object.assign({}, q, {d: d2, fh: fh2}), x, y); if (fc) return fc;
  const nf = w22NearFall(x, e);
  if (nf && d2 < fh2 * .85) { const vx = x >> 1; if (wlH(vx, e, 624) < .55 && d2 < 4 + wlH(vx, e, 625) * fh2 * .8) return (d2 + vx) % 4 === 0 ? W21_VINE.lt : (d2 + vx) % 3 === 0 ? W21_VINE.lf : W21_VINE.st; }
  const m = w22Moss(x, d2, fh2); if (m) return m;
  return w22RockAt(x, y, d2, fh2, false);
};
// ---- shores (n1, n4): a foam edge where the water meets land, darker water under the north banks; deep water keeps its steps
w21Water = (f => function (x, y, i, j, C, col, wild) {
  const c = f(x, y, i, j, C, col, wild); if (c !== W21_W.sh && c !== W21_W.md && c !== W21_W.dp && c !== W21_W.dd) return c;
  const w = (a, b) => C(i + a, j + b) === 2;
  if (!w(0, 2) || !w(2, 0) || !w(-2, 0) || !w(0, -2)) { const h = wlH(x >> 1, y >> 1, 631); if (h < .55) return h < .3 ? W22F.churn : W22F.ch2; }
  else if ((!w(0, 4) || !w(4, 0) || !w(-4, 0)) && wlH(x, y, 632) < .18) return W22F.lt;
  if (!w(0, -6) || !w(0, -8)) return ((x + y) & 1) || !w(0, -6) ? W21_W.dd : c;
  return c;
})(w21Water);
// ---- the fields (p13, p14): flower drifts in the turf, each drift its own colour; the badlands' crust as p11's stepped plates
const W22FL = [['fbf6e6', 'e8d870'], ['f6d84a', 'c89a2a'], ['ee86b0', 'b85a86'], ['b4a4f4', '7c6cc4'], ['f4a060', 'c86c30']].map(p => p.map(hexC));
w21Grass = (f => function (x, y, col, pal) {
  if (col !== pal[0]) return col;
  for (const k in WL_HOLES) { const H_ = WL_HOLES[k], dx = Math.max(H_.x - x, 0, x - (H_.x + H_.w - 1)), dy = Math.max(H_.y - y, 0, y - (H_.y + H_.h - 1));
    if (dx < 90 && dy < 90) { const hd = Math.hypot(dx, dy); if (hd < 36 || (hd < 90 && wlH(x, y, 663) < (90 - hd) / 54)) return col; } }
  const b = bio21(x, y); if (b === 'bad') return w22Crust(x, y, col, pal);
  const c = f(x, y, col, pal);
  if (b === 'plains' || b === 'haven' || b === 'gold' || b === 'cherry' || b === 'glade' || b === 'beach') {
    const gx = x >> 2, gy = y >> 2, fx = gx * 4 + 1 + (wlH(gx, gy, 643) * 2 | 0), fy = gy * 4 + 1 + (wlH(gx, gy, 644) * 2 | 0);
    if ((x === fx && (y === fy || y === fy + 1)) || (y === fy && (x === fx - 1 || x === fx + 1))) { const h = wlH(gx, gy, 642);
      if (h < .96) { const dr = wlN(fx, fy, 70, 641); if (dr > .6 && h < (dr - .6) * 2.4) { const F = W22FL[(wlN(fx, fy, 140, 645) * 5) | 0];
        if (x === fx && y === fy) return F[0]; if (x === fx) return F[1]; if (h < .12) return F[0]; } } }
    if (((x * 3 + y) % 5 === 0) && wlN(x, y, 23, 646) < .2) return W21_MIX(pal[0], pal[2], .45);
  }
  return c;
})(w21Grass);
const W22B = {o: hexC('d0702e'), o2: hexC('c0622a'), o3: hexC('e08a44'), pl: hexC('c9b8a2'), pl2: hexC('b8a68e'), plt: hexC('e2d6c2'), rim: hexC('6e3a1c'), sh: hexC('9a4c22'), ck: hexC('8e7c68')};
const W22CM = new Map();
function w22Crust(x, y, col, pal) {
  const up = (X, Y) => { const qy = Y >> 3, hx = (X + ((qy & 1) ? 4 : 0)) >> 3, key = hx * 8192 + qy; let v = W22CM.get(key);
    if (v === undefined) { v = wlN(hx * 8, qy * 8, 64, 651) * .75 + wlN(hx * 8, qy * 8, 22, 652) * .25 > .63; W22CM.set(key, v); if (W22CM.size > 200000) W22CM.clear(); } return v; };
  const me = up(x, y);
  if (me) { if (!up(x, y + 1) || !up(x, y + 2)) return W22B.rim; if (!up(x, y - 1)) return W22B.plt; if (!up(x - 1, y) || !up(x + 1, y)) return W22B.pl2;
    const gx = Math.floor(x / 11), gy = Math.floor(y / 9), h = wlH(gx, gy, 653); if (h < .4) { const tx = gx * 11 + 2 + (wlH(gx, gy, 654) * 6 | 0), ty = gy * 9 + 2 + (wlH(gx, gy, 655) * 5 | 0);
      if ((y === ty && x >= tx && x < tx + 4) || (x === tx + 4 && y === ty + 1) || (x === tx && y === ty - 1)) return W22B.ck; }
    return wlH(x, y, 656) < .05 ? W22B.pl2 : W22B.pl; }
  if (up(x, y - 1) || up(x, y - 2)) return W22B.sh;
  const n = wlN(x, y, 30, 657); let c = n > .68 ? W22B.o3 : n < .3 ? W22B.o2 : W22B.o;
  const gx = Math.floor(x / 15), gy = Math.floor(y / 11), h = wlH(gx, gy, 314);
  if (h < .35) { const tx = gx * 15 + 2 + (wlH(gx, gy, 315) * 8 | 0), ty = gy * 11 + 2 + (wlH(gx, gy, 316) * 6 | 0), dx = x - tx, dy = y - ty;
    if ((dy === 0 && dx >= 0 && dx < 3) || (dy === 1 && dx >= 2 && dx < 5)) return W22B.sh; }
  return c;
}
// ---- the falls: a mist cloud and a foam fan at each plunge (one per fall, not per column)
let F22G = null;
function f22Groups() { if (F22G) return F22G; F22G = []; const L = f21List().slice().sort((a, b) => a[1] - b[1] || a[0] - b[0]);
  for (const [x, e, fh] of L) { const g_ = F22G.find(q => Math.abs(q.e - e) < 6 && x >= q.x0 - 4 && x <= q.x1 + 4); if (g_) { g_.x0 = Math.min(g_.x0, x); g_.x1 = Math.max(g_.x1, x + 1); } else F22G.push({x0: x, x1: x + 1, e, fh}); }
  return F22G; }
f21Foam = (f => function (cx, cy, W_, H_) { f(cx, cy, W_, H_);
  for (const G of f22Groups()) { const mx = (G.x0 + G.x1) / 2, my = G.e + G.fh + 4, rw = (G.x1 - G.x0) / 2 + 14; if (mx < cx - 60 || mx > cx + W_ + 60 || my < cy - 60 || my > cy + H_ + 60) continue;
    g.save(); g.translate(mx, my); g.scale(1, .45); const gr = g.createRadialGradient(0, 0, 0, 0, 0, rw);
    gr.addColorStop(0, 'rgba(250,255,255,.5)'); gr.addColorStop(.5, 'rgba(236,252,252,.22)'); gr.addColorStop(1, 'rgba(236,252,252,0)'); g.fillStyle = gr; g.fillRect(-rw, -rw, rw * 2, rw * 2); g.restore();
    for (let k = 0; k < 7; k++) { const ph = (anim * .7 + k / 7) % 1, a = (k / 6 - .5) * 2.2, rr = 4 + ph * rw; g.fillStyle = `rgba(246,255,255,${(.75 * (1 - ph)).toFixed(2)})`;
      g.fillRect(Math.round(mx + Math.sin(a) * rr), Math.round(my + 2 + Math.cos(a) * rr * .35), 2, 1); } }
})(f21Foam);
// ---- sprites: one tree family (n86): the teal pines warmed to sit with the oaks, a dark outline and a dithered underside on every
// needle tier; the haven wall's runs to the bar (light falling down the face, moss in the foot courses, ivy curtains, a contact
// shadow, banners and lamps, barrels and a crate against it); p11's small brown shrubs for the badlands
function w22Paint(x_) {
  const CWd = x_.canvas.width;
  const hsl = (r, g2, b) => { r /= 255; g2 /= 255; b /= 255; const mx = Math.max(r, g2, b), mn = Math.min(r, g2, b), l = (mx + mn) / 2, dd = mx - mn; if (!dd) return [0, 0, l];
    const s2 = dd / (1 - Math.abs(2 * l - 1)); let h = mx === r ? ((g2 - b) / dd) % 6 : mx === g2 ? (b - r) / dd + 2 : (r - g2) / dd + 4; return [(h * 60 + 360) % 360, s2, l]; };
  const rgb = (h, s2, l) => { const c = (1 - Math.abs(2 * l - 1)) * s2, X = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2; const [r, g2, b] = h < 60 ? [c, X, 0] : h < 120 ? [X, c, 0] : h < 180 ? [0, c, X] : h < 240 ? [0, X, c] : h < 300 ? [X, 0, c] : [c, 0, X];
    return [Math.round((r + m) * 255), Math.round((g2 + m) * 255), Math.round((b + m) * 255)]; };
  const seen = new Set();
  for (const k in WL_IDX) { if (!/^(pine_|rain20_)/.test(k)) continue; const [sx, sy, w, h] = WL_IDX[k].r, key = sx + ',' + sy; if (seen.has(key)) continue; seen.add(key);
    const id = x_.getImageData(sx, sy, w, h), D = id.data, A = (i, j) => i < 0 || j < 0 || i >= w || j >= h ? 0 : D[(j * w + i) * 4 + 3];
    const L0 = new Float32Array(w * h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const o = (j * w + i) * 4; if (!D[o + 3]) continue; let [H, S, L] = hsl(D[o], D[o + 1], D[o + 2]); L0[j * w + i] = L;
      if (S > .12 && L > .08 && H > 125 && H < 210) { H = 104 + (H - 150) * .25; S = Math.min(.62, S * .92); L = L * .96; const c = rgb(H, S, L); D[o] = c[0]; D[o + 1] = c[1]; D[o + 2] = c[2]; } }
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const o = (j * w + i) * 4; if (!D[o + 3]) continue; const L = L0[j * w + i];
      if ((!A(i - 1, j) || !A(i + 1, j) || !A(i, j - 1) || !A(i, j + 1)) && L > .2) { D[o] = 0x1c; D[o + 1] = 0x34; D[o + 2] = 0x22; continue; }
      const below = j + 1 < h ? L0[(j + 1) * w + i] : 0, b2 = j + 2 < h ? L0[(j + 2) * w + i] : 0;
      if (L > .2 && ((below && below < L - .12) || (b2 && b2 < L - .16)) && ((i + j) & 1)) { D[o] = D[o] * .72 | 0; D[o + 1] = D[o + 1] * .74 | 0; D[o + 2] = D[o + 2] * .8 | 0; } }
    x_.putImageData(id, sx, sy); }
  // the haven wall runs, redrawn from the v1 runs: hw2_0..2 plain / ivy, hw2_3 a banner and a lamp, hw2_4 a barrel and a crate at the foot
  const X0 = 600, Y0 = 1540; let cx = 0;
  const P = (x, y, c) => { x_.fillStyle = c; x_.fillRect(X0 + x, Y0 + y, 1, 1); };
  x_.clearRect(X0, Y0, 420, 44);
  for (let v = 0; v < 5; v++) { const S = WL_IDX['hwallh_' + (v % 3)]; if (!S) return; const [sx, sy, w, h] = S.r, o = cx;
    const id = x_.getImageData(sx, sy, w, h), D = id.data;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const q = (j * w + i) * 4; if (!D[q + 3]) continue; let r = D[q], g2 = D[q + 1], b = D[q + 2];
      if (j >= 13 && j <= 35) { const k = 1.12 - .32 * (j - 13) / 22; r = Math.min(255, r * k + (j < 16 ? 10 : 0)); g2 = Math.min(255, g2 * k + (j < 16 ? 8 : 0)); b = Math.min(255, b * k * .97);
        if (j >= 30 && wlH(i + v * 40, j, 671) < .34 && r > 70) { const m = wlH(i, j, 672) < .5 ? W21_ST.moss : W21_ST.mossd; r = parseInt(m.slice(1, 3), 16); g2 = parseInt(m.slice(3, 5), 16); b = parseInt(m.slice(5, 7), 16); } }
      x_.fillStyle = `rgb(${r | 0},${g2 | 0},${b | 0})`; x_.fillRect(X0 + o + i, Y0 + j, 1, 1); }
    // ivy curtains from the top course (n73)
    if (v === 1 || v === 2) { const c0 = v === 1 ? 18 : 3; for (let i = c0; i < c0 + 9; i++) { const L = 6 + (wlH(i, v, 673) * 14 | 0) - Math.abs(i - c0 - 4); for (let j = 13; j < 13 + L; j++) { const hh = wlH(i, j, 674); if (j === 12 + L && hh < .5) continue; P(o + i, j, hh < .22 ? W21_ST.ivy[2] : hh < .62 ? W21_ST.ivy[1] : W21_ST.ivy[0]); } } }
    // v3: a banner (deep red, gold trim, a sun) and a wall lamp on a bracket
    if (v === 3) {
      for (let j = 12; j < 31; j++) for (let i = 4; i < 12; i++) { if (j >= 29 && Math.abs(i - 7.5) < (j - 28) * 1.5) continue; P(o + i, j, j === 12 ? W21_ST.o : j === 13 ? W21_ST.gold : i === 4 ? '#5a1820' : i === 5 ? '#b23c44' : i === 11 ? '#5a1820' : i === 10 ? '#6e2028' : '#8e2a34'); }
      for (const [i, j] of [[7, 19], [8, 19], [7, 20], [8, 20], [7, 18], [8, 21], [6, 19], [9, 20]]) P(o + i, j, W21_ST.gold);
      for (let i = 20; i < 26; i++) P(o + i, 16, W21_ST.o); P(o + 20, 17, W21_ST.o);
      for (let j = 17; j < 24; j++) for (let i = 22; i < 27; i++) P(o + i, j, i === 22 || i === 26 || j === 17 || j === 23 ? '#2c2620' : j < 20 ? '#fff0b0' : '#ffc860');
      P(o + 24, 16, '#2c2620'); }
    // v4: a barrel and a crate stood against the wall
    if (v === 4) {
      for (let j = 25; j < 36; j++) for (let i = 3; i < 11; i++) { const e = i === 3 || i === 10; P(o + i, j, j === 25 ? '#2a1a10' : e ? '#2a1a10' : j === 28 || j === 33 ? '#4a4038' : i < 5 ? '#b07a48' : i > 8 ? '#5e3a22' : '#8e5e36'); }
      for (let i = 4; i < 10; i++) P(o + i, 26, '#c08a58');
      for (let j = 27; j < 36; j++) for (let i = 18; i < 29; i++) { const e = i === 18 || i === 28 || j === 27 || j === 35; P(o + i, j, e ? '#2a1a10' : (i - 18 === j - 27 || i - 18 === 35 - j) ? '#6a4428' : j === 28 ? '#c49a62' : '#a07848'); } }
    for (let i = 0; i < w; i++) { x_.fillStyle = 'rgba(24,18,12,.42)'; x_.fillRect(X0 + o + i, Y0 + h, 1, 1); x_.fillStyle = 'rgba(24,18,12,.24)'; x_.fillRect(X0 + o + i, Y0 + h + 1, 1, 1); x_.fillStyle = 'rgba(24,18,12,.1)'; x_.fillRect(X0 + o + i, Y0 + h + 2, 1, 1); }
    WL_IDX['hw2_' + v] = {r: [X0 + o, Y0, w, h + 3], a: S.a.slice(), b: [], s: null, g: false, pix: true}; cx += w + 2; }
  // badlands shrubs (p11): small brown and orange twig clumps
  const T = ['#3a2010', '#6e4020', '#a0622c', '#d08a3c'];
  for (let v = 0; v < 3; v++) { const o = cx, w = 11, h = 9;
    for (let s = 0; s < 6 + v; s++) { const a = -Math.PI / 2 + (s / (5 + v) - .5) * 2.2, L = 4 + wlH(s, v, 681) * 4; for (let t = 0; t <= L; t += .5) { const x = Math.round(5 + Math.cos(a) * t), y = Math.round(8 + Math.sin(a) * t); if (x < 0 || x >= w || y < 0) continue; P(o + x, y, t > L - 1.2 ? T[3] : t > L * .5 ? T[2] : T[1]); } }
    for (let x = 2; x < 9; x++) P(o + x, 8, T[0]);
    WL_IDX['btuft_' + v] = {r: [X0 + o, Y0, w, h], a: [5, 8], b: [], s: null, g: false, pix: true}; cx += w + 2; }
}
v16Recolour = (f => x_ => { f(x_); w22Paint(x_); })(v16Recolour);
// ---- after the world is grown: the haven wall's new runs and lamps; no tree species stacked in a line; the badlands' one shrub and
// no logs; rocks along the shores; the fields filled toward p14. Nothing added blocks a step, nothing that blocked is taken away.
let W22_ADDED = 0;
function w22AfterGen() {
  const add = [], put = (s, x, y, o) => { const I = WL_IDX[s]; if (!I) return null; const q = {s, x: Math.round(x), y: Math.round(y), f: !!(o && o.f), I, tag: o && o.tag}; add.push(q); return q; };
  let n = 0;
  for (const o of WL_OBJ) { if (!/^hwallh_/.test(o.s)) continue; const h = wlH(o.x >> 5, o.y, 691), v = h < .16 ? 3 : h < .26 ? 4 : (wlH(o.x >> 5, o.y, 692) * 3) | 0, nm = 'hw2_' + v;
    if (!WL_IDX[nm]) continue; o.s = nm; o.I = WL_IDX[nm]; if (v === 3) WL_LAMPS.push([o.x + 8, o.y - 17, 22]); n++; }
  // trees: never the same sprite twice in a column (the ranch's hedge line), swap to a sibling variant of the same species
  const trees = WL_OBJ.filter(o => o.tag === 'tree' && /_\d$/.test(o.s)).sort((a, b) => a.y - b.y), col = new Map();
  const fam = s => s.replace(/_\d$/, ''), ALT = {oak: ['oak_hedge_', 'oak_lime_', 'oak_farm_', 'oak_wood_', 'oak_deep_'], pine: ['pine_spruce_', 'pine_scrubpine_', 'pine_wildpine_']};
  for (const o of trees) { const k = o.x >> 4; let clash = false, same = 0; const near = new Set();
    for (const kk of [k - 1, k, k + 1]) for (const p of col.get(kk) || []) if (Math.abs(p.x - o.x) <= 16 && o.y - p.y < 64) { near.add(fam(p.s)); if (p.s === o.s) clash = true; if (fam(p.s) === fam(o.s)) same++; }
    if (same >= 2 && /^(oak_|pine_)/.test(o.s)) { const L = ALT[o.s.slice(0, o.s.indexOf('_'))], v = o.s.slice(-1); for (const a of L) { const nm = a + (a.startsWith('pine') ? v % 3 : v); if (!near.has(a.slice(0, -1)) && WL_IDX[nm]) { o.s = nm; o.I = WL_IDX[nm]; clash = false; break; } } }
    if (clash) { const base = o.s.replace(/\d$/, ''), cur = +o.s.slice(-1); for (let t = 1; t < 5; t++) { const nm = base + ((cur + t + (wlH(o.x, o.y, 693) * 3 | 0)) % 5); if (WL_IDX[nm] && nm !== o.s) { o.s = nm; o.I = WL_IDX[nm]; o.f = !o.f; break; } } }
    if (!col.has(k)) col.set(k, []); col.get(k).push(o); }
  // badlands: p11's one shrub; logs become stones of the same footprint
  for (const o of WL_OBJ) { if (bio21(o.x, o.y) !== 'bad') continue;
    if (/^grass_/.test(o.s)) { const nm = 'btuft_' + ((wlH(o.x, o.y, 694) * 3) | 0); o.s = nm; o.I = WL_IDX[nm]; }
    else if (/^log_/.test(o.s)) { const nm = 'rock15_' + ((wlH(o.x, o.y, 695) * 6) | 0); if (WL_IDX[nm]) { o.s = nm; o.I = WL_IDX[nm]; } } }
  const wet = (x, y) => (bits21(x, y) & 1) !== 0;
  const open = (x, y) => !wet(x, y) && !c21At(x, y) && !c21At(x, y + 6) && !inHole(x, y) && !(bits21(x, y) & 12) && !inCity(x, y) && !inHavenW(x, y);
  // shores: rocks standing in the shallows (n1, n4), more on the bay
  for (let y = 14; y < WL.h - 14; y += 14) for (let x = 14; x < WL.w - 14; x += 14) { const jx = x + ((wlH(x, y, 696) - .5) * 10 | 0), jy = y + ((wlH(x, y, 697) - .5) * 8 | 0);
    if (!wet(jx, jy) || !wet(jx, jy - 5) || c21At(jx, jy)) continue; const land = !wet(jx, jy - 12) || !wet(jx, jy + 10) || !wet(jx - 12, jy) || !wet(jx + 12, jy); if (!land) continue;
    const b = bio21(jx, jy), h = wlH(jx, jy, 698); if (h < (b === 'beach' ? .2 : .09)) put('rock15_' + ((wlH(jx, jy, 699) * 6) | 0), jx, jy, {f: h < .05}); }
  // fields: clumps, blooms, berry bushes, ferns and the odd fairy ring, nearer p14's density (never in the ranch or on a path)
  const fieldB = {plains: 1, haven: 1, gold: 1, cherry: 1, glade: 1, beach: .5};
  for (let y = 20; y < WL.h - 20; y += 19) for (let x = 20; x < WL.w - 20; x += 19) { const jx = x + ((wlH(x, y, 701) - .5) * 14 | 0), jy = y + ((wlH(x, y, 702) - .5) * 12 | 0), h = wlH(jx, jy, 703);
    const b = bio21(jx, jy), fb = fieldB[b]; if (!fb || h > .2 * fb) continue;
    if (Math.abs(jx - WR.x - WR.w / 2) < WR.w / 2 + 40 && Math.abs(jy - WR.y - WR.h / 2) < WR.h / 2 + 40) continue;
    if (!open(jx, jy) || koAt(jx, jy) || pgAt(jx, jy)) continue; const t = wlBiome(jx, jy);
    if (h < .07) put('grass_' + gset(t) + '_' + ((wlH(jx, jy, 704) * 4) | 0), jx, jy, {f: h < .035, tag: 'grass'});
    else if (h < .12) { put('bloom', jx, jy, {tag: 'flower'}); if (h < .1) put('bloom', jx + 6, jy + 3, {tag: 'flower'}); }
    else if (h < .145) put('berry', jx, jy, {f: h < .13});
    else if (h < .175 && b !== 'beach') put('fern15_' + ((wlH(jx, jy, 705) * 3) | 0), jx, jy, {f: h < .16, tag: 'under'});
    else if (h < .18 && b !== 'beach') for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283 + h * 9; put('mush_' + (k % 3), jx + Math.cos(a) * 8, jy + Math.sin(a) * 5); } }
  for (const o of add) { WL_OBJ.push(o); const k = (o.x >> 8) + ',' + (o.y >> 8); let b = WL_BUCK.get(k); if (!b) WL_BUCK.set(k, b = []); b.push(o); }
  W22_ADDED = add.length + n * 1000;
}
wlGen = (f => function () { f(); w22AfterGen(); })(wlGen);
// ---- night (haven-corner-night v0.4, p38): the rock goes navy-violet with its lit edges kept, the water keeps two depths and
// takes moon glints, the grass keeps blue on its lit tips; the falls' foam stays live
n18Night = function (day, ci, cj) {
  const SZ = WL.CH, ox = ci * SZ, oy = cj * SZ, PD = 6, CWn = SZ + 2 * PD;
  const sg = segsNear(ox - 14, oy - 14, ox + SZ + 14, oy + SZ + 14, 8), kl = new Uint8Array(CWn * CWn);
  for (let j = 0; j < CWn; j++) for (let i = 0; i < CWn; i++) kl[j * CWn + i] = wlClass(ox + i - PD, oy + j - PD, sg);
  const K = (i, j) => kl[(j + PD) * CWn + i + PD];
  const near = holeDist(ox + SZ / 2, oy + SZ / 2) < 400, src = day.data, out = new ImageData(SZ, SZ), dst = out.data, GL = N18.GL;
  const vio = L => { const u = Math.max(0, Math.min(1, (L - 24) / 190)); return [26 + u * 92, 22 + u * 84, 52 + u * 120]; };
  for (let j = 0; j < SZ; j++) for (let i = 0; i < SZ; i++) { const k = (j * SZ + i) * 4; if (!src[k + 3]) continue;
    const x = ox + i, y = oy + j, R = src[k], G = src[k + 1], B = src[k + 2], Ld = .3 * R + .59 * G + .11 * B;
    const raw = wlGradeCol(R, G, B, 'night', true); let c = wlGradeCol(R, G, B, 'night');
    if (near) { const hd = holeDist(x, y), w = hd >= 220 ? 0 : hd <= 30 ? 1 : 1 - (hd - 30) / 190; if (w > 0) c = n18Mix(c, raw, w); }
    const q = V17_ON ? c21At(x, y) : null, cl = K(i, j);
    if (q) {
      if (q.k === 'lip' || q.k === 'rim') c = n18Cap(n18Mix(c, [150, 164, 214], .3), GL + 26);
      else if (q.k === 'face') {
        if (q.st === 2) c = n18Cap(n18Mix(raw, [70, 110, 170], .25), GL + 6);
        else if (q.st === 1) c = n18Cap(n18Mul(raw, .92), GL + 4);
        else { const foot = q.fh && q.d >= q.fh - 2; c = foot ? [18, 14, 34] : n18Cap(vio(Ld), GL + 14); } }
      else if (q.k === 'shade') c = n18Cap(n18Mix(n18Mul(c, .8), [30, 24, 60], .3), GL - 12);
    } else if (cl === 2) {
      let a = 0; while (a < 6 && K(i, j - a - 1) === 2) a++;
      if (a <= 1) c = n18Cap(raw, GL - 4);
      else if (a === 2) c = n18Cap(n18Mul(raw, .7), GL - 24);
      else if (a === 3) c = n18Cap(n18Mix(raw, [150, 166, 200], .5), GL + 10);
      else if (Ld > 205) c = [84, 108, 158];
      else if (Ld < 150 && (wlH(x >> 1, y, 661) < .0009 || (wlH((x - 1) >> 1, y, 661) < .0009 && (x & 1)))) c = [196, 212, 246];
      else c = Ld > 150 ? [40, 66, 116] : [22, 36, 80];
    } else if (cl === 6) c = n18Cap([R * .34 + 6, G * .36 + 6, B * .42 + 16], GL + 10);
    else if (cl === 3 || cl === 7) c = n18Cap(c, GL + 8);
    else if (cl === 0 && j > 0) { const ku = k - SZ * 4, Lu = .3 * src[ku] + .59 * src[ku + 1] + .11 * src[ku + 2]; if (Ld > Lu + 16 && wlH(x, y, 662) < .3) c = n18Mix(c, [118, 142, 204], .3); }
    dst[k] = wlClamp(Math.round(c[0]), 0, 255); dst[k + 1] = wlClamp(Math.round(c[1]), 0, 255); dst[k + 2] = wlClamp(Math.round(c[2]), 0, 255); dst[k + 3] = src[k + 3]; }
  return out;
};
// fireflies in the woods at night (p38's dim green), a few per screen
v15Pools = (f => function (n, cx, cy) { f(n, cx, cy); if (n < .5 || scene !== 'wild') return;
  const k = Math.min(1, (n - .5) * 3), S0 = 56; let c = 0; g.globalCompositeOperation = 'lighter';
  for (let gy = Math.floor(cy / S0); gy <= Math.floor((cy + H) / S0) && c < 40; gy++) for (let gx = Math.floor(cx / S0); gx <= Math.floor((cx + W) / S0) && c < 40; gx++) {
    const h = wlH(gx, gy, 711); if (h > .3) continue; const bx = gx * S0 + wlH(gx, gy, 712) * S0, by = gy * S0 + wlH(gx, gy, 713) * S0; if (!(bits21(bx, by) & 2) && h > .08) continue;
    const t = anim * (.3 + h) + h * 40, x = bx + Math.sin(t) * 10, y = by + Math.cos(t * .7) * 6, a = k * (.35 + .65 * Math.max(0, Math.sin(anim * 2.1 + h * 31)));
    if (a < .05) continue; c++; g.fillStyle = `rgba(150,230,90,${(a * .18).toFixed(3)})`; g.fillRect(Math.round(x) - 2, Math.round(y) - 2, 5, 5); g.fillStyle = `rgba(214,255,140,${a.toFixed(3)})`; g.fillRect(Math.round(x), Math.round(y), 1, 1); }
  g.globalCompositeOperation = 'source-over'; })(v15Pools);
// =====================================================================================================================
// OUTLANDS v3 (13 Dec 2026, review r2 fixes). 1 falls (n71, n04): a stepped run of falls is one fall now. The widest step keeps
// the water and becomes a single tall curtain from a rock lip; the other steps become cliff rock that frames it, and its foot
// gets a churn wider than the curtain, a dithered mist rising about a tile, and rings over the pool. 2 edges (n04, n03): the
// lip ramp's turf is the real turf (no flat rectangles), the north rims and side faces lose the lime outline and take a soft
// two-tone turf lip, and the side faces' outer corners are rounded off. 3 p11 crust: small rounded hex plates (~17% of the
// ground) with a soft edge, a dark south rim, a light north edge and a contact shadow; dim at night. 4 night: a graded,
// navy-green night with depth (open ground lifts, woods sink), colour by region, cliff faces under the grass, and warm light
// that recolours a pool of 4+ tiles round each fire and lamp; the lighthouse sweeps a beam. Paint only: collision, the walk
// grid and the ranch picture are untouched (the fall flag st only picks a colour; v17Block treats st 0 and 2 the same).
// =====================================================================================================================
// ---- 1 falls: group the stepped falls into runs, keep the widest step as the one curtain
let W36FR = null; const W36FM = new Map();
let W36B = false;
function w36Runs() { if (W36FR) return W36FR; if (W36B) return null; W36B = true; let G; try { G = f22Groups(); } finally { W36B = false; } W36FM.clear(); const n = G.length, P = G.map((_, i) => i), F = i => P[i] === i ? i : (P[i] = F(P[i]));
  for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) { const A = G[a], B = G[b];
    if (B.x0 <= A.x1 + 6 && A.x0 <= B.x1 + 6 && Math.abs(A.e - B.e) <= Math.max(A.fh, B.fh) + 8) P[F(a)] = F(b); }
  const best = new Map(); G.forEach((g_, i) => { const r = F(i), c = best.get(r), w = g_.x1 - g_.x0; if (c == null || w > G[c].x1 - G[c].x0 || (w === G[c].x1 - G[c].x0 && g_.e > G[c].e)) best.set(r, i); });
  W36FR = {G, main: new Set(best.values())}; return W36FR; }
function w36Main(x, e) { const R = w36Runs(); if (!R) return true; const key = x * 8192 + e; let v = W36FM.get(key); if (v !== undefined) return v; v = false;
  for (const i of R.main) { const g_ = R.G[i]; if (x >= g_.x0 - 2 && x <= g_.x1 + 2 && Math.abs(g_.e - e) <= 8) { v = true; break; } }
  W36FM.set(key, v); if (W36FM.size > 200000) W36FM.clear(); return v; }
c21At = (f => function (x, y) { const q = f(x, y); if (!q || q.st !== 2 || q.k === 'rim') return q;
  if (q.side) { q.st = 0; return q; }
  const e = q.k === 'lip' ? (y | 0) - q.d : q.e; if (e == null || !w36Main(x | 0, e)) q.st = 0; return q; })(c21At);
w22NearFall = function (x, e) { const key = -(x * 8192 + e) - 1; let v = W22FW.get(key);
  if (v === undefined) { v = 0; for (let k = 1; k <= 7; k++) if ((c21FallH(x - k, e) && w36Main(x - k, e)) || (c21FallH(x + k, e) && w36Main(x + k, e))) { v = k; break; } W22FW.set(key, v); }
  return v; };
// the real turf at a pixel (what the ground painter would put on open grass there)
function w36Turf(x, y) { const t = wlBiome(x, y), pl = v17Pal(x, y, t); let c = pl[0]; const sp = sprig16(x, y);
  if (sp) { c = sp === 1 ? pl[1] : pl[2]; c = v17Sprig(x, y, v17Lv(x, y), c, pl); }
  c = w21Grass(x, y, c, pl); if (t < 3) { const fl = wlFlower(x, y); if (fl) c = fl; } return c; }
const W36D = [34, 26, 18];
// ---- 2 edges: wrap the v2 ground (the falls, faces and moss stay), fix the turf ramp, the rims and the side faces
v17Ground = (f => function (x, y, col, list, pal) {
  const q = c21At(x, y); if (!q) return col;
  if (q.k === 'rim') { if (q.st) return col; const b = bio21(x, y), wob = wlH(x >> 2, y, 361) < .3 ? 1 : 0, d = q.d - wob;
    if (d <= -1) return W21_MIX(col, b === 'bad' ? [92, 40, 20] : W36D, .5);
    if (d === 0) return W21_MIX(col, b === 'bad' ? [250, 214, 170] : [236, 248, 196], .2);
    return col; }
  if (q.k === 'face' && q.side && q.st !== 1) {
    const hi = q.c === C21.e ? 1 : -1, out = q.d;   // out: 0 at the face's outer column, SW-1 against the high ground
    let up = 0; while (up < 10) { const a = c21At(x, y - up - 1); if (!a || !a.side || a.k !== 'face') break; up++; }
    let dn = 0; while (dn < 10) { const a = c21At(x, y + dn + 1); if (!a || !a.side || a.k !== 'face') break; dn++; }
    const r = 3 + (wlH(x >> 1, y >> 3, 362) * 3 | 0), above = c21At(x, y - up - 1), capped = (above && above.k === 'rim') || lv21(x, y - up - 1) > lv21(x, y);
    if (!capped && up < r && out < r - up) return col;
    if (dn < r && out < r - dn) return col;
    const ov = 3 + (wlH(x, 0, 363) * 4 | 0);
    if (up < ov && capped) { const tf = w36Turf(x, y - up - 2); return up === ov - 1 ? W21_MIX(tf, W36D, .45) : up === 0 && (x & 1) ? W21_MIX(tf, [236, 248, 196], .15) : tf; }
    if (out === 0) return W22R[5];
    if (out === 1) return W22R[4];
    return w22RockAt(x, y, out, V17_SW + 4, true); }
  if (q.k === 'face' && !q.side && q.st !== 1 && q.st !== 2) {
    const e = q.e != null ? q.e : y - q.d, ev = w22EdgeV(x, e), d2 = y - ev;
    if (d2 < 0) { if (c21Wet(x, ev - 4)) return col; const tf = w36Turf(x, ev - 3 + d2);
      return d2 === -1 ? W21_MIX(tf, W36D, .45) : d2 === -2 && (x & 1) ? W21_MIX(tf, [236, 248, 196], .15) : tf; } }
  return f(x, y, col, list, pal);
})(v17Ground);
// ---- the fall's live water: streaks down the one curtain, a churn 1.5x its width, a dithered mist about a tile tall, rings
f21Foam = function (cx, cy, W_, H_) {
  const R = w36Runs();
  for (const i of R.main) { const G = R.G[i], x0 = G.x0, x1 = G.x1 + 1, wd = x1 - x0, mx = (x0 + x1) / 2, fy = G.e + G.fh - 3;
    if (x1 < cx - 60 || x0 > cx + W_ + 60 || G.e > cy + H_ + 40 || fy < cy - 60) continue;
    for (let xx = x0 + 1; xx < x1 - 1; xx++) { const s = wlH(xx, 0, 371); if (s > .55) continue;
      for (let k = 0; k < 2; k++) { const ph = (anim * (1.1 + s) + wlH(xx, k, 372)) % 1, y = G.e + 3 + ph * (G.fh - 8);
        g.fillStyle = `rgba(250,255,255,${(.75 - ph * .35).toFixed(2)})`; g.fillRect(xx, Math.round(y), 1, 3 + (s * 4 | 0)); } }
    const rw = wd * .75 + 4, rh = 6 + wd * .12;
    for (let j = -Math.ceil(rh); j <= Math.ceil(rh); j++) for (let ii = -Math.ceil(rw); ii <= Math.ceil(rw); ii++) { const u = (ii / rw) ** 2 + (j / rh) ** 2; if (u > 1) continue;
      const h = wlH(ii + Math.floor(anim * 9), j, 373), lim = 1.1 - u; if (h > lim) continue; g.fillStyle = u < .35 ? '#f6ffff' : h < lim * .5 ? '#e4f8fa' : '#b8e4ec'; g.fillRect(Math.round(mx + ii), Math.round(fy + 2 + j), 1, 1); }
    for (let j = 0; j < 18; j++) for (let ii = -Math.ceil(wd * .6); ii <= Math.ceil(wd * .6); ii++) { const fall = 1 - j / 18, h = wlH(ii, j + Math.floor(anim * 5), 374);
      if (((ii + j) & 1) || h > .55 * fall) continue; g.fillStyle = `rgba(240,252,255,${(.55 * fall).toFixed(2)})`; g.fillRect(Math.round(mx + ii + Math.sin(anim * 1.3 + j * .4) * 2), Math.round(fy - j), 1, 1); }
    for (let k = 0; k < 3; k++) { const ph = (anim * .35 + k / 3) % 1, a = .6 * (1 - ph), Rr = rw + 3 + ph * (wd * 1.2 + 14), Ry = Rr * .38;
      g.fillStyle = `rgba(226,248,252,${a.toFixed(2)})`;
      for (let t = 0; t < 40; t++) { const th = Math.PI * (t / 39), px = Math.round(mx + Math.cos(th) * Rr), py = Math.round(fy + 3 + Math.sin(th) * Ry); if ((t & 3) !== 3) g.fillRect(px, py, 2, 1); } }
    if (Math.random() < .3) puff(mx + (Math.random() - .5) * wd, fy, (Math.random() - .5) * 16, -14, 'rgba(236,250,252,A)', 0, 0, .7, 1.4); }
};
// ---- 3 the badlands crust (p11): small rounded hex plates, one per cell at most and wholly inside it, ~17% of the ground
const W36C = {pl: hexC('cdbca4'), pl2: hexC('bba98f'), plt: hexC('e6dac6'), soft: hexC('d49a62'), rim: hexC('7a3c1c'), rim2: hexC('8e4a24'), sh: hexC('a8562a'), ck: hexC('9a8670')};
function w36Plate(x, y) { const CWc = 44, CHc = 34, cy = Math.floor(y / CHc), cx = Math.floor((x + ((cy & 1) ? 22 : 0)) / CWc), h = wlH(cx, cy, 381);
  if (h > .66) return -9; const r = 5 + wlH(cx, cy, 382) ** 1.6 * 9, ox = cx * CWc - ((cy & 1) ? 22 : 0), px = ox + r + 3 + wlH(cx, cy, 383) * (CWc - 2 * r - 6), py = cy * CHc + r * .8 + 3 + wlH(cx, cy, 384) * (CHc - 1.6 * r - 6);
  const sk = .75 + wlH(cx, cy, 390) * .5, dx = Math.abs(x + .5 - px) * sk, dy = Math.abs(y + .5 - py) * 1.28 / sk, hex = Math.max(dx * .866 + dy * .5, dy), eu = Math.hypot(dx, dy);
  return r - (hex * .62 + eu * .38) + (wlN(x, y, 5, 385) - .5) * 1.6; }
w22Crust = function (x, y, col, pal) {
  const s = w36Plate(x, y);
  if (s > 0) { if (w36Plate(x, y + 1) <= 0) return W36C.rim; if (w36Plate(x, y + 2) <= 0) return W36C.rim2; if (w36Plate(x, y - 1) <= 0) return W36C.plt;
    if (s < 1) return W36C.pl2;
    const gx = Math.floor(x / 9), gy = Math.floor(y / 7), h = wlH(gx, gy, 386); if (h < .3) { const tx = gx * 9 + 2 + (wlH(gx, gy, 387) * 4 | 0), ty = gy * 7 + 2 + (wlH(gx, gy, 388) * 3 | 0);
      if ((y === ty && x >= tx && x < tx + 3) || (x === tx + 3 && y === ty + 1)) return W36C.ck; }
    return wlH(x, y, 389) < .05 ? W36C.pl2 : W36C.pl; }
  if (s > -1.2 && ((x + y) & 1)) return W36C.soft;
  if (w36Plate(x, y - 1) > 0 || w36Plate(x, y - 2) > 0) return W36C.sh;
  if (w36Plate(x - 1, y - 3) > 0 && (x & 1)) return W36C.sh;
  const n = wlN(x, y, 30, 657); let c = n > .68 ? W22B.o3 : n < .3 ? W22B.o2 : W22B.o;
  const gx = Math.floor(x / 15), gy = Math.floor(y / 11), h = wlH(gx, gy, 314);
  if (h < .35) { const tx = gx * 15 + 2 + (wlH(gx, gy, 315) * 8 | 0), ty = gy * 11 + 2 + (wlH(gx, gy, 316) * 6 | 0), dx = x - tx, dy = y - ty;
    if ((dy === 0 && dx >= 0 && dx < 3) || (dy === 1 && dx >= 2 && dx < 5)) return W22B.sh; }
  return c;
};
// ---- 4 night (haven-corner-night v0.4, p38): navy-green, graded. Open ground lifts and the woods sink (a broad value field), each
// region keeps a cast (dusky violet on the badlands, cool slate on sand and the pale fells, green-navy on the fields), cliff
// faces sit under the grass with their lit boulder tops, crust plates one step over the dirt, water two depths and a moon glint
const W36N = {lo: [9, 18, 28], hi: [62, 86, 96]};
n18Night = function (day, ci, cj) {
  const SZ = WL.CH, ox = ci * SZ, oy = cj * SZ, PD = 6, CWn = SZ + 2 * PD;
  const sg = segsNear(ox - 14, oy - 14, ox + SZ + 14, oy + SZ + 14, 8), kl = new Uint8Array(CWn * CWn);
  for (let j = 0; j < CWn; j++) for (let i = 0; i < CWn; i++) kl[j * CWn + i] = wlClass(ox + i - PD, oy + j - PD, sg);
  const K = (i, j) => kl[(j + PD) * CWn + i + PD];
  const near = holeDist(ox + SZ / 2, oy + SZ / 2) < 400, src = day.data, out = new ImageData(SZ, SZ), dst = out.data, GL = N18.GL;
  const vio = L => { const u = Math.max(0, Math.min(1, (L - 24) / 190)); return [20 + u * 70, 18 + u * 62, 40 + u * 92]; };
  const dirtL = n18L(wlGradeCol(W22B.o[0], W22B.o[1], W22B.o[2], 'night'));
  for (let j = 0; j < SZ; j++) for (let i = 0; i < SZ; i++) { const k = (j * SZ + i) * 4; if (!src[k + 3]) continue;
    const x = ox + i, y = oy + j, R = src[k], G = src[k + 1], B = src[k + 2], Ld = .3 * R + .59 * G + .11 * B;
    const raw = wlGradeCol(R, G, B, 'night', true); let c = wlGradeCol(R, G, B, 'night');
    const hw = near ? (hd => hd >= 220 ? 0 : hd <= 30 ? 1 : 1 - (hd - 30) / 190)(holeDist(x, y)) : 0;
    const q = V17_ON ? c21At(x, y) : null, cl = K(i, j);
    if (q) {
      if (q.k === 'lip' || q.k === 'rim') c = n18Cap(n18Mix(c, [130, 156, 178], .22), GL + 14);
      else if (q.k === 'face') {
        if (q.st === 2) c = n18Cap(n18Mix(raw, [70, 120, 170], .25), GL + 10);
        else if (q.st === 1) c = n18Cap(n18Mul(raw, .9), GL + 2);
        else { const foot = q.fh && q.d >= q.fh - 2, u = q.fh ? q.d / q.fh : .5; c = foot ? [12, 12, 26] : n18Cap(vio(Ld), GL - 2 - 16 * u); } }
      else if (q.k === 'shade') c = n18Cap(n18Mix(n18Mul(c, .72), [16, 18, 40], .3), GL - 20);
    } else if (cl === 2) {
      let a = 0; while (a < 6 && K(i, j - a - 1) === 2) a++;
      if (a <= 1) c = n18Cap(raw, GL - 8);
      else if (a === 2) c = n18Cap(n18Mul(raw, .66), GL - 28);
      else if (a === 3) c = n18Cap(n18Mix(raw, [140, 170, 196], .45), GL + 6);
      else if (Ld > 205) c = [70, 104, 140];
      else if (Ld < 150 && (wlH(x >> 1, y, 661) < .0009 || (wlH((x - 1) >> 1, y, 661) < .0009 && (x & 1)))) c = [196, 214, 240];
      else { const dpth = wlN(x, y, 120, 391); c = Ld > 150 ? [30, 58, 92] : n18Mix([12, 26, 58], [20, 40, 74], dpth); }
    } else if (cl === 6) c = n18Cap([R * .3 + 6, G * .33 + 6, B * .38 + 14], GL + 6);
    else if (cl === 3 || cl === 7) c = n18Cap(c, GL + 4);
    else {
      const u = Math.max(0, Math.min(1, (Ld - 30) / 200)), ng = n18Mix(W36N.lo, W36N.hi, u), b = bio21(x, y);
      c = n18Mix(c, ng, .5);
      if (b === 'bad') { c = n18Mix(c, [58, 38, 54], .32); if (Ld > 165 && cl === 0) c = n18Cap(c, dirtL + 7); }
      else if (b === 'beach' || b === 'pale' || b === 'grey') c = n18Mix(c, [46, 58, 78], .22);
      else if (b === 'plains' || b === 'haven' || b === 'gold' || b === 'glade') c = n18Mix(c, [26, 52, 44], .16);
      const m = wlN(x, y, 170, 392) * .65 + wlN(x, y, 60, 393) * .35; let v = .8 + .34 * m;
      if (bits21(x, y) & 2) v *= .8;
      c = n18Mul(c, v);
      if (cl === 0 && j > 0) { const ku = k - SZ * 4, Lu = .3 * src[ku] + .59 * src[ku + 1] + .11 * src[ku + 2]; if (Ld > Lu + 16 && wlH(x, y, 662) < .3) c = n18Mix(c, [110, 140, 178], .3); }
    }
    if (hw > 0) c = n18Mix(c, raw, hw);
    dst[k] = wlClamp(Math.round(c[0]), 0, 255); dst[k + 1] = wlClamp(Math.round(c[1]), 0, 255); dst[k + 2] = wlClamp(Math.round(c[2]), 0, 255); dst[k + 3] = src[k + 3]; }
  return out;
};
// warm light that recolours what it touches (4+ tiles), and the lighthouse's sweeping beam
v15Pools = (f => function (n, cx, cy) { f(n, cx, cy); if (n < .35 || scene !== 'wild') return;
  const k = Math.min(1, (n - .35) * 2.2), fl = .92 + .08 * Math.sin(anim * 6.1) * Math.sin(anim * 3.7 + 2);
  for (const [x, y, r, a] of n18Lights()) { const R = Math.max(72, r * 1.3), gy = y + Math.min(40, r * .5);
    if (Math.abs(x - cx - W / 2) > W / 2 + R || Math.abs(gy - cy - H / 2) > H / 2 + R) continue;
    g.save(); g.translate(x, gy); g.scale(1, .6); let gr = g.createRadialGradient(0, 0, 0, 0, 0, R);
    gr.addColorStop(0, `rgba(255,170,70,${(.55 * k * a * fl).toFixed(3)})`); gr.addColorStop(.5, `rgba(230,140,60,${(.3 * k * a).toFixed(3)})`); gr.addColorStop(1, 'rgba(200,120,60,0)');
    g.globalCompositeOperation = 'color'; g.fillStyle = gr; g.fillRect(-R, -R, R * 2, R * 2);
    gr = g.createRadialGradient(0, 0, 0, 0, 0, R); gr.addColorStop(0, `rgba(255,190,110,${(.2 * k * a * fl).toFixed(3)})`); gr.addColorStop(.45, `rgba(220,130,60,${(.08 * k * a).toFixed(3)})`); gr.addColorStop(1, 'rgba(200,110,50,0)');
    g.globalCompositeOperation = 'lighter'; g.fillStyle = gr; g.fillRect(-R, -R, R * 2, R * 2); g.restore(); }
  g.globalCompositeOperation = 'source-over';
  const LL = n18Lights().find(q => q[0] === LH18.x && q[1] === LH18.y - 76);
  if (LL && Math.abs(LH18.x - cx - W / 2) < W / 2 + 420 && Math.abs(LH18.y - cy - H / 2) < H / 2 + 300) {
    const a0 = anim * .55, lx = LH18.x, ly = LH18.y - 76;
    for (const a of [a0, a0 + Math.PI]) { const s = Math.sin(a); if (s < -.2) continue; const L = 360, w = .1, ex = Math.cos(a), ey = Math.sin(a) * .55 + .2;
      const gr = g.createLinearGradient(lx, ly, lx + ex * L, ly + ey * L); gr.addColorStop(0, `rgba(255,236,170,${(.22 * k).toFixed(3)})`); gr.addColorStop(1, 'rgba(255,220,150,0)');
      g.globalCompositeOperation = 'lighter'; g.fillStyle = gr; g.beginPath(); g.moveTo(lx, ly);
      g.lineTo(lx + Math.cos(a - w) * L, ly + (Math.sin(a - w) * .55 + .2) * L); g.lineTo(lx + Math.cos(a + w) * L, ly + (Math.sin(a + w) * .55 + .2) * L); g.closePath(); g.fill(); }
    g.globalCompositeOperation = 'source-over'; }
})(v15Pools);
