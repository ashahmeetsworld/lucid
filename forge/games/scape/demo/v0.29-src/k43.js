// =====================================================================================================================
// v0.29 · EP 16 "THE OLD ONE" (k43.js). M6, Kindlewick. Format break: dusk to dark, nothing is said.
//   Up the fells from the grey orchard, something as big as the hill lies still against the sky, half there: you can see the
//   grass through it. It remembers the sea. You sit (the Ranger sits too) from dusk to dark, and pictures pass over it: a tide,
//   something huge moving under green water, a far shore with lights, hands setting stones in a ring, grass bending behind
//   someone walking away fast. Its eye opens on the boy. At dark it turns its head down the hill, towards Kindlewick: the grey
//   isn't coming down the fells, it's coming up from under the square.
// Reuses k26: OLD26 (place), its INTERACT entry (act/label replaced), old26Draw (replaced), the S17().old26 flag (papermaker).
// Hand-off in: S17().e42.done. Hand-off out: S17().e43 = {done: 1} and S17().old26 = true.
// =====================================================================================================================
const E43 = () => { const s = S17(); if (!s.e43 || typeof s.e43 !== 'object') s.e43 = {}; return s.e43; };
const on43 = () => !!story.s17 && !!(S17().e42 && S17().e42.done) && !E43().done;
const done43 = () => !!(story.s17 && S17().e43 && S17().e43.done);
const dusk43 = () => hour >= 16.5 && hour <= 20.6;
// SIT43: the sit. t = seconds in, tau = head turned down (0..1), eye = open (0..1), look = pupil toward the boy (1) or the town (-1)
const SIT43 = {on: false, t: 0, T: 50, h0: 17, tau: 0, eye: 0, look: 0, bars: 0, pic: null, picA: 0, breath: 0};

// ---- art: a pixel buffer painter (ImageData), cached per night level / head turn ------------------------------------------------
const ART43 = (() => {
  const hx = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mixc = (p, q, t) => p.map((v, i) => Math.round(v + (q[i] - v) * t));
  const night = (c, n) => { const M = [1 - .5 * n, 1 - .42 * n, 1 - .2 * n]; return mixc(c.map((v, i) => v * M[i]), [150, 176, 214], .22 * n); };
  // ghost sea-glass ramp: rim, lit, mid, shade, deep
  const RAMP = ['#f2f7f2', '#cfdedd', '#a7bcc4', '#8197a9', '#62738c'].map(hx), OUTL = hx('#3a4660'), PALE = hx('#eef6ee'), LICH = hx('#b8cbb4');
  const BW = 340, BH = 150, OX = 172, OY = 124;   // body canvas: local (0,0) = OLD26 at canvas (OX,OY)
  const hash = (x, y) => { let h = (x * 374761393 + y * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const seg = (px, py, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy, t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l)); return [Math.hypot(px - ax - dx * t, py - ay - dy * t), t]; };
  const bodyTop = x => { const u = (x - 25) / 126; if (Math.abs(u) >= 1) return -1; const s = Math.sqrt(1 - u * u); return 104 * Math.pow(s, .85) * (1 + .05 * Math.sin(x * .045)) + (s > .3 ? 2.2 * Math.max(0, Math.sin(x * .33)) ** 4 : 0); };
  const bodyBot = x => { const u = (x - 25) / 126; return Math.abs(u) >= 1 ? -1 : 12 * Math.sqrt(1 - u * u); };
  // shape sample: returns v (0 top lit .. 1 bottom) or -1; part tags for detail
  function body(x, y) {
    const t = bodyTop(x); if (t > 0 && y >= -t && y <= bodyBot(x)) return {v: (y + t) / (t + bodyBot(x)), p: 'b', side: (x - 25) / 126};
    // the flipper, lying in the grass in front
    { const [d, s] = seg(x, y, -50, 2, -86, 13); if (d < 8 - s * 5) return {v: .25 + .6 * ((y - (2 + 11 * s)) / (16 - s * 10) + .5), p: 'f', side: -.6}; }
    // the tail, laid round the back end
    for (const [a, b, c, d_, r0, r1] of [[138, -14, 160, 2, 10, 7], [160, 2, 154, 16, 7, 4], [154, 16, 132, 20, 4, 2]]) { const [d, s] = seg(x, y, a, b, c, d_); const r = r0 + (r1 - r0) * s; if (d < r) return {v: .3 + .5 * ((d * Math.sign(y - (b + (d_ - b) * s)) / r) * .5 + .5), p: 't', side: .9}; }
    return null; }
  function head(x, y, tau) {  // neck + skull + snout, turned by tau (0 resting west, 1 down-left towards the town)
    const th = tau * .62, dir = [-Math.cos(th), Math.sin(th)], per = [dir[1], -dir[0]], hc = [-126 + tau * 8, -16 + tau * 20], fs = 1 - .22 * tau;
    { const [d, s] = seg(x, y, -78, -50, hc[0] + 8, hc[1] - 2); if (d < 19 - s * 5) return {v: (y - (-50 + (hc[1] + 48) * s) + (19 - s * 5)) / (2 * (19 - s * 5)), p: 'n', side: -.7}; }
    const qx = x - hc[0], qy = y - hc[1], a = (qx * dir[0] + qy * dir[1]) / fs, b = qx * per[0] + qy * per[1];
    const sk = (a / 21) ** 2 + (b / 17) ** 2, sn = ((a - 24) / 19) ** 2 + ((b - 2) / 11) ** 2;
    if (sk < 1 || sn < 1) return {v: Math.max(0, Math.min(1, (b + 17) / 32)), p: 'h', a, b, side: -.85};
    return null; }
  function paint(fn, w, h, ox, oy, n) {
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const cx = cv.getContext('2d'), im = cx.createImageData(w, h), D = im.data;
    const S = new Array(w * h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) S[j * w + i] = fn(i - ox, j - oy);
    const at = (i, j) => i >= 0 && j >= 0 && i < w && j < h ? S[j * w + i] : null;
    const put = (i, j, c, a) => { const k = (j * w + i) * 4; const q = night(c, n); D[k] = q[0]; D[k + 1] = q[1]; D[k + 2] = q[2]; D[k + 3] = a; };
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const s = S[j * w + i], lx = i - ox, ly = j - oy;
      if (!s) { // a soft fuzz just outside the top edge: it doesn't quite end
        const below = at(i, j + 1) || at(i, j + 2); if (below && below.v < .5 && (i + j) % 2 === 0 && hash(i, j) < .7) put(i, j, RAMP[1], 70); continue; }
      const up = at(i, j - 1); let v = s.v + (s.side || 0) * .12, c;
      if (!up && s.v < .6) { put(i, j, OUTL, 150); continue; }                                                  // the line against the land, top side only
      const lv = Math.max(0, Math.min(4.999, v * 5)), bi = lv | 0, fr = lv - bi;
      c = RAMP[Math.min(4, bi + (fr > .5 && ((i + j) % 2) ? 1 : 0))];
      if (!up || (j > 0 && !at(i, j - 2))) c = RAMP[0];
      if (s.p === 'b' || s.p === 'n') {
        if (((ly + 3 * Math.sin(lx * .07)) | 0) % 11 === 0 && s.v > .15 && s.v < .8) c = mixc(c, PALE, .45);            // light lines, as if through water
        if (hash(i >> 1, j >> 1) < .045 && s.v < .55) c = (hash(i, j) < .5 ? PALE : LICH);                               // barnacle and lichen
        if (s.p === 'b' && Math.abs(((lx + 200) % 36) - 18) < 1 && s.v > .1 && s.v < .7) c = mixc(c, RAMP[3], .35); }    // old plates, very faint
      if (s.p === 'h' && s.b > 3.5 && s.b < 5.2 && s.a > 8 && s.a < 40) c = RAMP[4];                                     // the long mouth
      if (s.p === 'h' && Math.hypot(s.a - 38, s.b + 1) < 1.6) c = RAMP[4];                                               // nostril
      let a = 235; if (s.v > .62) a = Math.round(235 * (1 - (s.v - .62) / .38 * .82));                                  // the bottom goes into the grass
      if (s.p === 'f' || s.p === 't') a = Math.min(a, 190);
      if (s.v > .8 && (i + j) % 2) a = Math.round(a * .5);
      put(i, j, c, a); }
    cx.putImageData(im, 0, 0); return cv; }
  const lvl = n => Math.max(0, Math.min(7, Math.round(n * 7)));
  const bodyC = {}, headC = {};
  return {BW, BH, OX, OY, head,
    body: n => bodyC[lvl(n)] || (bodyC[lvl(n)] = paint(body, BW, BH, OX, OY, lvl(n) / 7)),
    headCv: (tau, n) => { const k = Math.round(tau * 12) + ':' + lvl(n); return headC[k] || (headC[k] = paint((x, y) => head(x, y, Math.round(tau * 12) / 12), 150, 120, 172, 80, lvl(n) / 7)); },
    eyeAt: tau => { const th = tau * .62, dir = [-Math.cos(th), Math.sin(th)], per = [dir[1], -dir[0]], hc = [-126 + tau * 8, -16 + tau * 20], fs = 1 - .22 * tau, a = 4 * fs, b = -7;
      return [hc[0] + dir[0] * a + per[0] * b, hc[1] + dir[1] * a + per[1] * b]; }};
})();

// presence: hardly there by day, most there at dusk, a pale glow after dark
function pres43() { const n = chNight(); let p = hour < 15 || hour > 21.5 ? .42 : hour < 17.5 ? .42 + (hour - 15) / 2.5 * .48 : .9;
  if (n > .7 && !SIT43.on) p = .62; if (SIT43.on) p = .94; return p * (.9 + .1 * Math.sin(anim * .35)); }
// ---- the old one, redrawn: enormous, still, half there --------------------------------------------------------------------------
old26Draw = function () {
  const n = chNight(), P = pres43(), X = Math.round(OLD26.x) - ART43.OX, Y = Math.round(OLD26.y) - ART43.OY, B = ART43.body(n), Hc = ART43.headCv(SIT43.tau, n), t = anim;
  g.fillStyle = `rgba(20,14,40,${(.16 * P).toFixed(3)})`; for (let i = -150; i <= 160; i += 2) { const w = Math.sqrt(Math.max(0, 1 - ((i - 10) / 152) ** 2)) * 14; g.fillRect(OLD26.x + i, OLD26.y + 6 - w * .5, 2, w); }
  const strip = (cv, x0, y0, w, h) => { for (let r = 0; r < h; r += 2) { const wy = y0 + r, off = Math.round(Math.sin(wy * .13 + t * .9) * .8);
      g.globalAlpha = Math.max(0, Math.min(1, P * (.84 + .16 * Math.sin(wy * .21 - t * 1.1)))); g.drawImage(cv, 0, r, w, 2, x0 + off, wy, w, 2); } g.globalAlpha = 1; };
  strip(B, X, Y, ART43.BW, ART43.BH); strip(Hc, Math.round(OLD26.x) - 172, Math.round(OLD26.y) - 80, 150, 120);
  if (n > .3) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .1 * n * P; g.drawImage(B, X, Y); g.restore(); }
  // the eye: shut, a long lid line; open, a dark sea-green eye with a pale ring that knows you
  const [ex0, ey0] = ART43.eyeAt(SIT43.tau), ex = Math.round(OLD26.x + ex0), ey = Math.round(OLD26.y + ey0), e = SIT43.eye;
  g.globalAlpha = Math.min(1, P + .1);
  if (e < .08) { g.fillStyle = '#3a4660'; g.fillRect(ex - 4, ey, 9, 1); g.fillRect(ex - 5, ey - 1, 1, 1); g.fillRect(ex + 5, ey - 1, 1, 1); }
  else { const o = Math.max(1, Math.round(e * 3));
    for (let i = -5; i <= 5; i++) { const h = Math.round(Math.sqrt(Math.max(0, 1 - (i / 5.6) ** 2)) * o); if (h <= 0) continue;
      g.fillStyle = '#2a3348'; g.fillRect(ex + i, ey - h - 1, 1, h * 2 + 2); g.fillStyle = Math.abs(i) > 3 ? '#9cc8be' : '#3e6e6c'; g.fillRect(ex + i, ey - h, 1, h * 2); }
    const px = ex + Math.round(SIT43.look * 1.4) - (SIT43.look < 0 ? 1 : 0), py = ey + (SIT43.look ? 1 : 0) - (o > 1 ? 1 : 0);
    g.fillStyle = '#0e1a1e'; g.fillRect(px - 1, py - 1 + (o === 1 ? 1 : 0), 2, o > 1 ? 2 : 1); if (o > 1) { g.fillStyle = '#f4fbf4'; g.fillRect(px - 2, py - 1, 1, 1); }
    g.fillStyle = '#3a4660'; g.fillRect(ex - 4, ey - o - 1, 9, 1); }
  g.globalAlpha = 1;
  if (e > .08) glow(ex, ey, 12, 'rgba(160,220,206,A)', .18 * e * (.4 + n));
  // motes lift off its back and are gone
  for (let i = 0; i < 26; i++) { const lx = -96 + ((i * 97) % 236), per = 5 + (i % 4), k = ((t / per + i * .37) % 1), top = OLD26.y - (Math.max(0, (() => { const u = (lx - 25) / 126; return Math.abs(u) < 1 ? 104 * Math.pow(Math.sqrt(1 - u * u), .85) : 0; })()));
    const a = Math.sin(k * Math.PI) * .7 * P; if (a < .05) continue; g.fillStyle = `rgba(232,244,238,${a.toFixed(3)})`; g.fillRect(Math.round(OLD26.x + lx + Math.sin(t * .6 + i) * 3), Math.round(top - 4 - k * 34), 1, 1); }
  // anyone behind it shows through
  if (hero.y < OLD26.y + 8 && hero.y > OLD26.y - 120 && hero.x > OLD26.x - 170 && hero.x < OLD26.x + 170) { g.globalAlpha = .5; blitHero(hero.x, hero.y); g.globalAlpha = 1; }
  if (SIT43.breath > 0) glow(hero.x, hero.y - 14, 26, 'rgba(190,230,220,A)', .3 * SIT43.breath);
};

// ---- the pictures: soft painted vignettes in the dark over it (no words) --------------------------------------------------------
const PIC43 = (() => {
  const VW = 150, VH = 84, cv = document.createElement('canvas'); cv.width = VW; cv.height = VH; const c = cv.getContext('2d');
  const mask = document.createElement('canvas'); mask.width = VW; mask.height = VH; { const m = mask.getContext('2d'), BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    for (let y = 0; y < VH; y++) for (let x = 0; x < VW; x++) { const dx = Math.max(0, Math.abs(x + .5 - VW / 2) - (VW / 2 - 16)) / 16, dy = Math.max(0, Math.abs(y + .5 - VH / 2) - (VH / 2 - 14)) / 14, d = Math.hypot(dx, dy);
      if (1 - d > BY[(y % 4) * 4 + (x % 4)] / 16) { m.fillStyle = '#fff'; m.fillRect(x, y, 1, 1); } } }
  const R = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const hash = i => { const s = Math.sin(i * 127.1) * 43758.5; return s - Math.floor(s); };
  const bands = (y0, y1, cols) => { const n = cols.length; for (let y = y0; y < y1; y++) { const k = (y - y0) / (y1 - y0) * (n - 1), i = Math.min(n - 2, k | 0), f = k - i; R(0, y, VW, 1, (f > .5 && y % 2) || f > .8 ? cols[i + 1] : cols[i]); } };
  const P = {
    tide(t) { bands(0, 40, ['#5a4e78', '#8a6a8c', '#c88a8a', '#eab08a']); R(64, 30, 22, 10, '#f6d8a0'); R(60, 33, 30, 7, '#f6d8a0'); R(66, 28, 18, 2, '#f6d8a0');   // a low sun
      bands(40, 62, ['#6a6a8a', '#4e5a7a', '#3e4a6a']); for (let y = 41; y < 62; y += 3) { const w = 4 + (y - 40) * .7; R(75 - w / 2 + Math.sin(t * 2 + y) * 2, y, w, 1, '#f0c890'); }
      for (let y = 44; y < 62; y += 5) for (let x = (y * 7) % 13; x < VW; x += 22) R(x + ((t * 6 + y) % 22), y, 6, 1, '#7a84a4');
      bands(62, VH, ['#c8a87e', '#b8946c']); const reach = 62 + 8 + Math.sin(t * .9) * 7;                                  // the tide comes in and goes out
      c.fillStyle = '#5a6a8a'; for (let x = 0; x < VW; x++) { const yy = reach + Math.sin(x * .09 + t * .9) * 2.5; R(x, 62, 1, yy - 62, '#56648a'); R(x, yy, 1, 1, '#f4f0e4'); if (x % 3 === 0) R(x, yy - 2, 1, 1, '#c8d4e0'); } },
    under(t) { bands(0, VH, ['#6ab4a8', '#3e8a8c', '#2a6274', '#1e4058']); for (let i = 0; i < 6; i++) { const x0 = 10 + i * 26 + Math.sin(t * .5 + i) * 6; c.globalAlpha = .18; c.fillStyle = '#d8f4e0'; c.beginPath(); c.moveTo(x0, 0); c.lineTo(x0 + 8, 0); c.lineTo(x0 - 10, VH); c.lineTo(x0 - 18, VH); c.fill(); c.globalAlpha = 1; }
      for (let x = 0; x < VW; x += 2) R(x, 2 + Math.sin(x * .2 + t * 1.5) * 1.5, 2, 1, '#c8f0e0');
      const sx = -60 + ((t * 9) % 240), sy = 48;                                                                                // something huge, passing, slow
      c.fillStyle = '#163448'; for (let x = 0; x < 90; x++) { const h = Math.sqrt(Math.max(0, 1 - ((x - 45) / 45) ** 2)) * 13; c.fillRect(Math.round(sx + x), Math.round(sy - h), 1, Math.round(h * 1.6)); }
      R(sx + 86, sy - 3, 14, 5, '#163448'); R(sx - 14, sy - 8, 16, 3, '#163448'); R(sx - 20, sy - 11, 8, 3, '#163448'); R(sx - 20, sy - 3, 8, 3, '#163448'); R(sx + 40, sy + 8, 18, 3, '#1a3c50');
      for (let i = 0; i < 9; i++) { const fx = (hash(i) * VW + t * (8 + i)) % VW, fy = 14 + hash(i + 9) * 30 + Math.sin(t + i) * 2; R(fx, fy, 2, 1, '#e8f4d8'); }
      for (let i = 0; i < 7; i++) { const k = (t * .3 + hash(i + 3)) % 1; R(20 + hash(i + 5) * 110, VH - k * VH, 1, 1, '#a8e0d0'); } },
    shore(t) { bands(0, 46, ['#0e1428', '#1a2240', '#2a2e50']); for (let i = 0; i < 40; i++) { if (Math.sin(t * 2 + i * 3) > .6 && i % 3) continue; R(hash(i) * VW, hash(i + 40) * 36, 1, 1, i % 5 ? '#c8ccf0' : '#fff6d8'); }
      R(0, 40, VW, 6, '#141a2e'); for (let x = 0; x < VW; x += 1) R(x, 38 + Math.round(Math.sin(x * .05) * 2 + Math.sin(x * .17) * 1), 1, 3, '#141a2e');   // the far shore, low
      for (let i = 0; i < 14; i++) { const lx = 18 + i * 8.6 + hash(i) * 4, on = Math.sin(t * 1.3 + i * 2.1) > -.85; if (!on) continue; R(lx, 41, 1, 1, '#ffd890'); c.globalAlpha = .35; R(lx, 47 + (i % 3) * 2, 1, 6 + hash(i + 2) * 6, '#e8b870'); c.globalAlpha = 1; }
      bands(46, VH, ['#1e2644', '#141c34', '#0c1226']); for (let y = 48; y < VH; y += 4) for (let x = (y * 5) % 17; x < VW; x += 19) R(x + Math.sin(t + y) * 2, y, 5, 1, '#2e3a5e');
      const bx = 20 + ((t * 4) % 110); R(bx, 58, 1, 1, '#ffe0a0'); c.globalAlpha = .4; R(bx, 60, 1, 5, '#e0b070'); c.globalAlpha = 1; },
    hands(t) { bands(0, VH, ['#4a5a3a', '#5e6e42', '#6e7e4a']); for (let i = 0; i < 160; i++) { const x = hash(i) * VW, y = hash(i + 7) * VH; R(x, y, 1, 3, hash(i + 3) > .5 ? '#86965a' : '#3e4e30'); }
      const ring = []; for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2 + .3; ring.push([75 + Math.cos(a) * 54, 46 + Math.sin(a) * 20]); }
      ring.sort((p, q) => p[1] - q[1]); for (const [x, y] of ring) { R(x - 4, y - 9, 8, 10, '#8a8a84'); R(x - 4, y - 9, 8, 2, '#b4b4ac'); R(x + 2, y - 7, 2, 8, '#6a6a66'); R(x - 5, y, 10, 1, '#2e3626'); }
      const k = Math.min(1, t / 3.2), sx = 75, sy = 70 - 4 + (1 - k) * -10;                                            // the last stone, set in its place by two hands
      R(sx - 6, sy - 14, 12, 14, '#9a9890'); R(sx - 6, sy - 14, 12, 2, '#c0beb4'); R(sx + 3, sy - 12, 3, 12, '#74726c'); if (k >= 1) R(sx - 7, sy, 14, 1, '#2e3626');
      const lift = (1 - k) * 10 + (k >= 1 ? Math.min(6, (t - 3.2) * 4) : 0);
      for (const [hxs, d] of [[sx - 11, -1], [sx + 7, 1]]) { const hy = sy - 12 - (k >= 1 ? lift : 0);
        for (let yy = 0; yy < hy - 7; yy++) { const ox = Math.round((hy - 7 - yy) * .35 * d); R(hxs - 1 + ox, yy, 7, 1, yy > hy - 10 ? '#5a3e30' : (yy % 5 ? '#7a5a44' : '#6a4a38')); }   // arms reaching in from above
        R(hxs, hy - 7, 5, 9, '#d8a882'); R(hxs + (d < 0 ? 0 : 4), hy - 6, 1, 7, '#b88466'); R(hxs, hy + 2, 5, 1, '#b88466'); R(hxs + 1, hy - 7, 3, 1, '#ecc49e'); } },
    grass(t) { bands(0, VH, ['#6a7a4a', '#7e8e52', '#8a9a5a']); const k = t / 4.6, px = 75 + Math.sin(t * .8) * 6, head = VH + 6 - k * (VH + 40);    // a path bending away, fast, then springing back
      for (let i = 0; i < 520; i++) { const x = (hash(i) * (VW + 10)) - 5, y = hash(i + 11) * (VH + 8), dist = Math.abs(x - (px + (y - VH / 2) * .12)), on = y > head - 4;
        const since = on ? (y - head) / 40 : 0, bend = dist < 10 && on ? Math.max(0, 1 - since) * (10 - dist) / 10 : 0, sway = Math.sin(t * 2 + i) * .6;
        const dx = (x < px ? -1 : 1) * bend * 5 + sway; const col = hash(i + 4) > .55 ? '#b4c27a' : hash(i + 4) > .25 ? '#94a462' : '#5e6e3e';
        c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y - 7 + bend * 3), 1, 3); c.fillRect(Math.round(x + dx * .5), Math.round(y - 10 + bend * 4), 1, 3); c.fillRect(Math.round(x + dx), Math.round(y - 12 + bend * 5), 1, 2); }
      if (head > -10) for (let j = 0; j < 4; j++) R(px - 3 + j * 2 + Math.sin(t * 9 + j) , head - 3 - j, 1, 1, '#e8f0c8'); },
    town(t) { bands(0, VH, ['#0c1020', '#121a2c', '#18223a']); for (let x = 0; x < VW; x++) R(x, 12 + Math.round(Math.sin(x * .04) * 4 + Math.sin(x * .13)), 1, 3, '#1e2a40');   // the dark fells, and below, the town
      const cx = 75, cy = 52; c.fillStyle = '#20283e'; for (let y = -18; y <= 18; y++) { const w = 46 * Math.sqrt(1 - (y / 19) ** 2); c.fillRect(Math.round(cx - w), cy + y, Math.round(w * 2), 1); }
      for (let i = 0; i < 70; i++) { const a = hash(i) * Math.PI * 2, r = .32 + hash(i + 70) * .66, x = cx + Math.cos(a) * r * 44, y = cy + Math.sin(a) * r * 17; if (Math.sin(t * 1.7 + i) < -.9) continue; R(x, y, 1, 1, hash(i + 3) > .3 ? '#ffd27e' : '#ffefc0'); }
      const fade = Math.min(1, t / 4); for (let i = 0; i < 8; i++) { if (hash(i + 99) < fade) continue; R(cx - 6 + hash(i) * 12, cy - 3 + hash(i + 5) * 6, 1, 1, '#ffd27e'); }   // the square's lights, going out
      for (let i = 0; i < 16; i++) { const k = ((t * .22 + hash(i + 20)) % 1), x = cx - 5 + hash(i + 30) * 10 + Math.sin(t + i) * (2 + k * 6), y = cy + 2 - k * 40;     // grey, coming up out of the middle of it
        c.globalAlpha = Math.sin(k * Math.PI) * .7 * Math.min(1, t / 1.5); R(x, y, 2 + (k > .5 ? 1 : 0), 2, '#9a9a94'); } c.globalAlpha = 1; }};
  // r2 · the pictures rise in the water by its head: a soft, wavering edge, kept to the pond, rippled a pixel row by row (no window)
  const out = document.createElement('canvas'); out.width = VW; out.height = VH; const o = out.getContext('2d'), sm = mask.getContext('2d'), WAT = {k: '', a: null};
  const wat = (wx, wy) => { const k = wx + ',' + wy; if (WAT.k === k) return WAT.a; const A = new Float32Array(VW * VH);
    for (let y = 0; y < VH; y++) for (let x = 0; x < VW; x++) { let n = 0; for (const [dx, dy] of [[0, 0], [-5, 0], [5, 0], [0, -5], [0, 5], [-4, -4], [4, 4], [4, -4], [-4, 4]]) n += (typeof bits21 === 'function' && (bits21(wx + x + dx, wy + y + dy) & 1)) ? 1 : 0; A[y * VW + x] = n / 9; }
    WAT.k = k; WAT.a = A; return A; };
  function draw(name, t, a) { if (!name || a <= 0) return; c.clearRect(0, 0, VW, VH); P[name](t);
    const wx = Math.round(OLD26.x - 149 - VW / 2), wy = Math.round(OLD26.y - 84 - VH / 2), A = wat(wx, wy), id = sm.createImageData(VW, VH), d = id.data, T = performance.now() / 1000;
    for (let y = 0; y < VH; y++) for (let x = 0; x < VW; x++) { const u = (x + .5 - VW / 2) / 54, v = (y + .5 - VH / 2) / 33, r = Math.hypot(u, v), an = Math.atan2(v, u);
      const edge = 1 + .1 * Math.sin(3 * an + T * .7) + .07 * Math.sin(5 * an - T * .5 + 1) + .05 * Math.sin(9 * an + T * .9 + 2), k = Math.max(0, Math.min(1, (edge - r) / .38));
      const al = Math.round(k * k * (3 - 2 * k) * A[y * VW + x] * 6) / 6; d[(y * VW + x) * 4 + 3] = al * 255; }
    sm.putImageData(id, 0, 0); c.globalCompositeOperation = 'destination-in'; c.drawImage(mask, 0, 0); c.globalCompositeOperation = 'source-over';
    o.clearRect(0, 0, VW, VH); for (let y = 0; y < VH; y++) o.drawImage(cv, 0, y, VW, 1, Math.round(Math.sin(y * .45 + T * 2.2) * .9), y, VW, 1);
    const k = Math.max(0, Math.min(1, a)), rise = Math.round((1 - k) * 7);
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = k * .82; g.drawImage(out, Math.round(wx - cam.x), Math.round(wy - cam.y) + rise);
    g.globalAlpha = k * .18; g.fillStyle = '#c8e4f0'; for (let y = 6; y < VH - 6; y += 7) { const xx = Math.round(wx - cam.x + VW / 2 - 30 + Math.sin(T * .8 + y) * 14); if (A[y * VW + VW / 2 | 0] > .9) g.fillRect(xx, Math.round(wy - cam.y) + rise + y, 12 + (y % 3) * 6, 1); }
    g.globalAlpha = 1; }
  return {draw, VW, VH, P};
})();
// timeline (seconds): [name, from, to]; each fades 1.4 s in and out
const TL43 = [['tide', 3.5, 10.5], ['under', 11.5, 18.5], ['shore', 21.5, 28.5], ['hands', 29.5, 35.2], ['grass', 34.8, 40], ['town', 43.2, 48.6]];
function tick43(T) { const s = SIT43, rg = party.find(q => q.id === 'ranger'); s.t = T;
  hour = Math.min(21.4, s.h0 + (21.4 - s.h0) * Math.max(0, Math.min(1, (T - 1) / 39)));
  s.bars = T < 2 ? T / 2 : T > 48.6 ? Math.max(0, (50 - T) / 1.4) : 1;
  s.eye = T < 18.5 ? 0 : T < 21 ? (T - 18.5) / 2.5 : T < 40 ? 1 - Math.max(0, Math.sin((T - 26) * 2.4)) * (T > 26 && T < 27.3 ? 1 : 0) : 1;   // one slow blink
  s.look = T < 18.5 ? 0 : T < 40.5 ? 1 : T < 41.2 ? 0 : -1;
  s.breath = T > 20 && T < 24 ? Math.sin((T - 20) / 4 * Math.PI) : 0;
  s.tau = T < 41 ? 0 : Math.min(1, (T - 41) / 3) ** .8 * (1 - 0) ;
  hero.x = OLD26.x - 6; hero.y = OLD26.y + 56; hero.dir = 1; hero.z = -4; hero.moving = false;
  if (rg) { rg.x = OLD26.x - 40; rg.y = OLD26.y + 60; rg.dir = 1; rg.moving = false; } }
function sit43() { const s = SIT43; s.on = true; s.t = 0; s.h0 = hour; talkClose && talkClose(); sayEl && sayEl.classList.remove('on'); document.body.classList.add('sit43');
  runCut([{at: 0, dur: s.T, during: k => tick43(k * s.T)},
    {at: s.T + .05, fn: () => { tick43(s.T); s.on = false; s.bars = 0; hero.z = 0; hour = 21.4; document.body.classList.remove('sit43');
      const e = E43(); e.done = 1; e.at = Date.now(); S17().old26 = true; saveGame('e43'); questSync(); }}]); }
// the sit's frame: thin bars, the HUD gone, and the pictures
{ const so = storyOverlay; storyOverlay = function () { so(); const s = SIT43; if (!s.on && s.bars <= 0) return;
    if (s.on) for (const [nm, a, b] of TL43) { if (s.t < a || s.t > b) continue; const k = Math.min(1, (s.t - a) / 1.4, (b - s.t) / 1.4); PIC43.draw(nm, s.t - a, k); }
    if (s.bars > 0) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#05040a'; const h = Math.round(s.bars * 12); g.fillRect(0, 0, W, h); g.fillRect(0, H - h, W, h); } }; }
{ const st = document.createElement('style'); st.textContent = 'body.sit43 #clockbox,body.sit43 #quest,body.sit43 #dials,body.sit43 #pad,body.sit43 #bub,body.sit43 #hint,body.sit43 #tip,body.sit43 #fsbtn,body.sit43 #helpbtn,body.sit43 #coins,body.sit43 #kc,body.sit43 #abtn,body.sit43 #pbtn{visibility:hidden!important}';
  document.head.appendChild(st); }
// camera: during the sit, it frames the whole of it and the sky over it
{ const ct = camT; camT = function () { if (SIT43.on && scene === 'wild') return [Math.round(OLD26.x - 4 - W / 2), Math.max(0, Math.round(OLD26.y + 64 - H + 8))]; return ct(); }; }

// ---- the act at its feet: replace k26's sit (k26 cut had words) ------------------------------------------------------------------
{ const ie = INTERACT.wild.find(q => q.x === OLD26.x && q.y === OLD26.y + 26);
  if (ie) { ie.y = OLD26.y + 30; ie.r = 36; ie.badge = [OLD26.x - 6, OLD26.y - 118];
    ie.label = () => on43() && dusk43() ? 'to sit' : 'to look';
    ie.act = function () { const s = S17();
      if (on43() && dusk43()) return sit43();
      if (done43() || s.old26) return say2([['boy', ["Its head's still turned down the hill. Towards the town.", "You can see the grass through it. It hasn't moved since.", 'The eye stays shut. One slow breath, then nothing for a long time.'][(OLD26.l = (OLD26.l || 0) + 1) % 3]]]);
      if (on43()) return say2([['boy', hour < 16.5 ? "Something as big as the hill it's lying on. You can see the grass through it." : "It's hardly there in the dark. Like breath on a window."], ['boy', hour < 16.5 ? "It isn't asleep. It's waiting for the light to go." : "Come back when the light's going."]]);
      return say2([['boy', "Something as big as the hill it's lying on. You can see the grass through it."], ['boy', "It doesn't look at you."]]); }; } }
// sit pose: he and the Ranger are down in the long grass
function tuft43(x, y) { const n = chNight(), dk = h => n > .2 ? nDim25(h, n) : h; for (let i = -7; i <= 7; i++) { const h = 6 + ((i * 7 + 3) % 4) - Math.abs(i) * .25; g.fillStyle = dk(i % 3 ? '#7e9a4c' : '#a0b860'); g.fillRect(x + i, Math.round(y - h), 1, Math.round(h)); }
  g.fillStyle = dk('#5e7a3a'); g.fillRect(x - 7, y - 2, 15, 2); }
// collision: the whole of where it lies (half there, but you can't walk into it); a gap is left round its tail end
{ const wb = wlBlock; wlBlock = function (x, y) { if (scene === 'wild') { const dx = x - OLD26.x - 18, dy = y - OLD26.y + 2;
      if ((dx / 142) ** 2 + (dy / 24) ** 2 < 1) return true;
      if (Math.hypot(x - OLD26.x + 68, y - OLD26.y - 8) < 18) return true; }   // the flipper in the grass
    return wb(x, y); }; }
{ const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (scene !== 'wild' || !SIT43.on) return; const rg = party.find(q => q.id === 'ranger');
    items_.push({x: hero.x, y: hero.y + .5, hw: 8, hh: 8, d: () => tuft43(Math.round(hero.x), Math.round(hero.y) + 2)}); if (rg) items_.push({x: rg.x, y: rg.y + .5, hw: 8, hh: 8, d: () => tuft43(Math.round(rg.x), Math.round(rg.y) + 2)}); }; }
{ const sa = story13After; story13After = function (dt) { sa(dt); if (SIT43.on) tick43(SIT43.t); }; }
{ const qt0 = questText; questText = function () { if (!story.s17) return qt0(); const s = S17();
    if (done43()) { if (s.e44 && s.e44.done) return qt0(); return 'Under the square. That\'s where it looked.'; }
    if (on43()) return dusk43() || hour < 16.5 ? 'Up the fells, to the thing against the sky. Sit with it at dusk.' : 'Up the fells, to the thing against the sky. Come back at dusk.';
    return qt0(); }; }
window.__k43 = {ev: s => eval(s)};
