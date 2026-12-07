// =====================================================================================================================
// v0.17 · ROOMS (rooms17.js): the grocer's shed, the town hall foyer (the great wall), the Chair's office, the root chamber,
// the swallowed mall, the Undercroft (three fog rooms) and the ferry office. Painted here at load, by hand in code, to the room
// rules of the lane rooms (lane12.py): 3/4 view, the back wall 0-64, long staggered floor planks, light from the top-left,
// coloured outlines (never black), 3-4 tone ramps (warm light, cool shadow), a lit lip on top edges, a dark line where things meet
// the floor, a soft shadow down-right. Each room = A[name] (entry/exit/block/lights/occl) + img[name] (bg canvas), drawn by
// drawRoom2 like the lane rooms; live things (the cat, the root bulge, the fire through the boards, the small people) in roomOver17.
// =====================================================================================================================
const ROOMS17 = ['shed17', 'hall17', 'office17', 'root17', 'mall17r', 'under1', 'under2', 'under3', 'ferry17'];
const R17 = {};
function r17Hash(a, b, s) { let h = (a * 374761393 + b * 668265263 + (s || 0) * 2147483647) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
function r17Make(name, paint, opt) {
  const c = document.createElement('canvas'); c.width = 320; c.height = 180; const q = c.getContext('2d'); q.imageSmoothingEnabled = false;
  const P = (x, y, w, h, col) => { q.fillStyle = col; q.fillRect(x | 0, y | 0, w | 0, h | 0); };
  const blk = [];
  const R = {q, P, blk, opt};
  paint(R);
  const at = document.createElement('canvas'); at.width = 4; at.height = 4;
  A[name] = {entry: opt.entry, exit: opt.exit, lights: opt.lights || [], occl: [], block: blk.concat(opt.block || []), fairy: [], spot: [160, 90], neon: [160, 30]};
  img[name] = {bg: c, atlas: opt.occl ? c : at}; R17[name] = R;
  if (opt.occl) A[name].occl = opt.occl.map(([x, y, w, h, fy]) => [x, y, w, h, x, y, [[x, fy], [x + w, fy]]]);   // v0.19: bg regions re-drawn over actors behind them (the ferry counter)
}
// ---- the kit -------------------------------------------------------------------------------------------------------------------------
const RW = {wood: ['#2c1a1a', '#4e2e24', '#6e4430', '#8c5a3a', '#b0784c'], grey: ['#262230', '#3e3a48', '#5a5664', '#7a7482', '#a49ca6'],
  stone: ['#2a2430', '#4a4048', '#6a5e60', '#8a7c78', '#b0a294'], plaster: ['#4a3a3a', '#7a6458', '#9a8270', '#b8a08a', '#d4bea4'],
  green: ['#1c2a26', '#2e4a3a', '#46684e', '#64885e', '#8aac74'], earth: ['#1e1620', '#33262a', '#4a3832', '#62503e', '#7e6a50'],
  tile: ['#2e3036', '#4c5058', '#6e727a', '#9498a0', '#bec0c4'], cloth: ['#2a1e3a', '#4a2e52', '#6e4064', '#965a7a', '#c08494'],
  blue: ['#1a2236', '#2a3a56', '#3e5676', '#5a7896', '#88a4bc'], brass: ['#3a2a14', '#6a4a1e', '#9a7030', '#c8a048', '#ecd078']};
function r17Walls(R, x0, x1, wallH, ramp, kind) {       // side dark bands, the back wall, the skirting, the lit wall-top lip
  const {P} = R;
  P(0, 0, 320, 180, '#0c0a10');
  P(x0, 0, x1 - x0, wallH, ramp[2]);
  if (kind === 'boards') for (let x = x0; x < x1; x += 9) { P(x, 0, 1, wallH, ramp[1]); P(x + 1, 0, 1, wallH, ramp[3]); if (r17Hash(x, 3) < .3) P(x + 4, 10 + (x * 7) % 30, 1, 3, ramp[1]); }
  else if (kind === 'stone') for (let y = 0, r = 0; y < wallH - 4; y += 10, r++) for (let x = x0 - (r % 2) * 11; x < x1; x += 22) {
    const xa = Math.max(x0, x), w = Math.min(x1, x + 22) - xa; if (w <= 0) continue; const t = r17Hash(x, y) < .3 ? 1 : r17Hash(x, y, 2) < .2 ? 3 : 2;
    P(xa, y, w, 10, ramp[t]); P(xa, y, w, 1, ramp[Math.min(4, t + 1)]); P(xa, y + 9, w, 1, ramp[0]); P(xa, y, 1, 10, ramp[Math.min(4, t + 1)]); P(xa + w - 1, y + 1, 1, 9, ramp[1]); }
  else if (kind === 'plaster') { for (let x = x0 + 30; x < x1; x += 56) { P(x, 0, 4, wallH, RW.wood[2]); P(x, 0, 1, wallH, RW.wood[3]); P(x + 3, 0, 1, wallH, RW.wood[1]); }
    P(x0, 28, x1 - x0, 3, RW.wood[2]); P(x0, 28, x1 - x0, 1, RW.wood[3]); }
  else if (kind === 'earth') for (let i = 0; i < 40; i++) { const x = x0 + r17Hash(i, 1) * (x1 - x0), y = r17Hash(i, 2) * (wallH - 8); P(x, y, 2 + (i % 3), 1, ramp[i % 2 ? 1 : 3]); }
  P(x0, wallH - 5, x1 - x0, 5, RW.wood[1]); P(x0, wallH - 5, x1 - x0, 1, RW.wood[3]); P(x0, wallH, x1 - x0, 1, '#1a1018');   // skirting + the ground line
  P(x0, 0, x1 - x0, 2, ramp[0]);
  R.blk.push([[0, 0], [320, 0], [320, wallH + 4], [0, wallH + 4]], [[0, 0], [x0, 0], [x0, 180], [0, 180]], [[x1, 0], [320, 0], [320, 180], [x1, 180]]);
}
function r17Floor(R, x0, x1, y0, y1, ramp, kind) {
  const {P} = R;
  if (kind === 'planks') for (let y = y0, r = 0; y < y1; y += 7, r++) { P(x0, y, x1 - x0, 7, ramp[2]); P(x0, y, x1 - x0, 1, ramp[3]); P(x0, y + 6, x1 - x0, 1, ramp[1]);
    for (let x = x0 + ((r * 37) % 53); x < x1; x += 48 + ((r * 13) % 22)) { P(x, y + 1, 1, 5, ramp[1]); P(x + 1, y + 1, 1, 5, ramp[3]); if ((r + x) % 5 === 0) { P(x + 14, y + 3, 3, 1, ramp[1]); P(x + 15, y + 2, 1, 1, ramp[1]); } } }
  else if (kind === 'flags') for (let y = y0, r = 0; y < y1; y += 12, r++) for (let x = x0 - (r % 2) * 14; x < x1; x += 28) {
    const xa = Math.max(x0, x), w = Math.min(x1, x + 28) - xa; if (w <= 0) continue; const t = r17Hash(x, y) < .25 ? 1 : 2;
    P(xa, y, w, 12, ramp[t]); P(xa, y, w, 1, ramp[3]); P(xa, y, 1, 12, ramp[3]); P(xa, y + 11, w, 1, ramp[0]); if (r17Hash(x, y, 4) < .2) { P(xa + 6, y + 4, 5, 1, ramp[1]); P(xa + 10, y + 5, 3, 1, ramp[1]); } }
  else if (kind === 'tiles') for (let y = y0, r = 0; y < y1; y += 9, r++) for (let x = x0; x < x1; x += 9) {
    const t = (r + x / 9) % 2 ? 2 : 3; P(x, y, 9, 9, ramp[t]); P(x, y, 9, 1, ramp[4]); P(x + 8, y, 1, 9, ramp[1]); if (r17Hash(x, y) < .08) { P(x + 2, y + 3, 4, 1, ramp[0]); P(x + 5, y + 4, 3, 1, ramp[0]); } }
  else if (kind === 'earth') { P(x0, y0, x1 - x0, y1 - y0, ramp[2]); for (let i = 0; i < 90; i++) { const x = x0 + r17Hash(i, 7) * (x1 - x0), y = y0 + r17Hash(i, 8) * (y1 - y0); P(x, y, 2 + (i % 3), 1, ramp[i % 3 ? 1 : 3]); } }
}
// a 3/4 box: footprint x..x+w at the floor line y, front face h tall, top face d deep; ramp light->shadow; returns its floor block
function r17Box(R, x, y, w, h, d, ramp, o = {}) {        // v0.19: real top plane (grain), lit front lip, shadow side, coloured outline, dark ground line
  const {P} = R;
  R.q.fillStyle = 'rgba(16,10,30,.30)'; R.q.fillRect(x + 2, y, w + 3, 3); R.q.fillRect(x + w + 1, y - h + 2, 3, h);     // soft shadow down-right
  P(x, y - h - d, w, d, ramp[3]);                                                                                     // top face
  if (!o.plain) for (let k = 3; k < d - 1; k += 3) P(x + 2 + (k * 5) % 7, y - h - d + k, w - 6 - (k * 3) % 5, 1, ramp[2]);   // grain on the top
  P(x, y - h - d, w, 1, ramp[4]); P(x, y - h - d, 1, d, ramp[4]); P(x + w - 2, y - h - d + 1, 2, d - 1, ramp[2]);     // lit back + left edge, darker far right
  P(x, y - h, w, h, ramp[2]); P(x, y - h, w, 1, ramp[4]);                                                              // front, the lit lip where top meets front
  P(x, y - h + 1, w, 1, ramp[1]);                                                                                      // the shadow under the lip
  P(x + w - 3, y - h + 1, 3, h - 1, ramp[1]); P(x, y - h + 1, 1, h - 1, ramp[3]); P(x + 1, y - 2, w - 4, 1, ramp[1]);  // shadow side right, lit left edge, foot
  P(x - 1, y - h - d, 1, h + d, ramp[0]); P(x + w, y - h - d, 1, h + d, ramp[0]); P(x, y - h - d - 1, w, 1, ramp[0]); P(x - 1, y, w + 2, 1, '#1a1018');
  if (!o.free) R.blk.push([[x - 1, y - (o.deep || 6)], [x + w + 1, y - (o.deep || 6)], [x + w + 1, y + 2], [x - 1, y + 2]]);
}
function r17Window(R, x, y, w, h, sky, frame) {
  const {P} = R; P(x - 2, y - 2, w + 4, h + 4, frame[0]); P(x - 1, y - 1, w + 2, h + 2, frame[2]); P(x - 1, y - 1, w + 2, 1, frame[3]);
  for (let j = 0; j < h; j++) P(x, y + j, w, 1, j < h * .45 ? sky[0] : j < h * .75 ? sky[1] : sky[2]);
  P(x + (w >> 1), y, 1, h, frame[1]); P(x, y + (h >> 1), w, 1, frame[1]); P(x - 2, y + h + 1, w + 4, 2, frame[3]);
}
function r17Exit(R, x0, x1, y, ramp) { const {P} = R; P(16, y, 304 - 16, 180 - y, '#0c0a10'); P(x0, y, x1 - x0, 180 - y, ramp[1]); P(x0, y, x1 - x0, 1, ramp[3]);
  R.blk.push([[0, y], [x0, y], [x0, 180], [0, 180]], [[x1, y], [320, y], [320, 180], [x1, 180]]); }
// small props, hand-placed: a pot plant, a wall shelf of jars, a barrel, a wall lamp, a bucket, a sack
function r17Pot(R, x, y, leaf) { const {P} = R; const L = leaf || RW.green; R.q.fillStyle = 'rgba(16,10,30,.28)'; R.q.fillRect(x - 3, y, 10, 2);
  P(x - 4, y - 7, 9, 7, '#8a4a30'); P(x - 4, y - 7, 9, 1, '#b86a44'); P(x + 4, y - 6, 1, 6, '#5a2e20'); P(x - 5, y, 11, 1, '#1a1018');
  for (const [dx, dy, w, h, k] of [[-5, -13, 4, 6, 3], [0, -16, 4, 9, 2], [2, -12, 5, 5, 4], [-3, -10, 4, 3, 1]]) { P(x + dx, y + dy, w, h, L[k]); P(x + dx, y + dy, w, 1, L[Math.min(4, k + 1)]); } }
function r17Shelf(R, x, y, w, cols) { const {P} = R; P(x, y, w, 2, RW.wood[3]); P(x, y, w, 1, RW.wood[4]); P(x, y + 2, w, 1, RW.wood[0]); P(x + 2, y + 3, 1, 3, RW.wood[1]); P(x + w - 3, y + 3, 1, 3, RW.wood[1]);
  for (let i = 0, cx = x + 2; cx < x + w - 4; i++) { const c = cols[i % cols.length], h = 4 + (i * 7) % 4, ww = 3 + (i % 2); P(cx, y - h, ww, h, c); P(cx, y - h, ww, 1, '#fff4dc'); P(cx + ww - 1, y - h + 1, 1, h - 1, 'rgba(20,10,30,.35)'); cx += ww + 1 + (i % 3 === 0 ? 2 : 0); } }
function r17Barrel(R, x, y) { const {P} = R; R.q.fillStyle = 'rgba(16,10,30,.28)'; R.q.fillRect(x + 1, y - 1, 14, 3);
  P(x, y - 16, 12, 16, RW.wood[2]); P(x, y - 16, 12, 3, RW.wood[3]); P(x + 1, y - 16, 10, 1, RW.wood[4]); P(x, y - 11, 12, 1, '#4a4a56'); P(x, y - 4, 12, 1, '#4a4a56'); P(x + 10, y - 13, 2, 13, RW.wood[1]); P(x, y, 12, 1, '#1a1018');
  R.blk.push([[x - 1, y - 6], [x + 13, y - 6], [x + 13, y + 1], [x - 1, y + 1]]); }
function r17WallLamp(R, x, y) { const {P} = R; P(x, y, 4, 1, RW.brass[1]); P(x + 1, y - 7, 3, 7, '#f8e0a0'); P(x + 1, y - 7, 3, 1, '#fff4d0'); P(x, y - 8, 5, 1, RW.brass[2]); P(x + 2, y - 10, 1, 2, RW.brass[1]); }
function r17Bucket(R, x, y) { const {P} = R; P(x, y - 6, 7, 6, '#7a7e8a'); P(x, y - 6, 7, 1, '#b4b8c4'); P(x + 6, y - 5, 1, 5, '#4a4e5a'); P(x - 1, y, 9, 1, '#1a1018'); P(x + 1, y - 9, 5, 1, '#5a5e6a'); }
function r17Sack(R, x, y, c) { const {P} = R; const C = c || ['#6a5038', '#8a6a48', '#a88a5c', '#c8aa74']; R.q.fillStyle = 'rgba(16,10,30,.28)'; R.q.fillRect(x + 2, y - 1, 12, 2);
  P(x, y - 9, 11, 9, C[1]); P(x + 1, y - 11, 9, 2, C[2]); P(x + 2, y - 12, 7, 1, C[3]); P(x + 9, y - 8, 2, 8, C[0]); P(x + 3, y - 13, 4, 2, C[0]); P(x, y, 11, 1, '#1a1018'); }
// ---- the grocer's shed: cot, lamp, tomato stakes, sacks, the cat's sack; loose boards in the back wall (right) -----------------------
r17Make('shed17', R => {
  const {P} = R; r17Walls(R, 84, 236, 60, RW.grey, 'boards');
  r17Window(R, 94, 14, 18, 14, ['#bcd0dc', '#e8d0b4', '#d8b0a0'], RW.wood);
  P(116, 18, 9, 40, RW.grey[1]); P(117, 19, 7, 38, RW.grey[3]); P(116, 18, 9, 1, RW.grey[4]); P(116, 19, 1, 38, RW.grey[4]); P(124, 19, 1, 38, RW.grey[0]);   // v0.19: the loose board, top-left
  P(125, 20, 2, 36, '#140c18');
  r17Floor(R, 84, 236, 61, 170, RW.wood, 'planks');
  r17Exit(R, 146, 174, 170, RW.wood);
  // the cot (left), the blanket, a pillow
  r17Box(R, 92, 120, 46, 8, 16, RW.wood); P(94, 98, 42, 12, RW.blue[2]); P(94, 98, 42, 1, RW.blue[4]); P(94, 109, 42, 1, RW.blue[1]); P(96, 99, 10, 6, '#e8e0d4'); P(96, 99, 10, 1, '#fff8ec');
  for (let x = 108; x < 136; x += 6) P(x, 102, 3, 1, RW.blue[3]);
  // an upturned crate with the lamp
  r17Box(R, 146, 92, 14, 10, 8, RW.wood); P(150, 70, 6, 3, RW.brass[2]); P(151, 73, 4, 6, '#f8e0a0'); P(151, 73, 4, 1, '#fff4d0'); P(150, 79, 6, 2, RW.brass[1]);
  // tomato stakes leaning on the back wall (right), sacks (the cat's)
  for (let i = 0; i < 7; i++) { const x = 214 + i * 2; P(x, 22 + (i % 3) * 2, 1, 42 - (i % 3) * 2, i % 2 ? RW.wood[3] : RW.wood[2]); P(x, 22 + (i % 3) * 2, 1, 1, RW.wood[4]); }
  P(210, 63, 22, 1, '#1a1018');
  r17Box(R, 198, 140, 18, 6, 8, ['#4a3a2a', '#6a5038', '#8a6a48', '#a88a5c', '#c8aa74']); r17Box(R, 214, 146, 16, 5, 7, ['#4a3a2a', '#6a5038', '#8a6a48', '#a88a5c', '#c8aa74']);
  P(100, 150, 22, 1, RW.wood[1]); P(102, 149, 4, 1, RW.wood[3]);
  r17Shelf(R, 132, 30, 36, ['#c84a3a', '#e8a040', '#7aa04a', '#c8b07a', '#8a4a6a']);                       // jars of seed and pickle
  for (const [x, c] of [[172, '#9a9aa6'], [182, RW.wood[3]]]) { P(x, 14, 1, 36, c); P(x - 2, 14, 5, 2, '#6a6e7a'); }                         // a hoe and a rake on nails
  P(186, 22, 6, 6, '#c8b07a'); P(187, 23, 4, 4, '#a88a5c');                                                                                  // a coil of twine
  P(200, 22, 1, 14, RW.wood[1]); P(198, 22, 6, 1, RW.wood[3]); P(198, 23, 6, 12, '#a8786a'); P(198, 23, 6, 1, '#c89a8a'); P(203, 24, 1, 11, '#7a5048');                         // her old apron on a hook
  r17Bucket(R, 222, 166); r17Sack(R, 88, 160); r17Pot(R, 230, 120, RW.green);
  r17Box(R, 138, 122, 14, 6, 7, ['#4a3a2a', '#6a5038', '#8a6a48', '#a88a5c', '#c8aa74']); for (let k = 0; k < 4; k++) { P(140 + k * 3, 107, 3, 3, '#d84a3a'); P(140 + k * 3, 107, 3, 1, '#f88a6a'); }   // a crate of tomatoes
}, {entry: [160, 160], exit: {x0: 146, x1: 174, y0: 168, y1: 180}, lights: [[153, 76, 60, 1.0], [103, 30, 30, .5]]});
// ---- the town hall foyer: the great wall of names (the branch scratched out; a smaller, newer scratch under it), the board, the stair --
const HALL17 = {scratch: [158, 22, 26, 16], scratch2: [164, 41, 13, 6], board: [258, 16, 34, 30], stair: [272, 64, 30]};
r17Make('hall17', R => {
  const {P} = R; r17Walls(R, 16, 304, 64, RW.stone, 'stone');
  // v0.19 the great wall: five carved family-tree panels in warm stone. Every groove is cut dark with a lit top-left edge; names are
  // short carved strokes along the branches. The middle panel is the focal point: one whole branch scratched back to raw stone.
  const WS = ['#3a2a2a', '#5a463e', '#7a6252', '#9a7e68', '#bea084', '#dcc0a0'];
  const gv = (x, y, w, h) => { P(x, y, w, h, WS[0]); P(x - 1, y - 1, w + 1, 1, WS[4]); P(x - 1, y, 1, h, WS[4]); };            // a carved groove: dark cut, lit top-left lip
  const nm = (x, y, n, s) => { for (let k = 0, cx = x; k < n; k++) { const v = r17Hash(s, k, 9); P(cx, y, 1, v < .5 ? 2 : 1, WS[1]); if (v > .3) P(cx + 1, y + (v > .7 ? 1 : 0), 1, 1, WS[1]); P(cx, y - 1, 1, 1, WS[4]); cx += v > .6 ? 3 : 2; } };
  P(30, 2, 220, 60, WS[1]); P(30, 2, 220, 1, WS[0]); P(30, 61, 220, 1, '#241a20');
  HALL17.panels = [];
  for (let i = 0; i < 5; i++) { const px = 34 + i * 43, py = 5, pw = 40, ph = 53; HALL17.panels.push([px, py, pw, ph]);
    P(px, py, pw, ph, WS[3]); P(px, py, pw, 1, WS[5]); P(px, py, 1, ph, WS[4]); P(px + pw - 1, py, 1, ph, WS[2]); P(px, py + ph - 1, pw, 1, WS[1]);   // the panel: lit top-left, shadow right/bottom
    P(px + 2, py + ph - 9, pw - 4, 1, WS[2]); for (let k = 0; k < 6; k++) P(px + 3 + r17Hash(i, k, 3) * (pw - 8), py + 3 + r17Hash(i, k, 4) * (ph - 14), 2, 1, WS[2]);   // weathering, hand-sparse
    if (i === 2) continue;
    // a family tree: a root name at the foot, a trunk, branches out to the left and right with a name under each tip
    const tx = px + 19 + (i % 2) * 2; gv(tx, py + 10, 1, ph - 20); nm(tx - 6, py + ph - 6, 5, i * 11);
    for (let b = 0; b < 4; b++) { const by = py + 12 + b * 9, side = (b + i) % 2 ? 1 : -1, L = 7 + ((i * 5 + b * 3) % 6);
      const bx = side > 0 ? tx + 1 : tx - L; gv(bx, by, L, 1); const ex = side > 0 ? tx + L : tx - L; gv(ex, by + 1, 1, 3);
      nm(side > 0 ? ex - 2 : ex - 3, by + 6, 3 + ((b + i) % 3), i * 31 + b); }
  }
  // the focal panel: the branch gouged out, raw pale stone under the cut, scratch strokes; and a newer, smaller scratch under it
  const [fx, fy] = HALL17.panels[2];
  gv(fx + 19, fy + 26, 1, 22); nm(fx + 13, fy + 47, 5, 77); gv(fx + 8, fy + 36, 11, 1); gv(fx + 8, fy + 37, 1, 3); nm(fx + 5, fy + 42, 4, 78);
  HALL17.scratch = [fx + 6, fy + 6, 28, 17]; HALL17.scratch2 = [fx + 22, fy + 33, 12, 6];
  { const [sx, sy, sw, sh] = HALL17.scratch; P(sx, sy, sw, sh, WS[4]); P(sx, sy + sh - 2, sw, 2, WS[3]); P(sx + 1, sy + 1, sw - 2, 1, WS[5]);
    for (const [a, b, L] of [[2, 3, 12], [5, 9, 16], [1, 12, 10], [14, 4, 12], [9, 7, 14], [18, 10, 8]]) for (let k = 0; k < L; k++) P(sx + a + k, sy + b + (k >> 2), 1, 1, WS[2]);
    P(sx - 1, sy, 1, sh, WS[1]); P(sx + sw, sy, 1, sh, WS[2]); gv(fx + 19, fy + 23, 1, 3);                                                  // the trunk stops dead at the cut
    const [tx2, ty2, tw2, th2] = HALL17.scratch2; P(tx2, ty2, tw2, th2, WS[5]); for (let k = 0; k < tw2; k += 2) P(tx2 + k, ty2 + 1 + (k % 3), 2, 1, WS[3]); }
  // the notice board
  const [bx, by, bw, bh] = HALL17.board; P(bx - 1, by - 1, bw + 2, bh + 2, RW.wood[0]); P(bx, by, bw, bh, '#8a6a44'); P(bx, by, bw, 1, '#b08a5a');
  P(bx + 4, by + 4, 12, 14, '#ece4d0'); P(bx + 18, by + 6, 12, 10, '#e4dcc8'); P(bx + 8, by + 20, 18, 7, '#efe8d8');
  for (let j = 0; j < 4; j++) { P(bx + 6, by + 7 + j * 3, 8, 1, '#7a6e64'); } for (let j = 0; j < 3; j++) P(bx + 20, by + 9 + j * 2, 8, 1, '#7a6e64'); P(bx + 10, by + 23, 14, 1, '#4a3a3a');
  P(bx + 9, by + 4, 2, 1, '#c03a3a'); P(bx + 23, by + 6, 2, 1, '#3a6ac0'); P(bx + 16, by + 20, 2, 1, '#c03a3a');
  r17Floor(R, 16, 304, 65, 170, RW.stone, 'flags');
  // a runner up the middle to the wall, benches, the stair up (right) to the office
  for (let y = 70; y < 170; y++) { P(144, y, 32, 1, y % 2 ? '#6a2e3a' : '#7a3644'); } P(144, 70, 32, 1, '#9a4a56'); P(143, 70, 1, 100, '#3e1a26'); P(176, 70, 1, 100, '#3e1a26');
  r17Box(R, 46, 112, 40, 6, 8, RW.wood); r17Box(R, 216, 112, 40, 6, 8, RW.wood);
  for (let i = 0; i < 6; i++) { const y = 64 + i * 7; P(272, y, 30, 7, RW.wood[2 + (i % 2)]); P(272, y, 30, 1, RW.wood[4]); P(272, y + 6, 30, 1, RW.wood[0]); }
  P(271, 64, 1, 42, RW.wood[0]); P(270, 60, 2, 48, RW.wood[3]); P(270, 60, 2, 1, RW.wood[4]);
  P(274, 4, 26, 56, '#2a1e1e'); P(275, 5, 24, 55, '#4a3428'); P(275, 5, 24, 1, '#7a5a40'); P(296, 30, 2, 3, RW.brass[3]);                        // the office door, up the stair
  R.blk.push([[262, 64], [304, 64], [304, 108], [262, 108]]);
  r17WallLamp(R, 22, 40); r17WallLamp(R, 252, 40);
  r17Pot(R, 30, 92, RW.green); r17Pot(R, 104, 98, RW.cloth); r17Pot(R, 206, 98, RW.green); r17Pot(R, 254, 150, RW.cloth);
  for (const [x, c] of [[112, '#f0d060'], [118, '#e87aa0'], [124, '#f4f0e8'], [196, '#e87aa0'], [202, '#a0c8f0']]) { P(x, 66, 3, 2, c); P(x + 1, 68, 1, 2, RW.green[2]); }   // flowers left at the wall's foot
  r17Box(R, 26, 150, 22, 10, 9, RW.wood); P(30, 128, 12, 3, '#ece4d0'); P(30, 128, 12, 1, '#fffaf0'); P(44, 126, 1, 5, '#2a2a3a');                  // a ledger on a side table
  r17Exit(R, 146, 174, 170, RW.stone);
}, {entry: [160, 160], exit: {x0: 146, x1: 174, y0: 168, y1: 180}, lights: [[60, 40, 50, .8], [250, 40, 40, .6], [160, 120, 60, .5]]});
// ---- the Chair's office: tidy desk, the in-tray, shelves of files, a window on the blossom tree --------------------------------------
r17Make('office17', R => {
  const {P} = R; r17Walls(R, 40, 280, 62, RW.wood, 'boards');
  r17Window(R, 56, 10, 30, 22, ['#d8c8e0', '#f0d0dc', '#e4b0c4'], RW.wood);
  for (let i = 0; i < 9; i++) { const x = 60 + (i * 7) % 24, y = 14 + (i * 5) % 14; P(x, y, 2, 2, '#f8d8e4'); }                                 // blossom against the glass
  for (let s = 0; s < 3; s++) { const y = 12 + s * 15; P(186, y + 11, 80, 2, RW.wood[3]); P(186, y + 11, 80, 1, RW.wood[4]); for (let k = 0; k < 15; k++) P(188 + k * 5, y + 3, 4, 8, ['#c8bca0', '#b8ac90', '#d8ccb0'][k % 3]); }
  r17Floor(R, 40, 280, 63, 170, ['#3a2420', '#5a3a2c', '#7a5038', '#946644', '#b07e54'], 'planks');
  for (let y = 100; y < 150; y++) P(110, y, 100, 1, y % 2 ? '#2e4a52' : '#34525a'); P(110, 100, 100, 1, '#5a8088');
  r17Box(R, 120, 104, 80, 14, 12, RW.wood);
  P(128, 82, 18, 3, '#e8e0cc'); P(128, 82, 18, 1, '#fffaf0'); P(127, 85, 20, 1, RW.wood[1]);                                                       // the in-tray: the form, top of the pile
  r17Box(R, 248, 110, 22, 30, 8, ['#2e3440', '#4a5466', '#66728a', '#8a96aa', '#b4bccc']); for (let k = 0; k < 3; k++) { P(252, 84 + k * 9, 14, 1, '#2e3440'); P(257, 86 + k * 9, 4, 1, '#b4bccc'); }   // filing cabinet
  P(108, 10, 18, 22, RW.brass[2]); P(110, 12, 14, 18, '#5a4a5a'); P(113, 15, 8, 7, '#d8b8a0'); P(112, 22, 10, 8, '#2a2e4a');                    // a portrait: some Chair before her
  r17Pot(R, 52, 100, RW.green); r17Pot(R, 230, 160, RW.green); r17Bucket(R, 214, 116);
  for (let k = 0; k < 5; k++) { P(186, 60 - k * 2, 14, 2, k % 2 ? '#e8e0cc' : '#d8d0bc'); }                                                         // forms, stacked
  P(150, 80, 14, 2, RW.brass[3]); P(176, 79, 3, 6, RW.brass[2]); P(175, 78, 5, 1, RW.brass[4]); P(184, 81, 10, 2, '#2a2a3a');
  r17Exit(R, 146, 174, 170, RW.wood);
}, {entry: [160, 160], exit: {x0: 146, x1: 174, y0: 168, y1: 180}, lights: [[72, 24, 50, .8], [178, 76, 30, .7]]});
// ---- the root chamber under the hall: a crawl in from the left, the great root (sound bark, grey soft core), the carving ---------------
const ROOT17 = {root: [146, 20, 40, 110], ring: [236, 14], chair: [204, 128]};
r17Make('root17', R => {
  const {P} = R; r17Walls(R, 16, 304, 64, RW.earth, 'earth');
  r17Floor(R, 16, 304, 65, 170, RW.earth, 'earth');
  for (let i = 0; i < 14; i++) { const y = 8 + i * 4, L = 40 + (i * 23) % 70; P(16, y, L, 2, i % 2 ? '#4a3626' : '#5e4630'); P(16, y, L, 1, '#7a5e40'); }              // root strands on the walls
  // the crawl: a low tunnel in from the left (the way back up to the shed)
  P(16, 112, 34, 30, '#100a10'); P(16, 110, 36, 2, '#5e4630'); P(48, 112, 4, 30, '#3a2a22');
  // the great root, from the ceiling down into the floor; split on the right side to a grey core
  const [rx, ry, rw, rh] = ROOT17.root;
  for (let y = 0; y < ry + rh; y++) { const w = rw + Math.round(Math.sin(y / 14) * 3) + (y > ry + rh - 18 ? (y - (ry + rh - 18)) * 1.4 : 0), x = rx + Math.round(Math.sin(y / 23) * 4) - (w - rw) / 2;
    P(x, y, w, 1, '#6a4a30'); P(x, y, 3, 1, '#9a7048'); P(x + w - 4, y, 4, 1, '#3e2a1e'); if ((y * 7) % 11 === 0) P(x + 6, y, w - 14, 1, '#5a3e28');
    if (y > 34 && y < 112) { const s = Math.round(4 + Math.sin(y / 9) * 3); P(x + w - 16 - s, y, 10 + s, 1, y % 3 ? '#8e8a88' : '#a6a2a0'); P(x + w - 16 - s, y, 1, 1, '#4a3a30'); } }
  P(rx - 20, ry + rh - 2, rw + 44, 2, '#1a1018');
  R.blk.push([[rx - 14, ry + rh - 14], [rx + rw + 14, ry + rh - 14], [rx + rw + 18, ry + rh + 4], [rx - 18, ry + rh + 4]]);
  // the carving on the chamber wall: a ring of stones; one stone's mark cracked through fresh
  const [cx_, cy_] = ROOT17.ring; P(cx_ - 4, cy_ - 4, 60, 44, '#3e322e'); P(cx_ - 4, cy_ - 4, 60, 1, '#6a5a50');
  for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2, x = cx_ + 26 + Math.round(Math.cos(a) * 20), y = cy_ + 18 + Math.round(Math.sin(a) * 14);
    P(x - 2, y - 3, 4, 6, '#7a6a5e'); P(x - 2, y - 3, 4, 1, '#a08e7e'); P(x - 3, y - 3, 1, 6, '#2a2026'); }
  P(cx_ + 24, cy_ + 13, 5, 8, '#8a7a6c'); P(cx_ + 24, cy_ + 13, 5, 1, '#b4a28e'); P(cx_ + 26, cy_ + 14, 1, 2, '#e8dcc8'); P(cx_ + 25, cy_ + 16, 1, 2, '#e8dcc8'); P(cx_ + 27, cy_ + 18, 1, 2, '#e8dcc8');
  for (const [x, y, w] of [[70, 150, 22], [236, 140, 30], [110, 98, 14]]) { for (let j = 0; j < 4; j++) P(x + j, y + j, w - j * 2, 1, j % 2 ? '#3a4a52' : '#4a5e66'); }   // puddles
  for (const [x, L] of [[90, 18], [120, 26], [214, 22], [262, 14], [286, 20]]) { for (let y = 0; y < L; y++) P(x + Math.round(Math.sin(y / 5) * 1.5), 2 + y, 1, 1, y % 3 ? '#5e4630' : '#7a5e40'); }   // root tips hanging down
  for (const [x, y] of [[60, 120], [94, 132], [250, 120], [272, 154], [214, 160]]) { P(x, y - 3, 5, 3, '#6a5e58'); P(x, y - 3, 5, 1, '#8a7e76'); P(x - 1, y, 7, 1, '#1a1018'); }
  P(16, 170, 288, 10, '#0c0a10'); R.blk.push([[0, 168], [320, 168], [320, 180], [0, 180]]);
}, {entry: [40, 134], exit: {x0: 16, x1: 24, y0: 116, y1: 146}, lights: [[ROOT17.chair[0] + 6, ROOT17.chair[1] - 20, 40, .9]]});
// ---- the swallowed mall: three shop fronts with the old signs half gone, a skylight's light, a puddle, weeds through the tiles --------
r17Make('mall17r', R => {
  const {P} = R; r17Walls(R, 16, 304, 66, RW.tile, 'plaster');
  const fronts = [[28, '#3e6a6a', 'PH_RM_CY'], [116, '#6a3e4a', 'SH_ES'], [204, '#4a4a72', 'F__D C_URT']];
  for (const [x, c, t] of fronts) { P(x, 6, 84, 10, c); P(x, 6, 84, 1, '#c8c8c8'); P(x, 15, 84, 1, '#1e1e26');
    for (let i = 0; i < t.length; i++) if (t[i] !== '_' && t[i] !== ' ') { P(x + 6 + i * 7, 8, 4, 6, '#e8e0c8'); P(x + 6 + i * 7, 8, 4, 1, '#fffaf0'); }
    P(x + 4, 18, 76, 44, '#2a3440'); for (let j = 0; j < 44; j++) if ((j + x) % 9 < 2) P(x + 4 + j, 18 + j % 44, 1, 1, '#5a7080');
    P(x + 4, 18, 76, 1, '#8aa0b0'); P(x + 40, 18, 2, 44, '#1e2630'); P(x + 26, 40, 30, 22, '#14181e'); P(x + 26, 40, 30, 1, '#4a5a66'); }
  r17Floor(R, 16, 304, 67, 170, RW.tile, 'tiles');
  for (let y = 124; y < 146; y++) { const w = 60 - Math.abs(y - 135) * 3; P(60 - w / 2 + 40, y, w, 1, y % 3 ? '#3a5a6a' : '#4a6e7e'); }                                   // the puddle
  for (const [x, y] of [[34, 150], [272, 96], [210, 160], [120, 90]]) { P(x, y, 1, 4, RW.green[3]); P(x - 2, y + 1, 1, 3, RW.green[2]); P(x + 2, y + 2, 1, 2, RW.green[4]); }
  r17Box(R, 136, 120, 48, 10, 12, ['#3a3a44', '#5a5a66', '#7a7a86', '#9a9aa6', '#c4c4cc']);                                               // the counter they trade from
  for (const [x, y] of [[40, 120], [260, 130]]) { P(x, y - 12, 20, 9, '#8a8e98'); for (let k = 0; k < 20; k += 3) P(x + k, y - 12, 1, 9, '#5a5e68'); P(x, y - 12, 20, 1, '#c4c8d0'); P(x + 2, y - 3, 2, 3, '#3a3e48'); P(x + 16, y - 3, 2, 3, '#3a3e48'); P(x - 3, y - 15, 3, 1, '#c4c8d0'); }   // trolleys
  P(214, 150, 6, 8, '#e8e0c8'); P(214, 150, 6, 1, '#fffaf0'); P(222, 154, 6, 6, '#e8e0c8');                                                       // fallen sign letters
  // v0.19 bunting the small people hung: a string that sags between three nails, pennants hanging off it
  for (const [x0, x1] of [[24, 112], [112, 208], [208, 300]]) { P(x0 - 1, 63, 3, 2, RW.brass[2]); const sag = 9;
    for (let x = x0; x <= x1; x++) { const u = (x - x0) / (x1 - x0), y = 64 + Math.round(4 * sag * u * (1 - u)); P(x, y, 1, 1, '#5a4a3a');
      if ((x - x0) % 8 === 4 && x < x1 - 3) { const c = [['#c84a4a', '#8a2a3a'], ['#e8c048', '#a8803a'], ['#4a8ac8', '#2a5a8a'], ['#5ab060', '#3a7a4a']][((x - x0) / 8 | 0) % 4];
        for (let r = 0; r < 5; r++) P(x - 2 + (r >> 1), y + 1 + r, 5 - (r >> 1) * 2, 1, r === 0 ? c[0] : c[0]); P(x + 1, y + 2, 1, 2, c[1]); P(x - 2, y + 1, 5, 1, c[1]); } } }
  P(299, 63, 3, 2, RW.brass[2]);
  r17Pot(R, 26, 100, RW.green); r17Pot(R, 292, 100, RW.green); r17Barrel(R, 102, 104); r17Sack(R, 210, 108, ['#3a5a6a', '#4a6e7e', '#6a8e9e', '#8aaebe']);
  for (let k = 0; k < 6; k++) { const c = ['#c84a4a', '#e8c048', '#4a8ac8', '#5ab060', '#e8e8e8', '#a868c8'][k]; P(140 + k * 7, 96, 4, 3, c); P(140 + k * 7, 96, 4, 1, '#fff4dc'); P(143 + k * 7, 97, 1, 2, 'rgba(20,10,30,.35)'); }
  P(148, 72, 24, 14, RW.wood[0]); P(149, 73, 22, 12, '#2a3a2e'); P(149, 73, 22, 1, '#4a5a4e'); P(158, 86, 1, 4, RW.wood[1]); P(162, 86, 1, 4, RW.wood[1]);   // v0.19 focal: the price board, chalked
  for (let i = 0; i < 3; i++) { P(151, 76 + i * 3, 9, 1, '#d8dcd0'); P(164, 76 + i * 3, 4, 1, i === 1 ? '#e8c048' : '#d8dcd0'); }
  r17Exit(R, 146, 174, 170, RW.tile);
}, {entry: [160, 160], exit: {x0: 146, x1: 174, y0: 168, y1: 180}, lights: [[60, 20, 70, .6], [240, 20, 60, .5]]});
// ---- the Undercroft: three fog rooms under Kindlewick's square (stubs): the fork, the stair, the dance hall ----------------------------
for (const [nm, k] of [['under1', 0], ['under2', 1], ['under3', 2]]) r17Make(nm, R => {
  const {P} = R; r17Walls(R, 16, 304, 64, RW.stone, 'stone');
  if (k === 0) { for (const x of [76, 212]) { P(x, 14, 32, 50, '#0e0c14'); P(x - 2, 12, 36, 3, RW.stone[3]); P(x - 2, 12, 36, 1, RW.stone[4]); P(x - 2, 12, 2, 52, RW.stone[1]); P(x + 32, 12, 2, 52, RW.stone[1]); } }
  if (k === 1) { for (let i = 0; i < 8; i++) { const y = 6 + i * 7; P(120 + i * 2, y, 80 - i * 4, 7, RW.stone[2 + (i % 2)]); P(120 + i * 2, y, 80 - i * 4, 1, RW.stone[4]); } }
  if (k === 2) { P(60, 6, 200, 56, '#2a1e2e'); for (let i = 0; i < 12; i++) P(68 + i * 16, 10, 10, 14, ['#6a3a5a', '#3a5a6a', '#6a5a3a'][i % 3]); P(130, 30, 60, 30, '#3a2a3a'); P(130, 30, 60, 1, '#6a4a5a'); }
  r17Floor(R, 16, 304, 65, 170, k === 2 ? RW.wood : RW.stone, k === 2 ? 'planks' : 'flags');
  // v0.19: three rooms, three layouts
  if (k === 0) { r17WallLamp(R, 60, 40); r17WallLamp(R, 258, 40);                                                                   // the fork: a signpost between the two ways, crates by the walls
    P(159, 70, 3, 34, RW.wood[2]); P(159, 70, 1, 34, RW.wood[3]); P(161, 70, 1, 34, RW.wood[1]); P(157, 104, 7, 1, '#1a1018');
    for (const [x, y, w, dx] of [[136, 74, 24, -1], [162, 82, 24, 1]]) { P(x, y, w, 6, RW.wood[3]); P(x, y, w, 1, RW.wood[4]); P(x, y + 5, w, 1, RW.wood[1]); P(x - 1, y, 1, 6, RW.wood[0]); P(x + w, y, 1, 6, RW.wood[0]);
      P(dx < 0 ? x - 3 : x + w + 1, y + 1, 2, 4, RW.wood[2]); for (let c = 0; c < 4; c++) P(x + 4 + c * 4, y + 2, 2, 2, RW.wood[0]); }
    r17Box(R, 24, 112, 20, 12, 9, RW.wood); r17Box(R, 26, 98, 14, 8, 7, RW.wood, {free: true}); r17Box(R, 272, 150, 22, 10, 9, RW.wood); r17Bucket(R, 254, 152); }
  if (k === 1) { r17WallLamp(R, 106, 40);                                                                                             // the stair: a wine rack on the left wall, sacks heaped right
    r17Box(R, 22, 104, 44, 30, 6, RW.wood); for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { const x = 25 + c * 7, y = 78 + r * 6; P(x, y, 5, 4, RW.wood[0]); P(x + 1, y + 1, 3, 2, ['#5a2a3a', '#2a4a3a', '#5a2a3a', '#3a3040'][(r + c) % 4]); P(x + 1, y + 1, 1, 1, '#c8a0a8'); }
    r17Sack(R, 252, 116); r17Sack(R, 266, 120); r17Sack(R, 258, 108, ['#5a4a3a', '#7a6248', '#9a7e5c', '#baa074']); r17Sack(R, 280, 150); r17Barrel(R, 40, 158); }
  if (k === 2) { r17WallLamp(R, 40, 40); r17WallLamp(R, 280, 40); }                                                                    // the dance hall: lamps, tables with chairs up (below), nothing in barrels
  for (const [x, y] of [[18, 2], [292, 2]]) for (let k = 0; k < 8; k++) { P(x + k, y + k, 1, 1, '#9a96a6'); P(x + 8 - k, y + k, 1, 1, '#7a7686'); }   // cobwebs in the corners
  if (k === 2) { for (const x of [70, 110, 210, 250]) { r17Box(R, x, 120, 18, 8, 8, RW.wood); P(x + 4, 96, 2, 8, RW.wood[3]); P(x + 12, 96, 2, 8, RW.wood[3]); } }   // tables, chairs up on them
  r17Exit(R, 146, 174, 170, RW.stone);
}, {entry: [160, 160], exit: {x0: 146, x1: 174, y0: 168, y1: 180}, lights: k === 2 ? [[160, 40, 70, .5]] : [[92, 30, 40, .35], [228, 30, 40, .35]]});
// ---- the ferry office at the Landing (stub): a counter, a map with names crossed out, a window on the water ---------------------------
r17Make('ferry17', R => {
  const {P} = R; r17Walls(R, 40, 280, 62, RW.blue, 'boards');
  r17Window(R, 56, 12, 40, 20, ['#a8c4d8', '#88aac4', '#4a6e8e'], RW.wood);
  // v0.19 focal: the timetable board, lit, every sailing struck through in red but the last
  P(118, 6, 84, 44, RW.wood[0]); P(119, 7, 82, 42, RW.wood[3]); P(119, 7, 82, 1, RW.wood[4]); P(121, 9, 78, 38, '#e8e0c8'); P(121, 9, 78, 1, '#fffaf0'); P(121, 46, 78, 1, '#b8ac94');
  P(127, 11, 66, 3, '#2a3a56'); P(127, 11, 66, 1, '#5a7896');
  for (let i = 0; i < 6; i++) { const y = 18 + i * 5; P(125, y, 10, 1, '#4a4038'); P(140, y, 24 + (i * 7) % 14, 1, '#6a5e54'); P(170, y, 8, 1, '#4a4038'); if (i < 5) P(123, y, 58, 1, '#b03a3a'); }
  P(181, 42, 14, 3, '#b03a3a'); P(181, 42, 14, 1, '#e86a5a');
  r17Floor(R, 40, 280, 63, 170, RW.wood, 'planks');
  r17Box(R, 96, 106, 128, 16, 10, RW.wood); P(104, 79, 10, 1, '#e8e0c8'); P(104, 78, 10, 1, '#fffaf0'); P(196, 78, 2, 2, RW.brass[3]);   // v0.19: the counter, the clerk behind it (occl)
  for (const [x, y] of [[50, 150], [262, 140]]) { for (let r = 7; r > 0; r -= 2) { P(x - r, y - 3 - (7 - r) / 2, r * 2, 2, r % 4 === 1 ? '#c8b07a' : '#a88a5c'); } }   // coils of rope
  r17Box(R, 240, 160, 18, 10, 8, ['#4a3a2a', '#6a5038', '#8a6a48', '#a88a5c', '#c8aa74']); r17Box(R, 44, 120, 16, 9, 7, ['#4a3a2a', '#6a5038', '#8a6a48', '#a88a5c', '#c8aa74']);
  r17WallLamp(R, 108, 40); r17WallLamp(R, 270, 40); r17Pot(R, 230, 74, RW.green);
  r17Exit(R, 146, 174, 170, RW.wood);
}, {entry: [160, 160], exit: {x0: 146, x1: 174, y0: 168, y1: 180}, lights: [[80, 24, 50, .6], [160, 30, 50, .5]], occl: [[95, 79, 130, 29, 106]]});
// ---- scenes and doors ----------------------------------------------------------------------------------------------------------------
const SHEDX = [2958, 128];                                // the shed's door, in the haven's north-east yard (world)
SCENES.shed17 = {w: 320, h: 180, room: true, doors: [{...A.shed17.exit, to: 'wild', at: [SHEDX[0], SHEDX[1] + 14], dir: 0, kind: 'auto', side: 's'}]};
SCENES.wild.doors.push({x0: SHEDX[0] - 8, x1: SHEDX[0] + 8, y0: SHEDX[1] - 4, y1: SHEDX[1] + 8, to: 'shed17', at: A.shed17.entry, dir: 1, kind: 'press', label: 'to go in', badge: [SHEDX[0], SHEDX[1] - 34],
  when: () => !!S17().shedOK});
SCENES.hall17 = {w: 320, h: 180, room: true, doors: [{...A.hall17.exit, to: 'haven', at: [(HV.door[0] + HV.door[1]) / 2, HV.door[3] + 10], dir: 0, kind: 'auto', side: 's'},
  {x0: 272, x1: 302, y0: 104, y1: 120, to: 'office17', at: A.office17.entry, dir: 1, kind: 'press', label: 'to go up', badge: [287, 76]}]};
SCENES.office17 = {w: 320, h: 180, room: true, doors: [{...A.office17.exit, to: 'hall17', at: [287, 118], dir: 0, kind: 'auto', side: 's'}]};
SCENES.root17 = {w: 320, h: 180, room: true, doors: [{...A.root17.exit, to: 'shed17', at: [120, 140], dir: 0, kind: 'auto', side: 'w'}]};
SCENES.mall17r = {w: 320, h: 180, room: true, doors: [{...A.mall17r.exit, to: 'wild', at: [3910, 402], dir: 0, kind: 'auto', side: 's'}]};
SCENES.wild.doors.push({x0: 3898, x1: 3922, y0: 380, y1: 394, to: 'mall17r', at: A.mall17r.entry, dir: 1, kind: 'press', label: 'to go in', badge: [3910, 352]});
SCENES.ferry17 = {w: 320, h: 180, room: true, doors: [{...A.ferry17.exit, to: 'wild', at: [9400, 300], dir: 0, kind: 'auto', side: 's'}]};
SCENES.under1 = {w: 320, h: 180, room: true, doors: [{...A.under1.exit, to: 'wild', at: [9132, 760], dir: 0, kind: 'auto', side: 's'}]};
SCENES.under2 = {w: 320, h: 180, room: true, doors: [{...A.under2.exit, to: 'under1', at: [92, 76], dir: 0, kind: 'auto', side: 's'}]};
SCENES.under3 = {w: 320, h: 180, room: true, doors: [{...A.under3.exit, to: 'under2', at: [160, 70], dir: 0, kind: 'auto', side: 's'}]};
for (const r of ROOMS17) INTERACT[r] = INTERACT[r] || [];
// ---- live things in the rooms (after the bg, before the actors): drawn from drawRoom2's hook -------------------------------------------
function roomOver17(cx, cy) {
  if (!ROOMS17.includes(scene)) return; const s = S17(), n = chNight();
  if (scene === 'shed17') {
    if (!roomOver17.moved) { roomOver17.moved = true; for (const q of INTERACT.shed17) if (q.x === 206 && q.y === 74) { q.x = 126; q.badge = [126, 40]; } }   // v0.19: the loose board moved to the top-left (owner of haven17.js: move these at source)
    // firelight through the loose boards when he's camped out the back (nights before he joins; and every shed night after)
    if (n > .4 && (s.atGate || story.ranger)) { const k = .5 + .5 * Math.sin(anim * 7) * Math.sin(anim * 3.3); g.fillStyle = `rgba(255,170,80,${(.5 + .3 * k).toFixed(2)})`; g.fillRect(125, 20, 2, 36); glow(126, 40, 40, 'rgba(255,160,70,A)', .3 + .1 * k); g.fillStyle = 'rgba(255,170,80,.12)'; g.beginPath(); g.moveTo(125, 22); g.lineTo(127, 54); g.lineTo(196, 150); g.lineTo(160, 150); g.closePath(); g.fill(); }   // v0.19: falls from the top-left
    // v0.19 the window at night: deep blue, one star (and a faint cool sill)
    if (n > .45) { const a = Math.min(1, (n - .45) * 3); g.globalAlpha = a; g.fillStyle = '#16204a'; g.fillRect(94, 14, 18, 14); g.fillStyle = '#1e2c5e'; g.fillRect(94, 21, 18, 7); g.fillStyle = '#2a3a70'; g.fillRect(94, 26, 18, 2);
      g.fillStyle = RW.wood[1]; g.fillRect(103, 14, 1, 14); g.fillRect(94, 20, 18, 1); g.fillStyle = '#f4f0d8'; g.fillRect(98, 16, 1, 1); g.fillStyle = 'rgba(244,240,216,.45)'; g.fillRect(97, 16, 1, 1); g.fillRect(99, 16, 1, 1); g.fillRect(98, 15, 1, 1); g.fillRect(98, 17, 1, 1); g.globalAlpha = 1; }
    // the root under the cot: a bulge that grows each haven day; split open after the mound
    const hd = Math.min(5, s.hd || 0), bx = 118, by = 134;
    if (story.h2done) { g.fillStyle = '#100a10'; g.fillRect(bx - 12, by - 4, 24, 8); g.fillStyle = '#6a4a30'; g.fillRect(bx - 14, by - 6, 6, 3); g.fillRect(bx + 8, by + 3, 6, 3); g.fillStyle = '#9a7048'; g.fillRect(bx - 14, by - 6, 6, 1); g.fillStyle = '#8e8a88'; g.fillRect(bx - 3, by - 1, 7, 2); }
    else if (hd > 0) { const w = 8 + hd * 3; g.fillStyle = '#8c5a3a'; g.fillRect(bx - w / 2, by - 1 - Math.ceil(hd / 2), w, 1 + Math.ceil(hd / 2)); g.fillStyle = '#b0784c'; g.fillRect(bx - w / 2, by - 1 - Math.ceil(hd / 2), w, 1); g.fillStyle = '#1a1018'; g.fillRect(bx - w / 2 - 2, by, w + 4, 1); }
    // petals blown in under the door, deeper each day (grey-edged after the mound)
    for (let i = 0; i < Math.min(28, 4 + (s.hd || 0) * 5); i++) { const x = 140 + r17Hash(i, 3) * 44, y = 158 + r17Hash(i, 4) * 10; g.fillStyle = story.h2done && i % 3 === 0 ? '#b8b0b4' : i % 2 ? '#f4c8d8' : '#fadce6'; g.fillRect(x | 0, y | 0, 2, 1); }
    // the cat on the sacks: asleep, a tail flick now and then
    const tf = Math.sin(anim * .7) > .85 ? 1 : 0; g.fillStyle = '#e8a050'; g.fillRect(203, 124, 9, 4); g.fillRect(210, 122, 4, 3); g.fillStyle = '#b06a30'; g.fillRect(203, 127, 9, 1); g.fillStyle = '#fff0d8'; g.fillRect(204, 124, 6, 1);
    g.fillStyle = '#e8a050'; g.fillRect(201 - tf, 126 - tf, 3, 1); g.fillStyle = '#4a2a1a'; g.fillRect(211, 123, 1, 1);
    if (s.pie) { g.fillStyle = '#c8884a'; g.fillRect(148, 81, 10, 3); g.fillStyle = '#e8b070'; g.fillRect(148, 81, 10, 1); g.fillStyle = '#7a3a4a'; g.fillRect(151, 81, 4, 1); }
  }
  if (scene === 'hall17') { // today's notice glows faintly new
    if (!s.noticeSeen || s.noticeSeen < (s.hd || 0)) { g.fillStyle = `rgba(255,250,220,${(.25 + .15 * Math.sin(anim * 3)).toFixed(2)})`; g.fillRect(HALL17.board[0] + 8, HALL17.board[1] + 20, 18, 7); } }
  if (scene === 'root17' && !s.root) { const [x, y] = ROOT17.chair; glow(x + 8, y - 18, 36, 'rgba(255,190,110,A)', .3 + .05 * Math.sin(anim * 8)); }
  if (scene === 'mall17r') for (const p of SMALL17) smallDraw(p);
  if (typeof stubRoomOver === 'function') stubRoomOver();
  if (/^under/.test(scene)) { g.fillStyle = 'rgba(180,190,210,.12)'; for (let i = 0; i < 5; i++) { const y = 70 + i * 22 + Math.sin(anim * .4 + i) * 4; g.fillRect(16, y | 0, 288, 10); } }
}
// the small people of the mall (drawn by hand here: small, round, a shop apron each); they potter between the fronts
const SMALL17 = [{id: 'small1', x: 150, y: 96, c: '#c84a4a', hx: 150}, {id: 'small2', x: 70, y: 110, c: '#4a8ac8', hx: 70}, {id: 'small3', x: 250, y: 104, c: '#5ab060', hx: 250}];
function smallDraw(p) {         // v0.19: on the hero/grandma template (big head, 2x2 dark eyes, coloured outline one step darker, 3-tone ramp)
  const x = Math.round(p.x + (p.id === 'small1' ? 0 : Math.sin(anim * .5 + p.hx) * 14)), y = Math.round(p.y), bob = Math.floor(anim * 4 + p.hx) % 2;
  const sk = ['#7a4a3a', '#c8865e', '#e8b08a', '#f8d0a8'], hr = {small1: ['#3a2030', '#6a3a3a', '#8a5040'], small2: ['#2a2030', '#4a3a48', '#6a5a62'], small3: ['#3a2a1a', '#7a5a2a', '#a8803a']}[p.id];
  const cl = {small1: ['#5a1e2a', '#8a2e3a', '#c84a4a', '#e87a6a'], small2: ['#1e3a5a', '#2e5a8a', '#4a8ac8', '#7ab0e0'], small3: ['#1e4a2a', '#2e7a3e', '#5ab060', '#8ad08a']}[p.id];
  const F = (a, b, w, h, c) => { g.fillStyle = c; g.fillRect(x + a, y + b - bob, w, h); };
  g.fillStyle = 'rgba(16,10,30,.3)'; g.fillRect(x - 4, y, 10, 2);
  g.fillStyle = cl[0]; g.fillRect(x - 3, y - 1, 3, 2); g.fillRect(x + 1, y - 1, 3, 2);                                      // feet (no bob)
  F(-4, -9, 9, 8, cl[0]); F(-3, -9, 7, 7, cl[2]); F(-3, -9, 2, 7, cl[3]); F(2, -8, 2, 6, cl[1]); F(-1, -8, 3, 5, '#ece4d4'); F(-1, -8, 3, 1, '#fff8ec');   // body, apron
  F(-6, -19, 13, 11, sk[0]); F(-5, -18, 11, 9, sk[2]); F(-5, -18, 4, 3, sk[3]); F(3, -16, 3, 7, sk[1]);                     // the big head, lit top-left
  F(-6, -21, 13, 4, hr[0]); F(-5, -21, 11, 3, hr[1]); F(-4, -21, 5, 1, hr[2]); F(-6, -18, 2, 4, hr[1]); F(5, -18, 2, 4, hr[0]);   // hair
  F(-3, -14, 2, 2, '#2a1a22'); F(2, -14, 2, 2, '#2a1a22'); F(-4, -11, 2, 1, '#e88a7a'); F(4, -11, 2, 1, '#e88a7a'); F(0, -11, 2, 1, sk[0]);   // 2x2 dark eyes, cheeks, mouth
}
for (const p of SMALL17) SPK[p.id] = () => [p.x, p.y, p.y - 24];
