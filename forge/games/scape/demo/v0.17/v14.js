// =====================================================================================================================
// v0.14 · the Dream deepens as you go (the C take, blended in by place and hour), world-space fireflies and motes
// =====================================================================================================================
// ---- dream depth: 0 at the ranch and inside the havens, rising with the distance travelled along Act 1, strongest at the
// old stones and in the far outlands; stronger at night; it briefly peaks round the rune and while the dream slip is held.
const DREAM = {k: 0, peak: 0, lo: .05};
const sstep = (a, b, x) => { const t = wlClamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
// v0.15: no plateau. The farm country from the ranch to the haven, and the farms round Kindlewick, are plain daylight (about 0).
// It rises gently only in the wild woods (old country), a little on the heath with its standing stones, and strongly only near
// the old stones and while the dream slip is held. The act's later beats add a small floor (the land has started to change).
function dreamPlace(x, y) {
  const boxD = (x0, y0, x1, y1) => Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(y0 - y, 0, y - y1));
  const dh = Math.min(boxD(HAVEN_W.x0, HAVEN_W.y0, HAVEN_W.x1, HAVEN_W.y1), boxD(LANE.x0, 330, LANE.x1 + 40, 560)), dk = boxD(CITY.x0, CITY.y0, CITY.x1, CITY.y1);
  const safe = Math.max(1 - sstep(60, 520, dh), 1 - sstep(80, 1000, dk));           // calm round both havens (Kindlewick's farms too)
  const R = WL_HOLES.ranch, dr = boxD(R.x, R.y, R.x + R.w, R.y + R.h);
  const dc = Math.hypot(x - WL_CIRC_C[0], (y - WL_CIRC_C[1]) * 1.2), stones = (1 - sstep(220, 1150, dc)) * .66;
  const dg = Math.hypot(x - OLDGATE[0], y - OLDGATE[1]), gate = (1 - sstep(120, 520, dg)) * .22;   // the old gate: a breath of it
  const old = sstep(3.05, 3.9, wlBiome(x, y)) * .34;                                   // the wild woods: a gentle rise
  const heath = sstep(5500, 6200, x) * (1 - sstep(6750, 7250, x)) * (1 - sstep(250, 700, Math.abs(y - 1120))) * .2;
  const floor = story.ranger ? .06 : story.dungeon1Done ? .04 : 0;
  let d = Math.max(stones, gate, old, heath); if (d > .01) d += floor;
  d = d > .01 ? DREAM.lo + (1 - DREAM.lo) * d : 0;
  d *= sstep(300, 1300, dr);                                                            // nothing at all near the ranch
  return Math.min(1, d) * (1 - safe);
}
function dreamTarget() {
  if (TITLE) return 0;
  let base = 0;
  if (scene === 'wild') base = dreamPlace(hero.x, hero.y);
  else if (scene === 'circle') base = .85;                             // the clearing of the stones itself
  else if (scene === 'ambush') base = .45;
  else return 0;                                                        // the ranch, the house, the barn, the havens, rooms, dungeons: never
  const n = gradeNight();
  base *= .62 + .38 * Math.min(1, n * 1.25);                           // stronger at night
  if (scene === 'wild') { const nearSt = Math.hypot(hero.x - WL_CIRC_C[0], hero.y - WL_CIRC_C[1]) < 600 || Math.hypot(hero.x - OLDGATE[0], hero.y - OLDGATE[1]) < 600;
    if (!nearSt) base = Math.min(base, .15 + .35 * Math.min(1, n * 1.25)); }   // by day, never more than a touch away from the stones
  if (scene === 'circle' && typeof rune !== 'undefined' && rune.state === 'intact') { const dd = Math.hypot(hero.x - A.circle.gate[0], hero.y - (A.circle.gate[1] - 150)); base = Math.max(base, .9 - Math.min(.3, dd / 600)); }
  if (typeof slip !== 'undefined' && slip.on) DREAM.peak = Math.min(1, DREAM.peak + .05);
  return Math.min(1, base + DREAM.peak * .5);
}
function dreamStep(rdt) { DREAM.peak = Math.max(0, DREAM.peak - rdt * .5); const t = dreamTarget(); DREAM.k += (t - DREAM.k) * Math.min(1, rdt * 1.2); if (DREAM.k < .003) DREAM.k = 0; }
function dreamPeak(v = 1) { DREAM.peak = Math.max(DREAM.peak, v); }
// ---- fireflies tied to places (near water, long grass, the edges of the woods), in world space and in the depth sort ----------
const FF_CELL = 40;
function fireflyItems(items, n, cx, cy) {
  if (n < .22) return;
  const k0 = Math.min(1, (n - .22) * 1.6);
  const i0 = Math.floor((cx - 20) / FF_CELL), i1 = Math.floor((cx + W + 20) / FF_CELL), j0 = Math.floor((cy - 10) / FF_CELL), j1 = Math.floor((cy + H + 40) / FF_CELL);
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    const h = wlH(i, j, 141), x0 = i * FF_CELL + wlH(i, j, 142) * FF_CELL, y0 = j * FF_CELL + wlH(i, j, 143) * FF_CELL;
    if (x0 < 0 || y0 < 0 || x0 >= WL.w || y0 >= WL.h || inHole(x0, y0) || inCity(x0, y0) || inHavenW(x0, y0)) continue;
    const ws = WL_SEGS_NEAR_CELL(x0 | 0, y0 | 0), wet = ws && ws.length ? 1 : 0;
    const t = wlBiome(x0, y0), fo = wlForest(x0, y0, t), edge = fo > -.12 && fo < .08 ? 1 : 0;
    const p = wet * .55 + edge * .3 + (t > 1.6 && t < 3.2 ? .12 : .03);
    if (h > p) continue;
    const ph = wlH(i, j, 144) * 6.28, sp = .5 + wlH(i, j, 145) * .6;
    const fx = x0 + Math.sin(anim * .5 * sp + ph) * 7 + Math.sin(anim * 1.3 + ph * 2) * 2, fy = y0 + Math.cos(anim * .4 * sp + ph) * 4;
    const hgt = 6 + wlH(i, j, 146) * 14 + Math.sin(anim * .8 + ph) * 2;
    const k = Math.max(0, Math.sin(anim * (1.4 + sp) + ph * 3)) * k0;
    if (k < .05) continue;
    items.push({x: fx, y: fy, hw: 1, hh: 1, ff: 1, d: () => { const xx = Math.floor(fx), yy = Math.floor(fy - hgt);
      g.fillStyle = `rgba(214,255,140,${Math.min(1, k).toFixed(2)})`; g.fillRect(xx, yy, 1, 1); glow(xx + .5, yy + .5, 4, 'rgba(190,255,120,A)', k * .3); }});
  }
}
// ---- motes (the drifting dust / pollen) in world space: each tied to a cell, drifting a little, scrolled with the ground ----
function worldMotes(n, cx, cy, al0 = .2) {
  if (SEAM_HOLE) return;   // drawn once, by the outlands
  const C = 36, i0 = Math.floor(cx / C), i1 = Math.floor((cx + W) / C), j0 = Math.floor(cy / C), j1 = Math.floor((cy + H) / C);
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const h = wlH(i, j, 151); if (h > .32) continue;
    const ph = wlH(i, j, 152) * 6.28, x = i * C + wlH(i, j, 153) * C + Math.sin(anim * .23 + ph) * 10 + Math.sin(anim * .11 + ph * 3) * 6, y = j * C + wlH(i, j, 154) * C + Math.sin(anim * .7 + ph) * 3;
    const al = al0 + .15 * Math.sin(anim * 1.3 + ph);
    g.fillStyle = n > .5 ? `rgba(200,215,255,${(al * .6).toFixed(2)})` : `rgba(255,232,180,${al.toFixed(2)})`; g.fillRect(Math.floor(x), Math.floor(y), 1, 1); }
}
// ---- one open world: the first haven and the old stones' clearing are no longer separate screens. Their pictures sit in the
// outlands (as before), but walking through their gates hands over to their own scene with NO fade: the same position, the
// same camera, the outlands drawn round them (and they drawn inside the outlands), so nothing on screen changes.
// Fades stay for: leaving the ranch, rooms and interiors, the dungeons, the Old Square's little gate.
const SEAM = {haven: WL_HOLES.haven, circle: WL_HOLES.circle};
let SEAM_SKIP = null, SEAM_FN = null, SEAM_HOLE = false;
const SEAM_PAD = 56;   // their trees may overhang the window's edge this far
const SIDEV = {n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0]};
function seamGo(d) {
  let off, to = d.to;
  if (scene === 'wild' && SEAM[to]) off = [-SEAM[to].x, -SEAM[to].y];
  else if (SEAM[scene] && to === 'wild') off = [SEAM[scene].x, SEAM[scene].y];
  else return false;
  const was = scene, dv = d.side ? SIDEV[d.side] : DIRV[hero.dir];
  const mv = o => { o.x += off[0]; o.y += off[1]; };
  scene = to; mv(hero); cam.x += off[0]; cam.y += off[1];
  for (let k = 0; k < 12 && !free(hero.x, hero.y); k++) { hero.x += dv[0]; hero.y += dv[1]; }
  if (dogC.on) mv(dogC); for (const p of party) mv(p);
  for (const c of trail14) { c[0] += off[0]; c[1] += off[1]; c[2] = scene; }
  for (const p of parts) { p.x += off[0]; p.y += off[1]; }
  hero.trail = []; uiSync(); unstick(); sceneEntered(was);
  return true;
}
function seamCamT() { return [hero.x - W / 2, hero.y - 14 - H / 2]; }
// the scene's own picture, clipped to its rectangle, then the outlands over and round it (their ground is open in the hole)
function seamDraw(k, a, b, t, n, cx, cy, fn) {
  const H_ = SEAM[k];
  g.fillStyle = '#20301c'; g.fillRect(0, 0, W, H);
  SEAM_SKIP = k; SEAM_FN = fn; try { drawWorld(a, b, t, n, cx + H_.x, cy + H_.y); } finally { SEAM_SKIP = null; SEAM_FN = null; }
}
// from the outlands: the haven / the clearing as they really are (their folk, cat, lamps; the rune), clipped to the hole
function seamHole(k, a, b, t, n, cx, cy) {
  const H_ = SEAM[k]; if (!H_) return false;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.beginPath(); g.rect(H_.x - cx - SEAM_PAD, H_.y - cy - SEAM_PAD, H_.w + SEAM_PAD * 2, H_.h + SEAM_PAD * 2); g.clip(); SEAM_HOLE = true;
  try { if (k === SEAM_SKIP) SEAM_FN(); else if (k === 'haven') drawHaven(a, b, t, n, cx - H_.x, cy - H_.y); else drawCircle(a, b, t, n, cx - H_.x, cy - H_.y, false); } finally { SEAM_HOLE = false; }
  g.restore(); g.setTransform(1, 0, 0, 1, 0, 0); return true;
}
// the haven's folk keep breathing while you look in from the road
function seamAnim(dt) { if (scene !== 'wild' || Math.abs(hero.x - (SEAM.haven.x + 320)) > 700 || Math.abs(hero.y - (SEAM.haven.y + 300)) > 600) return;
  for (const q of NPCS) { q.t += dt; q.f = Math.floor(q.t / q.fr) % 2; } }
function v14Hooks() { return {f14log, DREAM, SEAM, trail14, head14, dreamPlace, dreamTarget, get dream() { return DREAM.k; }, seamGo, get cam() { return cam; }}; }
// ---- no seams round the windows (the ranch, the haven, the stones): the outlands grass within ~150 px of a window takes on
// that picture's own grass colour along its edge (measured from its border, per 16 px), so the two meet without a line
const HOLE_EDGE = {}; let HOLE_OK = false;
function holeEdgeBuild() {
  const src = {ranch: img.out.green && img.out.green.bg && img.out.green.bg.day, haven: img.haven.bg && img.haven.bg.day, circle: img.circle.bg && img.circle.bg.day};
  for (const k in src) { const im = src[k], H_ = WL_HOLES[k]; if (!im || !im.complete || !im.naturalWidth) continue;
    const c = document.createElement('canvas'); c.width = H_.w; c.height = H_.h; const cg = c.getContext('2d', {willReadFrequently: true}); cg.drawImage(im, 0, 0);
    const D = cg.getImageData(0, 0, H_.w, H_.h).data, B = 14;
    const med = (x0, y0, x1, y1) => { const rs = [], gs = [], bs = [];
      for (let y = Math.max(0, y0); y < Math.min(H_.h, y1); y++) for (let x = Math.max(0, x0); x < Math.min(H_.w, x1); x++) { const o = (y * H_.w + x) * 4, r = D[o], g_ = D[o + 1], b = D[o + 2];
        if (g_ > r + 8 && g_ > b + 8 && g_ > 60) { rs.push(r); gs.push(g_); bs.push(b); } }
      if (rs.length < 12) return null; const m = a => a.sort((p, q) => p - q)[a.length >> 1]; return [m(rs), m(gs), m(bs)]; };
    const fill = a => { for (let i = 0; i < a.length; i++) if (!a[i]) { let j = 1; while (j < a.length && !a[i - j] && !a[i + j]) j++; a[i] = a[i - j] || a[i + j] || null; } return a; };
    const E = {top: [], bottom: [], left: [], right: []};
    for (let x = 0; x < H_.w; x += 16) { E.top.push(med(x - 8, 0, x + 24, B)); E.bottom.push(med(x - 8, H_.h - B, x + 24, H_.h)); }
    for (let y = 0; y < H_.h; y += 16) { E.left.push(med(0, y - 8, B, y + 24)); E.right.push(med(H_.w - B, y - 8, H_.w, y + 24)); }
    for (const s in E) fill(E[s]);
    HOLE_EDGE[k] = E; }
}
const HOLE_FEATHER = 150;
function holeDist(x, y) { let m = 1e9; for (const k in WL_HOLES) { const H_ = WL_HOLES[k]; m = Math.min(m, Math.hypot(Math.max(H_.x - x, 0, x - (H_.x + H_.w - 1)), Math.max(H_.y - y, 0, y - (H_.y + H_.h - 1)))); } return m; }
function holeTint(col, base, x, y) {
  for (const k in HOLE_EDGE) { const H_ = WL_HOLES[k], E = HOLE_EDGE[k];
    const dx = Math.max(H_.x - x, 0, x - (H_.x + H_.w - 1)), dy = Math.max(H_.y - y, 0, y - (H_.y + H_.h - 1)), d = Math.hypot(dx, dy);
    if (d >= HOLE_FEATHER || d <= 0) continue;
    const lx = wlClamp(x - H_.x, 0, H_.w - 1), ly = wlClamp(y - H_.y, 0, H_.h - 1);
    // blend the edges' samples by which side is nearer (corners mix)
    let acc = [0, 0, 0], w = 0;
    const add = (c, wt) => { if (!c || wt <= 0) return; acc[0] += c[0] * wt; acc[1] += c[1] * wt; acc[2] += c[2] * wt; w += wt; };
    const at = (a, v) => { const f = v / 16, i = Math.floor(f), t = f - i, p = a[Math.max(0, Math.min(a.length - 1, i))], q = a[Math.max(0, Math.min(a.length - 1, i + 1))]; return p && q ? [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t] : p || q; };
    if (y < H_.y) add(at(E.top, lx), H_.y - y + 1); if (y > H_.y + H_.h) add(at(E.bottom, lx), y - H_.y - H_.h + 1);
    if (x < H_.x) add(at(E.left, ly), H_.x - x + 1); if (x > H_.x + H_.w) add(at(E.right, ly), x - H_.x - H_.w + 1);
    if (!w) continue; const tg = [acc[0] / w, acc[1] / w, acc[2] / w];
    const kk = 1 - sstep(0, HOLE_FEATHER, d), k2 = 1 - sstep(0, 44, d);
    return [0, 1, 2].map(i => { const c0 = col[i] + (base[i] - col[i]) * k2 * .85; return Math.max(0, Math.min(255, Math.round(c0 * (1 + (tg[i] / Math.max(1, base[i]) - 1) * kk)))); }); }
  return col;
}
// the windows' inner edge: their own grass fades into the outlands ground over 16 px (mirrored from just outside the edge),
// only where the window's picture is grass (walls, paths, buildings, water keep their edge). Built once per time of day.
const FEATHER = {}, FEATHER_W = 16, BAYER4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);
function seamFeatherBuild(k) {
  const H_ = WL_HOLES[k], src = k === 'ranch' ? img.out.green.bg.day : k === 'haven' ? img.haven.bg.day : img.circle.bg.day;
  if (!src || !src.complete || !HOLE_OK) return null;
  const c = document.createElement('canvas'); c.width = H_.w; c.height = H_.h; const cg = c.getContext('2d', {willReadFrequently: true}); cg.drawImage(src, 0, 0);
  const D = cg.getImageData(0, 0, H_.w, H_.h).data, id = new ImageData(H_.w, H_.h), o = id.data;
  const chunkPx = (x, y) => { x = wlClamp(x | 0, 0, WL.w - 1); y = wlClamp(y | 0, 0, WL.h - 1); const ci = x >> 8, cj = y >> 8, key = ci + ',' + cj;
    let day = WL_CDAY.get(key); if (!day) { day = wlChunkDay(ci, cj); WL_CDAY.set(key, day); } const q = ((y - cj * 256) * 256 + (x - ci * 256)) * 4; return day.data[q + 3] ? [day.data[q], day.data[q + 1], day.data[q + 2]] : null; };
  for (let y = 0; y < H_.h; y++) for (let x = 0; x < H_.w; x++) {
    const dl = x, dr = H_.w - 1 - x, dt = y, db = H_.h - 1 - y, din = Math.min(dl, dr, dt, db); if (din >= (k === 'circle' ? 30 : FEATHER_W)) continue;
    const q = (y * H_.w + x) * 4, r = D[q], g_ = D[q + 1], b = D[q + 2]; if (!(g_ > r + 6 && g_ > b + 6)) continue;
    let wx = H_.x + x, wy = H_.y + y;
    if (din === dl) wx = H_.x - 1 - dl; else if (din === dr) wx = H_.x + H_.w + dr; else if (din === dt) wy = H_.y - 1 - dt; else wy = H_.y + H_.h + db;
    const col = chunkPx(wx, wy); if (!col || !(col[1] > col[0] && col[1] > col[2])) continue;
    if (k === 'circle') {   // v0.15: the stones' clearing meets the outlands in a ragged, dithered edge (no straight line): width wanders 10-30 px
      const wN = 10 + 20 * wlN(H_.x + x + (H_.y + y) * .37, din === dt || din === db ? x : y, 23, 61), al = 1 - din / wN;
      if (al <= 0 || al * 1.1 < BAYER4[(x & 3) + (y & 3) * 4]) continue; o[q] = col[0]; o[q + 1] = col[1]; o[q + 2] = col[2]; o[q + 3] = 255; continue; }
    const al = Math.pow(1 - din / FEATHER_W, 1.4) * .9;
    o[q] = col[0]; o[q + 1] = col[1]; o[q + 2] = col[2]; o[q + 3] = Math.round(al * 255); }
  // light match: where the window's picture is brighter than the outlands beside it (a sunlit clearing next to deep wood),
  // shade its rim down to meet them over 56 px (per side, per 32 px of edge); never brightens
  const BW = 56, Lm = (r, g_, b) => .299 * r + .587 * g_ + .114 * b;
  for (const side of k === 'circle' ? [] : ['l', 'r', 't', 'b']) { const along = side === 'l' || side === 'r' ? H_.h : H_.w;
    for (let s0 = 0; s0 < along; s0 += 32) { let li = 0, ni = 0, lo = 0, no = 0;
      for (let u = s0; u < Math.min(along, s0 + 32); u += 2) for (let v = 0; v < 24; v += 2) {
        const [hx, hy] = side === 'l' ? [v, u] : side === 'r' ? [H_.w - 1 - v, u] : side === 't' ? [u, v] : [u, H_.h - 1 - v];
        const [wx, wy] = side === 'l' ? [H_.x - 1 - v, H_.y + u] : side === 'r' ? [H_.x + H_.w + v, H_.y + u] : side === 't' ? [H_.x + u, H_.y - 1 - v] : [H_.x + u, H_.y + H_.h + v];
        const q = (hy * H_.w + hx) * 4; li += Lm(D[q], D[q + 1], D[q + 2]); ni++; const c = chunkPx(wx, wy); if (c) { lo += Lm(c[0], c[1], c[2]); no++; } }
      if (!ni || !no) continue; const k = 1 - (lo / no) / (li / ni); if (k < .06) continue; const a0 = Math.min(.55, k * .9);
      for (let u = s0; u < Math.min(along, s0 + 32); u++) for (let v = 0; v < BW; v++) {
        const [hx, hy] = side === 'l' ? [v, u] : side === 'r' ? [H_.w - 1 - v, u] : side === 't' ? [u, v] : [u, H_.h - 1 - v];
        if (hx < 0 || hy < 0 || hx >= H_.w || hy >= H_.h) continue; const q = (hy * H_.w + hx) * 4, al = a0 * Math.pow(1 - v / BW, 1.6) * 255;
        if (o[q + 3] && o[q + 1] > 0) continue;                                  // the grass feather already met the ground here
        if (al > o[q + 3]) { o[q] = 18; o[q + 1] = 22; o[q + 2] = 26; o[q + 3] = Math.round(al); } } } }
  return id;
}
function seamFeather(k, a, b, t, x, y) {
  let F = FEATHER[k]; if (F === undefined) { const id = seamFeatherBuild(k); if (!id) return; F = FEATHER[k] = {day: id}; }
  const get = m => { if (!F[m + 'C']) { const im = m === 'day' ? F.day : wlGrade(F.day, m, true); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').putImageData(im, 0, 0); F[m + 'C'] = c; } return F[m + 'C']; };
  g.globalAlpha = 1; g.drawImage(get(a), x, y); if (t > 0) { g.globalAlpha = t; g.drawImage(get(b), x, y); g.globalAlpha = 1; }
}
