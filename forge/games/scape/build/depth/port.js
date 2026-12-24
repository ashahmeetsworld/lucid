// ==== v0.53 · DEPTH: THE PORT'S WATER (port.js) ====
// Repaints the port's ground canvas (GCV47 and its night copy) once, just after ground47Build has laid it: the quay walls and steps carry on
// down under the water, the bed falls away from pale shelf to deep blue, everything standing in it throws a shadow to the lower right, and the
// bay's stripes give way to a few calm wavelets. The floor's cobbles are quietened a little. The plan you walk on is not touched.
const PT53 = {
  W: [['#0a1626', '#0f2238', '#15304c', '#1b3d5c', '#235070', '#2f6880', '#57909e', '#a8d0d0'], ['#060c18', '#0a1322', '#0f1b32', '#14253f', '#1a304c', '#213e58', '#3a5e76', '#6c8c9e']],
  S: [['#182c42', '#264058', '#36566c', '#4c7080'], ['#0b1626', '#112135', '#182d44', '#223b51']],
  R: [['#33262c', '#5c3430'], ['#17131f', '#3a1a20']], built: null};
function water53(day, night) {
  const {x0, y0, w, h, qy} = G47, N = w * h, get = c => c.getContext('2d').getImageData(0, 0, w, h), I = [get(day), get(night)], D = I[0].data;
  const W = PT53.W.map(p => p.map(rgb47)), S = PT53.S.map(p => p.map(rgb47)), R = PT53.R.map(p => p.map(rgb47)), key = new Set(WAT47.map(c => c[0] << 16 | c[1] << 8 | c[2]));
  const at = i => D[i * 4 + 3] ? D[i * 4] << 16 | D[i * 4 + 1] << 8 | D[i * 4 + 2] : -1, wat = new Uint8Array(N); for (let i = 0; i < N; i++) wat[i] = key.has(at(i)) ? 1 : 0;
  const vn = (x, y, s, k) => { const u = x / s, v = y / s, a = Math.floor(u), b = Math.floor(v), f = t => t * t * (3 - 2 * t), p = f(u - a), q = f(v - b), H = (i, j) => hx47(a + i, b + j, k); return (H(0, 0) * (1 - p) + H(1, 0) * p) * (1 - q) + (H(0, 1) * (1 - p) + H(1, 1) * p) * q; };
  const src0 = new Int32Array(N); for (let i = 0; i < N; i++) src0[i] = at(i);
  // how far each water pixel is from any wall (dist), and how far below the foot of a wall face (under)
  const dist = new Uint8Array(N).fill(200), under = new Uint8Array(N).fill(200);
  const near = (i, o, c) => { dist[i] = Math.min(dist[i], dist[i + o] + c); };
  for (let i = 0; i < N; i++) if (!wat[i]) dist[i] = at(i) < 0 ? 200 : 0;
  for (let y = 1; y < h; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (!wat[i]) continue; near(i, -1, 1); near(i, -w, 1); under[i] = wat[i - w] ? Math.min(200, under[i - w] + 1) : at(i - w) < 0 ? 200 : 0; }
  for (let y = h - 2; y >= 0; y--) for (let x = w - 2; x > 0; x--) { const i = y * w + x; if (wat[i]) { near(i, 1, 1); near(i, w, 1); } }
  // ---- what throws a shadow on it: decks and hulls slid down and to the right, their edges broken by the water
  const J = P47.jetty, Q = PIER47, F = P47.ferry, sx = SX47(), box = (x, y, a, b, c, d) => x >= a && x < c && y >= b && y < d;
  const boats = BOAT47.map(([n, x, y]) => [x, y, (ART47[n] ? ART47[n].w : 30) / 2]);
  const shade = (X, y) => { const x = X + Math.round(Math.sin(y * .9) * 1.2 + Math.sin(y * .37) * 1.3);
    if (box(x, y, J.x0 - 2, qy, J.x1 + 9, J.y1 + 12) || box(x, y, Q.x0 + 2, Q.y0, Q.x1 + 9, Q.y1 + 15)) return true;
    if (box(x, y, 5098, 3672, 5204, 3722)) return true;                                                                                       // the stilt house
    { const u = (x - sx - 96) / 112; if (Math.abs(u) < 1 && y > F.y0 + 10 && y < F.y1 + 36 - 24 * Math.max(0, u) ** 2 - 30 * Math.max(0, -u) ** 3) return true; }
    for (const [mx, top, s] of [[sx + 92, 66, 26], [sx + 160, 58, 22]]) { const v = (y - F.y1 - 8) / top; if (v > 0 && v < 1 && Math.abs(x - mx - v * 34) < s * (v < .75 ? .55 + v * .5 : (1 - v) * 3.6)) return true; }   // and its sails
    for (const [bx, by, r] of boats) if (((x - bx - 2) / (r + 1)) ** 2 + ((y - by) / 4.6) ** 2 < 1) return true;
    return false; };
  // a wall's own shadow falls the same way, so it starts as a slant at the wall's top corner and leans past its bottom one
  const lee = (px, py) => { const n = 10 + Math.round(Math.sin(py * .33) * 1.5 + Math.sin(py * .11) * 1.5); for (let k = 1; k <= n; k++) { const X = px - k, Y = py - Math.round(k * .75); if (X < 6 || Y < 0) return false; const i = Y * w + X; if (!wat[i] && src0[i] >= 0) return true; } return false; };
  // the ends of a wall under water step in, course by course
  const ends = (i, u) => { for (let j = 1; j < 7; j++) if ((wat[i + j] && under[i + j] > u + 4) || (wat[i - j] && under[i - j] > u + 4)) return j; return 7; };
  const canal = x => CAN47.find(([a, b]) => x >= a && x <= b), step = x => STEP47.find(([a, b]) => x >= a && x <= b);
  const set = (i, t, stone) => { for (let k = 0; k < 2; k++) { const c = (stone || W)[k][t], E = I[k].data; E[i * 4] = c[0]; E[i * 4 + 1] = c[1]; E[i * 4 + 2] = c[2]; } };
  // the hull and the pier's posts, laid upside down on the water in broken strokes: 0 the hull, 1 a post
  const posts = []; for (let x = Q.x0 + 2; x < Q.x1; x += 22) posts.push([x, Q.y1 + 12]); for (let y = qy + 40; y < J.y1 + 2; y += 22) posts.push([J.x0 - 1, y + 10], [J.x1 + 1, y + 10]);
  const mirror = (x, y) => { const X = x + Math.round(Math.sin(y * 1.1) * 1.4);
    for (const [ax, ay] of posts) if (Math.abs(X - ax) < 3 && y >= ay + 1 && y < ay + 9 && (y - ay) % 3) return 1;
    const l = x - sx; if (l < 10 || l > 176) return -1; const v = y - (F.y1 + 24 - Math.max(0, l - 140) * .55); return v > 0 && v < 15 - Math.abs(l - 90) * .06 && y % 3 && hx47((x + y * 5) / 11 | 0, y, 82) > .12 + v * .045 ? 0 : -1; };
  // a wavelet: a shallow crescent, pale on its back and dark below, one to a cell and most cells empty
  const wave = (x, y) => { const cy = Math.floor(y / 11), ox = (cy & 1) * 17, cx = Math.floor((x + ox) / 34); if (hx47(cx, cy, 71) > .4 * vn(x, y, 70, 72) + .22) return 0;
    const L = 7 + (hx47(cx, cy, 73) * 9 | 0), u = x + ox - cx * 34 - 3 - (hx47(cx, cy, 74) * 14 | 0), v = y - cy * 11 - 3 - (hx47(cx, cy, 75) * 4 | 0); if (u < 0 || u >= L) return 0;
    const dip = u < 2 || u >= L - 2 ? 0 : 1; return v === dip ? 1 : v === dip + 1 && dip ? -1 : 0; };
  for (let py = 0; py < h; py++) for (let px = 0; px < w; px++) { const i = py * w + px; if (!wat[i]) continue; const x = x0 + px, y = y0 + py, d = dist[i], u = under[i], cn = y < qy + 15 + vn(x, y, 6, 83) * 22 && canal(x);
    // the open bay takes over again in ragged patches towards the south
    if (y > 3896 && (y - 3896) / 84 > vn(x, y, 14, 76) * .8 + .15) continue;
    const dep = d + (vn(x, y, 26, 77) - .5) * 18 + (vn(x, y, 9, 78) - .5) * 6 + (hx47(x >> 2, y >> 1, 84) - .5) * 5, dark = cn ? x - cn[0] < 10 + Math.sin(y * .5) : shade(x, y) || (u > 14 && lee(px, py));
    let t = cn ? 3 : dep < 9 ? 5 : dep < 23 ? 4 : dep < 48 ? 3 : 2; const wv = d > 5 ? wave(x, y) : 0;
    if (dark) t = Math.min(t, dep < 14 ? 2 : 1);
    if (wv > 0) t = dark ? t + 1 : t + (t > 3 ? 1 : 2); else if (wv < 0 && !dark) t--;
    // stones on the pale shelf, and a thread of light where a boat sits in the water
    if (!dark && t > 3 && d > 6) { const cy = Math.floor(y / 13), ox = (cy & 1) * 9, cx = Math.floor((x + ox) / 19); if (hx47(cx, cy, 86) < .3) { const a = 2.5 + hx47(cx, cy, 87) * 2.5, u1 = (x + ox - cx * 19 - 9) / a, v1 = (y - cy * 13 - 6) / (a * .55); if (u1 * u1 + v1 * v1 < 1) t = v1 < -.35 ? t : t - 1; } }
    for (const [bx, by, r] of boats) if (y === by + 1 && Math.abs(x - bx) < r - 5 && hx47(x >> 2, y, 88) < .65) t = 6;
    // the wall goes on down: its courses, bent by the water, losing their light with every row
    const st = !cn && y - u < qy + 15 && step(x);
    if (u < 15 && !(cn && y > qy)) { const bx = x + Math.round(Math.sin(u * .9 + x * .05) * 1.2), row = u >> 2, off = (row % 2) * 5, joint = u % 4 === 3 || (bx + off) % 10 === 0, fade = u < 5 ? 0 : u < 9 ? 1 : 2;
      if (u === 0) { set(i, hx47(x >> 2, y, 79) < .72 ? 7 : 6); continue; } if (u === 1) { set(i, 0); continue; }
      if (st && u < 14) { set(i, Math.max(0, (u % 3 === 0 ? 3 : u % 3 === 1 ? 2 : 0) - (u > 6 ? 1 : 0) - (u > 10 ? 1 : 0)), S); continue; }
      if (u < Math.min(11 + vn(x, 0, 7, 80) * 4, st ? 20 : 1 + ends(i, u) * 2 + hx47(x >> 2, 0, 85) * 2)) { set(i, Math.max(0, (joint ? 0 : u % 4 === 0 ? 3 : 2) - fade), S); continue; } }
    else if (d === 1) { set(i, hx47(x >> 1, y >> 2, 81) < .55 ? 6 : 4); continue; } else if (d === 2) { set(i, 1); continue; }
    const m = mirror(x, y); if (m >= 0) set(i, m, R); else set(i, Math.max(0, Math.min(6, t))); }
  // ---- the quay face stands taller: a lip of shade under the coping, darker towards the water. The cobbles' joints and lit edges come in closer
  const soft = new Map([['#46412f', '#524c39'], ['#847d64', '#776f59'], ['#57523f', '#5c5743'], ['#4a7a3e', '#54683e'], ['#6a9a4a', '#5e7042']].map(([a, b]) => [parseInt(a.slice(1), 16), rgb47(b)]));
  const src = new Int32Array(N); for (let i = 0; i < N; i++) src[i] = at(i);
  for (let i = 0; i < N; i++) { if (wat[i] || src[i] < 0) continue; const s = soft.get(src[i]); if (s) for (let k = 0; k < 2; k++) for (let c = 0; c < 3; c++) { const E = I[k].data, o = src[i] >> (16 - 8 * c) & 255; E[i * 4 + c] = Math.min(255, E[i * 4 + c] * s[c] / Math.max(1, o)); } }
  for (let px = 0; px < w; px++) { const x = x0 + px; if (x < G47.wArm[0] || x > G47.eArm[0] || step(x) || canal(x)) continue;
    for (let v = 0; v < 11; v++) { const i = (qy - y0 + v) * w + px, f = v < 2 ? .58 : v < 5 ? 1.06 : v < 8 ? .92 : .76; if (!wat[i]) for (const im of I) for (let c = 0; c < 3; c++) im.data[i * 4 + c] = Math.min(255, im.data[i * 4 + c] * f); } }
  day.getContext('2d').putImageData(I[0], 0, 0); night.getContext('2d').putImageData(I[1], 0, 0); }
// the ship's old black lace of a reflection goes: its real one is on the water now
{ const f0 = ship47Front; ship47Front = function () { if (scene !== 'wild') return f0(); spr47('shipFront', SX47(), P47.ferry.y1, true, 0, 66); }; }
{ const g0 = ground47Build; ground47Build = function () { g0(); if (PT53.built !== GCV47) { water53(GCV47, GCV47.night); PT53.built = GCV47; } }; }
