// ===== pond.js · depth kit · THE FIRST HAVEN'S KOI POND, WITH A BOTTOM ==============================================================
// Ashah, on v0.52: "crack looks unrealistic...koi ponds have depth and it doesn't feel like the way it would look at all".
// The pond is a sunk box now: a rim with a front face, stone walls going down, a cobbled bed. Every state is one whole baked picture
// (pond.py), so nothing is worked out while playing: whole · a hand lower after the first tremor · going down · dry, the bed split open.
// The split in the paving outside has a side face too, and is painted once and then laid down like a decal.
// Loads after kv1.js. Replaces drawKoi and crkDraw37; the story, the save and the interactions are untouched.
// ===============================================================================================================================
const PD53 = {src: 'data:image/png;base64,/*POND53*/', w: 96, h: 78, x: 274, y: 288, C: {}, ready: false, DRY: 14};
{ const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const q = c.getContext('2d'); q.drawImage(im, 0, 0); PD53.C.day = c; PD53.id = q.getImageData(0, 0, c.width, c.height); PD53.ready = true; }; im.src = PD53.src; }
const pond53C = m => PD53.C[m] || (PD53.C[m] = toCanvas(wlGrade(PD53.id, m, true)));
const pond53Lay = (f, row, a, b, t) => { const D = m => g.drawImage(pond53C(m), f * PD53.w, row * PD53.h, PD53.w, PD53.h, PD53.x, PD53.y, PD53.w, PD53.h); g.globalAlpha = 1; D(a); if (t > 0) { g.globalAlpha = t; D(b); g.globalAlpha = 1; } };
const pond53At = L => Math.max(1, Math.min(13, Math.round(L) - 2));                                    // the picture for water L px down (3 = brim)
// the fish the pond lost lie where the bed can be seen
[[300, 328], [337, 340], [318, 321]].forEach(([x, y], i) => { const f = FISH37[i]; for (const q of INTERACT.haven) if (q.label === 'to scoop it up' && q.x === f[0] && q.y === f[1]) { q.x = x; q.y = y; q.badge = [x, y - 12]; } f[0] = x; f[1] = y; });
// ---- the koi: longer, clearer, and their shadows fall on the bed well below them --------------------------------------------------------
const KOI53 = [['WWOOWWOW', 'WOOOWOOW', 'WWOOWWOW', '#ffe8d6'], ['KWWKKWWK', 'WWKKWWKK', 'WWWKKWWW', '#e8e4ee'], ['OOOOOOOO', 'OOYOOOYO', 'ROOOROOO', '#ffb070'], ['WRRRWWRW', 'RRRWWRRW', 'WRRRWWRR', '#ffe2d0']];
function koi53(k, pat, dy, n, sh) { if (k.trail.length < 3) return; const pts = [k.trail[0]]; let acc = 0, i = 0, d;
  while (pts.length < 11 && i < k.trail.length - 1) { const [x0, y0] = k.trail[i], [x1, y1] = k.trail[++i]; d = Math.hypot(x1 - x0, y1 - y0); acc += d; if (acc >= 1) { pts.push([x1, y1]); acc = 0; } } if (pts.length < 11) return;
  const P = (x, y, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y + dy), 1, 1); }, R = c => rampHex(KOIC[c] || c, n), wig = Math.sin(anim * 7 + k.p1);
  const N = j => { const a = pts[Math.max(0, j - 2)], b = pts[Math.min(10, j + 2)], m = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; return [-(a[1] - b[1]) / m, (a[0] - b[0]) / m]; };
  if (sh) { g.globalAlpha = .34; for (let j = 0; j < 10; j++) { const [x, y] = pts[j], [px, py] = N(j); P(x + 3, y + sh, '#041416'); if (j > 0 && j < 7) { P(x + 3 + px, y + sh + py, '#041416'); P(x + 3 - px, y + sh - py, '#041416'); } } g.globalAlpha = 1; return; }
  const [ax, ay] = N(2); g.globalAlpha = .85; for (const s of [1, -1]) { P(pts[3][0] + ax * 2.2 * s, pts[3][1] + ay * 2.2 * s, R(pat[3])); } g.globalAlpha = 1;
  for (let j = 0; j < 8; j++) { const [x, y] = pts[j], [px, py] = N(j), up = py < 0 ? 1 : -1; if (j > 0 && j < 7) { P(x - px * up, y - py * up, R(pat[2][j])); P(x + px * up, y + py * up, R(pat[0][j])); } P(x, y, R(pat[1][j])); }
  const [tx, ty] = N(8); P(pts[8][0], pts[8][1], R(pat[3])); for (const s of [1, -1]) { P(pts[9][0] + tx * (.6 * s + wig * .5), pts[9][1] + ty * (.6 * s + wig * .5), R(pat[3])); P(pts[10][0] + tx * (1.4 * s + wig * .8), pts[10][1] + ty * (1.4 * s + wig * .8), R(pat[3])); }
  P(pts[1][0] + N(1)[0], pts[1][1] + N(1)[1], '#1a1416'); }
// the same fish out of the water, lying on its side (stranded, carried, jumping): replaces the fat outlined ones wherever they were drawn
const SIDE53 = [['...oOO.....t', '.OOWWOOOW.tt', 'OkOWWWOOWWt.', '.WWWWWWWW.tt', '....f..f...t'], ['...yyy.....t', '.YOYYYYOY.tt', 'YkYYOYYYYYt.', '.wYYYYYYw.tt', '....f..f...t'], ['...wRR.....t', '.RRRWWRRW.tt', 'WkRRWWWRRWt.', '.WWWWWWWW.tt', '....f..f...t']], SIDEC53 = {k: '#1a1416', o: '#c85a20', y: '#c88a2a', t: '#ffe2cc', f: '#e8cdb8'};
{ const d0 = k37Draw; k37Draw = function (name, x, y, a, b, t, al) { const m = /^koi37_(\d)(\d)/.exec(name); if (!m) return d0.apply(this, arguments); const n = NIGHTNESS[a] * (1 - t) + NIGHTNESS[b] * t, up = m[2] === '1', X = Math.round(x) - 6, Y = Math.round(y) - 5; g.globalAlpha = al ?? 1;
    SIDE53[+m[1]].forEach((r, j) => { for (let i = 0; i < 12; i++) { const c = r[i]; if (c === '.') continue; g.fillStyle = rampHex(SIDEC53[c] || KOIC[c], n); g.fillRect(X + i, Y + j + (up ? (i < 3 || i > 9 ? -1 : 1) : 0), 1, 1); } }); g.globalAlpha = 1; }; }
function pond53(L, whole, n, a, b, t) { const f = whole ? 0 : pond53At(L), dy = L - 3; pond53Lay(f, 0, a, b, t); g.save(); g.beginPath(); HV.water.forEach(([x, y], i) => { const X = 320 + (x - 320) * 1.02, Y = Math.max(303 + dy, y + dy * .5); i ? g.lineTo(X, Math.min(343, Y)) : g.moveTo(X, Math.min(343, Y)); }); g.closePath(); g.clip();
  KOI.forEach((k, i) => koi53(k, KOI53[i], dy * .7, n, Math.max(1, 6 - dy * .5))); KOI.forEach((k, i) => koi53(k, KOI53[i], dy * .7, n, 0)); g.restore(); pond53Lay(f, 1, a, b, t); }
// ---- it goes down: the level drops on the stones, the water turns over the split, and leaves the fish -----------------------------------
function drain53(n, a, b, m) { const D = P51.dr, t = D.t, low = ramp51(t, 1.2, 4.1), L = 5 + 11 * low, f = low >= 1 ? PD53.DRY : pond53At(L), px = 322, py = 331; pond53Lay(f, 0, a, b, m);
  if (low < 1 && t > .9) { const w = ['#1f6869', '#4fae9e', '#6fdcd4', '#a8f2e6'].map(c => rampHex(c, n)), y0 = 302 + L, k = ramp51(t, .9, 1.8) * (1 - ramp51(t, 3.7, 4.1)); g.globalAlpha = .8 * k; g.save(); g.beginPath(); HV.water.forEach(([x, y], i) => { const Y = Math.min(343, Math.max(y0 + 1, y + L - 3)); i ? g.lineTo(x, Y) : g.moveTo(x, Y); }); g.closePath(); g.clip();
    for (let r = 0; r < 4; r++) for (let i = 0; i < 24; i++) { const u = i / 24, q = u * 2.8 + r * 1.571 + t * (1.4 + low * 6), rad = 3 + (1 - u) * 26 * (1 - low * .45); g.fillStyle = w[i > 18 ? 3 : i % 4 === 0 ? 2 : r % 2]; g.fillRect(Math.round(px + Math.cos(q) * rad), Math.round(py + Math.sin(q) * rad * .42), 2, 1); }
    if (low > .08) { const h = 2 + 4 * low; g.globalAlpha = k; g.fillStyle = '#07090c'; g.beginPath(); g.ellipse(px, py + 1, h, h * .42, 0, 0, 7); g.fill(); g.fillStyle = w[3]; g.fillRect(Math.round(px - h + 1), Math.round(py - 1), Math.round(h * 2 - 2), 1); } g.restore(); g.globalAlpha = 1; }
  if (low < 1) pond53Lay(f, 1, a, b, m);
  for (let i = 0; i < 4; i++) { const s = D.from[i], q = Math.atan2(s[1] - 323, s[0] - 320) + ramp51(t, 1, 3.4) * 5 + Math.min(t, 1) * .9, to = i < 3 ? FISH37[i] : [334, 324], u = ramp51(t, 2.5 + i * .12, 3.7 + i * .12); let x = 320 + Math.cos(q) * 21 * (1 - low * .4), y = 324 + 6 * low + Math.sin(q) * 9 * (1 - low * .4); x += (to[0] - x) * u; y += (to[1] - y) * u;
    if (i === 3) { const j = Math.max(0, Math.min(1, (t - 3.5) / .8)); if (j >= 1) continue; x += (TUB37[0] - x) * j; y += (TUB37[1] - 8 - y) * j - Math.sin(j * Math.PI) * 26; }
    const fl = u > .9 && Math.sin(anim * 9 + i * 2) > .2 ? 1 : 0; if (i < 3 && u > .5) { g.fillStyle = 'rgba(4,8,10,.4)'; g.fillRect(Math.round(x) - 4, Math.round(y) + 1, 9, 1); } k37Draw('koi37_' + (i % 3) + fl, x, y - (fl && i < 3 && Math.sin(anim * 9 + i * 2) > .8 ? 2 : 0), a, b, m, 1); }
  if (t > 4.2 && t < 4.7) for (let i = 0; i < 6; i++) { const q = (t - 4.2) / .5; g.fillStyle = '#cfeee6'; g.fillRect(Math.round(TUB37[0] + (i - 2.5) * 5 * q), Math.round(TUB37[1] - 12 - Math.sin(q * 3) * 9), 1, 1); } }
{ const k0 = drawKoi; drawKoi = function (n) { if (!PD53.ready) return k0(n); const [a, b, t] = mixAt(hour), on = act37() && K37.ready, e = e37(), c = on ? e.crack || 0 : 0;
    if (on && P51.dr) drain53(n, a, b, t); else if (c < 1) pond53(3, true, n, a, b, t); else if (c < 2) pond53(5 + 9 * (V37b.low || 0), false, n, a, b, t);
    else { pond53Lay(PD53.DRY, 0, a, b, t); if (c === 2) FISH37.forEach(([x, y], i) => { if ((e.fish || [])[i]) return; const j = Math.sin(anim * 9 + i * 2); g.fillStyle = 'rgba(4,8,10,.4)'; g.fillRect(x - 4, y + 1, 9, 1); k37Draw('koi37_' + i + (j > .2 ? 1 : 0), x, y - (j > .8 ? 2 : 0), a, b, t); }); }
    crkDraw37(-597, -2198, n); }; }
// ---- the split in the paving: a gap with a far side you can see, a lit near lip, slabs knocked up along it. Painted once ----------------
const CR53 = {x: 940, y: 2320, w: 810, h: 236, cv: null, i: 0, L: 0};
const CRC53 = [['#070508', '#1c100f', '#3a241a', '#5c3d29', '#83603f', '#d6ccaa', '#bdb291', 'rgba(52,40,34,.3)'], ['#04040a', '#0b0a16', '#161428', '#23213c', '#343356', '#4a5280', '#384068', 'rgba(4,4,14,.4)']];
function crack53(L) { if (!CR53.cv || L < CR53.L) { CR53.cv = [0, 1].map(() => { const c = document.createElement('canvas'); c.width = CR53.w; c.height = CR53.h; return c; }); CR53.i = 0; } CR53.L = L; const P = CRK37;
  for (; CR53.i < P.length - 1 && P[CR53.i][2] <= L; CR53.i++) { const p = P[CR53.i], q = P[CR53.i + 1], X = q[0] - p[0], Y = q[1] - p[1], steep = Math.abs(Y) > Math.abs(X) * 1.3, m = Math.max(1, Math.ceil(Math.max(Math.abs(X), Math.abs(Y)))), age = p[2] / P.L, far = p[0] < 957;
    CR53.cv.forEach((c, z) => { const x_ = c.getContext('2d'), C = CRC53[z], D = (x, y, k, w = 1, h = 1) => { x_.fillStyle = C[k]; x_.fillRect(Math.round(x - CR53.x), Math.round(y - CR53.y), w, h); }; if (far) return;
      for (let j = 0; j < m; j++) { const x = p[0] + X * j / m, y = p[1] + Y * j / m, wide = Math.max(0, 1 - (p[2] - 8) / 46) * 2.6, th = Math.max(2, Math.round((4.6 - age * 2) + wide + Math.sin(x * .11 + 1) * 1.7 + Math.sin(x * .043) * 1.1 + (p[3] - .5) * 2.2));
        if (steep) { const w = Math.max(2, th - 1), x0 = Math.round(x - w / 2); D(x0 - 1, y, 6); D(x0, y, 1); D(x0 + 1, y, 0, w - 1); D(x0 + w, y, 5); }
        else { const y0 = Math.round(y - th / 2); D(x, y0 - 1, 6); for (let k = 0; k < th; k++) D(x, y0 + k, k === 0 ? 4 : k === 1 ? (th > 3 ? 3 : 1) : k === 2 && th > 4 ? 2 : 0); D(x, y0 + th, (Math.round(x * .7) + (p[3] * 9 | 0)) % 4 ? 5 : 6); if (Math.round(x) % 3) D(x, y0 + th + 1, 7); } }
      if (p[3] > .66) { const s = p[3] > .83 ? 1 : -1, k = 6 + Math.round(p[3] * 7); for (let j = 2; j < k; j++) { const x = p[0] + j * (.7 + p[3] * .4), y = p[1] + s * j * .55 + s * 2; D(x, y, j < k * .6 ? 0 : 1); D(x, y + 1, j < k * .7 ? 5 : 7); } }
      if (!steep && p[3] < .2) { const x = p[0] + 2, y = p[1] + 5; D(x - 1, y + 2, 7, 7); D(x, y - 1, 5, 4); D(x - 1, y, 6, 5); D(x, y + 1, 3, 4); } }); } }              // a chip of paving thrown up beside it
crkDraw37 = function (ox, oy, n, y0 = -1e9, y1 = 1e9, x0 = -1e9) { const L = crkLen37(); if (L <= 0) return; if (L !== CR53.L) crack53(L); const sy = Math.max(0, y0 - CR53.y), ey = Math.min(CR53.h, y1 - CR53.y), sx = Math.max(0, x0 - CR53.x); if (ey <= sy || sx >= CR53.w) return;
  const D = z => g.drawImage(CR53.cv[z], sx, sy, CR53.w - sx, ey - sy, CR53.x + sx + ox, CR53.y + sy + oy, CR53.w - sx, ey - sy); g.globalAlpha = 1; if (n < .98) D(0); if (n > .02) { g.globalAlpha = Math.min(1, n * 1.1); D(1); g.globalAlpha = 1; } };
window.__pd53 = PD53;
