// =====================================================================================================================
// TASTE · the street, drawn twice from one plan: dead (the entrance, up in the city) and neon (the underside). DRAFT, 25 Dec 2026.
// Looks: Ashah's city and Taste pictures, painted by hand in code. Never a pixel of the pictures themselves.
// =====================================================================================================================
const TB = 232, TK = 262, TR = 267, TN = 318, TE = 334;                                     // shopfront foot, far kerb, road, near kerb, the edge
const TS = [                                                                                 // the plan: x, width, height, hue, sign, kind
  {x: 0, w: 92, h: 116, hue: 2, sg: 'moon', k: 0}, {x: 96, w: 82, h: 96, hue: 1, sg: 'eye', k: 1}, {x: 198, w: 84, h: 118, hue: 0, sg: 'hand', k: 2}, {x: 286, w: 88, h: 100, hue: 2, sg: 'star', k: 0},
  {x: 376, w: 124, h: 104, cat: 1}, {x: 502, w: 84, h: 112, hue: 1, sg: 'die', k: 1}, {x: 590, w: 72, h: 94, hue: 0, sg: 'key', k: 2}, {x: 682, w: 118, h: 120, hue: 2, sg: 'hat', k: 0}];
const CATX = 438, THUE = [['#ff2f86', '#7c1a4c', '#3a0e2a', '255,47,134'], ['#48e0e8', '#1a5a74', '#0c2636', '72,224,232'], ['#ffc650', '#8a5a24', '#33200f', '255,198,80']];
const SGN = {                                                                                 // the signs: bent glass, no words
  eye: ['.....#####.....', '..###.....###..', '.#....###....#.', '#....#####....#', '#....##.##....#', '#....#####....#', '.#....###....#.', '..###.....###..', '.....#####.....'],
  hand: ['....#.#....', '..#.#.#.#..', '..#.#.#.#..', '..#.#.#.#..', '#.#######..', '##.......#.', '.#...#...#.', '.#..###..#.', '..#..#..#..', '..#.....#..', '...#####...'],
  star: ['......#......', '......#......', '.....#.#.....', '######.######', '.#.........#.', '..#.......#..', '...#.....#...', '..#...#...#..', '..#..#.#..#..', '.#.##...##.#.', '.##.......##.'],
  die: ['...#######.', '..#.....##.', '.#.#...#.#.', '#######..#.', '#.....#.##.', '#.#.#.#..#.', '#..#..#.##.', '#.#.#.#.#..', '#.....##...', '#######....'],
  key: ['..####.......', '.#....#......', '#..##..######', '#..##..#.#..#', '.#....#..#.##', '..####...#...'],
  moon: ['...####..', '..##.....', '.##...#..', '.#...###.', '.#....#..', '.##......', '..##...#.', '...####..'],
  hat: ['....#####....', '...#.....#...', '...#.....#...', '...#######...', '...#######...', '..##.....##..', '.############', '#...........#', '.###########.']};
function tSign(P, s, col, core) { const R = SGN[s.sg], w = R[0].length, x0 = s.sx - w, y0 = s.sy - R.length; R.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === '#') { P(col, x0 + i * 2, y0 + j * 2, 2, 2); if (core) P(core, x0 + i * 2, y0 + j * 2, 1, 1); }; }); }
for (const s of TS) if (!s.cat) { s.sx = s.x + (s.w >> 1); s.sy = TB - 60; }

function tFront(P, s, neon, rn) {
  const {x, w, h} = s, top = TB - h, H_ = THUE[s.hue], gf = 40, a = neon ? '#0e0818' : ['#4b3d40', '#3d4a52', '#514a3e'][s.k], a2 = neon ? H_[2] : ['#413438', '#344048', '#464036'][s.k], ln = neon ? H_[0] : ['#241c22', '#1c252c', '#262219'][s.k], md = neon ? H_[1] : ['#5e4e50', '#4e5e66', '#655c4c'][s.k];
  P(ln, x, top - 13, w, h + 13); P(neon ? '#150c24' : ['#5c5054', '#51606a', '#645e52'][s.k], x + 1, top - 12, w - 2, 11);        // roof, seen from above
  P(md, x + 3, top - 10, w - 6, 1); P(a2, x + 1, top - 3, w - 2, 2);
  if (s.k !== 1) { P(ln, x + 10, top - 22, 20, 13); P(md, x + 11, top - 21, 18, 11); P(a2, x + 13, top - 18, 14, 6); for (let i = 0; i < 4; i++) P(ln, x + 14 + i * 3, top - 17, 1, 4); }  // a roof box
  P(a, x + 1, top, w - 2, h - 1);
  for (let j = top + 3; j < TB - gf; j += 4) for (let i = x + 2 + (j >> 2) % 2 * 4; i < x + w - 6; i += 8) if (rn() < (neon ? .34 : .6)) { P(a2, i, j, 7, 1); if (rn() < .4) P(a2, i, j, 1, 4); }
  if (neon) { P(H_[1], x + 1, top, 1, h); P(H_[1], x + w - 2, top, 1, h); }
  const n = Math.max(2, Math.floor(w / 24)), step = (w - 8) / n;                              // upper windows, two rows if there is room; the sign hangs between
  for (let r = 0; r < 2; r++) { const wy = top + 8 + r * 24; if (wy + 16 > TB - gf - 14 && r) break; for (let q = 0; q < n; q++) { const wx = Math.round(x + 4 + q * step + (step - 13) / 2); if (r && Math.abs(wx + 6 - s.sx) < 24) continue;
    P(ln, wx, wy, 13, 16); if (neon) { const on = rn() < .3; P(on ? H_[0] : '#160c26', wx + 1, wy + 1, 11, 14); if (on) { P('#fff0d4', wx + 2, wy + 2, 4, 5); P(H_[1], wx + 6, wy + 1, 1, 14); P(H_[1], wx + 1, wy + 8, 11, 1); } else { P(H_[1], wx + 6, wy + 2, 1, 12); P(H_[1], wx + 2, wy + 8, 9, 1); } }
    else { P('#1a2633', wx + 1, wy + 1, 11, 14); P('#2c4152', wx + 2, wy + 2, 4, 5); P('#24364a', wx + 7, wy + 9, 4, 5); P(ln, wx + 6, wy + 1, 1, 14); P(ln, wx + 1, wy + 8, 11, 1); if (rn() < .3) { P('#0a0f16', wx + 7, wy + 2, 4, 6); P('#54748a', wx + 7, wy + 2, 1, 2); P('#54748a', wx + 10, wy + 6, 1, 2); } P(md, wx - 1, wy + 16, 15, 1); } } }
  const g0 = TB - gf;                                                                           // ground floor: awning, shut shop, door
  P(neon ? '#0a0614' : '#20262c', x + 3, g0 + 8, w - 6, gf - 9);
  const dx = x + w - 24, sw = w - 34;
  if (neon) { P(H_[2], x + 6, g0 + 14, sw, 20); P(H_[0], x + 6, g0 + 14, sw, 1); P(H_[0], x + 6, g0 + 33, sw, 1); P(H_[0], x + 6, g0 + 14, 1, 20); P(H_[0], x + 5 + sw, g0 + 14, 1, 20); for (let i = 0; i < sw - 8; i += 9) { const q = 4 + Math.floor(rn() * 9); P(H_[1], x + 10 + i, g0 + 32 - q, 6, q); P(H_[0], x + 11 + i, g0 + 32 - q, 2, 1); } }
  else { P('#59666a', x + 6, g0 + 13, sw, 22); for (let j = 0; j < 22; j += 3) { P('#47535a', x + 6, g0 + 14 + j, sw, 1); P('#6c7b7e', x + 6, g0 + 13 + j, sw, 1); } P('#7a4a34', x + 10, g0 + 20, 1, 12); P('#6a4232', x + 6 + sw - 9, g0 + 16, 2, 15); }
  P(ln, dx, g0 + 10, 17, gf - 11); P(neon ? H_[2] : '#2b3a40', dx + 1, g0 + 11, 15, gf - 12); P(neon ? H_[1] : '#1a262e', dx + 3, g0 + 13, 11, 13); P(neon ? H_[0] : '#40565e', dx + 4, g0 + 14, 3, 6); P(neon ? '#fff0d4' : '#87764a', dx + 12, g0 + 29, 2, 2);
  for (let i = 0; i < w - 2; i++) { const b = (i >> 3) % 2, c = neon ? (b ? H_[0] : H_[1]) : (b ? '#8a8272' : ['#6a3438', '#3c5a5e', '#6a5a34'][s.k]), cd = neon ? (b ? H_[1] : H_[2]) : (b ? '#6b6558' : ['#4c262c', '#2c4448', '#4c4026'][s.k]); if (!neon && (i > w * .55 && i < w * .55 + 9)) continue; P(c, x + 1 + i, g0, 1, 5); P(cd, x + 1 + i, g0 + 5, 1, 4 + (i % 8 > 0 && i % 8 < 7 ? 2 : 0)); }
  P(ln, x, g0 - 1, w, 1);
  if (!neon) { let vx = x + 5 + rn() * (w - 14); for (let q = 0; q < 2; q++, vx = x + 5 + rn() * (w - 14)) for (let j = top - 2; j < TB - 20 - rn() * 30; j += 2) { vx += rn() * 3 - 1.5; P(rn() < .5 ? '#35502f' : '#48663a', vx, j, 3 + rn() * 3, 2); if (rn() < .2) P('#6d8a4c', vx + 1, j, 1, 1); } }
}
// the cat shop: face for a door, its tongue is the mat
function tCat(P, cx, neon, rn) {
  const C = neon ? {k: '#17101c', k2: '#2a1c30', o: '#ff8a2c', od: '#b84a1c', d: '#3a1a28', y: '#ffd23c', yo: '#ff9a2c', w: '#fff0d4', t: '#ff7a9c', td: '#c8466e', line: '#7a3a8c', lp: '#d8963c', in: '#ff9a3c'}
    : {k: '#23262c', k2: '#343a42', o: '#6e4e3c', od: '#4a362e', d: '#2c2a2e', y: '#4e564c', yo: '#3a4038', w: '#a8a698', t: '#6e4e56', td: '#523a42', line: '#1a1e24', lp: '#6a5a44', in: '#15181c'};
  const x0 = cx - 62, B = TB, E_ = (x, y, rx, ry, c) => { for (let j = -ry; j <= ry; j++) { const q = Math.round(rx * Math.sqrt(Math.max(0, 1 - j * j / (ry * ry + .1)))); P(c, x - q, y + j, q * 2 + 1, 1); } };
  P(C.line, x0, B - 104, 124, 104); P(C.d, x0 + 1, B - 103, 122, 9);
  for (let i = 0; i < 122; i++) { const b = (i >> 3) % 2; P(b ? C.o : C.d, x0 + 1 + i, B - 94, 1, 44); P(b ? C.od : C.k, x0 + 1 + i, B - 60, 1, 12); }
  P(C.line, x0, B - 95, 124, 1); for (let i = 3; i < 122; i += 7) P(neon ? (i % 2 ? '#ffe9a0' : '#ffb050') : '#4c5054', x0 + i, B - 92 + (i % 4 > 1), 2, 2);                       // bulbs
  for (const [a, w] of [[x0 + 2, 42], [x0 + 80, 42]]) { P(C.k, a, B - 40, w, 40); P(neon ? '#2c1c3c' : '#1c242a', a + 2, B - 38, w - 4, 22); P(neon ? '#4a2c5c' : '#2a343a', a + 2, B - 24, w - 4, 1);
    for (let q = 0; q < 3; q++) { const px = a + 6 + q * 12; P(neon ? '#0e0814' : '#11161a', px, B - 29, 6, 5); P(neon ? '#0e0814' : '#11161a', px + 4, B - 33, 4, 5); P(neon ? C.y : '#2f383c', px + 5, B - 31, 1, 1); }                     // small cats on the shelf
    P(C.lp, a, B - 15, w, 15); for (let q = 0; q < 26; q++) P(C.k, a + 1 + rn() * (w - 4), B - 14 + rn() * 12, 2 + (rn() < .4), 2);
    for (let i = 0; i < w; i++) { const b = (i >> 2) % 2; P(b ? C.o : C.od, a + i, B - 48, 1, 6 + Math.round(Math.sin(i / w * 3.14) * 5)); } P(C.line, a, B - 49, w, 1); }
  for (const f of [-1, 1]) for (let j = 0; j < 34; j++) { const hw = j * .42, c = cx + f * (32 - j * .28); P(j % 8 < 4 ? C.o : C.k2, c - hw, B - 108 + j, hw * 2 + 1, 1); P(C.k, c - hw - 1, B - 108 + j, 2, 1); P(C.k, c + hw, B - 108 + j, 2, 1); if (j > 10) P(C.od, c - hw * .35, B - 108 + j, hw * .7, 1); }
  E_(cx, B - 58, 31, 26, C.k); E_(cx, B - 60, 28, 22, C.k2); E_(cx, B - 55, 27, 21, C.k); P(C.o, cx - 1, B - 82, 3, 9); P(C.o, cx - 8, B - 80, 2, 6); P(C.o, cx + 7, B - 80, 2, 6);
  for (const f of [-1, 1]) { E_(cx + f * 13, B - 61, 8, 8, C.yo); E_(cx + f * 13, B - 61, 6, 7, C.y); P('#120c14', cx + f * 13 - 1, B - 66, 3, 11); if (neon) P('#fff', cx + f * 13 - 4, B - 65, 2, 2); for (let q = 0; q < 3; q++) for (let i = 0; i < 16; i += 1) P(neon ? '#8a6a7c' : '#565e64', cx + f * (18 + i), B - 47 + q * 3 + Math.round(i * (q - 1) * .3), 1, 1); }
  P(C.t, cx - 3, B - 52, 7, 3); P(C.t, cx - 1, B - 49, 3, 1);
  P(C.k, cx - 19, B - 44, 39, 44); for (let j = 0; j < 42; j++) { const q = Math.min(15, 10 + j * .5); P(neon ? (j < 10 ? '#d8641e' : j < 24 ? '#ff9a3c' : '#ffc05c') : C.in, cx - q, B - 42 + j, q * 2 + 1, 1); }
  for (const [q, l] of [[-10, 7], [-5, 3], [-1, 3], [3, 3], [8, 7]]) for (let j = 0; j < l; j++) P(C.w, cx + q + (j >> 2), B - 43 + j, Math.max(1, 3 - (j >> 1) * (l > 4 ? .5 : 1)), 1);
  for (let j = 0; j < 27; j++) { const q = j > 20 ? 14 - (j - 20) * 1.6 : 13 + (j > 8 ? 1 : 0); P(C.td, cx - q, B + j, q * 2 + 1, 1); P(C.t, cx - q + 1, B + j, q * 2 - 1, 1); if (j < 22) P(C.td, cx, B + j, 1, 1); if (j === 7 || j === 14) P(C.td, cx - q, B + j, q * 2 + 1, 1); }
  for (let i = 0; i < 26; i++) { const a = i / 25, tx = x0 + 6 - Math.sin(a * 3.6) * 11, ty = B - 2 - a * 34; E_(tx, ty, 4, 3, i % 6 < 3 ? C.k2 : C.k); }                                                         // the tail
}
function tCar(P, x, y, c, rn) { const [a, b, d] = c; P('rgba(6,8,12,.5)', x - 3, y - 4, 58, 9); P('#12161a', x + 6, y - 6, 9, 8); P('#12161a', x + 38, y - 6, 9, 8); P(d, x, y - 17, 53, 13); P(a, x + 1, y - 19, 51, 9); P(b, x + 1, y - 19, 51, 2); P(d, x + 10, y - 31, 32, 13); P(a, x + 11, y - 33, 30, 6); P(b, x + 11, y - 33, 30, 1); P('#1a2833', x + 12, y - 27, 12, 8); P('#1a2833', x + 27, y - 27, 12, 8); P('#3c5668', x + 13, y - 26, 4, 3); P('#0b1016', x + 30, y - 25, 6, 5); P('#a8a890', x + 50, y - 15, 3, 3); P('#7a3a30', x, y - 15, 2, 3); P('#7c5034', x + 18, y - 12, 9, 4); P('#6a4430', x + 34, y - 17, 6, 2);
  for (let i = 0; i < 22; i++) { const q = rn(); P(['#2f4a2c', '#456238', '#5f7f45'][i % 3], x - 4 + q * 58, y - 3 - rn() * 5, 1 + rn() * 3, 3 + rn() * 4); } for (let i = 0; i < 9; i++) P(i % 2 ? '#456238' : '#35502f', x + 14 + rn() * 22, y - 35 + rn() * 4, 4, 2); }
function tTuft(P, x, y, rn, k = 1) { for (let i = 0; i < 7 * k; i++) P(['#2f4a2c', '#456238', '#5f7f45'][i % 3], x + rn() * 10 * k - 5 * k, y - rn() * 5, 1, 2 + rn() * 4); }
function tStreet(x2, neon) {
  const P = pen(x2), rn = mul32(neon ? 71 : 44); P(neon ? '#07040e' : '#0a0e15', 0, 0, W, H);
  if (neon) { for (let i = 0; i < 150; i++) P(['#2a1840', '#3a1c4c', '#1c2c4c'][i % 3], rn() * W, rn() * 130, 1, 1); let x = -10; while (x < W) { const w = 26 + rn() * 40, h = 40 + rn() * 60, c = ['#2a1238', '#142a44', '#341430'][Math.floor(rn() * 3)]; P(c, x, 150 - h, w, h); P('#090512', x + 1, 151 - h, w - 2, h); for (let j = 156 - h; j < 146; j += 7) for (let i = x + 4; i < x + w - 5; i += 7) if (rn() < .4) P(c, i, j, 3, 4); x += w + 4; } }
  else { let x = -10; while (x < W) { const w = 30 + rn() * 50, h = 40 + rn() * 70; P('#111823', x, 160 - h, w, h); P('#182130', x, 160 - h, w, 2); for (let j = 168 - h; j < 150; j += 9) for (let i = x + 5; i < x + w - 6; i += 8) P(rn() < .1 ? '#24344a' : '#0c121b', i, j, 4, 5); x += w + 6; } }
  P(neon ? '#0a0614' : '#141a20', 0, TB - 60, W, 60);                                         // the alleys between
  for (const s of TS) s.cat ? tCat(P, CATX, neon, rn) : tFront(P, s, neon, rn);
  for (const ax of [179, 663]) for (let j = 0; j < 9; j++) { P(neon ? ['#1c5a5c', '#2c8a80'][j % 2] : ['#3a4a4c', '#4c5e60'][j % 2], ax, TB - 54 + j * 6, 18, 5); P(neon ? '#0e2c34' : '#222c30', ax, TB - 49 + j * 6, 18, 1); }        // stairs up between the houses
  // far footpath
  P(neon ? '#4a3a68' : '#5c6d70', 0, TB, W, TK - TB); for (let j = TB; j < TK; j += 10) for (let i = -((j / 10 | 0) % 2) * 9; i < W; i += 18) { P(neon ? ['#54427a', '#43345f', '#4c3b6e'][Math.floor(rn() * 3)] : ['#66787a', '#596a6d', '#617174'][Math.floor(rn() * 3)], i + 1, j + 1, 17, 9); if (!neon && rn() < .1) { P('#3f4d50', i + 4, j + 3, 6, 1); P('#3f4d50', i + 9, j + 4, 1, 4); } }
  tCatMat(P, neon);
  P(neon ? '#c08ad8' : '#93a2a0', 0, TK, W, 2); P(neon ? '#7a549c' : '#6d7c7c', 0, TK + 2, W, 3); for (let i = 0; i < W; i += 26) P(neon ? '#5c3f7c' : '#4d5a5c', i, TK, 1, 5);
  // the road
  P(neon ? '#1c1230' : '#333f45', 0, TR, W, TN - TR);
  if (neon) for (let j = TR; j < TN; j += 6) for (let i = -((j / 6 | 0) % 2) * 6; i < W; i += 12) P(['#2c1e48', '#261a40', '#302150', '#22173a'][Math.floor(rn() * 4)], i + 1, j + 1, 11, 5);
  else { for (let i = 0; i < 1500; i++) P(['#2d383e', '#3b484d', '#364349'][i % 3], rn() * W, TR + rn() * (TN - TR), 1 + rn() * 4, 1); for (let i = 0; i < 26; i++) { let cx = rn() * W, cy = TR + rn() * 44; for (let q = 0; q < 14; q++) { P('#1f272c', cx, cy, 2, 1); cx += rn() * 5 - 1.5; cy += rn() * 3 - 1.4; if (cy > TN - 2) break; } } for (let i = 0; i < 30; i++) tTuft(P, rn() * W, TR + 4 + rn() * 46, rn, .7); }
  for (let i = 8; i < W; i += 34) { P(neon ? '#7a4ca0' : '#8c9794', i, 291, 18, 2); if (!neon) { P('#333f45', i + 5 + rn() * 5, 291, 3, 2); } }
  P(neon ? '#0e0818' : '#2a3439', 0, TR, W, 2);
  for (const mx of neon ? [214, 560] : [150, 584]) { P(neon ? '#0e0818' : '#20282c', mx - 9, 303, 19, 7); P(neon ? '#54427a' : '#58676a', mx - 8, 304, 17, 5); for (let i = -6; i < 7; i += 3) P(neon ? '#22173a' : '#333f45', mx + i, 305, 1, 3); }
  if (neon) for (const [px, py, pw] of [[320, 308, 30], [470, 300, 24], [610, 306, 26], [250, 280, 18]]) for (let j = -2; j <= 2; j++) P(j ? '#120a24' : '#1a1034', px - pw / 2 + Math.abs(j) * 3, py + j, pw - Math.abs(j) * 6, 1);          // puddles
  // near kerb and near path
  P(neon ? '#5c3f7c' : '#566466', 0, TN, W, 2); P(neon ? '#c08ad8' : '#93a2a0', 0, TN + 2, W, 2); P(neon ? '#43345f' : '#566668', 0, TN + 4, W, TE - TN - 4);
  for (let i = 0; i < W; i += 18) { P(neon ? ['#54427a', '#4c3b6e'][i / 18 % 2] : ['#617174', '#596a6d'][i / 18 % 2], i + 1, TN + 5, 17, TE - TN - 6); }
  if (neon) { P('#c08ad8', 0, TE, W, 1); for (let j = 0; j < 9; j++) for (let i = 0; i < W; i += 3) if (rn() > j / 9) P(j < 3 ? '#3a2856' : '#1a1028', i, TE + 1 + j, 3, 1); P('#07040e', 0, TE + 10, W, H - TE - 10); }
  else { P('#28342c', 0, TE, W, H - TE); for (let i = 0; i < 900; i++) P(['#22301f', '#2f4a2c', '#3a5532', '#1b2719'][i % 4], rn() * W, TE + rn() * 90, 2 + rn() * 3, 2 + rn() * 3); for (let i = 0; i < W; i += 7) tTuft(P, i, TE + 3, rn, .8);
    tCar(P, 214, 288, ['#6a3a30', '#8c5442', '#472822'], rn); tCar(P, 628, 312, ['#4a5a52', '#66786c', '#323e3a'], rn); }
}
function tCatMat(P, neon) { const t = neon ? ['#ff7a9c', '#c8466e', '#ffa0b8'] : ['#6e4e56', '#523a42', '#7c5a62']; for (let j = 0; j < 27; j++) { const q = j > 20 ? 14 - (j - 20) * 1.6 : 13 + (j > 8 ? 1 : 0); P(t[1], CATX - q, TB + j, q * 2 + 1, 1); P(t[0], CATX - q + 1, TB + j, q * 2 - 1, 1); P(t[2], CATX - q + 2, TB + j, 3, 1); if (j < 22) P(t[1], CATX, TB + j, 1, 1); if (j === 8 || j === 15) P(t[1], CATX - q, TB + j, q * 2 + 1, 1); } }
