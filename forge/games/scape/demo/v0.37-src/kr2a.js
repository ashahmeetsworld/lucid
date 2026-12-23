// ===== kr2.js · v0.37 · ROUND 2, THE VALLEY (eps 4-5) AND THE FIRST HAVEN, EXPANDED ============================================
// Part A · the haven: a second hill north of the lane with the great tree, the families' houses round it and their signboards, a stair
// up from the lane's east end and a level path from the old hill's homes; a new gatehouse; banners; the south wall where the roots
// come through (closed until the crack opens it). All of it is drawn by art/hill.py by day and graded here like every outland prop.
// ===============================================================================================================================
const K37 = {A: __KIT37_IDX__, ready: false, C: {}, glow: null, img: null, gone: new Set()};
const HILL37 = {x: 1230, y: 2170, w: 530, h: 350, cap: 2392, foot: 2408, stair: [1712, 1750], tree: [1548, 2338]};
const HOUSES37 = [['h37_grey', 1290, 2262, 62, 22], ['h37_dust', 1370, 2260, 68, 24], ['h37_green', 1290, 2364, 66, 26], ['h37_brick', 1376, 2364, 72, 26], ['h37_seventh', 1694, 2344, 68, 24]];
// the families' boards on the houses that were already there: the old hill's four homes and two on the south row
const SIGNS37 = [['sun', 597 + 36, 2198 + 144], ['fish', 597 + 448, 2198 + 142], ['bell', 597 + 178, 2198 + 146], ['moon', 597 + 552, 2198 + 142]];
const GAP37 = {x: 1609, y: 2858, hw: 17};
const LAMPS37 = [[1442, 2388], [1640, 2388], [1250, 2292], [1700, 2496]];
// the wall over the roots: down from the end of ep 4 (seen), a way through while ep 5 runs (open), planked over by the town after that
const gap37Seen = () => { const s = S17(); return !!(s.v37 && s.v37.crack >= 5) || !!(E32().paid) || !!s.vouched; };
const gap37Open = () => { const s = S17(); return !!(s.v37 && s.v37.crack >= 5) && !s.v37.done5 && !E32().paid && !s.vouched; };
function e37() { const s = S17(); return s.v37 || (s.v37 = {}); }

function k37Init() {
  if (K37.ready || !K37.img || typeof WL_READY === 'undefined' || !WL_READY || !WL_BUCK.size) return;
  const cv_ = im => { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); return c; };
  K37.C.day = cv_(K37.img[0]); K37.glow = cv_(K37.img[1]); const id = K37.C.day.getContext('2d').getImageData(0, 0, K37.C.day.width, K37.C.day.height);
  for (const m of STATES) if (m !== 'day') K37.C[m] = toCanvas(wlGrade(id, m, true));
  const G = K37.A.hill37.r; K37.G = K37.C.day.getContext('2d').getImageData(G[0], G[1], G[2], G[3]);
  // clear the old field: tufts and boulders under the paths, the houses and the tree
  const paved = (x, y) => { const i = x - HILL37.x, j = y - HILL37.y; return i >= 0 && j >= 0 && i < G[2] && j < G[3] && K37.G.data[(j * G[2] + i) * 4 + 3] > 0; };
  const inHouse = (x, y) => HOUSES37.some(([, hx, hy, w, d]) => x > hx - w / 2 - 8 && x < hx + w / 2 + d + 6 && y > hy - d - 14 && y < hy + 8);
  const camp = o => o.x > 1390 && o.x < 1690 && o.y > 2862 && o.y < 2965 && /^(boulder|rock|grass|bloom|bush|fern)/.test(o.s);
  const beat37 = o => o.x > 1375 && o.x < 1580 && o.y > 2766 && o.y < 2822 && /^(boulder|rock)/.test(o.s);        // the night guard's line
  const drop = o => { if (camp(o) || beat37(o)) return true; if (o.x < HILL37.x || o.x > 1757 || o.y < 2160 || o.y > 2520) return false; if (/^(shedx17|sack|pots|hw|htower|wall|lamppost|bench)/.test(o.s) && o.y < 2210) return false;
    if (/^boulder|^rock/.test(o.s)) return o.y > 2205; return o.y < 2492 && (paved(o.x, o.y) || paved(o.x, o.y - 3) || inHouse(o.x, o.y) || Math.hypot((o.x - HILL37.tree[0]) / 130, (o.y - HILL37.tree[1]) / 46) < 1 || (o.y > 2388 && o.y < 2414)); };
  const swap = o => (o.s === 'gatearch' && Math.abs(o.x - 919) < 4 && Math.abs(o.y - 2858) < 6) || (/^(banner|torch)$/.test(o.s) && Math.abs(o.x - 919) < 60 && Math.abs(o.y - 2858) < 8);
  for (const [k, b] of WL_BUCK) for (let i = b.length - 1; i >= 0; i--) { const o = b[i];
    if (drop(o)) { b.splice(i, 1); if (/^boulder|^rock/.test(o.s)) for (let y = -12; y <= 4; y += 4) for (let x = -20; x <= 20; x += 4) cgSet(o.x + x, o.y + y, 0); K37.gone.add(o); }
    else if (swap(o)) { b.splice(i, 1); K37.gone.add(o); }
    else if (o.s === 'hw2_3' && o.x > 530 && o.x < 1775 && o.y > 2140 && o.y < 2870) { const h = (o.x >> 5) % 3; o.s = 'hw2_' + h; o.I = WL_IDX[o.s] || o.I; }
    else if (/^hw2_/.test(o.s) && Math.abs(o.y - GAP37.y) < 3 && Math.abs(o.x - GAP37.x) < 40) o.gap37 = true; }
  for (const [x, y] of LAMPS37) { const o = wlAdd('lamppost', x, y); if (o) { const k = (o.x >> 8) + ',' + (o.y >> 8); (WL_BUCK.get(k) || WL_BUCK.set(k, []).get(k)).push(o); if (o.I.b) for (const p of o.I.b) cgPoly(p, o.x, o.y, false); WL_LAMPS.push([x, y - 30, 30]); } }
  for (const [s, x, y] of [['bench', 1492, 2389], ['bench', 1604, 2389], ['pots', 1418, 2370], ['planter', 1470, 2288], ['planter2', 1640, 2290], ['barrelfl', 1338, 2366], ['pots', 1246, 2264], ['aframe', 1742, 2350]].filter(q => WL_IDX[q[0]])) {
    const o = wlAdd(s, x, y); if (!o) continue; const k = (o.x >> 8) + ',' + (o.y >> 8); (WL_BUCK.get(k) || WL_BUCK.set(k, []).get(k)).push(o); if (o.I.b) for (const p of o.I.b) cgPoly(p, o.x, o.y, false); }
  for (const [, x, y, w] of HOUSES37) if (y > 2300 && x < 1600) WL_LAMPS.push([x + 20, y - 26, 20]);
  for (const k of [...WL_CDAY.keys()]) { const [i, j] = k.split(',').map(Number); if (i >= 4 && i <= 6 && j >= 8 && j <= 9) WL_CDAY.delete(k); }
  for (const k of [...WL_CC.keys()]) { const [i, j] = k.split(',').map(Number); if (i >= 4 && i <= 6 && j >= 8 && j <= 9) WL_CC.delete(k); }
  K37.ready = true;
}
{ const im = [new Image(), new Image()]; let n = 0; im.forEach(i => i.onload = () => { if (++n === 2) { K37.img = im; k37Init(); } }); im[0].src = 'data:image/png;base64,__KIT37_PNG__'; im[1].src = 'data:image/png;base64,__KIT37_GLOW__'; }
// the hill's ground goes into the day chunk, so every light state grades it with the grass round it
{ const w0 = wlChunkDay; wlChunkDay = function (ci, cj) { const id = w0(ci, cj); if (!K37.G) return id; const x0 = ci * 256, y0 = cj * 256, G = K37.G;
    if (x0 >= HILL37.x + G.width || x0 + 256 <= HILL37.x || y0 >= HILL37.y + G.height || y0 + 256 <= HILL37.y) return id;
    for (let j = Math.max(0, HILL37.y - y0); j < Math.min(256, HILL37.y + G.height - y0); j++) for (let i = Math.max(0, HILL37.x - x0); i < Math.min(256, HILL37.x + G.width - x0); i++) {
      const q = ((j + y0 - HILL37.y) * G.width + (i + x0 - HILL37.x)) * 4; if (!G.data[q + 3]) continue; const p = (j * 256 + i) * 4; if (!id.data[p + 3]) continue; for (let c = 0; c < 4; c++) id.data[p + c] = G.data[q + c]; }
    return id; }; }
{ const v0 = wlVisible; wlVisible = function (cx, cy) { const L = v0(cx, cy); if (!K37.ready || !gap37Seen()) return L; return L.filter(o => !o.gap37); }; }

function k37Draw(name, x, y, a, b, t, al = 1) { const I = K37.A[name]; if (!I || !K37.ready) return; const [sx, sy, w, h] = I.r, X = Math.round(x) - I.a[0], Y = Math.round(y) - I.a[1];
  const D = k => K37.C[k] || K37.C.day; g.globalAlpha = al; g.drawImage(D(a), sx, sy, w, h, X, Y, w, h); if (t > 0) { g.globalAlpha = al * t; g.drawImage(D(b), sx, sy, w, h, X, Y, w, h); }
  if (I.g) { const n = NIGHTNESS[a] * (1 - t) + NIGHTNESS[b] * t; if (n > .2) { g.globalAlpha = Math.min(1, (n - .2) * 1.6) * al; g.drawImage(K37.glow, sx, sy, w, h, X, Y, w, h); } }
  g.globalAlpha = 1; }
const k37Item = (name, x, y, a, b, t, o = {}) => ({x, y: o.sort ?? y, hw: o.hw ?? K37.A[name].r[2] / 2, hh: o.hh ?? K37.A[name].a[1], occ: o.occ, d: () => k37Draw(name, x, y, a, b, t)});
const BUTT37 = [[617, 2858], [745, 2858], [1097, 2858], [1257, 2858], [1417, 2858], [665, 2150], [857, 2150], [1049, 2150], [1289, 2150], [1705, 2150]];
const BAN37 = [['fish', 681, 2858], ['sun', 809, 2858], ['bell', 1033, 2858], ['leaf', 1177, 2858], ['moon', 1337, 2858], ['wheel', 1497, 2858]];
let seventh37 = () => 0;                                                      // part B: how far the crack has got with the seventh house
{ const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (!K37.ready) { k37Init(); return; } if (scene !== 'wild' && scene !== 'haven') return;
    const hx = scene === 'haven' ? hero.x + 597 : hero.x, hy = scene === 'haven' ? hero.y + 2198 : hero.y; if (hx < 100 || hx > 2200 || hy < 1700 || hy > 3300) return;
    for (const [nm, x, y] of HOUSES37) items_.push(k37Item(nm === 'h37_seventh' ? nm + seventh37() : nm, x, y, a, b, t, {occ: true}));
    items_.push(k37Item('tree37', HILL37.tree[0], HILL37.tree[1], a, b, t, {occ: true, hw: 90}));
    items_.push(k37Item('gate37', 919, 2858, a, b, t));
    items_.push({x: 1247, y: 2490, hw: 12, hh: 98, d: () => endWall37(n)});
    for (const [x, y] of BUTT37) items_.push(k37Item('buttress37', x, y, a, b, t, {sort: y + .5}));
    for (const [f, x, y] of BAN37) items_.push(k37Item('banner_' + f, x, y, a, b, t, {sort: y + .4}));
    if (gap37Seen()) items_.push(k37Item('rootgap37', GAP37.x, GAP37.y, a, b, t, {sort: GAP37.y - 2}));
    if (gap37Seen() && !gap37Open()) items_.push({x: GAP37.x, y: GAP37.y + 1, hw: 24, hh: 40, d: () => planks37(n)});
    items_.push(k37Item('rootmark37', 1530, 2874, a, b, t)); }; }
// the terrace in the square stopped dead at the edge of its picture: the last shop gets its own end wall, going back like every other house's
function endWall37(n) { const mix = (d, k) => { const p = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)), A = p(d), B = p(k), q = Math.min(1, n * 1.15); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * q)).join()})`; };
  const W1 = mix('#3f6da8', '#1c2a58'), W2 = mix('#345c92', '#17234c'), O = mix('#2a2030', '#0c0e24'), T = mix('#2f7a68', '#1a2f50'), R1 = mix('#3f9478', '#223c5c'), R2 = mix('#35846c', '#1e3554'), R3 = mix('#2f7462', '#1a2f4c'), S1 = mix('#6a6358', '#23284a'), S2 = mix('#8a8272', '#2c3258');
  for (let i = 0; i < 21; i++) { const x = 1237 + i, top = Math.round(2427 - i * 1.6), bot = Math.round(2493 - i), last = i === 20; for (let y = 2395; y < top; y++) { const v = (x + (y >> 1)) % 6; g.fillStyle = y === 2395 ? O : v < 2 ? R3 : v < 4 ? R2 : R1; g.fillRect(x, y, 1, 1); } for (let y = top; y <= bot; y++) { const v = y + i; g.fillStyle = last || y === bot ? O : y - top < 3 ? (y === top ? O : T) : y > bot - 8 ? (((v >> 2) + (i >> 2)) % 2 ? S1 : S2) : v % 5 === 0 ? W2 : W1; g.fillRect(x, y, 1, 1); } } }
function planks37(n) { const c = n > .5 ? ['#2a2638', '#4a4258', '#5c526a'] : ['#4a2e1c', '#9a6c40', '#c08a54'], X = GAP37.x, Y = GAP37.y;   // new boards nailed over a hole, in a hurry
  for (const [dx, dy, w, s] of [[-20, -24, 40, -1], [-22, -15, 43, 1], [-19, -7, 39, 0]]) for (let i = 0; i < w; i++) { const y = Y + dy + Math.round(s * i / 14); g.fillStyle = c[0]; g.fillRect(X + dx + i, y - 1, 1, 7); g.fillStyle = i === 3 || i === w - 4 ? c[0] : c[1]; g.fillRect(X + dx + i, y, 1, 5); g.fillStyle = c[2]; g.fillRect(X + dx + i, y, 1, 1); } }
// the boards on the old hill's homes are drawn in the haven's own scene (and through its window, from outside)
{ const dh = drawHaven; drawHaven = function (a, b, t, n, cx, cy) { const r = dh.apply(this, arguments); if (!K37.ready) return r; g.save(); g.setTransform(1, 0, 0, 1, -cx, -cy);
    for (const [f, x, y] of SIGNS37) { const X = x - 597, Y = y - 2198; if (hero.y - (scene === 'haven' ? 0 : 2198) < Y + 20 && Math.abs(hero.x - (scene === 'haven' ? 0 : 597) - X) < 14) continue; k37Draw('sign_' + f, X, Y, a, b, t); }
    haven37Over(a, b, t, n); g.restore(); return r; }; }
let haven37Over = () => {};
// ---- what's solid up there
function hill37Block(x, y) {
  if (x < 1200 || x > 1770 || y < 2130 || y > 2900) return false;
  if (y > 2390 && y < 2410 && x > 1232 && (x < HILL37.stair[0] || x > HILL37.stair[1])) return true;
  if (y >= 2384 && y < 2476 && ((x > HILL37.stair[0] - 7 && x < HILL37.stair[0]) || (x >= HILL37.stair[1] && x < 1757))) return true;
  for (const [, hx, hy, w, d] of HOUSES37) if (y <= hy + 1 && y >= hy - d) { const k = hy - y; if (x > hx - w / 2 + k - 3 && x < hx + w / 2 + k + 3) return true; }
  if (x > 1236 && x < 1250 && y > 2428 && y < 2495) return true;                                                       // the blue shop's end wall
  const [tx, ty] = HILL37.tree; if (((x - tx) / 50) ** 2 + ((y - ty + 2) / 12) ** 2 < 1) return true;
  if (y > 2866 && y < 2876 && x > 1508 && x < 1552) return true;
  return false; }
{ const wb = wlBlock; wlBlock = function (x, y) { if (scene === 'wild' && x > 1200 && x < 1770 && y > 2130 && y < 2900) {
      if (gap37Open() && Math.abs(x - GAP37.x) < GAP37.hw && y > 2836 && y < 2866) return false;
      if (x > 1222 && x < 1252 && y > 2371 && y < 2393) return false;                      // the way through to the old hill's path
      if (hill37Block(x, y)) return true;
      if (x > HILL37.stair[0] && x < HILL37.stair[1] && y > 2380 && y < 2500) return false; }
    return wb.apply(this, arguments); }; }
// ---- the old hill's path runs on east: two ends of one path, no fade
SCENES.haven.doors.push(edge(632, 640, 178, 193, 'wild', [1243, 2382], 3, 'e'));
SCENES.wild.doors.push(edge(1229, 1237, 2374, 2391, 'haven', [626, 184], 2, 'w'));
// ---- things to look at
const look37 = (sc, x, y, r, badge, fn) => INTERACT[sc].push({x, y, r, label: 'to look', badge, act: () => fn()});
