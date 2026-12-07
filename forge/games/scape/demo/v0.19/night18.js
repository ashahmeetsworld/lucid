// v0.19 night + light (night18.js, spliced in last: every function here replaces the one of the same name above it)
// 1. the night ground by ramp step (wlChunk): each material keeps its order. Grass is the reference; cliff faces drop two steps
//    under it (lip lit, foot darkest), water sits under its bank with one moonlit lip row, wheat keeps its straw (no snow), stairs and
//    falls are held under the lit lip. 2. a small warm pool round the boy on every outdoor night. 3. the camp: a 3-frame flame,
//    embers, amber light, bedroll / billy / pack. 4. the lighthouse lamp room, the ferry office window and a lamp on its post.
// 5. the haven window's east edge feathered. 6. the townsfolk go through the same night ramp and light pools as the boy.
const N18 = {GL: 60};                                                   // the night grass luminance every other material is ordered against
const n18L = c => .3 * c[0] + .59 * c[1] + .11 * c[2];
const n18Mul = (c, k) => [c[0] * k, c[1] * k, c[2] * k];
const n18Cap = (c, Lmax) => { const L = n18L(c); return L > Lmax ? n18Mul(c, Lmax / L) : c; };
const n18Mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
function n18Night(day, ci, cj) {
  const S_ = WL.CH, x0 = ci * S_, y0 = cj * S_, P = 6, CW = S_ + 2 * P;
  const segs = segsNear(x0 - 14, y0 - 14, x0 + S_ + 14, y0 + S_ + 14, 8);
  const cls = new Uint8Array(CW * CW);
  for (let j = 0; j < CW; j++) for (let i = 0; i < CW; i++) cls[j * CW + i] = wlClass(x0 + i - P, y0 + j - P, segs);
  const C = (i, j) => cls[(j + P) * CW + i + P];
  const CL = typeof V17_ON !== 'undefined' && V17_ON && typeof v17CliffsNear === 'function' ? v17CliffsNear(x0 - 4, y0 - 4, x0 + S_ + 4, y0 + S_ + 4) : [];
  const nearHole = holeDist(x0 + S_ / 2, y0 + S_ / 2) < 400;
  const o = new ImageData(S_, S_), s = day.data, d = o.data;
  for (let j = 0; j < S_; j++) for (let i = 0; i < S_; i++) { const k = (j * S_ + i) * 4; if (!s[k + 3]) continue;
    const x = x0 + i, y = y0 + j, r = s[k], g_ = s[k + 1], b = s[k + 2];
    const raw = wlGradeCol(r, g_, b, 'night', true); let c = wlGradeCol(r, g_, b, 'night');
    if (nearHole) { const hd = holeDist(x, y), w = hd >= 220 ? 0 : hd <= 30 ? 1 : 1 - (hd - 30) / 190; if (w > 0) c = n18Mix(c, raw, w); }
    const q = CL.length ? v17CliffAt(x, y, CL) : null, cl = C(i, j);
    if (q) {
      if (q.k === 'lip' || q.k === 'rim') c = n18Cap(n18Mix(c, [168, 178, 206], .12), N18.GL + 22);                 // the lit top edge: the lightest step
      else if (q.k === 'face') {
        if (q.st === 2) c = n18Cap(raw, N18.GL - 4);                                                                // a fall: under the grass, the foam is live
        else if (q.st === 1) c = n18Cap(n18Mul(raw, .92), N18.GL + 4);                                              // stairs: the treads keep their own lit noses
        else { const u = q.fh ? q.d / q.fh : 0, foot = q.fh && q.d >= q.fh - 2;                                     // the face: two steps under the grass, darker down it
          c = n18Cap(n18Mul(raw, .78 - .18 * u), foot ? N18.GL - 34 : N18.GL - 14 - 10 * u); } }
      else if (q.k === 'shade') c = n18Cap(n18Mul(c, .82), N18.GL - 12);
    } else if (cl === 2) {                                                                                          // water
      let a = 0; while (a < 6 && C(i, j - a - 1) === 2) a++;                                                        // rows of water above this pixel
      if (a <= 1) c = n18Cap(raw, N18.GL - 4);                                                                      // the bank under the grass edge
      else if (a === 2) c = n18Cap(n18Mul(raw, .7), N18.GL - 24);                                                   // the bank's shadow on the water
      else if (a === 3) c = n18Cap(n18Mix(raw, [150, 166, 200], .5), N18.GL + 10);                                  // the one thin moonlit lip
      else c = n18Cap(n18Mix(n18Mul(raw, .7), [24, 34, 70], .25), N18.GL - 16);                                     // deep water: under the bank
    } else if (cl === 6) {                                                                                          // wheat: straw by moonlight, never snow
      c = n18Cap([r * .34 + 6, g_ * .36 + 6, b * .42 + 16], N18.GL + 10);                                        // a muted, moonlit ochre
    } else if (cl === 3 || cl === 7) c = n18Cap(c, N18.GL + 8);
    d[k] = wlClamp(Math.round(c[0]), 0, 255); d[k + 1] = wlClamp(Math.round(c[1]), 0, 255); d[k + 2] = wlClamp(Math.round(c[2]), 0, 255); d[k + 3] = s[k + 3]; }
  return o;
}
function wlChunk(ci, cj, m) {
  const k = ci + ',' + cj + ',' + m; let c = WL_CC.get(k);
  if (c) { WL_CC.delete(k); WL_CC.set(k, c); return c; }
  if (!HOLE_OK) { holeEdgeBuild(); HOLE_OK = Object.keys(HOLE_EDGE).length >= 3; if (!HOLE_OK) for (const q in HOLE_EDGE) delete HOLE_EDGE[q]; }
  let day = WL_CDAY.get(ci + ',' + cj); if (!day) { day = wlChunkDay(ci, cj); WL_CDAY.set(ci + ',' + cj, day); if (WL_CDAY.size > 140) WL_CDAY.delete(WL_CDAY.keys().next().value); }
  c = toCanvas(m === 'night' ? n18Night(day, ci, cj) : wlGrade(day, m)); WL_CC.set(k, c); if (WL_CC.size > 72) WL_CC.delete(WL_CC.keys().next().value);
  return c;
}
// one night for every region: the dream grade's violet is held right down at night (the Hollow reads as the same night as the rest)
if (window.ScapeGrade && !ScapeGrade.n18) { const ap = ScapeGrade.apply; ScapeGrade.n18 = true;
  ScapeGrade.apply = (cv_, g2, night = 0, amt = 0) => ap(cv_, g2, night, amt * (1 - .8 * Math.max(0, Math.min(1, (night - .3) / .6)))); }

// ---- light: a warm pool on the ground (lighter), amber in the middle, a cool edge -----------------------------------------------------
function n18Pool(x, y, R, k, cool) { if (k <= .005) return;
  g.save(); g.translate(x, y); g.scale(1, .55); const gr = g.createRadialGradient(0, 0, 0, 0, 0, R);
  gr.addColorStop(0, `rgba(255,170,84,${(.26 * k).toFixed(3)})`); gr.addColorStop(.4, `rgba(236,128,60,${(.13 * k).toFixed(3)})`);
  gr.addColorStop(.75, cool ? `rgba(70,84,150,${(.05 * k).toFixed(3)})` : `rgba(200,100,50,${(.03 * k).toFixed(3)})`); gr.addColorStop(1, 'rgba(60,70,140,0)');
  g.globalCompositeOperation = 'lighter'; g.fillStyle = gr; g.fillRect(-R, -R, R * 2, R * 2); g.restore(); g.globalCompositeOperation = 'source-over'; }
function n18Air(x, y, R, k) { if (k <= .005) return; g.globalCompositeOperation = 'lighter'; glow(x, y, R, 'rgba(255,150,64,A)', k); g.globalCompositeOperation = 'source-over'; }
const n18Out = () => scene === 'wild';
const n18K = n => Math.max(0, Math.min(1, (n - .35) / .45));
// the extra lights (the camp, the lighthouse, the ferry office and its post lamp), also fed to the sprite ramp
const LH18 = {x: 6520, y: 2360}, FO18 = {x: LANDING17[0], y: LANDING17[1]}, POST18 = {x: LANDING17[0] + 40, y: LANDING17[1] + 6};
function n18Camps() { const o = []; if (CAMP17.on) o.push([CAMP17.x, CAMP17.y]); if (typeof RNG17 !== 'undefined' && RNG17.st === 'camp' && typeof CAMP_BACK !== 'undefined') o.push(CAMP_BACK.fire); return o; }
function n18Lights() { const L = [];
  for (const [x, y] of n18Camps()) L.push([x, y - 6, 90, 1]);
  L.push([POST18.x - 5, POST18.y - 24, 60, .9], [FO18.x - 14, FO18.y - 18, 46, .7], [LH18.x, LH18.y - 76, 60, .6]);
  for (const [x, y, r] of WL_LAMPS) L.push([x, y, r * 2.1, .8]);
  return L; }
// the pools: v15's road lamps (unchanged), then the boy's own warm radius, the camp fire, the landing and the lighthouse foot
function v15Pools(n, cx, cy) { if (n < .2) return; const k = Math.min(1, (n - .2) * 1.6);
  for (const [x, y, r] of WL_LAMPS) { if (x > 8560 && y < 2040) continue; if (Math.abs(x - cx - W / 2) > W / 2 + 90 || Math.abs(y - cy - H / 2) > H / 2 + 90) continue;
    const R = r * 2.1, gy = y + Math.min(26, r * .7); g.save(); g.translate(x, gy); g.scale(1, .5); const gr = g.createRadialGradient(0, 0, 0, 0, 0, R);
    gr.addColorStop(0, `rgba(255,176,96,${(.2 * k).toFixed(3)})`); gr.addColorStop(.55, `rgba(240,140,70,${(.09 * k).toFixed(3)})`); gr.addColorStop(1, 'rgba(240,140,70,0)');
    g.globalCompositeOperation = 'lighter'; g.fillStyle = gr; g.fillRect(-R, -R, R * 2, R * 2); g.restore(); g.globalCompositeOperation = 'source-over'; }
  if (!n18Out()) return; const kk = n18K(n), fl = .9 + .1 * Math.sin(anim * 7.3) * Math.sin(anim * 4.1 + 1);
  if (kk > 0) {
    n18Pool(hero.x, hero.y - 2, 48, 1.1 * kk, true);                                                    // the boy: a small warm radius, cool at its edge
    for (const [x, y] of n18Camps()) n18Pool(x, y, 92, 1.5 * kk * fl, true);
    n18Pool(POST18.x - 5, POST18.y + 4, 64, 1.1 * kk * fl, true); n18Pool(FO18.x - 14, FO18.y + 6, 46, .8 * kk, true);
    n18Pool(LH18.x, LH18.y + 2, 40, .5 * kk, true);
  }
}
// ---- the camp: a 3-frame flame with embers, amber light, a bedroll, a billy and a pack at the edge of the light ---------------------------
const FLAME18 = [
  ['...Y...', '..YY...', '..YOY..', '.YOOY..', '.YOROY.', 'YOORROY', 'ORRDRRO', '.RDDDR.'],
  ['..Y....', '..YY.Y.', '.YOY.Y.', '.YOOYY.', 'YOOROY.', 'YORRROY', 'ORRDRRO', '.RDDDR.'],
  ['....Y..', '...YY..', '..YOY..', '.YYOOY.', '.YORRO.', 'YOORROY', 'ORRDDRO', '.RDDDR.']];
const FLAMEC = {Y: '#fff2b0', O: '#ffbe48', R: '#f0742c', D: '#b03a1e'};
function n18Px(rows, P, x, y) { rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] !== '.') { g.fillStyle = P[r[i]]; g.fillRect(x + i, y + j, 1, 1); } }); }
const BED18 = ['.oooooooooo.', 'oaabbaabbaao', 'oaabbaabbaao', 'occddccddcco', '.oooooooooo.'];
const BILLY18 = ['.hhh.', 'h...h', 'ommmo', 'olmmo', 'olmmo', '.ooo.'];
const PACK18 = ['.ooo..', 'oaaao.', 'oabbao', 'oaaaao', 'occcao', 'oaaaao', 'occcco', '.oooo.'];
const n18WC = {};
function n18Warm(hex, n) { const key = hex + (n * 10 | 0); if (n18WC[key]) return n18WC[key]; const v = parseInt(hex.slice(1), 16), c = [(v >> 16) & 255, (v >> 8) & 255, v & 255];
  const M = [1 - .25 * n, 1 - .38 * n, 1 - .45 * n]; return n18WC[key] = `rgb(${c.map((q, i) => Math.round(q * M[i])).join(',')})`; }   // lit by the fire: warm, a little dimmed
function n18CampItems(out, x, y, a, b, t, n) {
  const f = Math.floor(anim * 8) % 3, warm = h => n18Warm(h, n);
  out.push({x, y, hw: 6, hh: 10, d: () => { wlSprAt('fire17', x, y, a, b, t);
    n18Px(FLAME18[f], FLAMEC, x - 3, y - 13);
    for (let k = 0; k < 5; k++) { const ph = (anim * .7 + k * .21) % 1, ex = Math.round(x + Math.sin(k * 2.3 + anim * 1.7) * (1 + ph * 4)), ey = Math.round(y - 12 - ph * 22);
      g.fillStyle = `rgba(255,${180 - ph * 80 | 0},70,${(1 - ph).toFixed(2)})`; g.fillRect(ex, ey, 1, 1); }
    n18Air(x, y - 8, 26, .3 + .06 * Math.sin(anim * 9)); }});
  const P = {o: warm('#2a1c18'), a: warm('#8a3a34'), b: warm('#c8a070'), c: warm('#5e2622'), d: warm('#8a6a48')};
  out.push({x: x - 30, y: y + 6, hw: 6, hh: 4, d: () => n18Px(BED18, P, x - 36, y + 2)});
  const Q = {o: warm('#22201e'), h: warm('#5a5a5e'), m: warm('#8a8c90'), l: warm('#c4c6c4')};
  out.push({x: x + 13, y: y + 3, hw: 3, hh: 5, d: () => n18Px(BILLY18, Q, x + 11, y - 3)});
  const R_ = {o: warm('#1e2216'), a: warm('#5a6238'), b: warm('#7a8250'), c: warm('#3e4426')};
  out.push({x: x + 26, y: y - 2, hw: 3, hh: 7, d: () => n18Px(PACK18, R_, x + 23, y - 10)});
}
function nightItems(out, a, b, t, n) {
  if (CAMP17.on) n18CampItems(out, CAMP17.x, CAMP17.y, a, b, t, n);
  for (const m of NIGHT17.pack) { const x = Math.round(m.x), y = Math.round(m.y);
    out.push({x, y, hw: 5, hh: 14, d: () => { const hop = m.st === 'still' ? 0 : Math.abs(Math.round(Math.sin(anim * 9 + x) * 2)), open = m.snap > 0 && Math.floor(anim * 16) % 2;
      g.save(); if (m.flash > 0) g.filter = 'brightness(1.8)'; else if (m.st !== 'still') g.filter = 'saturate(.5) brightness(.85)';
      wlSprAt('lbox17', x, y - hop, a, b, t, m.face < 0); g.restore();
      if (m.st !== 'still') { g.fillStyle = open ? '#1a0e1a' : 'rgba(255,240,200,.85)'; g.fillRect(x - 3, y - 14 - hop, 6, open ? 3 : 1); if (!open) { g.fillStyle = 'rgba(255,230,160,.9)'; g.fillRect(x - 2, y - 11 - hop, 1, 1); g.fillRect(x + 1, y - 11 - hop, 1, 1); } }
      if (m.st === 'wind') drawBang(x, y - 26, 1); }}); }
  // the lamp on its post by the ferry office (in the sorted list, so he walks behind and in front of it)
  if (Math.abs(POST18.x - hero.x) < 500 && Math.abs(POST18.y - hero.y) < 400) out.push({x: POST18.x, y: POST18.y, hw: 2, hh: 30, d: () => n18Post(n)});
}
function rangerDraw(out, a, b, t) {   // as haven17's, with his camp drawn as the camp above
  if (RNG17.st === 'off' || scene !== 'wild') return;
  if (RNG17.st === 'camp') n18CampItems(out, CAMP_BACK.fire[0], CAMP_BACK.fire[1], a, b, t, chNight());
  out.push({x: rangerNpc.x, y: rangerNpc.y, hw: 8, hh: 31, d: () => drawMember({id: 'ranger', x: rangerNpc.x, y: rangerNpc.y, dir: rangerNpc.dir, moving: RNG17.st === 'leave', walk: anim * 8, shot: 0}, a, b, t)});
}
function n18Post(n) { const x = POST18.x, y = POST18.y, lit = n > .45, R = h => rampHex(h, n * .9);
  g.fillStyle = 'rgba(16,12,30,.35)'; g.fillRect(x - 3, y, 7, 2);
  g.fillStyle = R('#2e2420'); g.fillRect(x - 1, y - 30, 3, 31); g.fillStyle = R('#6e5440'); g.fillRect(x - 1, y - 30, 1, 30);       // the post, lit on its left
  g.fillStyle = R('#2e2420'); g.fillRect(x - 7, y - 30, 8, 1); g.fillRect(x - 6, y - 29, 1, 2);                                         // the arm and the hook
  g.fillStyle = '#1e1a1c'; g.fillRect(x - 8, y - 27, 5, 1); g.fillRect(x - 8, y - 22, 5, 1); g.fillRect(x - 8, y - 26, 1, 4); g.fillRect(x - 4, y - 26, 1, 4);   // the lantern frame
  g.fillStyle = lit ? '#ffd26a' : R('#6a6a72'); g.fillRect(x - 7, y - 26, 3, 4); if (lit) { g.fillStyle = '#fff4c0'; g.fillRect(x - 6, y - 25, 1, 2); n18Air(x - 5, y - 24, 14, .4); } }
// the lamp room, the office window: drawn over everything (high up / glass)
function v17OverB(n, cx, cy) { if (!n18Out()) return; n18HavenEdge(n, cx, cy); if (n < .45) return; const k = n18K(n);
  if (Math.abs(LH18.x - cx - W / 2) < W / 2 + 120 && Math.abs(LH18.y - cy - H / 2) < H / 2 + 160) { const x0 = LH18.x - 17 + 9, y0 = LH18.y - 90 + 12;
    g.fillStyle = '#ffdf8a'; g.fillRect(x0, y0 + 1, 17, 5); g.fillStyle = '#fff6cc'; g.fillRect(x0 + 6, y0 + 2, 5, 3); g.fillStyle = '#c88a3a'; for (let i = 2; i < 17; i += 5) g.fillRect(x0 + i, y0 + 1, 1, 5);
    n18Air(x0 + 8, y0 + 3, 30, .45 * k); n18Air(x0 + 8, y0 + 3, 70, .12 * k);
    const ang = Math.sin(anim * .35) * 1.2, L = 150; g.save(); g.translate(x0 + 8, y0 + 3); g.rotate(ang); g.globalCompositeOperation = 'lighter';      // a slow sweep
    const gr = g.createLinearGradient(0, 0, L, 0); gr.addColorStop(0, `rgba(255,220,140,${(.14 * k).toFixed(3)})`); gr.addColorStop(1, 'rgba(255,220,140,0)');
    g.fillStyle = gr; g.beginPath(); g.moveTo(0, -1); g.lineTo(L, -14); g.lineTo(L, 14); g.lineTo(0, 1); g.fill(); g.restore(); g.globalCompositeOperation = 'source-over'; }
  if (Math.abs(FO18.x - cx - W / 2) < W / 2 + 80 && Math.abs(FO18.y - cy - H / 2) < H / 2 + 80) { const x0 = FO18.x - 28 + 10, y0 = FO18.y - 44 + 24;
    for (let j = 1; j < 7; j++) for (let i = 1; i < 9; i++) { if (i === 4 || j === 3) continue; g.fillStyle = j < 3 ? '#fff0b0' : '#ffc860'; g.fillRect(x0 + i, y0 + j, 1, 1); }
    n18Air(x0 + 4, y0 + 4, 18, .35 * k); }
}

// the haven window from the road: (a) its east edge cross-fades into the lane over 24 px each side (per 4 px band, each side takes
// half the other's measured colour at the line, none 24 px out), so the lamp-lit street and the moonlit lane meet without a hard column;
// (b) its corner lamp that stood inside the street tree's canopy is painted out with the canopy beside it (the lane's own lamppost at
// x 2780 lights that corner of the pavement)
function n18HavenEdge(n, cx, cy) { const H_ = WL_HOLES.haven, ex = H_.x + H_.w, sx = ex - cx;
  if (sx > -40 && sx < W + 40 && H_.y + H_.h > cy && H_.y < cy + H) {
    const LX = [2719, 466, 15, 19]; g.drawImage(cv, LX[0] - 16 - cx, LX[1] - cy, LX[2], LX[3], LX[0], LX[1], LX[2], LX[3]);
    g.drawImage(cv, 2724 - 9 - cx, 484 - cy, 9, 30, 2724, 484, 9, 30); }   // and its post, under the canopy   // (b) the lamp in the tree
  if (n < .3 || sx < 12 || sx > W - 12) return; const D = 24, y0 = Math.max(0, H_.y - cy), y1 = Math.min(H, H_.y + H_.h - cy); if (y1 - y0 < 4) return;
  const id = g.getImageData(sx - 10, y0, 20, y1 - y0).data, rows = y1 - y0, B = 4, nb = Math.ceil(rows / B), Lc = [], Rc = [];
  for (let bI = 0; bI < nb; bI++) { const l = [0, 0, 0], r = [0, 0, 0]; let c = 0;
    for (let y = bI * B; y < Math.min(rows, bI * B + B); y++) { for (let x = 0; x < 8; x++) { const o = (y * 20 + x) * 4, o2 = (y * 20 + 11 + x) * 4; for (let i = 0; i < 3; i++) { l[i] += id[o + i]; r[i] += id[o2 + i]; } } c += 8; }
    Lc.push(l.map(v => v / c)); Rc.push(r.map(v => v / c)); }
  const sm = A_ => A_.map((_, i) => [0, 1, 2].map(j => ((A_[i - 1] || A_[i])[j] + A_[i][j] * 2 + (A_[i + 1] || A_[i])[j]) / 4 | 0));
  const L2 = sm(Lc), R2 = sm(Rc), al = .5 * Math.min(1, (n - .3) / .3);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  for (let bI = 0; bI < nb; bI++) { const yy = y0 + bI * B, hh = Math.min(B, y1 - yy), rc = R2[bI].join(','), lc = L2[bI].join(',');
    let gr = g.createLinearGradient(sx - D, 0, sx, 0); gr.addColorStop(0, `rgba(${rc},0)`); gr.addColorStop(1, `rgba(${rc},${al.toFixed(3)})`); g.fillStyle = gr; g.fillRect(sx - D, yy, D, hh);
    gr = g.createLinearGradient(sx, 0, sx + D, 0); gr.addColorStop(0, `rgba(${lc},${al.toFixed(3)})`); gr.addColorStop(1, `rgba(${lc},0)`); g.fillStyle = gr; g.fillRect(sx, yy, D, hh); }
  g.restore(); }

// ---- the townsfolk at night: the day cell through the same night ramp the boy gets, warmed on the side facing a lamp or fire ----------
const fcv18 = document.createElement('canvas'), fcg18 = fcv18.getContext('2d', {willReadFrequently: true});
function n18Warmth(x, y, n) { const out = [];
  for (const [lx, ly, R, s] of n18Lights()) { const d = Math.hypot(x - lx, (y - 12 - ly) * 1.2); if (d < R) out.push([lx, ly, n * s * .7 * (1 - d / R)]); }
  if (n18Out()) { const d = Math.hypot(x - hero.x, y - hero.y); if (d < 44 && d > 2) out.push([hero.x, hero.y, n * .25 * (1 - d / 44)]); }
  return out; }
function drawFolk(f, a, b, t) {
  const x = Math.round(f.x), y = Math.round(f.y), hop = f.hop > 0 ? -Math.round(Math.sin(f.hop / .2 * Math.PI) * 2) : 0;
  g.fillStyle = 'rgba(20,14,40,.3)'; g.beginPath(); g.ellipse(x + 1, y + 1, 6, 2, 0, 0, 7); g.fill();
  const n = a === 'in' ? 0 : NIGHTNESS[a] * (1 - t) + NIGHTNESS[b] * t;
  if (f.kind === 'local') { const rows = MUSH[f.f], P = n > .5 ? MUSHN : MUSHC;
    rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') { g.fillStyle = P[c]; g.fillRect(x - 8 + i, y - 17 + j + hop, 1, 1); } })); return; }
  const F = f.sheet2 ? A.folk2 : A.folk, FI = f.sheet2 ? FOLKIMG2 : FOLKIMG;
  if (a !== 'in' && n > .05 && FI.day) {                                   // outdoors after dusk: one lighting response for every sprite
    if (fcv18.width !== F.w + 2 || fcv18.height !== F.h + 2) { fcv18.width = F.w + 2; fcv18.height = F.h + 2; fcg18.imageSmoothingEnabled = false; }
    fcg18.clearRect(0, 0, F.w + 2, F.h + 2); fcg18.save(); if (f.face < 0) { fcg18.translate(F.w + 2, 0); fcg18.scale(-1, 1); }
    fcg18.drawImage(FI.day, f.f * F.w, f.row * F.h, F.w, F.h, 1, 1, F.w, F.h); fcg18.restore();
    rampSprite(fcg18, F.w + 2, F.h + 2, Math.min(1, n * 1.05), n18Warmth(x, y, n), x);
    g.drawImage(fcv18, x - (f.face < 0 ? F.w - F.ox : F.ox) - 1, y + hop - F.oy - 1); return; }
  g.save(); g.translate(x, y + hop); if (f.face < 0) g.scale(-1, 1);
  if (a === 'in') g.drawImage(FI.in, f.f * F.w, f.row * F.h, F.w, F.h, -F.ox, -F.oy, F.w, F.h);
  else layer(FI, a, b, t, I => g.drawImage(I, f.f * F.w, f.row * F.h, F.w, F.h, -F.ox, -F.oy, F.w, F.h));
  g.restore();
}
// a read-only hook for the night shots (qa): the spots the checker shoots, worked out from the world data
window.__n18 = {CAMP17, spots() { const o = {};
  const cl = (V17_CL || v17Build()).find(c => c.dir === 'h' && c.hi === 'n' && c.ST.includes(1)); const u = cl.ST.indexOf(1); o.stair = [cl.a0 + u + 40, cl.E[u] - 30];
  let best = null; for (const pd of WL_PONDS) for (const f of WL_FIELDS) if (f.k === 'wheat') { const d = Math.hypot(pd.x - (f.x0 + f.x1) / 2, pd.y - (f.y0 + f.y1) / 2); if (!best || d < best[0]) best = [d, pd, f]; }
  o.dam = [Math.round((best[1].x + best[2].x1) / 2), Math.round((best[1].y + best[2].y0) / 2)];
  o.hollow = [WL_CIRC_C[0] + 330, WL_CIRC_C[1] + 60]; o.bus = [BUS.x + 30, BUS.y + 10]; return o; }};
// the Hollow's stones seen from the road at night: their picture's night is a stronger violet than every other night, so it takes
// the one night's hue and saturation (its own light and dark stay: 'color' keeps the luminance). As v14's seamHole, plus that.
function seamHole(k, a, b, t, n, cx, cy) {
  const H_ = SEAM[k]; if (!H_) return false;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.beginPath(); g.rect(H_.x - cx - SEAM_PAD, H_.y - cy - SEAM_PAD, H_.w + SEAM_PAD * 2, H_.h + SEAM_PAD * 2); g.clip(); SEAM_HOLE = true;
  try { if (k === SEAM_SKIP) SEAM_FN(); else if (k === 'haven') drawHaven(a, b, t, n, cx - H_.x, cy - H_.y); else drawCircle(a, b, t, n, cx - H_.x, cy - H_.y, false);
    if (k === 'circle' && n > .3) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'color'; g.globalAlpha = .62 * Math.min(1, (n - .3) / .4);
      g.fillStyle = 'rgb(52,64,96)'; g.fillRect(H_.x - cx - SEAM_PAD, H_.y - cy - SEAM_PAD, H_.w + SEAM_PAD * 2, H_.h + SEAM_PAD * 2); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; } }
  finally { SEAM_HOLE = false; }
  g.restore(); g.setTransform(1, 0, 0, 1, 0, 0); return true;
}
