// ===== kc1.js · the valley lift · PASS 2, THE END OF THE VALLEY =============================================================================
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
  for (const [s, x, y] of [['oak_farm_0', 1560, 2752], ['cherry17_2', 1500, 2746], ['cherry17_0', 1412, 2744]]) { const I = WL_IDX[s]; if (!I) continue; const o = {s, x, y, f: x % 4 > 1, I, tag: 'tree'}, k = (x >> 8) + ',' + (y >> 8); WL_OBJ.push(o); (WL_BUCK.get(k) || WL_BUCK.set(k, []).get(k)).push(o); cgSet(x - 2, y - 2); cgSet(x + 2, y - 2); }
  { const i = CITY_STRINGS.findIndex(q => q[0] === 591 && q[1] === 2905); if (i >= 0) CITY_STRINGS.splice(i, 1); }   // a string of town bulbs hung in the empty air outside the wall
  C53.ready = true; for (const M of [WL_CDAY, WL_CC]) for (const k of [...M.keys()]) { const [i, j] = k.split(',').map(Number); if (i >= 1 && i <= 7 && j >= 10 && j <= 12) M.delete(k); } }
function put53(sh, name, x, y, a, b, t, o = {}) { const T = C53.S[sh], I = MAP53[sh][name]; if (!T || !I) return; let [sx, sy, w, h] = I.r, X = Math.round(x) - I.a[0], Y = Math.round(y) - I.a[1]; if (o.x0 != null) { sx += o.x0; X += o.x0; w = Math.min(w - o.x0, o.w); } if (o.y0 != null) { sy += o.y0; Y += o.y0 + (o.dy || 0); h = o.h; } if (w <= 0 || h <= 0) return; const al = o.al ?? 1;
  g.globalAlpha = al; g.drawImage(T[a] || T.day, sx, sy, w, h, X, Y, w, h); if (t > 0) { g.globalAlpha = al * t; g.drawImage(T[b] || T.day, sx, sy, w, h, X, Y, w, h); } if (I.g) { const n = NIGHTNESS[a] * (1 - t) + NIGHTNESS[b] * t; if (n > .2) { g.globalAlpha = Math.min(1, (n - .2) * 1.6) * al * (o.glow ?? 1); g.drawImage(T.glow, sx, sy, w, h, X, Y, w, h); } } g.globalAlpha = 1; }
const s53 = k => k * k * (3 - 2 * k);
// the camera looks at p; the wall is up when that is outside it
const eye53 = () => { const [x, y] = [Math.round(cam.x + W / 2), Math.round(cam.y + H / 2) + 14]; return [x, y]; };
function low53(dt) { const hx = scene === 'haven' ? hero.x + 597 : hero.x, hy = scene === 'haven' ? hero.y + 2198 : hero.y; const pan = X38.pan || V37b.pan || (P51.pan && P51.pan[2] === scene ? P51.pan : null), y = pan ? pan[1] + 10 : hy, inside = y < SY53 - 3 && y > 2150 && hx > 520 && hx < 1790; C53.low += ((inside ? 1 : 0) - C53.low) * Math.min(1, dt * 5); if (Math.abs(C53.low - (inside ? 1 : 0)) < .01) C53.low = inside ? 1 : 0; }
{ const st = story13After; story13After = function (dt) { st(dt); if (scene === 'wild' || scene === 'haven') { init53(); if (C53.ready) low53(dt); } }; }
{ const v0 = wlVisible; wlVisible = function (cx, cy) { const L = v0(cx, cy); return C53.ready ? L.filter(o => !o.w53 && !(o.h53 && !story.dogGone) && !(camp53() && o.x > 1262 && o.x < 1746 && o.y > 2862 && o.y < 2968 && /^(grass|btuft|fern|reeds|bush|wheat|berry|bloom|flower|tuft|mush)/.test(o.s))) : L; }; }
const camp53 = () => has3() && !!(r3().dawn8 || r3().done8);
// treetops over the battlements. They go when the wall goes: seen from inside, nothing stands between us and him
const TOPS53 = [['oak_farm_0', 596], ['cherry17_1', 652], ['oak_farm_2', 716], ['cherry17_2', 806], ['cherry17_0', 1034], ['oak_farm_0', 1090], ['cherry17_1', 1170], ['oak_farm_2', 1256], ['cherry17_0', 1312], ['cherry17_2', 1372], ['oak_farm_0', 1456], ['cherry17_1', 1520]];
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
    if (C53.low < .98) for (const [s_, x] of TOPS53) { const I = WL_IDX[s_]; if (!I || Math.abs(x - fx) > W / 2 + 60) continue; const y = /^oak/.test(s_) ? 2830 : 2812; items_.push({x, y: SY53 - 8, hw: 44, hh: 100, d: () => { const al = 1 - s53(C53.low); if (al > .05) wlSpr({I, x, y, f: x % 4 > 1}, a, b, t, al); }}); }
    items_.push({x: 1714, y: SY53, hw: 25, hh: 80, d: () => { wall53('postern53', 1714, a, b, t); }});
    for (const x of [537, 867, 971, 1673, 1755, 1767]) { if (x === 1767 || Math.abs(x - fx) > W / 2 + 60) continue; items_.push({x, y: SY53 + 2, hw: 34, hh: 144, d: () => { base53('tower53', x, SY53 + 2, a, b, t, Math.abs(hx - x) < 420, al53('t' + x, x, 30, 140)); }}); } }; }
// the wall's own shadow on the ground in front of it, in three hard steps
function shade53(x, w, n, y = 0) { if (n > .7) return; g.fillStyle = `rgba(38,20,44,${(.2 * (1 - n)).toFixed(3)})`; g.fillRect(x, SY53 + y, w, 14); g.fillRect(x, SY53 + y, w, 9); g.fillRect(x, SY53 + y, w, 4); }
{ const kd = k37Draw; k37Draw = function (name, x, y, a, b, t, al = 1) { if (!C53.ready || Math.abs(y - SY53) > 8 || x < 530 || x > 1775) return kd(name, x, y, a, b, t, al);
    if (name === 'gate37') { shade53(x - 46, 22, n53(a, b, t)); shade53(x + 24, 22, n53(a, b, t)); return base53('gate53', x, y, a, b, t, true, al * al53('gate', x, 60, 130)); }
    if (name === 'buttress37' || /^banner_/.test(name)) return; if (name === 'rootgap37') return put53('wall53', 'roots53', x, y, a, b, t, {al: al * al53('arch', x, 46, 90)}); return kd(name, x, y, a, b, t, al); }; }
// a tower seen from inside the wall: its foot stays solid, the rest of it isn't in the way
function base53(name, x, y, a, b, t, near, al) { const I = MAP53.wall53[name], hh = I.r[3], k = near ? s53(C53.low) : 0, cut = hh - 46 - (I.r[3] - I.a[1]); put53('wall53', name, x, y, a, b, t, {al: (1 - k) * (k > 0 ? 1 : al), x0: 0, w: I.r[2], y0: 0, h: cut}); put53('wall53', name, x, y, a, b, t, {x0: 0, w: I.r[2], y0: cut, h: hh - cut}); if (k > .5) { g.fillStyle = `rgba(20,14,34,${(k * .8).toFixed(2)})`; g.fillRect(Math.round(x) - I.a[0] + (name === 'gate53' ? 6 : 5), Math.round(y) - I.a[1] + cut - 1, I.r[2] - (name === 'gate53' ? 12 : 10), 2); } }
const n53 = (a, b, t) => NIGHTNESS[a] * (1 - t) + NIGHTNESS[b] * t;
// ---- under a wall this high he stands lower in the picture, so the battlements and the blossom behind them are in it
{ const c0 = camT; camT = function () { const q = c0(); if (scene !== 'wild' || !C53.ready || V51.back) return q; const x = q[0] + W / 2, y = q[1] + H / 2 + 14; if (x < 420 || x > 1900 || y < 2862 || y > 3070) return q; const k = Math.min(1, (y - 2862) / 14) * Math.min(1, (3070 - y) / 90) * Math.min(1, (x - 420) / 120) * Math.min(1, (1900 - x) / 120); return [q[0], Math.round(q[1] - 44 * s53(k))]; }; }

// ---- PART B · the camp under the slip -------------------------------------------------------------------------------------------------------
{ const sd = slipDraw38; slipDraw38 = function (x, p, v, a, b, t) { if (!C53.ready) return sd(x, p, v, a, b, t); const whole = r3().dawn8 || X8.fin; if (whole) { if (C53.hill !== frame53) { C53.hill = frame53; put53('slip53', 'hill', GAP37.x, WY38 + 27, a, b, t); if (n53(a, b, t) > .3) { put53('slip53', 'hill', GAP37.x, WY38 + 27, 'dusk', 'dusk', 0, {al: .3}); for (const X of SL38) glow(X, WY38 + 20, 46, 'rgba(255,146,74,A)', .26 * n53(a, b, t)); } } if (r3().dawn8 || SL38.includes(x)) return; }
    const i = SL38.indexOf(x), mid = i < 0; if (mid && Math.abs(x - GAP37.x) > 2) return; if (mid && C53.mid === frame53 && p > .17) return; if (mid) C53.mid = frame53;
    const Y = WY38 + 18 + p * 30, nm = mid ? 'tongueB' : 'tongue' + i, I = MAP53.slip53[nm], gk = s53(Math.min(1, Math.max(0, (p + .12) / (mid ? .28 : .4)))), top = Y - 10 - gk * (I.a[1] - 6), n = n53(a, b, t);
    g.fillStyle = `rgba(14,8,20,${(.34 * gk).toFixed(3)})`; for (const [k, dy] of [[.98, 7], [.88, 11], [.7, 14]]) { g.beginPath(); g.ellipse(x, Y + dy - 6, I.a[0] * k, 7, 0, 0, 7); g.fill(); }
    g.save(); if (gk < 1) { g.beginPath(); g.moveTo(x - I.a[0], Y + 16); for (let k = 0; k <= 16; k++) { const u = k / 8 - 1; g.lineTo(x + u * I.a[0], Y + 4 - (Y - top) * Math.sqrt(Math.max(0, 1 - u * u)) + ((k * 7) % 5) - 2); } g.lineTo(x + I.a[0], Y + 16); g.closePath(); g.clip(); }
    put53('slip53', nm, x, Y, a, b, t); if (n > .3) put53('slip53', nm, x, Y, 'dusk', 'dusk', 0, {al: .3}); g.restore(); if (n > .3 && gk > .3 && ep8On()) { glow(x, Y - 6, mid ? 62 : 46, 'rgba(255,146,74,A)', .3 * n); } }; }
let frame53 = 0;
{ const kd = k38Draw; k38Draw = function (name, x, y, a, b, t, al = 1, fl = false) { if (C53.ready && name.startsWith('door38_')) return put53('slip53', (C53.carry ? 'carry_' : 'stand_') + name.slice(7), x + (C53.carry ? (hero.dir === 2 ? 4 : hero.dir === 3 ? -4 : 0) : 0), y - (C53.carry && !UP37.has(hero.dir) ? 1 : 0), a, b, t, {al}); if (C53.ready && name.startsWith('wedge38_')) { const k = 'wedge_' + name.slice(8); return put53('slip53', k, x - 6, y + 2, a, b, t, {al}); } return kd(name, x, y, a, b, t, al, fl); }; }
{ const dh = drawHero; drawHero = function (...q) { C53.carry = true; try { return dh(...q); } finally { C53.carry = false; } }; }
const slipOn53 = () => ep8On() || r38Past53(); const r38Past53 = () => has3() && !!r3().done8;
const LAY53 = [['wreck', 1420, 2966], ['lamp', 1344, 2944], ['lamp', 1572, 2950], ['lamp', 1716, 2932], ['rubble0', 1642, 2934], ['pile0', 1262, 2924], ['pile2', 1500, 3004], ['pile1', 1586, 2990], ['pile0', 1738, 2972]];
const FLAT53 = [['puddle0', 1452, 2926], ['puddle2', 1556, 2968], ['puddle1', 1352, 2966], ['puddle1', 1652, 2958], ['boards', 1492, 2942], ['boards', 1555, 2943], ['boards', 1618, 2946]];
{ const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { frame53++; vw(items_, a, b, t, n); if (!C53.ready || scene !== 'wild' || !has3()) return; const [ex, ey] = eye53(); if (Math.abs(ex - 1500) > 560 || Math.abs(ey - 2920) > 330) return;
    // the two poles stood right in front of everything: the bulbs hang along the wall instead, hook to hook
    for (let i = items_.length - 1; i >= 0; i--) { const q = items_[i]; if ((q.x === 1394 && q.hh === 90 && q.hw === 200) || (q.x === 1590 && q.y === 2934 && q.hh === 110)) items_.splice(i, 1); }
    for (const q of items_) if (q.hw === 46 && q.hh === 50 && SL38.includes(q.x) || q.hw === 70 && q.hh === 60 && q.x === GAP37.x) q.y -= SL38.includes(q.x) ? 14 : r3().dawn8 ? 14 : 12;
    if (has3() && (r3().dawn8 || X8.fin)) items_.push({x: 1490, y: WY38 + 8, hw: 290, hh: 110, d: () => slipDraw38(SL38[0], .3, 0, a, b, t)});
    if (has3() && (r3().dawn8 || r3().done8 || X8.fin)) items_.push({x: 1605, y: 2701, hw: 80, hh: 130, d: () => put53('slip53', 'scar', 1604, 2862, a, b, t)});
    if (ep8On() && !r3().dawn8 && has3() && r3().done7 && doorsLeft38().length) items_.push({x: STACK38[0] + 24, y: STACK38[1] - 1, hw: 40, hh: 56, d: () => { soft38(STACK38[0] + 26, STACK38[1], 42, 5); put53('slip53', 'rack', STACK38[0] + 24, STACK38[1] - 1, a, b, t); }});   // whoever pushes at it stands in front of it
    if (campUp38()) items_.push({x: 1420, y: SY53 + 1, hw: 200, hh: 90, d: () => { if (C53.low > .3) return; for (const [x0, x1] of [[1257, 1337], [1337, 1417], [1417, 1481], [1481, 1545]]) bulbs38(x0, 2817, x1, 2817, n, 11); }});
    if (!camp53()) return; for (const [k, x, y] of FLAT53) items_.push({x, y: 2790, hw: 34, hh: 12, d: () => { if (C53.low > .5) return; put53('slip53', k, x, y, a, b, t); if (/^puddle/.test(k)) { const h = (anim * .7 + x * .13) % 1; g.fillStyle = `rgba(236,240,246,${(.5 * (1 - h)).toFixed(2)})`; g.fillRect(Math.round(x - 3 - h * 6), y - 1, Math.round(6 + h * 12), 1); } }});
    for (const [k, x, y] of LAY53) items_.push({x, y, hw: 48, hh: 54, d: () => { g.fillStyle = 'rgba(30,16,36,.26)'; if (k !== 'lamp') { g.beginPath(); g.ellipse(x + 3, y - 1, MAP53.slip53[k].r[2] * .46, 4, 0, 0, 7); g.fill(); } put53('slip53', k, x, y, a, b, t); }}); }; }
// first light after the rain: mist lying in the mud, and the sun coming in low under it
{ const no = nightOver; nightOver = function (n, cx, cy) { no(n, cx, cy); if (scene !== 'wild' || !C53.ready || !has3() || !r3().dawn8 || C53.low > .5) return; const k = Math.max(0, Math.min(1, (9.5 - hour) / 2)) * Math.max(0, Math.min(1, (1 - n) * 2)); if (k <= 0 || cx > 1900 || cx + W < 1100 || cy > 3060 || cy + H < 2800) return;
    for (let i = 0; i < 7; i++) { const w = 150 + (i * 37) % 90, sp = 3 + i % 3, x = 1180 + ((i * 131 + anim * sp) % 700), y = 2888 + (i * 29) % 84; g.fillStyle = `rgba(255,232,206,${(.085 * k).toFixed(3)})`; for (let r = 0; r < 5; r++) { const hw = Math.round(w / 2 * Math.sqrt(1 - Math.pow((r - 2) / 2.8, 2)) + Math.sin(anim * .5 + r + i) * 5); g.fillRect(Math.round(x - hw), y + r * 3, hw * 2, 3); if (r > 0 && r < 4) g.fillRect(Math.round(x - hw * .6), y + r * 3, Math.round(hw * 1.2), 3); } }
    g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 4; i++) { const x = 1830 - i * 118, q = .055 * k * (.8 + .2 * Math.sin(anim * .4 + i * 2)); g.fillStyle = `rgba(255,190,110,${q.toFixed(3)})`; for (let j = 0; j < 190; j += 2) g.fillRect(Math.round(x - j * 1.25), 2800 + j, 26 + (j >> 2), 2); } g.restore(); }; }
// the ground there: trodden to mud, with ruts and boot prints, darker and wetter toward the slip
{ const w0 = wlChunkDay; wlChunkDay = function (ci, cj) { const id = w0(ci, cj); if (!C53.ready) return id; const x0 = ci * 256, y0 = cj * 256, d = id.data, T = TURN38.lv; if (x0 > 2980 || x0 + 256 < 0 || y0 + 256 < 2060) return id;
    const mud = has3() && (r3().dawn8 || r3().done8 || r3().done7), wet = mud && !!(r3().dawn8 || r3().done8);
    const E_ = [[0x40, 0x2a, 0x26], [0x57, 0x3a, 0x2c], [0x6e, 0x4b, 0x35], [0x86, 0x5f, 0x41]];
    for (let j = 0; j < 256; j++) for (let i = 0; i < 256; i++) { const k = (j * 256 + i) * 4; if (!d[k + 3]) continue; const x = x0 + i, y = y0 + j; let R = d[k], G = d[k + 1], B = d[k + 2];
      if (T > 0 && (R > 140 && B > 96 && B > R * .98 || R > 205 && G > 190 && B > 150) && !(x > 540 && x < 1772 && y > 2140 && y < 2850) && y > 2080 && q38(x, y) > .3) { const u = [k - 1024, k + 1024, k - 4, k + 4].find(u => u >= 0 && u < 262144 && d[u + 3] && d[u] > d[u + 2] * 1.25); let wet = false; for (const e of [-2048, 2048, -8, 8, -1024, 1024]) if (d[k + e + 3] && d[k + e + 2] > d[k + e] * 1.2 && d[k + e] < 140) wet = true; if (u != null && !wet) { d[k] = R = d[u]; d[k + 1] = G = d[u + 1]; d[k + 2] = B = d[u + 2]; } }   // the pale flower specks don't belong on turned ground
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
{ const s0 = str25Draw; str25Draw = function (s) { if (C53.ready && scene === 'wild' && s[1] > 2860 && s[1] < 2892 && s[0] > 500 && s[0] < 1810) return; return s0(s); }; }
const WHO53 = {nb37a: ['valley', 5], nb37b: ['valley', 2], nb37c: ['valley', 1], guard17: ['guards', 0], g37c: ['guards', 0], nm38: ['valley2', 0], fc38: ['valley2', 1], fb38: ['valley2', 2], trad38: ['valley2', 3], trader37: ['valley2', 3], drov38: ['valley', 0], bus38: ['valley', 1], bee38: ['valley', 2], fa38: ['valley', 3], fb38: ['valley', 4], car38: ['valley', 5], fnd37a: ['valley', 3], fnd37b: ['valley', 4], g37k: ['guards', 1], g37a: ['guards', 0], g37b: ['guards', 2], guard17b: ['guards', 2]};
const LATER53 = {bus: ['valley', 1], scav: ['valley', 5], nm32: ['valley2', 0]};   // the same people out on the road, once the ranch days are over
const st53 = new WeakMap();
function col53(f, dt) { const q = st53.get(f) || {x: f.x, y: f.y, t: 0, d: 0, w: 0}; st53.set(f, q); const dx = f.x - q.x, dy = f.y - q.y; if (Math.abs(dx) + Math.abs(dy) > .05 && Math.abs(dx) + Math.abs(dy) < 14) { q.w = anim; q.d = Math.abs(dy) > Math.abs(dx) * 1.3 ? (dy < 0 ? 1 : 0) : dx > 0 ? 2 : 3; } q.x = f.x; q.y = f.y; const mv = anim - q.w < .14 && q.w > 0, s = Math.floor(anim * 6 + f.hx * .1) % 2;
  if (mv) return q.d === 0 ? [s, false] : q.d === 1 ? [4 + s, false] : [2 + s, q.d === 2]; return null; }
{ const df = drawFolk; drawFolk = function (f, a, b, t) { const w = f && (WHO53[f.id] || story.dogGone && LATER53[f.id]); if (!w || !C53.loaded || scene === 'in' ) return df(f, a, b, t); const K = C53.img[w[0]], R = f.face > 0; let c = col53(f);
    if (!c) { const tk = convo && Math.hypot(f.x - hero.x, f.y - hero.y) < 60, right = hero.x > f.x;
      if (w[0] === 'guards') { if (f === KIND37) { const o = (e37().looked || 0) > 1 ? 1 : P51.shut || 0; c = [o >= 1 ? 30 : o > .2 ? 29 : 26, R]; } else c = /^g37/.test(f.id) ? [26, R] : [0, false]; }
      else if (f.lean38) c = [f.id === 'bus38' || f.id === 'car38' ? 27 : 26, false];
      else if (ep8On() && !r3().dawn8 && (f.ghost38 || X8.fin && Math.abs(f.x - GAP37.x) < 74 && f.y < 2925)) c = [28 + Math.floor(anim * 2.2 + f.hx) % 2, false];              // his shoulder's in it
      else if (ep8On() && s8() < 3 && X8.rain > .3 && !tk) c = [Math.floor(anim * .8 + f.hx * .3) % 3 ? 22 : 23, false];     // out in the rain, waiting for a door to hold
      else if (tk) c = Math.abs(hero.x - f.x) > 14 ? [24, right] : hero.y < f.y - 6 ? [25, false] : [0, false];
      else if (f.id === 'bee38' && r3().done6 && !ep8On()) c = [11, R]; else c = [Math.floor(anim * .5 + f.hx * .37) % 5 === 0 ? 23 : Math.floor(anim * .5 + f.hx * .37) % 7 === 3 ? 24 : 0, R]; }
    else if (/^g37/.test(f.id)) c = [27 + Math.floor(anim * 5) % 2, c[1]];
    if (f.bang > 0) f.bang -= 1 / 60;
    folkKit(K, c[0], w[1], f, a, b, t, c[1]); if (f.lean38 && !convo) zed53(f); }; }
function zed53(f) { for (const o of [0, .5]) { const q = (anim * .4 + f.x * .013 + o) % 1, x = Math.round(f.x + 6 + q * 8), y = Math.round(f.y - 24 - q * 16), P = (c, dx, dy) => { g.fillStyle = c; g.fillRect(x + dx, y + dy, 4, 1); g.fillRect(x + dx + 2, y + dy + 1, 1, 1); g.fillRect(x + dx + 1, y + dy + 2, 1, 1); g.fillRect(x + dx, y + dy + 3, 4, 1); }; g.globalAlpha = Math.sin(q * Math.PI); P('#2a2440', 1, 1); P('#fff6e0', 0, 0); g.globalAlpha = 1; } }
// a fish lying in the middle of the dry pond could only be reached from behind it
for (const q of INTERACT.haven) if (q.label === 'to scoop it up') q.r = 66;
window.__kc1 = {C53, ev: s => eval(s)};

// ---- PART D · the night he goes in: past the lamps it is properly dark, and a guard's lamp is the brightest thing in the street ---------------
const N53 = {k: 0, c: null, q: null};
const lamp53 = q => { const s = Math.cos(q.ang) >= 0 ? 1 : -1; return [Math.round(q.f.x + s * 9), Math.round(q.f.y - 11), s]; };
const beams53 = () => { const L = G37.filter(q => q.f.when()); if (KIND37.when() && !shut51(KG37)) L.push(KG37); return L.filter(q => q.rays && q.rays.length); };
// the beam leaves the lamp in his hand, not his boots. It is painted pixel by pixel: bright by the glass, breaking up into the dark, a ragged end,
// and whoever stands in it keeps the light off the ground behind them
const BY53 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16), BM53 = new Map();
function beam53(q) { const R = q.rays, [ox, oy] = lamp53(q); let x0 = ox, x1 = ox, y0 = oy, y1 = oy; for (const [x, y] of R) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } x0 = Math.floor(x0) - 2; y0 = Math.floor(y0) - 2; const w = Math.ceil(x1) + 3 - x0, h = Math.ceil(y1) + 3 - y0; if (w > 260 || h > 260) return null;
  let B = BM53.get(q); if (!B) { const c = document.createElement('canvas'); BM53.set(q, B = {c, k: c.getContext('2d')}); } if (B.c.width !== w || B.c.height !== h) { B.c.width = w; B.c.height = h; }
  const A = R.map(([x, y]) => [Math.atan2(y - oy, x - ox), Math.hypot(x - ox, y - oy)]), m = A[A.length >> 1][0], rel = a => Math.atan2(Math.sin(a - m), Math.cos(a - m)); for (const u of A) u[0] = rel(u[0]); A.sort((u, v) => u[0] - v[0]); const a0 = A[0][0], a1 = A[A.length - 1][0], id = B.k.createImageData(w, h), d = id.data, hot = Math.min(1, q.det || 0), fl = 1 + .05 * Math.sin(anim * 9 + q.f.x);
  const hd = Math.hypot(hero.x - ox, hero.y - 6 - oy), ha = rel(Math.atan2(hero.y - 5 - oy, hero.x - ox)), hw = Math.atan2(5.5, Math.max(8, hd));
  if (a1 > a0) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x0 + i, Y = y0 + j, dx = X - ox, dy = Y - oy, r = Math.hypot(dx, dy); if (r < 2) continue; const an = rel(Math.atan2(dy, dx)); if (an < a0 || an > a1) continue; const f = (an - a0) / (a1 - a0) * (A.length - 1), n = Math.min(A.length - 2, f | 0), len = A[n][1] + (A[n + 1][1] - A[n][1]) * (f - n); if (r > len) continue;
    const e = Math.min(1, (an - a0) / (a1 - a0) * 5, (a1 - an) / (a1 - a0) * 5), u = r / len; let v = (1 - u * u * .92) * (.55 + .45 * e); if (hd > 8 && r > hd && Math.abs(an - ha) < hw) v *= .12; const z = BY53[(Y & 3) * 4 + (X & 3)], L = Math.floor(v * 5 + z) / 5; if (L <= 0) continue; const k = (j * w + i) * 4; d[k] = 255; d[k + 1] = 190 - hot * 34; d[k + 2] = 96 - hot * 30; d[k + 3] = Math.min(255, 255 * L * .5 * fl * (1 + hot * .3)); }
  B.k.putImageData(id, 0, 0); return [B.c, x0, y0, m]; }
{ const c0 = drawCone37; drawCone37 = function (q) { if (shut51(q)) return; const R = q.rays; if (!R || !R.length) return; const [ox, oy] = lamp53(q); if (Math.abs(ox - cam.x - W / 2) > W / 2 + 160 || Math.abs(oy - cam.y - H / 2) > H / 2 + 160) return; const B = beam53(q); if (!B) return c0(q); g.save(); g.globalCompositeOperation = 'lighter'; g.drawImage(B[0], B[1], B[2]);
    const m = R[R.length >> 1], len = Math.hypot(m[0] - ox, m[1] - oy), sp0 = q === KG37 ? .26 * (1 - (P51.shut || 0)) : .26; for (let i = 0; i < 9; i++) { const u = (i * .37 + anim * (.05 + (i % 3) * .02)) % 1, sp = Math.sin(anim * .8 + i * 2.1) * sp0, x = ox + Math.cos(B[3] + sp) * len * u, y = oy + Math.sin(B[3] + sp) * len * u; g.fillStyle = `rgba(255,228,160,${(.7 * Math.sin(u * Math.PI)).toFixed(2)})`; g.fillRect(Math.round(x), Math.round(y), 1, 1); }
    g.restore(); }; }
// as he shuts it he lowers it: the light slides off the boy's face, down to the ground between them
{ const n0 = cone37; cone37 = function (q, len) { return n0(q, q === KG37 && P51.shut ? len * (1 - .55 * P51.shut) : len); }; }
{ const l0 = drawLantern37; drawLantern37 = function (q) { l0(q); if (shut51(q)) return; const [x, y] = lamp53(q); glow(x, y, 9, 'rgba(255,226,150,A)', .5); }; }
{ const no = nightOver; nightOver = function (n, cx, cy) { no(n, cx, cy); if (scene !== 'wild' || !C53.ready) { N53.k = 0; return; } const hx = hero.x, hy = hero.y, inside = night5() && e37().night && n > .5 && hx > 520 && hx < 1790 && hy > 2150 && hy < SY53 + 24; const kind = KIND37.when() && P51.pan ? 1 : 0; N53.k += ((inside ? .56 + .14 * kind : 0) - N53.k) * .05; if (N53.k < .02) return;
    if (!N53.c) { N53.c = document.createElement('canvas'); N53.q = N53.c.getContext('2d'); } const c = N53.c, q = N53.q, M = 24; N53.n = (N53.n || 0) + 1; const show = () => { g.globalAlpha = N53.k; g.drawImage(N53.c, N53.x, N53.y); g.globalAlpha = 1; }; if (N53.n % 3 && c.width === W + M * 2 && Math.abs(cx - M - N53.x) < 20 && Math.abs(cy - M - N53.y) < 20) return show();   // painted every third frame, with a margin to slide in
    if (c.width !== W + M * 2 || c.height !== H + M * 2) { c.width = W + M * 2; c.height = H + M * 2; } cx = N53.x = Math.round(cx) - M; cy = N53.y = Math.round(cy) - M; const W2 = c.width, H2 = c.height; q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, W2, H2); q.fillStyle = '#04071a'; q.fillRect(0, 0, W2, H2); q.globalCompositeOperation = 'destination-out';
    const hole = (x, y, r, al, sq = .72) => { x -= cx; y -= cy; if (x < -r || x > W2 + r || y < -r || y > H2 + r) return; for (const [k, w] of [[1, .13], [.9, .15], [.8, .18], [.7, .22], [.6, .28], [.5, .35], [.4, .45], [.3, .6]]) { q.fillStyle = `rgba(0,0,0,${(al * w).toFixed(3)})`; q.beginPath(); q.ellipse(Math.round(x), Math.round(y), r * k, r * k * sq, 0, 0, 7); q.fill(); } };
    hole(hx, hy - 10, 42, .75); for (const [x, y, r] of WL_LAMPS) hole(x, y + 14, (r || 26) * 1.9, .9, .9);
    for (const [x, y, w] of LIT53()) hole(x, y, w * .62, .8, .8);
    for (const b of beams53()) { const [ox, oy] = lamp53(b); hole(b.f.x, b.f.y - 14, 34, 1, 1); for (const k of [1, .8, .56]) { q.fillStyle = 'rgba(0,0,0,.6)'; q.beginPath(); q.moveTo(ox - cx, oy - cy); for (const [x, y] of b.rays) q.lineTo(Math.round(ox + (x - ox) * k - cx), Math.round(oy + (y - oy) * k - cy)); q.closePath(); q.fill(); } }
    if (KIND37.when() && shut51(KG37)) hole(KIND37.x, KIND37.y - 14, 22, .45, 1);
    show(); }; }
let lit53 = null; function LIT53() { return lit53 || (lit53 = WL_OBJ.filter(o => o.x > 540 && o.x < 1770 && o.y > 2150 && o.y < 2850 && /^(c_house|c_cottage|lane_)/.test(o.s)).map(o => [o.x, o.y - 24, o.I.r[2]])); }
// the one who looks away does it alone: with another lamp in the picture his shutter means nothing
for (const q of G37) { const w0 = q.f.when; q.f.when = () => w0() && !(KIND37.when() && (e37().looked || 0) < 2); }

// ---- PART E · the lanes either side of the wall ---------------------------------------------------------------------------------------------
// the sides of the little cliffs came out as thin upright strips of rock with stepped ends: hedgerow and small trees grow along them now (nothing new to walk into)
const HEDGE53 = [[317, 2046, 2206], [444, 2184, 2278], [430, 2282, 2346], [415, 2350, 2402], [401, 2404, 2482], [414, 2486, 2552], [364, 2604, 2738], [347, 2744, 2788], [362, 2796, 2850], [376, 2854, 2898], [331, 2246, 2300], [1933, 2526, 2566], [1913, 2568, 2582], [1900, 2584, 2628], [1883, 2632, 2646], [1863, 2650, 2662], [1846, 2666, 2676], [2008, 2530, 2602], [1992, 2612, 2672], [2021, 2486, 2524]];
{ const i0 = init53; let done = false; init53 = function () { i0(); if (!C53.ready || done) return; done = true; const ok = L => L.filter(k => WL_IDX[k]), B = ok(['bush_wild_0', 'bush_scrub_1', 'bush_wild_3', 'bush_scrub_0', 'bush_scrub_2']), K = ok(['oak_gold_4', 'pine_scrubpine_1', 'oak_scrub_4', 'cherry17_1', 'pine_spruce_2', 'oak_deep_4', 'cherry17_2', 'oak_scrub_3', 'pine_spruce_1', 'oak_hedge_4', 'cherry17_0', 'pine_scrubpine_2']);
    for (const [x, y0, y1] of HEDGE53) for (let y = y0 + 13, n = 0; y <= y1 + 9; n++) { const big = n % 3 !== 2, S = big ? K : B, s = S[((wlH(x, y0, 542) * 97 | 0) + n * 5) % S.length], q = {s, x: x + Math.round((wlH(x, y, 543) - .5) * (big ? 15 : 26)), y, f: wlH(x, y, 544) > .5, I: WL_IDX[s], h53: true, tag: big ? 'tree' : undefined}, k = (q.x >> 8) + ',' + (y >> 8); y += big ? 9 + (wlH(x, y, 541) * 7 | 0) : 8; WL_OBJ.push(q); (WL_BUCK.get(k) || WL_BUCK.set(k, []).get(k)).push(q); } }; }
