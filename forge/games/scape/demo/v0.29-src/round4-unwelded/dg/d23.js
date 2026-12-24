// =====================================================================================================================
// v0.23 · EP 8, THE HUMMING MOUND: the outside is a mound again, the inside gets its own kit (d23.js).
// Outside: v15 drew a grassed dome with a spiral-carved door (mound15); the move to the new land turned it into a stone
// waystation (its old x no longer matched). Put it back, bank bowls and flowers at the door, and at night a slow pulse ring
// on the grass when the hum is loud (the sound you can see). Inside (hear, hear2): the same rooms, re-dressed as under a
// Pond Country mound: the violet stone goes to wet earth and root, the black gaps fill with earth mass and hanging roots,
// the pond reads as dark wet water, offerings washed in by the stair, puddles with rings. The lock-on reticle is hushed
// here so the dust and the Ranger's head turn read first (that is the episode's lesson).
// =====================================================================================================================
const MND23 = {x: 2640, y: 1440, door: [2640, 1446]};
for (const p of WL_PLACES) if (p[0] === 'waystn15' && Math.hypot(p[1] - MND23.x, p[2] - MND23.y) < 40) p[0] = 'mound15';
// offerings at the threshold: bowls, a jar, a few flowers (drawn in the sorted list so you walk among them)
const OFF23 = [[-20, 14, 'bowl'], [-12, 19, 'flw'], [16, 15, 'bowl'], [22, 20, 'jar'], [-26, 22, 'flw'], [9, 22, 'flw'], [-4, 24, 'bowl'], [28, 12, 'flw']];
function off23Draw(o) { const x = MND23.x + o[0], y = MND23.y + o[1];
  g.fillStyle = 'rgba(20,14,40,.3)'; g.fillRect(x - 3, y + 1, 7, 1);
  if (o[2] === 'bowl') { g.fillStyle = '#4a2e22'; g.fillRect(x - 3, y - 2, 7, 3); g.fillStyle = '#a8603e'; g.fillRect(x - 2, y - 2, 5, 2); g.fillStyle = '#d8905a'; g.fillRect(x - 2, y - 2, 5, 1); g.fillStyle = '#e8c070'; g.fillRect(x - 1, y - 3, 2, 1); }
  else if (o[2] === 'jar') { g.fillStyle = '#2e3a44'; g.fillRect(x - 2, y - 6, 5, 7); g.fillStyle = '#7a9aa8'; g.fillRect(x - 1, y - 5, 3, 5); g.fillStyle = '#c8e0e8'; g.fillRect(x - 1, y - 5, 1, 2); g.fillStyle = '#8a5a3a'; g.fillRect(x - 1, y - 7, 3, 1); }
  else { g.fillStyle = '#3e6a2e'; g.fillRect(x, y - 4, 1, 4); g.fillStyle = '#f0e8f8'; g.fillRect(x - 1, y - 6, 3, 1); g.fillRect(x, y - 7, 1, 3); g.fillStyle = '#e8c050'; g.fillRect(x, y - 6, 1, 1); } }
// v0.36 (dungeons-v3, his door pins n61 / n34 / n57): the mound door gets a real way in: two carved jambs and a heavy lintel, moss hanging off it,
// a dark that goes back a long way (violet at the bottom), spiral runes that wake teal at night, and three flat step stones going down to it.
function mnd23Door() { const [x, y] = MND23.door, n = chNight(), F = (a, b, w, h, c) => { g.fillStyle = c; g.fillRect(x + a, y + b, w, h); };
  F(-11, 2, 22, 3, '#5a5a52'); F(-11, 2, 22, 1, '#8a8a7a'); F(-8, 6, 16, 3, '#4e4e48'); F(-8, 6, 16, 1, '#7a7a6c'); F(-5, 10, 10, 2, '#46463f'); F(-5, 10, 10, 1, '#6e6e62');   // steps
  F(-7, -20, 14, 22, '#0a0810'); F(-6, -8, 12, 10, '#140e22'); F(-4, -3, 8, 5, '#1e1632'); if (n > .3) { g.fillStyle = `rgba(120,80,200,${(.25 * n).toFixed(2)})`; g.fillRect(x - 5, y - 4, 10, 6); }   // the dark going back
  for (const s of [-1, 1]) { const jx = s < 0 ? -12 : 7; F(jx, -22, 5, 25, '#3e3c38'); F(jx, -22, 5, 1, '#9a968a'); F(jx + (s < 0 ? 0 : 4), -21, 1, 24, s < 0 ? '#8a867a' : '#26241f'); F(jx + 1, -21, 3, 24, '#6a675e');
    F(jx + 1, -15, 3, 1, '#4a4842'); F(jx + 1, -8, 3, 1, '#4a4842');
    const rc = n > .35 ? `rgba(110,240,220,${(.55 + .35 * Math.sin(anim * 2 + s)).toFixed(2)})` : '#4a4842'; F(jx + 1, -13, 3, 1, rc); F(jx + 3, -12, 1, 2, rc); F(jx + 1, -11, 2, 1, rc); }   // spiral runes
  F(-15, -28, 30, 7, '#2e2c28'); F(-14, -28, 28, 6, '#6e6a60'); F(-14, -28, 28, 1, '#a8a496'); F(-14, -23, 28, 1, '#3e3c36'); F(-3, -30, 6, 3, '#6e6a60'); F(-3, -30, 6, 1, '#a8a496');   // the lintel + capstone
  for (let i = 0; i < 9; i++) { const mx = -13 + i * 3 + (i % 2), len = 2 + ((i * 5) % 5); F(mx, -22, 1, len, i % 3 ? '#2e6a4a' : '#3e8a5a'); }   // moss off the lintel
  if (n > .35) { g.save(); g.globalCompositeOperation = 'lighter'; glow(x, y - 4, 18, 'rgba(120,90,220,A)', .18 * n); glow(x - 10, y - 12, 8, 'rgba(90,240,220,A)', .2 * n); glow(x + 10, y - 12, 8, 'rgba(90,240,220,A)', .2 * n); g.restore(); } }
function mnd23Pulse() { const n = chNight(); if (n < .4) return; const k = (anim * .35) % 1, R = 30 + k * 70, a = (1 - k) * .22 * n;
  g.save(); g.strokeStyle = `rgba(200,220,255,${a.toFixed(3)})`; g.lineWidth = 1; g.beginPath(); g.ellipse(MND23.x, MND23.y + 6, R, R * .42, 0, 0, 7); g.stroke(); g.restore(); }
// ---- inside: re-dress the two rooms' painted backgrounds once (earth, roots, wet) -------------------------------------
// v0.33 (dungeons-v1): re-dressed again, to his cave pins (n52, n43): violet-grey cave floor, pale-topped boulders all round the rim,
// dark teal moss carpets, glow crystals and caps, old bones; wall candles in little pools (n16) are kept in cv.__c23 for k34's dark.
function d23Dress(cv, seed, pond) { if (!cv || cv.__d23) return cv; const x = cv.getContext('2d'), w = cv.width, h = cv.height, id = x.getImageData(0, 0, w, h), D = id.data;
  const O = new Uint8ClampedArray(D);
  const dk = (X, Y) => { if (X < 0 || Y < 0 || X >= w || Y >= h) return true; const j = (Y * w + X) * 4; return O[j] + O[j + 1] + O[j + 2] < 66; };
  const big = (X, Y) => dk(X - 3, Y) && dk(X + 3, Y) && dk(X, Y - 3) && dk(X, Y + 3) && dk(X - 2, Y - 2) && dk(X + 2, Y + 2);
  const Hh = (a, b, s) => { let q = Math.sin(a * 127.1 + b * 311.7 + s * 74.7) * 43758.5453; return q - Math.floor(q); };
  const FLOOR = [[30, 26, 38], [44, 38, 54], [56, 50, 68], [70, 62, 84], [88, 80, 104], [110, 102, 128]], WET = [[10, 20, 30], [16, 34, 46], [26, 56, 70], [48, 92, 104], [90, 140, 150]];
  const ROCK = [[22, 18, 30], [44, 38, 58], [72, 64, 92], [104, 96, 128], [140, 132, 164], [178, 172, 200]];
  const ramp = (P, L) => { const i = Math.max(0, Math.min(P.length - 1, Math.round(L * (P.length - 1)))); return P[i]; };
  // v0.35 (dungeons-v2): the floor is plain dirt in n52's mid violet-grey, blotched, with pebbles and grit; the old paint's flagstone cracks are gone
  const DIRT = [[58, 50, 76], [66, 58, 86], [74, 66, 96], [84, 76, 108]];
  const dirt = (X, Y) => { const b = Hh(X >> 4, Y >> 3, seed + 40) * .5 + Hh(X >> 3, Y >> 2, seed + 41) * .3 + Hh(X, Y, seed + 42) * .2, s = Hh(X, Y, seed + 43);
    if (s < .025) return [104, 96, 128]; if (s < .06) return [44, 38, 58]; return DIRT[Math.min(3, Math.floor(b * 4))]; };
  const kind = new Uint8Array(w * h);   // 0 void, 1 floor/wall, 2 water, 3 keep (green moss etc.)
  for (let i = 0, p = 0; i < D.length; i += 4, p++) { const r = D[i], g_ = D[i + 1], b = D[i + 2], L = (r * .3 + g_ * .55 + b * .15) / 255;
    if (g_ > r + 12 && g_ > b) { kind[p] = 3; const c = g_ > 120 ? [58, 138, 112] : g_ > 80 ? [36, 100, 86] : [24, 66, 60]; D[i] = c[0]; D[i + 1] = c[1]; D[i + 2] = c[2]; continue; }   // moss goes teal (n52)
    if (r + g_ + b < 66) { const X = p % w, Y = p / w | 0; if (!big(X, Y)) { kind[p] = 1; const c = dirt(X, Y); D[i] = c[0]; D[i + 1] = c[1]; D[i + 2] = c[2]; continue; }
      kind[p] = 0; D[i] = 16; D[i + 1] = 13; D[i + 2] = 32; continue; }
    if (pond && ((p % w - pond[0]) / pond[2]) ** 2 + (((p / w | 0) - pond[1]) / pond[3]) ** 2 < 1) { kind[p] = 2; const c = ramp(WET, Math.min(1, L * 2.6)); D[i] = c[0]; D[i + 1] = c[1]; D[i + 2] = c[2]; continue; }
    if (b > r + 55 || (b > 150 && b > g_ + 40)) { kind[p] = 2; const c = ramp(WET, Math.min(1, L * 2.2)); D[i] = c[0]; D[i + 1] = c[1]; D[i + 2] = c[2]; continue; }
    kind[p] = 1; const X = p % w, Y = p / w | 0; const c = dirt(X, Y); D[i] = c[0]; D[i + 1] = c[1]; D[i + 2] = c[2]; void L; }
  // the far dark between: specks of crystal and dust, so it isn't flat
  for (let k = 0; k < (w * h) / 300; k++) { const X = Hh(k, 1, seed + 6) * w | 0, Y = Hh(k, 2, seed + 6) * h | 0, p = Y * w + X; if (kind[p] !== 0) continue; const i = p * 4, c = Hh(k, 5, seed) < .2 ? [60, 52, 84] : [20, 18, 30]; D[i] = c[0]; D[i + 1] = c[1]; D[i + 2] = c[2]; }
  x.putImageData(id, 0, 0);
  // v0.35: the rim = n52's round lumpy boulders, stacked 2 or 3 high where the cave's mass meets the floor: pale lit top, darker side, dark foot
  const rim = []; for (let Y = 4; Y < h - 2; Y++) for (let X = 2; X < w - 2; X++) { const p = Y * w + X; if (kind[p] === 0 && kind[p + w] === 1 && kind[p + 2 * w] === 1) rim.push([X, Y]); }
  const bo = []; for (const [X, Y] of rim) { if (bo.some(([a, b]) => Math.abs(a - X) < 7 && Math.abs(b - Y) < 6)) continue; const r = 4 + Hh(X, Y, seed + 50) * 4; bo.push([X, Y + 1 - r * .7, r]);
    if (Hh(X, Y, seed + 51) < .6) bo.push([X + (Hh(X, Y, seed + 52) - .5) * 6, Y + 1 - r * 1.9, r * .8]); if (Hh(X, Y, seed + 53) < .25) bo.push([X + 3, Y + 1 - r * 2.9, r * .6]); }
  // v0.36 (dungeons-v3): no straight edges left: the void's sides and underside get boulders too (smaller, in shadow), so nothing reads as a black box
  const side = []; for (let Y = 3; Y < h - 3; Y += 2) for (let X = 3; X < w - 3; X += 2) { const p = Y * w + X; if (kind[p] !== 0) continue;
    if (kind[p + 3] === 1 || kind[p - 3] === 1 || kind[p - 3 * w] === 1) { if (side.some(([a, b]) => Math.abs(a - X) < 6 && Math.abs(b - Y) < 6) || bo.some(([a, b]) => Math.abs(a - X) < 6 && Math.abs(b - Y) < 8)) continue; side.push([X, Y]); } }
  for (const [X, Y] of side) bo.push([X + (Hh(X, Y, seed + 70) - .5) * 3, Y + (Hh(X, Y, seed + 71) - .5) * 3, 3.5 + Hh(X, Y, seed + 72) * 3.5]);
  // the void's inside: a lumpy dark rock mass, not flat black
  { const id2 = x.getImageData(0, 0, w, h), E = id2.data; for (let p = 0; p < w * h; p++) { if (kind[p] !== 0) continue; const X = p % w, Y = p / w | 0, cx_ = (X >> 3), cy_ = (Y >> 3), fx = (X & 7) - 3.5 + (Hh(cx_, cy_, seed + 80) - .5) * 3, fy = (Y & 7) - 3.5 + (Hh(cy_, cx_, seed + 81) - .5) * 3;
      const l = Math.max(0, 1 - (fx * fx + fy * fy) / 22) * (-fx * .06 - fy * .1 + .6), i = p * 4; if (E[i] > 40) continue; E[i] = 18 + l * 14 | 0; E[i + 1] = 15 + l * 12 | 0; E[i + 2] = 32 + l * 18 | 0; }
    x.putImageData(id2, 0, 0); }
  bo.sort((a, b) => (a[1] + a[2]) - (b[1] + b[2]));
  for (const [bx, by, r] of bo) for (let yy = Math.floor(by - r); yy <= by + r; yy++) for (let xx = Math.floor(bx - r * 1.15); xx <= bx + r * 1.15; xx++) {
    const nx = (xx - bx) / (r * 1.15), ny = (yy - by) / r, d = nx * nx + ny * ny + Hh(xx, yy, seed + 54) * .12; if (d > 1) continue;
    const li = -nx * .35 - ny * .85 + Hh(xx >> 1, yy >> 1, seed + 55) * .2, k = d > .82 ? 0 : li > .55 ? 5 : li > .25 ? 4 : li > -.15 ? 3 : li > -.5 ? 2 : 1; x.fillStyle = `rgb(${ROCK[k].join(',')})`; x.fillRect(xx, yy, 1, 1); }
  // hanging moss off the rim (teal, short), now and then a long strand
  for (let Y = 2; Y < h - 12; Y += 1) for (let X = 0; X < w; X += 3) { const p = Y * w + X; if (kind[p] !== 0 || kind[p + w] === 0 || kind[p + 2 * w] === 0) continue;
    if (Hh(X, Y, seed + 1) > .22) continue; const len = 2 + Math.floor(Hh(X, Y, seed + 2) * (Hh(X, Y, seed + 3) < .2 ? 9 : 4));
    for (let k = 0; k < len; k++) { x.fillStyle = k === len - 1 ? '#7ae0c8' : k % 2 ? '#2a7a66' : '#1e5a4e'; x.fillRect(X, Y + 1 + k, 1, 1); } }
  // floor dressing: moss carpets, crystals, glow caps, bones, puddles (n52), and wall candles (n16)
  const okF = (X, Y, rx, ry) => { for (let a = 0; a < 6.28; a += .6) { const q = Math.round(Y + Math.sin(a) * ry) * w + Math.round(X + Math.cos(a) * rx); if (kind[q] !== 1) return false; } return kind[Y * w + X] === 1; };
  for (let k = 0; k < (w * h) / 9000; k++) { const X = 16 + Hh(k, 61, seed) * (w - 32) | 0, Y = 14 + Hh(k, 62, seed) * (h - 28) | 0; if (!okF(X, Y, 8, 4)) continue;   // v0.35: big carpets
    const rx = 16 + Hh(k, 63, seed) * 16, ry = 7 + Hh(k, 64, seed) * 6;
    for (let yy = -ry; yy <= ry; yy++) for (let xx = -rx; xx <= rx; xx++) { const e = (xx / rx) ** 2 + (yy / ry) ** 2 + Hh(X + xx, Y + yy, seed + 65) * .35; const q = (Y + yy | 0) * w + (X + xx | 0); if (e > 1 || kind[q] !== 1) continue;
      const lf = Hh((X + xx) >> 1, Y + yy, seed + 66); x.fillStyle = e > .8 ? '#1a3e3a' : lf < .18 ? '#3a8a74' : lf < .3 ? '#5ab894' : lf < .65 ? '#1e5248' : '#24604f'; x.fillRect(X + xx | 0, Y + yy | 0, 1, 1); } }
  for (let k = 0; k < (w * h) / 5200; k++) { const X = 12 + Hh(k, 11, seed) * (w - 24) | 0, Y = 12 + Hh(k, 12, seed) * (h - 24) | 0; if (!okF(X, Y, 10, 5)) continue;
    for (let j = 0; j < 46; j++) { const a = Hh(k, j, seed + 13) * 6.28, r = Hh(j, k, seed + 14), px = X + Math.round(Math.cos(a) * r * 11), py = Y + Math.round(Math.sin(a) * r * 5); x.fillStyle = r > .8 ? '#2a6a58' : j % 3 ? '#1e4a42' : '#173a36'; x.fillRect(px, py, 2, 1); }
    x.fillStyle = '#3a8a70'; for (let j = 0; j < 5; j++) x.fillRect(X - 6 + j * 3, Y - 2 + (j % 2), 1, 2); }
  const glo = [];
  for (let k = 0; k < (w * h) / 4200; k++) { const X = 10 + Hh(k, 21, seed) * (w - 20) | 0, Y = 10 + Hh(k, 22, seed) * (h - 20) | 0; if (!okF(X, Y, 3, 2)) continue; const t_ = Hh(k, 23, seed);
    if (t_ < .65 && glo.length < 40) glo.push([X, Y - 2, t_ >= .35 && t_ < .5]);
    if (t_ < .35) { x.fillStyle = '#2a5a7a'; x.fillRect(X - 1, Y - 4, 3, 5); x.fillStyle = '#8af0f4'; x.fillRect(X, Y - 5, 1, 5); x.fillStyle = '#d8ffff'; x.fillRect(X, Y - 5, 1, 1); x.fillStyle = '#5ab8d0'; x.fillRect(X + 2, Y - 2, 1, 3); }   // crystal
    else if (t_ < .65) { const pk = t_ < .5; x.fillStyle = '#c8c0d8'; x.fillRect(X, Y - 3, 1, 3); x.fillStyle = pk ? '#b060c0' : '#5a7ad8'; x.fillRect(X - 2, Y - 5, 5, 2); x.fillStyle = pk ? '#f0a0f0' : '#a8c8ff'; x.fillRect(X - 1, Y - 6, 3, 1); }   // glow cap
    else { x.fillStyle = '#c8c4b8'; x.fillRect(X - 3, Y, 7, 1); x.fillRect(X - 4, Y - 1, 2, 1); x.fillRect(X + 3, Y + 1, 2, 1); x.fillStyle = '#8a867c'; x.fillRect(X - 3, Y + 1, 6, 1); } }   // a bone
  for (let k = 0; k < (w * h) / 9000; k++) { const X = 10 + Hh(k, 7, seed) * (w - 20) | 0, Y = 10 + Hh(k, 8, seed) * (h - 20) | 0; if (!okF(X, Y, 9, 4)) continue;
    x.fillStyle = 'rgba(12,22,36,.8)'; x.beginPath(); x.ellipse(X, Y, 8, 3, 0, 0, 7); x.fill(); x.fillStyle = 'rgba(120,150,190,.5)'; x.fillRect(X - 5, Y - 3, 8, 1); x.fillStyle = 'rgba(170,200,230,.35)'; x.fillRect(X - 3, Y, 3, 1); }
  const cand = []; for (let Y = 8; Y < h - 8; Y += 3) for (let X = 8; X < w - 8; X += 3) { const p = Y * w + X; if (kind[p] !== 1 || kind[p - 4 * w] !== 0 || kind[p + 4 * w] !== 1) continue;
    if (cand.some(([a, b]) => Math.hypot(a - X, b - Y) < 110) || Hh(X, Y, seed + 30) > .5) continue; cand.push([X, Y + 3]);
    for (let j = 0; j < 3; j++) { const cx_ = X - 3 + j * 3, hh = 3 + ((j * 5 + X) % 3); x.fillStyle = '#4a3a2a'; x.fillRect(cx_, Y + 4 - hh + 3, 2, 1); x.fillStyle = '#e8dcc0'; x.fillRect(cx_, Y + 4 - hh + 4, 2, hh); x.fillStyle = '#a89878'; x.fillRect(cx_ + 1, Y + 4 - hh + 4, 1, hh); }
    x.fillStyle = 'rgba(240,220,170,.5)'; x.fillRect(X - 4, Y + 8, 9, 1); }
  cv.__c23 = cand; cv.__g23 = glo; cv.__d23 = true; return cv; }
function d23Offer(cv, pts) { if (!cv || cv.__d23o) return; const x = cv.getContext('2d'); cv.__d23o = true;   // offerings washed in from the door: a bowl on its side, a petal trail, a bent spoon
  for (const [X, Y, k] of pts) { x.fillStyle = 'rgba(10,6,4,.4)'; x.fillRect(X - 3, Y + 1, 7, 1);
    if (k === 0) { x.fillStyle = '#4a2e22'; x.fillRect(X - 3, Y - 2, 6, 3); x.fillStyle = '#a8603e'; x.fillRect(X - 2, Y - 2, 4, 2); x.fillStyle = '#d8905a'; x.fillRect(X + 2, Y - 2, 1, 3); }
    else if (k === 1) { x.fillStyle = '#e8e0ec'; for (let i = 0; i < 4; i++) x.fillRect(X + i * 3, Y + (i % 2), 1, 1); x.fillStyle = '#c8b0d0'; x.fillRect(X + 1, Y + 1, 1, 1); }
    else { x.fillStyle = '#9a9ca4'; x.fillRect(X - 2, Y, 5, 1); x.fillRect(X + 3, Y - 1, 2, 1); } } }
// the cue, louder: where a spirit is about to land, grit falls and a pale ring tightens on the floor (before any bar or bracket)
function d23Cue(cx, cy) { g.setTransform(1, 0, 0, 1, -cx, -cy);
  for (const sp of spirits) { if (sp.state !== 'windup' || !sp.aim) continue; const [ax, ay] = sp.aim, k = (anim * 2.2) % 1;
    g.strokeStyle = `rgba(230,218,190,${(.55 * (1 - k)).toFixed(2)})`; g.lineWidth = 1; g.beginPath(); g.ellipse(ax + .5, ay + 10.5, 16 - k * 10, 6 - k * 4, 0, 0, 7); g.stroke();
    g.fillStyle = 'rgba(220,206,176,.8)'; for (let i = 0; i < 4; i++) { const t = (anim * 1.7 + i * .25) % 1; g.fillRect(Math.round(ax - 6 + i * 4), Math.round(ay - 40 + t * 48), 1, 2); } }
  g.setTransform(1, 0, 0, 1, 0, 0); }
// the margin outside the painted room: earth, not black
let D23PAT = null;
function d23Margin(cx, cy) { if (!D23PAT) { const c = document.createElement('canvas'); c.width = c.height = 48; const x = c.getContext('2d'); x.fillStyle = '#100c22'; x.fillRect(0, 0, 48, 48);
    for (let i = 0; i < 70; i++) { const X = (Math.sin(i * 91.3) * .5 + .5) * 48 | 0, Y = (Math.sin(i * 37.7) * .5 + .5) * 48 | 0; x.fillStyle = i % 5 ? '#14121c' : '#262236'; x.fillRect(X, Y, i % 3 ? 2 : 4, 1); }
    D23PAT = g.createPattern(c, 'repeat'); }
  g.setTransform(1, 0, 0, 1, -cx, -cy); g.fillStyle = D23PAT; g.fillRect(cx - 4, cy - 4, W + 8, H + 8); g.setTransform(1, 0, 0, 1, 0, 0); }
if (!window.__d23) { window.__d23 = true;
  // the outside: offerings + pulse, in the sorted list
  const ix1 = ix13Items; ix13Items = function (items_) { ix1(items_); if (scene !== 'wild' || Math.hypot(hero.x - MND23.x, hero.y - MND23.y) > 420) return;
    for (const o of OFF23) items_.push({x: MND23.x + o[0], y: MND23.y + o[1], hw: 3, hh: 6, d: () => off23Draw(o)});
    items_.push({x: MND23.x, y: MND23.y - 60, hw: 1, hh: 1, d: mnd23Pulse}); items_.push({x: MND23.door[0], y: MND23.door[1] - 1, hw: 15, hh: 30, d: mnd23Door}); };
  // the inside: dress the backgrounds, earth margins
  const dh = drawHear; drawHear = function (cx, cy) { const R = img.hear; if (R && R.bg && !R.bg.__d23) { if (!(R.bg instanceof HTMLCanvasElement)) { const c = document.createElement('canvas'); c.width = R.bg.width; c.height = R.bg.height; c.getContext('2d').drawImage(R.bg, 0, 0); R.bg = c; }
      d23Dress(R.bg, 3, [HEAR.pond[0], HEAR.pond[1], HEAR.pond[2] * .92, HEAR.pond[3] * .85]); const [sx, sy] = HEAR.stair; d23Offer(R.bg, [[sx - 22, sy - 26, 0], [sx + 14, sy - 30, 1], [sx - 6, sy - 44, 2], [sx + 30, sy - 50, 1]]); }
    const fr = g.fillRect; let first = true; g.fillRect = function (a, b, c, d) { if (first && a === 0 && b === 0) { first = false; g.fillRect = fr; return d23Margin(cx, cy); } return fr.call(this, a, b, c, d); };
    try { dh(cx, cy); } finally { g.fillRect = fr; } d23Cue(cx, cy); };
  const dh2 = drawHear2; drawHear2 = function (cx, cy) { if (!H2.bg) h2Paint(); if (!H2.bg.__d23) { d23Dress(H2.bg, 9); const [sx, sy] = H2.cp; d23Offer(H2.bg, [[sx - 18, sy - 10, 0], [sx + 16, sy - 16, 1], [sx + 4, sy + 12, 2]]); }
    const fr = g.fillRect; let first = true; g.fillRect = function (a, b, c, d) { if (first && a === 0 && b === 0) { first = false; g.fillRect = fr; return d23Margin(cx, cy); } return fr.call(this, a, b, c, d); };
    try { dh2(cx, cy); } finally { g.fillRect = fr; } d23Cue(cx, cy); };
}
// ---- the Ranger comes out of the mound hurt: he limps (so nobody runs) till a proper sleep; the haven notices --------------------
const HURT23 = {was: null, saidOut: 0, saidGate: 0};
function hurt23Step(dt) { const s = S17(), S = story; if (cut || convo) return;
  if (HURT23.was === null) { HURT23.was = !!S.h2done; if (s.hurt23 && s.hurt23 < 4) { PK22.limp = true; PK22.limpRest = JSON.stringify(s.lastRest || null); } }
  if (S.h2done && !HURT23.was) { HURT23.was = true; s.hurt23 = 1; PK22.limp = true; PK22.limpRest = JSON.stringify(s.lastRest || null); saveGame && saveGame('hurt'); }
  if (!s.hurt23) return;
  if (PK22.limp) keys.run = false;
  if (s.hurt23 === 1 && scene === 'wild' && Math.hypot(hero.x - MND23.x, hero.y - MND23.y) < 260 && party.some(p => p.id === 'ranger')) { s.hurt23 = 2;
    return say2([['boy', 'Outside, he sits down on the grass without meaning to.'], ['ranger', 'It\'s nothing. It grabbed. I pulled.'], ['boy', 'He\'s holding his side. He walks like the ground\'s further away than it was.']]); }
  if (s.hurt23 === 2 && scene === 'wild' && inHavenW(hero.x, hero.y)) { s.hurt23 = 3;
    return say2([['boy', 'At the gate the guard sees how he\'s walking. No questions tonight. Just the gate, held open a bit longer than it needs.']]); }
  if (!PK22.limp && s.hurt23 >= 2 && s.hurt23 < 4) { s.hurt23 = 4; say('He\'s still stiff in the morning. But he\'s up before you.', 3.4); }
}
{ const sa2 = story13After; story13After = function (dt) { sa2(dt); hurt23Step(dt); }; }
window.__d23h = {MND23, HURT23, ev: s => eval(s)};
