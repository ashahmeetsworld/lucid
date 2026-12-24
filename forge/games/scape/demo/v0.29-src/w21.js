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
