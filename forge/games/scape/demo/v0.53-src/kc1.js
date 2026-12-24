// ===== kc1.js · v0.53 · PASS 2, THE END OF THE VALLEY =============================================================================
// Part A · the first haven's south wall at a castle's height (2.5 of him): one long run, drum towers, a taller gatehouse, the breach.
// From inside the town the wall sinks to a low rim, so nobody is ever hidden behind it; from outside it stands up again.
// Part B · episode 8's camp: the slip as one hillside, real-size front doors, trodden mud, what the night left lying about.
// Part C · the valley's own people (the people kit) and the kind guard's own look.
// Art: art/wall53.py, art/slip53.py (day colours; the grade does the rest). Object C53.
// ===============================================================================================================================
const ART53 = /*ART53*/{};
const C53 = {ready: false, low: 0, S: {}, img: {}};
const SY53 = 2858, IN53 = (x, y) => x > 520 && x < 1790 && y > 2700 && y < 3060;
{ const need = Object.keys(ART53); let n = 0; for (const k of need) { const i = new Image(); i.onload = () => { if (++n === need.length) C53.loaded = true; }; i.src = 'data:image/png;base64,' + ART53[k]; C53.img[k] = i; } }
const MAP53 = /*MAP53*/{};
function init53() { if (C53.ready || !C53.loaded || !WL_READY || !K37.ready || !WL_BUCK.size) return; const cv = im => { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d', {willReadFrequently: true}).drawImage(im, 0, 0); return c; };
  for (const k of ['wall53', 'slip53']) { const day = cv(C53.img[k]), id = day.getContext('2d').getImageData(0, 0, day.width, day.height), T = {day, glow: C53.img[k + '_glow']}; for (const m of STATES) if (m !== 'day') T[m] = toCanvas(wlGrade(id, m, true)); C53.S[k] = T; }
  for (const o of WL_OBJ) if (Math.abs(o.y - SY53) < 6 && o.x > 530 && o.x < 1775 && /^(hw2_|hwallh_|htower|hpostern)/.test(o.s)) o.w53 = true;
  // what stood in the middle of the stage: loose boulders and stones where the camp and the slip are
  const clear = o => o.y > 2852 && o.y < 2990 && o.x > 1255 && o.x < 1740 && /^(boulder|rock|berry|fern|bloom)/.test(o.s);
  for (const [, b] of WL_BUCK) for (let i = b.length - 1; i >= 0; i--) if (clear(b[i])) { const o = b[i]; b.splice(i, 1); if (/^boulder|^rock/.test(o.s) && o.y > 2874) for (let y = -12; y <= 4; y += 4) for (let x = -20; x <= 20; x += 4) cgSet(o.x + x, o.y + y, 0); }
  // blossom inside the wall, seen over the top of it
  for (const [s, x, y] of [['cherry17_0', 1296, 2838], ['cherry17_1', 1338, 2832], ['oak_farm_0', 1560, 2752], ['cherry17_2', 1500, 2746], ['cherry17_0', 1412, 2744], ['cherry17_1', 590, 2836], ['oak_farm_2', 700, 2838], ['cherry17_2', 838, 2834], ['cherry17_0', 1062, 2838], ['oak_farm_0', 1112, 2836], ['cherry17_1', 1226, 2836]]) { const I = WL_IDX[s]; if (!I) continue; const o = {s, x, y, f: x % 4 > 1, I, tag: 'tree'}, k = (x >> 8) + ',' + (y >> 8); WL_OBJ.push(o); (WL_BUCK.get(k) || WL_BUCK.set(k, []).get(k)).push(o); cgSet(x - 2, y - 2); cgSet(x + 2, y - 2); }
  C53.ready = true; for (const M of [WL_CDAY, WL_CC]) for (const k of [...M.keys()]) { const [i, j] = k.split(',').map(Number); if (i >= 1 && i <= 7 && j >= 10 && j <= 12) M.delete(k); } }
function put53(sh, name, x, y, a, b, t, o = {}) { const T = C53.S[sh], I = MAP53[sh][name]; if (!T || !I) return; let [sx, sy, w, h] = I.r, X = Math.round(x) - I.a[0], Y = Math.round(y) - I.a[1]; if (o.x0 != null) { sx += o.x0; X += o.x0; w = Math.min(w - o.x0, o.w); } if (o.y0 != null) { sy += o.y0; Y += o.y0 + (o.dy || 0); h = o.h; } if (w <= 0 || h <= 0) return; const al = o.al ?? 1;
  g.globalAlpha = al; g.drawImage(T[a] || T.day, sx, sy, w, h, X, Y, w, h); if (t > 0) { g.globalAlpha = al * t; g.drawImage(T[b] || T.day, sx, sy, w, h, X, Y, w, h); } if (I.g) { const n = NIGHTNESS[a] * (1 - t) + NIGHTNESS[b] * t; if (n > .2) { g.globalAlpha = Math.min(1, (n - .2) * 1.6) * al * (o.glow ?? 1); g.drawImage(T.glow, sx, sy, w, h, X, Y, w, h); } } g.globalAlpha = 1; }
const s53 = k => k * k * (3 - 2 * k);
// the camera looks at p; the wall is up when that is outside it
const eye53 = () => { const [x, y] = [Math.round(cam.x + W / 2), Math.round(cam.y + H / 2) + 14]; return [x, y]; };
function low53(dt) { const hx = scene === 'haven' ? hero.x + 597 : hero.x, hy = scene === 'haven' ? hero.y + 2198 : hero.y; const pan = X38.pan || V37b.pan || (P51.pan && P51.pan[2] === scene ? P51.pan : null), y = pan ? pan[1] + 10 : hy, inside = y < SY53 - 3 && y > 2150 && hx > 520 && hx < 1790; C53.low += ((inside ? 1 : 0) - C53.low) * Math.min(1, dt * 5); if (Math.abs(C53.low - (inside ? 1 : 0)) < .01) C53.low = inside ? 1 : 0; }
{ const st = story13After; story13After = function (dt) { st(dt); if (scene === 'wild' || scene === 'haven') { init53(); if (C53.ready) low53(dt); } }; }
{ const v0 = wlVisible; wlVisible = function (cx, cy) { const L = v0(cx, cy); return C53.ready ? L.filter(o => !o.w53) : L; }; }
// a piece of wall: its foot stays, everything above slides down behind it as the wall sinks
function wall53(name, x, a, b, t, o = {}) { const I = MAP53.wall53[name], F = I.a[1], hh = I.r[3], d = Math.round(s53(C53.low) * (o.drop ?? 40)), cut = o.cut ?? 28; if (!d) return put53('wall53', name, x, SY53, a, b, t, {x0: o.x0, w: o.w, y0: 0, h: hh});
  put53('wall53', name, x, SY53, a, b, t, {x0: o.x0, w: o.w, y0: cut + d, h: hh - cut - d}); put53('wall53', name, x, SY53, a, b, t, {x0: o.x0, w: o.w, y0: 0, h: cut, dy: d}); }
const see53 = (x, w, top) => { const hx = scene === 'haven' ? hero.x + 597 : hero.x, hy = scene === 'haven' ? hero.y + 2198 : hero.y; return hy < SY53 - 2 && hy > SY53 - top && Math.abs(hx - x) < w ? .34 : 1; };
const fade53 = {}; const al53 = (k, x, w, top) => { const T = see53(x, w, top); fade53[k] = (fade53[k] ?? 1) + (T - (fade53[k] ?? 1)) * .12; return fade53[k]; };
{ const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (!C53.ready || (scene !== 'wild' && scene !== 'haven')) return; const hx = scene === 'haven' ? hero.x + 597 : hero.x; const [ex, ey] = eye53(), fx = scene === 'haven' ? ex + 597 : ex, fy = scene === 'haven' ? ey + 2198 : ey; if (fx < 200 || fx > 2100 || fy < 2500 || fy > 3140) return;
    const seen = gap37Seen(), B0 = 1536, B1 = 1682, gate = [866, 972];
    for (let x = 537; x < 1767; x += 41) { let x1 = Math.min(1767, x + 41); if (x1 > gate[0] + 10 && x < gate[1] - 10) continue; if (x > 1690) continue; if (Math.abs((x + x1) / 2 - fx) > W / 2 + 60) continue; const X = x; let x0 = x;
      if (seen && x1 > B0 && x < B1) { if (x >= B0) continue; x1 = B0; } items_.push({x: (x0 + x1) / 2, y: SY53, hw: (x1 - x0) / 2, hh: 80, d: () => { shade53(x0, x1 - x0, n); wall53('run53', 537, a, b, t, {x0: X - 537, w: x1 - x0}); }}); }
    if (seen) items_.push({x: 1609, y: SY53 - 2.5, hw: 74, hh: 80, d: () => { shade53(B0, 38, n); shade53(1644, 38, n); wall53('breach53', 1609, a, b, t); }});
    items_.push({x: 1714, y: SY53, hw: 25, hh: 80, d: () => { shade53(1690, 12, n); shade53(1727, 12, n); wall53('postern53', 1714, a, b, t); }});
    for (const x of [537, 867, 971, 1673, 1755, 1767]) { if (x === 1767 || Math.abs(x - fx) > W / 2 + 60) continue; items_.push({x, y: SY53 + 2, hw: 34, hh: 144, d: () => { shade53(x - 24, 50, n, 4); const k = 1 - .66 * s53(C53.low) * (Math.abs(hx - x) < 260 ? 1 : 0); put53('wall53', 'tower53', x, SY53 + 2, a, b, t, {al: Math.min(k, al53('t' + x, x, 30, 140))}); }}); } }; }
// the wall's own shadow on the ground in front of it, in three hard steps
function shade53(x, w, n, y = 0) { if (n > .7) return; g.fillStyle = `rgba(38,20,44,${(.2 * (1 - n)).toFixed(3)})`; g.fillRect(x, SY53 + y, w, 14); g.fillRect(x, SY53 + y, w, 9); g.fillRect(x, SY53 + y, w, 4); }
{ const kd = k37Draw; k37Draw = function (name, x, y, a, b, t, al = 1) { if (!C53.ready || Math.abs(y - SY53) > 8 || x < 530 || x > 1775) return kd(name, x, y, a, b, t, al);
    if (name === 'gate37') { shade53(x - 46, 22, n53(a, b, t)); shade53(x + 24, 22, n53(a, b, t)); return put53('wall53', 'gate53', x, y, a, b, t, {al: al * Math.min(al53('gate', x, 60, 130), 1 - .5 * s53(C53.low) * (Math.abs((scene === 'haven' ? hero.x + 597 : hero.x) - x) < 200 ? 1 : 0))}); }
    if (name === 'buttress37' || /^banner_/.test(name)) return; if (name === 'rootgap37') return put53('wall53', 'roots53', x, y, a, b, t, {al}); return kd(name, x, y, a, b, t, al); }; }
const n53 = (a, b, t) => NIGHTNESS[a] * (1 - t) + NIGHTNESS[b] * t;
// ---- under a wall this high he stands lower in the picture, so the battlements and the blossom behind them are in it
{ const c0 = camT; camT = function () { const q = c0(); if (scene !== 'wild' || !C53.ready || V51.back) return q; const x = q[0] + W / 2, y = q[1] + H / 2 + 14; if (x < 420 || x > 1900 || y < 2862 || y > 3070) return q; const k = Math.min(1, (y - 2862) / 14) * Math.min(1, (3070 - y) / 90) * Math.min(1, (x - 420) / 120) * Math.min(1, (1900 - x) / 120); return [q[0], Math.round(q[1] - 44 * s53(k))]; }; }

// ---- PART B · the camp under the slip -------------------------------------------------------------------------------------------------------
{ const sd = slipDraw38; slipDraw38 = function (x, p, v, a, b, t) { if (!C53.ready) return sd(x, p, v, a, b, t); const i = SL38.indexOf(x), mid = i < 0; if (mid && Math.abs(x - GAP37.x) > 2) return; if (mid && C53.mid === frame53 && p > .17) return; if (mid) C53.mid = frame53;
    const Y = WY38 + 18 + p * 30, nm = mid ? 'tongueB' : 'tongue' + i, I = MAP53.slip53[nm], gk = s53(Math.min(1, Math.max(0, (p + .12) / (mid ? .28 : .4)))), top = Y - 10 - gk * (I.a[1] - 6), n = n53(a, b, t);
    g.save(); if (gk < 1) { g.beginPath(); g.moveTo(x - I.a[0], Y + 16); for (let k = 0; k <= 16; k++) { const u = k / 8 - 1; g.lineTo(x + u * I.a[0], Y + 4 - (Y - top) * Math.sqrt(Math.max(0, 1 - u * u)) + ((k * 7) % 5) - 2); } g.lineTo(x + I.a[0], Y + 16); g.closePath(); g.clip(); }
    put53('slip53', nm, x, Y, a, b, t); if (n > .3) put53('slip53', nm, x, Y, 'dusk', 'dusk', 0, {al: .3}); g.restore(); }; }
let frame53 = 0;
{ const kd = k38Draw; k38Draw = function (name, x, y, a, b, t, al = 1, fl = false) { if (C53.ready && name.startsWith('wedge38_')) { const k = 'wedge_' + name.slice(8); return put53('slip53', k, x - 6, y + 2, a, b, t, {al}); } return kd(name, x, y, a, b, t, al, fl); }; }
const slipOn53 = () => ep8On() || r38Past53(); const r38Past53 = () => has3() && !!r3().done8;
const LAY53 = [['wreck', 1420, 2966], ['lamp', 1344, 2944], ['lamp', 1572, 2950], ['lamp', 1716, 2932], ['rubble0', 1642, 2934], ['pile0', 1262, 2924], ['pile2', 1500, 3004], ['pile1', 1586, 2990], ['pile0', 1738, 2972]];
const FLAT53 = [['puddle0', 1452, 2926], ['puddle2', 1556, 2968], ['puddle1', 1352, 2966], ['puddle1', 1652, 2958], ['boards', 1494, 2942], ['boards', 1552, 2944], ['boards', 1610, 2948]];
{ const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { frame53++; vw(items_, a, b, t, n); if (!C53.ready || scene !== 'wild' || !has3() || !(r3().dawn8 || r3().done8)) return; const [ex, ey] = eye53(); if (Math.abs(ex - 1500) > 560 || Math.abs(ey - 2920) > 330) return;
    for (const [k, x, y] of FLAT53) items_.push({x, y: 2790, hw: 34, hh: 12, d: () => { if (C53.low > .5) return; put53('slip53', k, x, y, a, b, t); if (/^puddle/.test(k)) { const h = (anim * .7 + x * .13) % 1; g.fillStyle = `rgba(236,240,246,${(.5 * (1 - h)).toFixed(2)})`; g.fillRect(Math.round(x - 3 - h * 6), y - 1, Math.round(6 + h * 12), 1); } }});
    for (const [k, x, y] of LAY53) items_.push({x, y, hw: 48, hh: 54, d: () => { g.fillStyle = 'rgba(30,16,36,.26)'; if (k !== 'lamp') { g.beginPath(); g.ellipse(x + 3, y - 1, MAP53.slip53[k].r[2] * .46, 4, 0, 0, 7); g.fill(); } put53('slip53', k, x, y, a, b, t); }}); }; }
// the ground there: trodden to mud, with ruts and boot prints, darker and wetter toward the slip
{ const w0 = wlChunkDay; wlChunkDay = function (ci, cj) { const id = w0(ci, cj); if (!C53.ready) return id; const x0 = ci * 256, y0 = cj * 256, d = id.data, T = TURN38.lv; if (x0 > 2980 || x0 + 256 < 0 || y0 + 256 < 2060) return id;
    const mud = has3() && (r3().dawn8 || r3().done8 || r3().done7), wet = mud && !!(r3().dawn8 || r3().done8);
    const E_ = [[0x40, 0x2a, 0x26], [0x57, 0x3a, 0x2c], [0x6e, 0x4b, 0x35], [0x86, 0x5f, 0x41]];
    for (let j = 0; j < 256; j++) for (let i = 0; i < 256; i++) { const k = (j * 256 + i) * 4; if (!d[k + 3]) continue; const x = x0 + i, y = y0 + j; let R = d[k], G = d[k + 1], B = d[k + 2];
      if (T > 0 && B > 96 && B > R * .98 && !(x > 540 && x < 1772 && y > 2140 && y < 2850) && y > 2080 && q38(x, y) > .3) { const u = k >= 1024 ? k - 1024 : k + 1024; d[k] = R = d[u]; d[k + 1] = G = d[u + 1]; d[k + 2] = B = d[u + 2]; }   // the pale flower specks don't belong on turned ground
      if (!mud || x < 1236 || x > 1764 || y < 2856 || y > 3012) continue; if (R > 150 && G > 120 && B > 90 && Math.abs(R - B) < 70) continue;
      const u = (x - 1500) / 258, v = (y - 2898) / 92, m = 1 - Math.hypot(u, v * (v < 0 ? .6 : 1)) + (vn38(x, y, 26, 531) - .5) * .55 + (vn38(x, y, 8, 532) - .5) * .14; if (m < .06) continue;
      const q = vn38(x, y * 1.7, 19, 533) * .7 + vn38(x, y * 1.4, 6, 534) * .3 + (y - 2890) * .0016 - (wet ? .1 : 0); let c = m < .1 ? 3 : q < .34 ? 0 : q < .52 ? 1 : 2;
      const rl = Math.sin((x - 1240) * .011) * 9 + 2972, r1 = y - rl, r2 = r1 - 11; if ((r1 > -2 && r1 < 2) || (r2 > -2 && r2 < 2)) c = 0; else if (Math.abs(r1 + 2.5) < 1 || Math.abs(r2 + 2.5) < 1) c = 3;
      const fx = x % 14, fy = (y + ((x / 14 | 0) % 2) * 7) % 13, fh = wlH(x / 14 | 0, (y + ((x / 14 | 0) % 2) * 7) / 13 | 0, 535); if (fh < .34 && fx > 4 && fx < 8 && fy > 3 && fy < 8) c = fy === 7 ? 3 : 0;
      const Q = E_[c]; d[k] = Q[0]; d[k + 1] = Q[1]; d[k + 2] = Q[2]; }
    return id; }; }
{ let was = ''; const st = story13After; story13After = function (dt) { st(dt); if (scene !== 'wild' || !C53.ready || !has3()) return; const r = r3(), k = (r.done7 ? 1 : 0) + (r.dawn8 || r.done8 ? 2 : 0) + ''; if (k === was) return; was = k; for (const M of [WL_CDAY, WL_CC]) for (const q of [...M.keys()]) { const [i, j] = q.split(',').map(Number); if (i >= 4 && i <= 7 && j >= 11 && j <= 12) M.delete(q); } }; }
// the tufts on turned ground: ochre and rust, not one flat orange
{ const a0 = atl38Build; atl38Build = function () { const was = ATL38.ok; a0(); if (was || !ATL38.ok) return; const T = ATL38.A[1]; for (const m of STATES) { const c = T[m].getContext('2d'); for (const k in ATL38.I) { if (!/^(grass|bush|fern|reeds|btuft|wheat)/.test(k)) continue; const I = ATL38.I[k]; if (I.done53) continue; const [x, y, w, h] = I.r, id = c.getImageData(x, y, w, h), d = id.data; for (let i = 0; i < d.length; i += 4) { if (!d[i + 3] || d[i] < d[i + 1] * 1.25) continue; const L = (d[i] + d[i + 1]) / 2; d[i] = d[i] * .86; d[i + 1] = d[i + 1] * .72 + L * .34; d[i + 2] = d[i + 2] * 1.05; } const key = x + ',' + y; if (!(T.seen53 || (T.seen53 = new Set())).has(m + key)) { T.seen53.add(m + key); c.putImageData(id, x, y); } } } }; }

// ---- PART C · the valley's people --------------------------------------------------------------------------------------------------------
/*FOLKKIT*/
const WHO53 = {drov38: ['valley', 0], bus38: ['valley', 1], bee38: ['valley', 2], fa38: ['valley', 3], fb38: ['valley', 4], car38: ['valley', 5], fnd37a: ['valley', 3], fnd37b: ['valley', 4], g37k: ['guards', 1], g37a: ['guards', 0], g37b: ['guards', 2], guard17a: ['guards', 0], guard17b: ['guards', 2]};
const st53 = new WeakMap();
function col53(f, dt) { const q = st53.get(f) || {x: f.x, y: f.y, t: 0, d: 0, w: 0}; st53.set(f, q); const dx = f.x - q.x, dy = f.y - q.y; if (Math.abs(dx) + Math.abs(dy) > .05 && Math.abs(dx) + Math.abs(dy) < 14) { q.w = anim; q.d = Math.abs(dy) > Math.abs(dx) * 1.3 ? (dy < 0 ? 1 : 0) : dx > 0 ? 2 : 3; } q.x = f.x; q.y = f.y; const mv = anim - q.w < .14 && q.w > 0, s = Math.floor(anim * 6 + f.hx * .1) % 2;
  if (mv) return q.d === 0 ? [s, false] : q.d === 1 ? [4 + s, false] : [2 + s, q.d === 2]; return null; }
{ const df = drawFolk; drawFolk = function (f, a, b, t) { const w = f && WHO53[f.id]; if (!w || !C53.loaded || scene === 'in' ) return df(f, a, b, t); const K = C53.img[w[0]], R = f.face > 0; let c = col53(f);
    if (!c) { const tk = convo && Math.hypot(f.x - hero.x, f.y - hero.y) < 60, right = hero.x > f.x;
      if (w[0] === 'guards') { if (f === KIND37) { const o = (e37().looked || 0) > 1 ? 1 : P51.shut || 0; c = [o >= 1 ? 30 : o > .2 ? 29 : 26, R]; } else c = /^g37/.test(f.id) ? [26, R] : [0, false]; }
      else if (f.lean38) c = [f.id === 'bus38' || f.id === 'car38' ? 27 : 26, false];
      else if (f.ghost38 && ep8On() && !r3().dawn8) c = [Math.floor(anim * 2.4 + f.hx) % 3 ? 7 : 25, false];              // his shoulder's in it
      else if (tk) c = Math.abs(hero.x - f.x) > 14 ? [24, right] : hero.y < f.y - 6 ? [25, false] : [0, false];
      else if (f.id === 'bee38' && r3().done6 && !ep8On()) c = [11, R]; else c = [Math.floor(anim * .5 + f.hx * .37) % 5 === 0 ? 23 : Math.floor(anim * .5 + f.hx * .37) % 7 === 3 ? 24 : 0, R]; }
    else if (/^g37/.test(f.id)) c = [27 + Math.floor(anim * 5) % 2, c[1]];
    if (f.bang > 0) f.bang -= 1 / 60;
    folkKit(K, c[0], w[1], f, a, b, t, c[1]); if (f.lean38 && !convo) zed53(f); }; }
function zed53(f) { for (const o of [0, .5]) { const q = (anim * .4 + f.x * .013 + o) % 1, x = Math.round(f.x + 6 + q * 8), y = Math.round(f.y - 24 - q * 16), P = (c, dx, dy) => { g.fillStyle = c; g.fillRect(x + dx, y + dy, 4, 1); g.fillRect(x + dx + 2, y + dy + 1, 1, 1); g.fillRect(x + dx + 1, y + dy + 2, 1, 1); g.fillRect(x + dx, y + dy + 3, 4, 1); }; g.globalAlpha = Math.sin(q * Math.PI); P('#2a2440', 1, 1); P('#fff6e0', 0, 0); g.globalAlpha = 1; } }
window.__kc1 = {C53, ev: s => eval(s)};
