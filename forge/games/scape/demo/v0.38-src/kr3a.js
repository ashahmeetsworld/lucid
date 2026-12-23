// ===== kr3a.js · v0.38 · ROUND 3, THE END OF THE VALLEY (eps 6-8) =================================================================
// Part A · the valley turns. Outside the wall, green goes to gold, ochre and rust in stages; inside the wall it stays green, and so
// does the ground close round Grandma's ranch (nobody says why). Ground, trees, bushes and grass are recoloured pixel by pixel from the
// day art and then graded like everything else, so every hour of the day still works. Fallen leaves lie where it has turned most.
//   turn38(): 0 green · .3 only along the cut roots · .62 the valley has turned · .85 the morning after the hill slips
// State for the round: S17().r3 (see parts B to D). act38() is true from the end of ep 5 until he leaves the valley.
// ===============================================================================================================================
const r3 = () => { const s = S17(); return s.r3 || (s.r3 = {}); };
const has3 = () => { const S = story; return !!(S && S.s17 && S.s17.r3); };
const act38 = () => m2On() && !story.ranger && !S17().vouched && !!e37().done5 && !r3().done8 && !E32().arrows;
const ep6On = () => act38() && !r3().done6, ep7On = () => act38() && !!r3().done6 && !r3().done7, ep8On = () => act38() && !!r3().done7;
const TURN38 = {lv: 0, key: '', x1: 2980, y0: 2060, ranch: [912, 3450, 250], keep: []}   // keep: the last green patches, where the sheep went (ep 7);
// the three roots that run out under the wall. p = the line, cut = how far along it the saw goes through, r = how wide it feeds the ground
const ROOT38 = [
  {p: [[1190, 2862], [1160, 2886], [1096, 2900], [1036, 2922], [962, 2936], [890, 2944], [846, 2972], [800, 2998], [752, 3016], [716, 3028]], cut: 52, r: 58, w: 19},
  {p: [[700, 2864], [684, 2890], [646, 2914], [622, 2946], [600, 2976], [585, 2998], [548, 3018], [506, 3026], [462, 3020]], cut: 40, r: 62, w: 18},
  {p: [[1636, 2864], [1646, 2884], [1652, 2908], [1666, 2932], [1690, 2948], [1698, 2970], [1692, 2990], [1706, 3014]], cut: 42, r: 60, w: 22}];
for (const R of ROOT38) { let L = 0; R.s = R.p.slice(1).map((q, i) => { const o = R.p[i], d = Math.hypot(q[0] - o[0], q[1] - o[1]), s = {a: o, b: q, d, L}; L += d; return s; }); R.L = L; R.box = [Math.min(...R.p.map(q => q[0])) - R.r - 14, Math.min(...R.p.map(q => q[1])) - 26, Math.max(...R.p.map(q => q[0])) + R.r + 14, Math.max(...R.p.map(q => q[1])) + R.r]; }
const rootAt38 = (R, l) => { for (const s of R.s) if (l <= s.L + s.d) { const k = Math.max(0, (l - s.L) / s.d); return [s.a[0] + (s.b[0] - s.a[0]) * k, s.a[1] + (s.b[1] - s.a[1]) * k]; } return R.p[R.p.length - 1]; };
// distance to a root and how far along it that is
function rootNear38(R, x, y) { let bd = 1e9, at = 0; for (const s of R.s) { const vx = s.b[0] - s.a[0], vy = s.b[1] - s.a[1], k = Math.max(0, Math.min(1, ((x - s.a[0]) * vx + (y - s.a[1]) * vy) / (s.d * s.d))), dx = x - s.a[0] - vx * k, dy = (y - s.a[1] - vy * k) * 1.35, d = Math.hypot(dx, dy); if (d < bd) { bd = d; at = s.L + s.d * k; } } return [bd, at]; }
const turn38 = () => { if (!has3() || !m2On()) return 0; const r = r3(); return r.dawn8 || r.done8 ? .85 : r.done6 ? .62 : 0; };
const cuts38 = () => TURN38.force != null ? TURN38.force : has3() ? (r3().cuts || 0) : 0;
// a dying front on its way along one root (part B): i = which root, f = how far it has got
const FR38 = {on: false, i: 0, f: 0, v: 10, L: 0};
// value noise, one lookup per 2 px
const vn38 = (x, y, s, k) => { const u = x / s, v = y / s, i = Math.floor(u), j = Math.floor(v), f = u - i, h = v - j, a = f * f * (3 - 2 * f), b = h * h * (3 - 2 * h), H = (p, q) => wlH(p, q, k); return (H(i, j) * (1 - a) + H(i + 1, j) * a) * (1 - b) + (H(i, j + 1) * (1 - a) + H(i + 1, j + 1) * a) * b; };
// how far this spot has turned: 0..1.5 (the thresholds below give it hard, pixel-art edges)
function q38(x, y) { const T = TURN38; if (x > T.x1 || y < T.y0) return 0; if (x > 540 && x < 1772 && y > 2140 && y < 2850) return 0;
  let q = 0; const n = (vn38(x, y, 74, 381) * .62 + vn38(x, y, 23, 382) * .3 + wlH(x >> 1, y >> 1, 383) * .08 - .5);
  if (T.lv > 0) { const e = Math.min(1, (T.x1 - x) / 420) * Math.min(1, (y - T.y0) / 260), d = Math.hypot(x - T.ranch[0], (y - T.ranch[1]) * 1.15), rd = Math.hypot(Math.max(0, 952 - x, x - 1432), Math.max(0, 3465 - y, y - 3765)), g_ = Math.max(0, Math.min(1, (d - T.ranch[2]) / 130, (rd - 16) / 90));   // the ranch keeps its green, and so does the ground just outside its fence
    q = (T.lv * 1.25 + n * .95) * e * g_ - (1 - g_) * .3; }
  if (T.lv > 0) for (const [px, py, pr] of T.keep) { const d = Math.hypot(x - px, (y - py) * 1.3); if (d < pr * 1.5) q = Math.min(q, (d / pr - .8) * 1.6 + n * .5); }
  const c = cuts38(); for (let i = 0; i < c; i++) { const R = ROOT38[i], B = R.box; if (x < B[0] || x > B[2] || y < B[1] || y > B[3]) continue; const [d, at] = rootNear38(R, x, y); if (at < R.cut - 6) continue; q = Math.max(q, 1.35 - d / R.r * 1.1 + n * .7); }
  return q; }
const RAMP38 = [
  [[0, 0x1c, 0x24, 0x12], [60, 0x4a, 0x54, 0x20], [100, 0x7e, 0x82, 0x2c], [135, 0xa4, 0x9c, 0x3c], [170, 0xc6, 0xb4, 0x54], [215, 0xea, 0xda, 0x8e]],           // on the turn: olive gold
  [[0, 0x26, 0x18, 0x10], [60, 0x62, 0x40, 0x1c], [100, 0x9a, 0x6c, 0x2a], [135, 0xba, 0x88, 0x38], [170, 0xd4, 0xa6, 0x50], [215, 0xf0, 0xd2, 0x90]],           // turned: ochre
  [[0, 0x22, 0x14, 0x12], [60, 0x50, 0x34, 0x28], [100, 0x7c, 0x54, 0x3a], [135, 0x98, 0x6c, 0x4a], [170, 0xb2, 0x86, 0x5e], [215, 0xd6, 0xb4, 0x8a]],           // gone: warm bare brown
  [[0, 0x2a, 0x12, 0x0e], [60, 0x74, 0x2c, 0x18], [100, 0xb0, 0x4c, 0x1e], [135, 0xd0, 0x6a, 0x26], [170, 0xe6, 0x92, 0x3c], [215, 0xf8, 0xc8, 0x78]],           // leaves: burnt orange
  [[0, 0x24, 0x0c, 0x10], [60, 0x5c, 0x1c, 0x1c], [100, 0x90, 0x30, 0x26], [135, 0xb4, 0x46, 0x2e], [170, 0xcc, 0x66, 0x40], [215, 0xe8, 0xa0, 0x70]]];          // leaves: deep red
const RLUT38 = RAMP38.map(R => { const o = new Uint8Array(768); for (let L = 0; L < 256; L++) { let i = 0; while (i < R.length - 2 && L > R[i + 1][0]) i++; const a = R[i], b = R[i + 1], k = Math.max(0, Math.min(1, (L - a[0]) / (b[0] - a[0]))); for (let c = 0; c < 3; c++) o[L * 3 + c] = a[c + 1] + (b[c + 1] - a[c + 1]) * k; } return o; });
const green38 = (r, g_, b) => g_ >= r * .9 && g_ - b > g_ * .16;
const pink38 = (r, g_, b) => r > 120 && r > g_ * 1.18 && b > g_ * 1.02;
{ const w0 = wlChunkDay; wlChunkDay = function (ci, cj) { const id = w0(ci, cj), T = TURN38; if (T.lv <= 0 && !cuts38()) return id; const x0 = ci * 256, y0 = cj * 256; if (x0 > T.x1 || y0 + 256 < T.y0) return id;
    const d = id.data, Q = new Float32Array(128 * 128); for (let j = 0; j < 128; j++) for (let i = 0; i < 128; i++) Q[j * 128 + i] = q38(x0 + i * 2, y0 + j * 2);
    for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) { const q = Q[(y >> 1) * 128 + (x >> 1)]; if (q < .3) continue; const k = (y * 256 + x) * 4; if (!d[k + 3] || !(green38(d[k], d[k + 1], d[k + 2]) || (q > .8 && (pink38(d[k], d[k + 1], d[k + 2]) || (d[k + 2] > d[k + 1] * 1.12 && d[k + 2] > 120 && d[k] > d[k + 1] * .8))))) continue;
      const M = RLUT38[q < .62 ? 0 : q < 1.02 ? 1 : 2], L = Math.min(255, Math.round(.3 * d[k] + .59 * d[k + 1] + .11 * d[k + 2])) * 3; d[k] = M[L]; d[k + 1] = M[L + 1]; d[k + 2] = M[L + 2]; }
    // fallen leaves: two or three pixels each, in small drifts
    const put = (x, y, c) => { if (x < 0 || y < 0 || x > 255 || y > 255) return; const k = (y * 256 + x) * 4; if (!d[k + 3] || (d[k + 2] > d[k] && d[k + 2] > 90)) return; d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; };
    const LC = [[0xd8, 0x74, 0x2a], [0xb8, 0x4a, 0x24], [0xe6, 0xb0, 0x44], [0x8e, 0x34, 0x24], [0xc8, 0x8e, 0x34]];
    for (let y = 0; y < 256; y += 5) for (let x = 0; x < 256; x += 5) { const q = Q[(y >> 1) * 128 + (x >> 1)]; if (q < .5) continue; const X = x0 + x, Y = y0 + y, dr = vn38(X, Y, 34, 385); if (wlH(X, Y, 384) > (dr > .62 ? .5 : .07) * Math.min(1, q)) continue;
      const h = wlH(X, Y, 386), c = LC[(h * 97 | 0) % 5], ox = (h * 31 | 0) % 4, oy = (h * 57 | 0) % 4, dk = c.map(v => v * .6 | 0); put(x + ox, y + oy, c); put(x + ox + 1, y + oy, c); if (h > .5) put(x + ox + 1, y + oy + 1, dk); else { put(x + ox, y + oy - 1, c); put(x + ox + 1, y + oy + 1, dk); } }
    return id; }; }
// ---- the things that grow: three autumn copies of the sprite sheet (gold, orange, red), each graded for the four lights
const ATL38 = {A: [], ok: false};
const FOL38 = /^(oak|grass|bush|fern|willow|cherry17|rain20|reeds|btuft|wheat)/, TREE38 = /^(oak|willow|cherry17|rain20)/;
function atl38Build() { if (ATL38.ok || !WL_READY) return; const D = WATL.day, src = D.getContext('2d').getImageData(0, 0, D.width, D.height), S_ = src.data, dw = D.width;
  // packed small, only what grows: a whole second set of full-size sheets made the game crawl
  const L = Object.keys(WL_IDX).filter(k => FOL38.test(k)).sort((p, q) => WL_IDX[q].r[3] - WL_IDX[p].r[3]), aw = 768; let px = 0, py = 0, rh = 0; ATL38.I = {}; const at = {}; for (const k of L) { const [rx, ry, rw, rh_] = WL_IDX[k].r, id = rx + ',' + ry + ',' + rw + ',' + rh_; if (!at[id]) { if (px + rw + 1 > aw) { px = 0; py += rh + 1; rh = 0; } at[id] = [px, py]; px += rw + 1; rh = Math.max(rh, rh_); } ATL38.I[k] = {...WL_IDX[k], r: [at[id][0], at[id][1], rw, rh_]}; } const ah = py + rh + 1;
  for (const r of [1, 3, 4]) { const o = new ImageData(aw, ah), d = o.data; for (const k of L) { const [rx, ry, rw, rh_] = WL_IDX[k].r, [nx, ny] = ATL38.I[k].r, ch = /^cherry/.test(k), M = RLUT38[r], tree = TREE38.test(k);
      for (let y = 0; y < rh_; y++) for (let x = 0; x < rw; x++) { const i = ((y + ry) * dw + x + rx) * 4, j = ((y + ny) * aw + x + nx) * 4; if (!S_[i + 3]) continue; const R = S_[i], G = S_[i + 1], B = S_[i + 2]; d[j + 3] = S_[i + 3];
        if (green38(R, G, B) || (ch && (pink38(R, G, B) || (R > 200 && G > 180 && B > 180))) || (tree && G > R * 1.05 && G >= B * .95)) { const L_ = Math.min(255, Math.round((.3 * R + .59 * G + .11 * B) * (ch ? .8 : 1.12))) * 3; d[j] = M[L_]; d[j + 1] = M[L_ + 1]; d[j + 2] = M[L_ + 2]; } else { d[j] = R; d[j + 1] = G; d[j + 2] = B; } } }
    const T = {}; for (const m of STATES) T[m] = toCanvas(wlGrade(o, m, true)); ATL38.A.push(T); }
  ATL38.ok = true; }
const turned38 = o => { if (FR38.on) { const R = ROOT38[FR38.i], B = R.box; if (o.x > B[0] && o.x < B[2] && o.y > B[1] && o.y < B[3]) { if (o.fr38 !== FR38.i) { o.fr38 = FR38.i; const [d, at] = rootNear38(R, o.x, o.y); o.at38 = d < R.r * .92 && at >= R.cut - 6 ? at + d * .5 : 1e9; } if (o.at38 < FR38.f) return TREE38.test(o.s) ? 0 : 1; } }
  if (o.q38k !== TURN38.key) { o.q38k = TURN38.key; const tree = TREE38.test(o.s), h = wlH(o.x, o.y, 387), q = q38(o.x, o.y + (tree ? 6 : 0)); o.q38 = q <= .22 + (tree ? h * .55 : h * .2) ? -1 : tree ? (h < .4 ? 0 : h < .82 ? 1 : 2) : q > 1.02 ? 1 : 0; } return o.q38; };
{ const ws = wlSpr; wlSpr = function (o, a, b, t, alpha = 1) { if (!(TURN38.key || FR38.on) || !ATL38.ok || !o || !o.s || scene !== 'wild' || o.x > TURN38.x1 || o.y < TURN38.y0 || !FOL38.test(o.s)) return ws.apply(this, arguments);
    const k = turned38(o); if (k < 0) return ws.apply(this, arguments); const I = ATL38.I[o.s]; if (!I) return ws.apply(this, arguments); const p = o.P38 || (o.P38 = {...o, I}); const w0 = WATL; WATL = ATL38.A[k]; try { return ws.call(this, p, a, b, t, alpha); } finally { WATL = w0; } }; }
function turnSync38() { const lv = turn38(), c = cuts38(), key = lv || c ? lv + '/' + c : ''; if (key === TURN38.key) return; TURN38.lv = lv; TURN38.key = key; if (key) atl38Build();
  for (const M of [WL_CDAY, WL_CC]) for (const k of [...M.keys()]) { const [i, j] = k.split(',').map(Number); if (i * 256 <= TURN38.x1 && j * 256 + 256 >= TURN38.y0) M.delete(k); } }
// leaves on the air: a few a screen, always falling the same way
const air38 = {k: 0};
{ const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (scene !== 'wild') return; turnSync38(); if (FR38.on || FR38.warm) atl38Build(); if (!(TURN38.lv > 0) && !air38.k) return; const [cx, cy] = camT();
    items_.push({x: hero.x, y: cy + H + 60, hw: 900, hh: 900, d: () => leaves38(cx, cy, n)}); }; }
function leaves38(cx, cy, n) { const S0 = 92, C = n > .5 ? ['#7a5a6a', '#6a4458', '#86727a'] : ['#d8742a', '#b84a24', '#e6b044'], M = Math.max(TURN38.lv, air38.k), wind = 11, T = anim;
  const ox = T * wind, oy = T * 17; for (let j = Math.floor((cy - oy) / S0) - 1; j <= (cy + H - oy) / S0; j++) for (let i = Math.floor((cx - ox) / S0) - 1; i <= (cx + W - ox) / S0; i++) { const h = wlH(i, j, 388); if (h > .34 + M * .4) continue;
    const x = i * S0 + wlH(i, j, 389) * S0 + ox + Math.sin(T * 1.3 + h * 40) * 9, y = j * S0 + wlH(i, j, 390) * S0 + oy; if (!air38.k && q38(x, y + 20) < .3) continue; const f = Math.floor(T * 5 + h * 30) % 4; g.fillStyle = C[(h * 60 | 0) % 3]; const X = Math.round(x), Y = Math.round(y); if (f === 0) g.fillRect(X, Y, 3, 1); else if (f === 2) g.fillRect(X, Y, 1, 2); else { g.fillRect(X, Y, 2, 1); g.fillRect(X + (f === 1 ? 1 : -1), Y + 1, 2, 1); } } }
