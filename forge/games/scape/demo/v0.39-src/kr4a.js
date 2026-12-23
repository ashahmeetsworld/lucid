
// ===== kr4a.js · v0.39 · ROUND 4, THE CLIFF COUNTRY (eps 9-11) =================================================================
// Part A · the land behind the mountain. Five shelves going up: a bowl with a fall and a pool, three ledges, and the homes of the old
// mining people cut into the last wall. Painted by art/land39.py in one indexed palette (no photo grading: day, gold, dusk and night
// are four palettes), dressed by art/deco39.py. It gets dark early up here: the sun goes behind the rock hours before it leaves the
// valley. The old green flat it replaces is still there for saves from the older episodes (story.ranger).
// State for the round: S17().r4 (parts B to D). on39() = the cliff country is what stands north of the town.
// ===============================================================================================================================
const CL39 = __CL39__, K39 = {A: __KIT39_IDX__, C: {}, ready: false, land: null, walk: null, cv: new Map(), items: []};
const on39 = () => !!story && !story.ranger && m2On();
const r4 = () => { const s = S17(); return s.r4 || (s.r4 = {}); }, has4 = () => !!(story && story.s17 && story.s17.r4) && !story.ranger;
const in39 = (x, y) => x < 1610 && y < 1950;                                                    // on the cliffs, not on the valley side of the first stair
const RGB39 = {}; for (const m of STATES) RGB39[m] = CL39.pal[m].map(c => [parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4, 6), 16)]);
const IX39 = new Set(INTERACT.wild);                                                             // everything that was here before: silent on the cliffs
{ const im = [new Image(), new Image()]; let n = 0; const px = i => { const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const q = c.getContext('2d', {willReadFrequently: true}); q.drawImage(i, 0, 0); const d = q.getImageData(0, 0, i.width, i.height).data, o = new Uint8Array(i.width * i.height); for (let k = 0; k < o.length; k++) o[k] = d[k * 4]; return {w: i.width, h: i.height, d: o}; };
  const done = () => { if (++n < 2) return; K39.land = px(im[0]); const S_ = px(im[1]); for (const m of STATES) { const o = new ImageData(S_.w, S_.h), P = RGB39[m]; for (let k = 0; k < S_.d.length; k++) { const v = S_.d[k]; if (!v) continue; const c = P[v]; o.data[k * 4] = c[0]; o.data[k * 4 + 1] = c[1]; o.data[k * 4 + 2] = c[2]; o.data[k * 4 + 3] = 255; } K39.C[m] = toCanvas(o); }
    K39.ready = true; WL_CC.clear(); };
  im.forEach(i => i.onload = done); im[0].src = 'data:image/png;base64,__LAND39_PNG__'; im[1].src = 'data:image/png;base64,__KIT39_PNG__'; }
{ const [w, h, b] = CL39.walk, s = atob(b), row = Math.ceil(w / 8); K39.walk = {w, h, ok: (x, y) => { const i = x >> 2, j = y >> 2; return i >= 0 && j >= 0 && i < w && j < h && !!(s.charCodeAt(j * row + (i >> 3)) & (128 >> (i & 7))); }}; }
// ---- the ground: my pixels over whatever chunk was there (the edges are see-through and melt into the old land)
{ const w0 = wlChunk; wlChunk = function (ci, cj, m) { if (!K39.ready || !on39() || ci * 256 >= CL39.W || cj * 256 >= CL39.H) return w0(ci, cj, m); const k = ci + ',' + cj + ',' + m; let c = K39.cv.get(k); if (c) { K39.cv.delete(k); K39.cv.set(k, c); return c; }
    const L = K39.land, P = RGB39[m] || RGB39.day, x0 = ci * 256, y0 = cj * 256, o = new ImageData(256, 256), d = o.data; let holes = false;
    for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) { const X = x0 + x, Y = y0 + y, v = X < L.w && Y < L.h ? L.d[Y * L.w + X] : 0; if (!v) { holes = true; continue; } const q = (y * 256 + x) * 4, p = P[v]; d[q] = p[0]; d[q + 1] = p[1]; d[q + 2] = p[2]; d[q + 3] = 255; }
    c = toCanvas(o); if (holes) { const u = document.createElement('canvas'); u.width = u.height = 256; const q = u.getContext('2d'); q.drawImage(w0(ci, cj, m), 0, 0); q.drawImage(c, 0, 0); c = u; }
    K39.cv.set(k, c); if (K39.cv.size > 56) K39.cv.delete(K39.cv.keys().next().value); return c; }; }
// ---- what stood on the old flat isn't here: its trees, its people, its prompts, its night things
{ const v0 = wlVisible; wlVisible = function (cx, cy) { const L = v0(cx, cy); if (cx > CL39.W || cy > CL39.H || !on39()) return L; return L.filter(o => o.x > 1610 || o.y > 1962); }; }
{ const b0 = wlBlock; wlBlock = function (x, y) { if (!(x < 1610 && y < 1950) || !on39()) return b0(x, y) || gate39(x, y); return !K39.walk.ok(x, y); }; }
// the wooden stair at the north end of the valley: its whole width, and no stone on the top step
{ const b1 = wlBlock; wlBlock = function (x, y) { if (x > 496 && x < 518 && y > 2050 && y < 2122 && on39()) return false; return b1(x, y); };
  let done = false; const st = story13After; story13After = function (dt) { st(dt); if (done || typeof WL_READY === 'undefined' || !WL_READY) return; done = true; for (const o of WL_OBJ.slice()) if (/^rock/.test(o.s) && Math.abs(o.x - 505) < 14 && o.y > 2050 && o.y < 2125) { WL_OBJ.splice(WL_OBJ.indexOf(o), 1); const b = WL_BUCK.get((o.x >> 8) + ',' + (o.y >> 8)); if (b && b.includes(o)) b.splice(b.indexOf(o), 1); } }; }
{ const f0 = pk22Free; pk22Free = function (x, y) { if (!in39(x, y) || !on39()) return f0(x, y); return !wlBlock(x | 0, y | 0) && !wlBlock((x + 10) | 0, y | 0) && !wlBlock((x - 10) | 0, y | 0) && !wlBlock(x | 0, (y + 7) | 0); }; }
for (const f of FOLK) if (f.scene === 'wild' && in39(f.x, f.y)) hush37(f, () => !on39());
{ const n0 = interactNear; interactNear = function () { if (scene !== 'wild' || !on39() || !in39(hero.x, hero.y)) return n0(); let best = null, bd = 1e9; for (const q of INTERACT.wild) { if (IX39.has(q) || (q.when && !q.when())) continue; const qx = typeof q.x === 'function' ? q.x() : q.x, qy = typeof q.y === 'function' ? q.y() : q.y, d = Math.hypot(hero.x - qx, (hero.y - qy) * 1.25); if (d < q.r && d < bd) { bd = d; best = q; } } return best; }; }
{ const na = nightActive; nightActive = function () { return on39() && (has4() || in39(hero.x, hero.y)) ? false : na(); }; const bb = bus32Step; bus32Step = function (dt) { if (has4()) return; return bb(dt); }; const rs = rangerStep; rangerStep = function (dt) { if (has4()) { RNG17.st = 'off'; return; } return rs(dt); }; }
// the road that ran east along the foot of the rock is under a fall of it, for now
const GATE39 = [[742, 1962], [752, 1984], [738, 2006], [750, 2026], [744, 1944]];
function gate39(x, y) { return x > 726 && x < 764 && y > 1930 && y < 2044 && on39(); }
// ---- the light: the rock is in the way. Everything after mid-morning comes hours early, and the morning a little late
const early39 = h => h < 9 ? h - Math.min(1, Math.max(0, h - 3)) : h < 11.5 ? h - 1 + (h - 9) / 2.5 * 4.6 : Math.min(23.99, h + 3.6);
{ const mx = mixAt; mixAt = function (h) { if (scene !== 'wild' || !on39() || hero.y > 1965 || hero.x > 1660) return mx(h); const k = Math.max(0, Math.min(1, (1965 - hero.y) / 170)); return mx(h + (early39(h) - h) * k); }; }
{ const p0 = PHASE; PHASE = h => p0(scene === 'wild' && on39() && in39(hero.x, hero.y) ? early39(h) : h); }                              // the clock says what the sky does
const n39 = () => chNight();
// ---- drawing a thing from the kit
function k39Draw(name, x, y, a, b, t, al = 1, fl = false) { const I = K39.A[name]; if (!I || !K39.ready) return; const [sx, sy, w, h] = I.r, X = Math.round(x) - I.a[0], Y = Math.round(y) - I.a[1];
  if (fl) { g.save(); g.translate(Math.round(x) * 2, 0); g.scale(-1, 1); } const a0 = g.globalAlpha; g.globalAlpha = a0 * al; g.drawImage(K39.C[a] || K39.C.day, sx, sy, w, h, X, Y, w, h); if (t > 0) { g.globalAlpha = a0 * al * t; g.drawImage(K39.C[b] || K39.C.day, sx, sy, w, h, X, Y, w, h); } g.globalAlpha = a0; if (fl) g.restore(); }
const SH39 = (x, y, rx, ry = 3) => { g.fillStyle = 'rgba(16,12,24,.3)'; g.beginPath(); g.ellipse(Math.round(x) + 2, Math.round(y), rx, ry, 0, 0, 7); g.fill(); };
const k39Item = (name, x, y, a, b, t, o = {}) => { const I = K39.A[name], tall = /^(pine|oak)/.test(name); return {x, y: o.sort ?? y, hw: o.hw ?? (tall ? I.r[2] * .34 : I.r[2] / 2), hh: o.hh ?? I.a[1], occ: o.occ ?? tall, d: () => { if (o.sh !== 0) SH39(x, y, o.sh ?? Math.max(3, I.r[2] * .4), tall ? 5 : 3); k39Draw(name, x, y, a, b, t, o.al ?? 1, o.fl); }}; };
// ---- the light on the ground and the dark round it. The lamp gets him through; it isn't bright enough for all of it
const LT39 = [], DK39 = {c: null, s: null, k: 0};                                                // LT39: [x, y, radius, warmth] this frame, filled by the parts below
const FIRE39 = [[880, 1730], [400, 1366], [1040, 1000], [700, 262], [904, 268]];                    // the three laid on the way up · the cliff folk's · the small one
const fireSt39 = i => i >= 3 ? 'lit' : has4() ? (r4().fire || [])[i] || (i === 2 && (r4().s9 || 0) >= 3 ? 'lit' : '') : '';
const LAN39 = CL39.deco.filter(d => d[0] === 'lant').map(d => [d[1], d[2] - 18]), DOOR39 = CL39.homes.filter(h => !h[2]), WIN39 = CL39.homes.filter(h => h[2]);
const near39 = (x, y, r = 0) => { const [cx, cy] = K39.cam || [hero.x - W / 2, hero.y - H / 2]; return x > cx - 80 - r && x < cx + W + 80 + r && y > cy - 60 - r && y < cy + H + 110 + r; };
function lights39(n) { LT39.length = 0; if (lamp1St() === 'hand' && !hero.down) LT39.push([hero.x, hero.y - 8, 82, 0]); else LT39.push([hero.x, hero.y - 8, 40, 0]);
  FIRE39.forEach(([x, y], i) => { if (fireSt39(i) === 'lit' && near39(x, y, 120)) LT39.push([x, y - 4, (i === 4 ? 84 : 118) + Math.sin(anim * 6 + i) * 3, 1]); });
  for (const [x, y] of LAN39) if (near39(x, y, 60)) LT39.push([x, y + 10, 46, .7]); for (const [x, y] of WIN39) if (near39(x, y, 40)) LT39.push([x, y, 20, .4]); for (const [x, y] of DOOR39) if (near39(x, y, 40)) LT39.push([x, y + 4, 26, .3]);
  if (near39(CL39.mush[0], CL39.mush[1], 60)) LT39.push([CL39.mush[0], CL39.mush[1] + 6, 60, -1]); if (near39(752, 1500, 160)) LT39.push([760, 1520, 120, -2]);
  if (typeof more39 === 'function') more39(LT39); }
function dark39(cx, cy, n) { if (n < .12) return; if (!DK39.c || DK39.c.width !== W + 240 || DK39.c.height !== H + 240) { DK39.c = document.createElement('canvas'); DK39.c.width = W + 240; DK39.c.height = H + 240; } cx -= 120; cy -= 120;   // bigger than the screen: the camera can move on between here and the draw
  if (!DK39.s) { const s = DK39.s = document.createElement('canvas'); s.width = s.height = 128; const q = s.getContext('2d'), gr = q.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(.45, 'rgba(0,0,0,.82)'); gr.addColorStop(.75, 'rgba(0,0,0,.35)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = gr; q.fillRect(0, 0, 128, 128); }
  const q = DK39.c.getContext('2d'); q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, W + 240, H + 240); q.fillStyle = `rgba(7,10,26,${(.4 * n + (DK39.k || 0)).toFixed(3)})`; q.fillRect(0, 0, W + 240, H + 240); q.globalCompositeOperation = 'destination-out';
  for (const [x, y, r] of LT39) q.drawImage(DK39.s, Math.round(x - cx - r * 1.25), Math.round(y - cy - r), r * 2.5, r * 2); g.drawImage(DK39.c, cx, cy); }
{ const nc0 = n18Camps; n18Camps = function () { const L = nc0(); if (scene === 'wild' && on39() && in39(hero.x, hero.y)) FIRE39.forEach(([x, y], i) => { if (fireSt39(i) === 'lit') L.push([x, y]); }); return L; }; }
// ---- the fireflies: a few at first, and they stay with him. They don't lead him anywhere
const FF39 = []; const ffN39 = () => has4() ? r4().ff || 0 : 0;
function ff39Step(dt) { const want = in39(hero.x, hero.y) ? ffN39() : 0; while (FF39.length < want) { const i = FF39.length, a = i * 2.4, late = anim > 3 && FF39.calm; FF39.push({x: hero.x + Math.cos(a) * (late ? 200 : 40), y: hero.y + Math.sin(a) * (late ? 130 : 30), i, vx: 0, vy: 0}); } FF39.calm = true; if (FF39.length > want) FF39.length = want;
  for (const f of FF39) { const r = 26 + (f.i * 37 % 58), a = f.i * 2.4 + anim * (.16 + (f.i % 5) * .03) * (f.i % 2 ? 1 : -1), tx = hero.x + Math.cos(a) * r * 1.25 + Math.sin(anim * .9 + f.i) * 8, ty = hero.y + Math.sin(a) * r * .72 + Math.cos(anim * .7 + f.i * 2) * 5, dx = tx - f.x, dy = ty - f.y, d = Math.hypot(dx, dy) || 1, v = Math.min(150, 10 + d * 1.1); f.vx += (dx / d * v - f.vx) * Math.min(1, dt * 1.6); f.vy += (dy / d * v - f.vy) * Math.min(1, dt * 1.6); f.x += f.vx * dt; f.y += f.vy * dt; } }
function ff39Draw(n) { const k = Math.min(1, Math.max(0, (n - .15) * 1.8)); if (k <= 0) return; for (const f of FF39) { const p = .35 + .65 * Math.max(0, Math.sin(anim * (1.1 + (f.i % 4) * .22) + f.i * 1.7)), x = Math.round(f.x), y = Math.round(f.y - 16 - (f.i % 5) * 4); g.fillStyle = `rgba(226,255,150,${(k * p).toFixed(2)})`; g.fillRect(x, y, 1 + (f.i % 3 === 0), 1); glow(x + .5, y + .5, 7, 'rgba(190,255,120,A)', k * p * .34); } }
// ---- water that moves: streaks down the fall, rings on the pool
function fall39(n) { const [fx, fl, fb] = CL39.fall, C = RGB39[n > .5 ? 'night' : 'day'], c = i => { const v = CL39.wat[i]; return `rgb(${C[v].join(',')})`; }; for (let i = 0; i < 26; i++) { const x = fx - 20 + (i * 37 % 41), h = 5 + i % 7, y0 = fl + 56, L = fb + 2 - y0, y = y0 + ((anim * (64 + i % 5 * 9) + i * 29) % L); g.fillStyle = c(i % 3 ? 5 : 6); g.fillRect(x, Math.round(y), 1, Math.min(h, y0 + L - y | 0)); }
  for (let i = 0; i < 12; i++) { const k = (anim * .9 + i * .083 * 3) % 1; g.fillStyle = c(6); g.globalAlpha = 1 - k; g.fillRect(Math.round(fx + Math.sin(i * 5.1) * (18 + k * 10)), Math.round(fb + 4 + Math.cos(i * 3.3) * 4 - k * 5), 2, 1); } g.globalAlpha = 1;
  for (let i = 0; i < 4; i++) { const k = (anim * .28 + i * .25) % 1, r = 22 + k * 66; g.strokeStyle = c(4); g.globalAlpha = (1 - k) * .5; g.lineWidth = 1; g.beginPath(); g.ellipse(fx, fb + 12, r, r * .3, 0, .2, 2.94); g.stroke(); } g.globalAlpha = 1; }
// goats: standing where nobody could, licking the rock
const GOAT39 = CL39.st.goats.map(([x, y], i) => ({x, y, i, f: i % 2 ? 1 : -1, t: i * 1.7})).concat([{x: 486, y: 268, i: 9, f: 1, t: 0, home: 1}]);
function goatDraw39(G, a, b, t) { const q = (anim + G.t * 3) % 11, lick = !G.home && q < 7.4, look = q > 9.2; k39Draw(lick ? 'goat_lick' + (Math.floor(anim * 3.4 + G.t) % 2) : look ? 'goat_look0' : 'goat_stand' + (Math.floor(anim * 1.6 + G.t) % 3 === 0 ? 1 : 0), G.x, G.y, a, b, t, 1, G.f < 0); }
// ---- all of it, in the depth sort
const LIVE39 = () => scene === 'wild' && K39.ready && on39() && hero.y < 2300 && hero.x < 1960;
{ const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { const n0 = items_.length; vw(items_, a, b, t, n); if (!LIVE39()) return; const [cx, cy] = camT(); K39.cam = [cx, cy];
    for (let i = items_.length - 1; i >= n0; i--) { const q = items_[i]; if (q.hw > 400) continue; const off = q.y < cy - 60 || q.y - (q.hh || 0) > cy + H + 60 || q.x + (q.hw || 0) < cx - 60 || q.x - (q.hw || 0) > cx + W + 60; if (off || (q.x < 1610 && q.y < 1950 && !q.keep39)) items_.splice(i, 1); }   // (what the valley leaves in the list off screen was costing most of a frame at night)
    for (const [s, x, y] of CL39.deco) { if (x < cx - 60 || x > cx + W + 60 || y < cy - 4 || y > cy + H + 112) continue; items_.push(k39Item(s, x, y, a, b, t, /^tuft/.test(s) ? {sh: 0} : {})); }
    GATE39.forEach(([x, y], i) => { if (near39(x, y)) items_.push(k39Item(i % 3 === 2 ? 'rock1' : 'rock2', x, y, a, b, t, {fl: !!(i % 2)})); });
    for (const G of GOAT39) if (near39(G.x, G.y)) items_.push({x: G.x, y: G.y, hw: 13, hh: 20, d: () => { SH39(G.x, G.y, 9); if (!G.home) k39Draw('salt', G.x + G.f * 17, G.y - 1, a, b, t); goatDraw39(G, a, b, t); }});
    if (near39(752, 1480, 60)) items_.push({x: 752, y: CL39.fall[2] - 1, hw: 80, hh: 160, d: () => fall39(n)});
    FIRE39.forEach(([x, y], i) => { if (!near39(x, y, 20)) return; const st = fireSt39(i); items_.push({x, y, hw: 17, hh: 26, d: () => { SH39(x, y + 1, 15, 4); k39Draw(st === 'lit' ? 'ring_lit' : st === 'cold' ? 'ring_cold' : 'ring_laid', x, y, a, b, t); if (st === 'lit') { k39Draw('flame' + Math.floor(anim * 9 + i) % 4, x, y - 2, a, b, t); glow(x, y - 8, 30, 'rgba(255,150,64,A)', .22 + n * .2); if (Math.random() < .12) puff(x + (Math.random() - .5) * 8, y - 10, (Math.random() - .5) * 8, -18 - Math.random() * 14, 'rgba(255,190,90,A)', 0, 0, .9, 1); } }}); });
    lights39(n); if (typeof draw39 === 'function') draw39(items_, a, b, t, n, cx, cy);
    items_.push({x: hero.x, y: cy + H + 150, hw: 900, hh: 900, d: () => { dark39(cx, cy, n * Math.max(0, Math.min(1, (1965 - hero.y) / 130))); if (n > .3) { for (const [x, y] of LAN39) if (near39(x, y)) glow(x, y, 16, 'rgba(255,200,110,A)', .3 * n); if (near39(CL39.mush[0], CL39.mush[1], 60)) glow(CL39.mush[0], CL39.mush[1] - 4, 44, 'rgba(120,230,220,A)', .16 * n); } ff39Draw(n); if (typeof over39 === 'function') over39(a, b, t, n, cx, cy); }}); }; }
{ const fi = fireflyItems; fireflyItems = function (items, n, cx, cy) { if (on39() && in39(hero.x, hero.y)) return; return fi(items, n, cx, cy); }; }
// ---- the Ranger, with the strip of cloth over his bad eye (his v0.2 sheet), in every light
{ const im = new Image(); let done = false; im.onload = () => { const w = im.width, h = im.height, get = i => { const c = document.createElement('canvas'); c.width = w; c.height = h; const q = c.getContext('2d'); q.drawImage(i, 0, 0); return q.getImageData(0, 0, w, h); }, go = () => { const P = PARTY_IMG.ranger; if (done || !P.day || !P.in || STATES.some(m => !P[m])) return setTimeout(go, 300); done = true; const A_ = get(im), D0 = get(P.day), ch = []; for (let k = 0; k < A_.data.length; k += 4) if (A_.data[k] !== D0.data[k] || A_.data[k + 1] !== D0.data[k + 1] || A_.data[k + 2] !== D0.data[k + 2] || A_.data[k + 3] !== D0.data[k + 3]) ch.push(k);
      for (const m of [...STATES, 'in']) { const o = get(P[m]), G = m === 'day' ? A_ : wlGrade(A_, m === 'in' ? 'gold' : m, true); for (const k of ch) for (let e = 0; e < 4; e++) o.data[k + e] = G.data[k + e]; P[m] = toCanvas(o); } K39.rng = true; }; go(); }; im.src = 'data:image/png;base64,__RNG39_PNG__'; }
