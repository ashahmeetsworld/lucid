// =====================================================================================================================
// Scape · Dungeon mode v0.3 (8 Dec 2026). His frame: "im developing the full game mechanics for all of the characters as they
// would operate in a dungeon, and then applying it to an endless horde dungeon setting." v0.3 = the boy only, with his real
// Act 1 dungeon kit (ported from demo v0.18): Space tap x3 combo (jab, jab, kick), hold Space heavy, Shift dodge, dash-strike
// out of a dodge, Q Dream slip (world slows, every spirit opens, perfect slip = dream counter, combo grace). Spirits keep the
// spirit wood's rules: OPEN / GUARDED mood rhythm, pips to calm, guard rules (starters bounce, elites refill), daze, overreach.
// The crew are locked until each kit (Q mode, combo, heavy; same dodge) is designed with him.
// =====================================================================================================================
'use strict';
const W = 800, H = 560;
const cv = document.getElementById('c'), hg = cv.getContext('2d');            // the screen canvas (whole-number scale, crisp text)
const low = document.createElement('canvas'); low.width = W; low.height = H;
const gw = low.getContext('2d'); gw.imageSmoothingEnabled = false; let g = gw;
const hudc = document.createElement('canvas'); hudc.width = W; hudc.height = H; const gh = hudc.getContext('2d');                // the world, drawn at true pixel size
let SC = 2, DPR = 1, TEXTQ = [], VW = 320, VH = 180; const CAM = {x: 0, y: 0, snap: true};
const IMG = {};
const rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), hyp = Math.hypot;
// ---- pixel-true shapes: every ring, disc and line lands on whole pixels (no smooth gradients) ----------------------------------
function pixEllipse(x, y, rx, ry, col, a0 = 0, a1 = 6.2832) { x = Math.round(x); y = Math.round(y); g.fillStyle = col;
  const n = Math.max(16, Math.round((rx + ry) * 2.4)); let lx = 1e9, ly = 1e9;
  for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n, px = x + Math.round(Math.cos(a) * rx), py = y + Math.round(Math.sin(a) * ry); if (px === lx && py === ly) continue; lx = px; ly = py; g.fillRect(px, py, 1, 1); } }
function pixDisc(x, y, rx, ry, col) { x = Math.round(x); y = Math.round(y); ry = Math.max(1, Math.round(ry)); g.fillStyle = col;
  for (let j = -ry; j <= ry; j++) { const hw = Math.round(rx * Math.sqrt(Math.max(0, 1 - (j / (ry + .5)) ** 2))); g.fillRect(x - hw, y + j, hw * 2 + 1, 1); } }
function glow(x, y, r, rgb, a) { for (let b = 3; b >= 1; b--) pixDisc(x, y, r * b / 3, r * b / 3 * .62, `rgba(${rgb},${a / 2})`); }   // three bands, brightest in the middle
function pixLine(x0, y0, x1, y1, col) { g.fillStyle = col; const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) g.fillRect(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), 1, 1); }
const DIRV = [[0, 1], [0, -1], [-1, 0], [1, 0], [-1, 1], [1, 1], [-1, -1], [1, -1]];
const DIRS = {'0,1': 0, '0,-1': 1, '-1,0': 2, '1,0': 3, '-1,1': 4, '1,1': 5, '-1,-1': 6, '1,-1': 7};
function dirOf(dx, dy) { const a = Math.atan2(dy, dx), o = Math.round(a / (Math.PI / 4));
  const v = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]][(o + 8) % 8]; return DIRS[v[0] + ',' + v[1]]; }

// ---- the room: walls, the dream pool, pillar bases ------------------------------------------------------------------------
const ROOM = {x0: 32, x1: 768, y0: 74, y1: 526};
const BRAZ = [[330, 260], [470, 260], [330, 346], [470, 346]], TORCH = [[120, 40], [280, 40], [520, 40], [680, 40]], DAIS = [400, 300, 92, 54];
const POOL = {x: 236, y: 148, rx: 88, ry: 46};
const PILLARS = [[220, 168, 9], [220, 298, 9], [220, 428, 9], [580, 168, 9], [580, 298, 9], [580, 428, 9], [110, 168, 9], [690, 168, 9], [110, 428, 9], [690, 428, 9], [330, 260, 6], [470, 260, 6], [330, 346, 6], [470, 346, 6]];
const OCCL = [[210, 120, 20, 52], [210, 250, 20, 52], [210, 380, 20, 52], [570, 120, 20, 52], [570, 250, 20, 52], [570, 380, 20, 52], [100, 120, 20, 52], [680, 120, 20, 52], [100, 380, 20, 52], [680, 380, 20, 52]];          // [x, y, w, h] of each column sprite, so people pass behind them
let POOLM = null;                  // the pool's own pixels (1 = water), read from poolmask.png
const inPoolE = (x, y, pad = 0) => ((x - POOL.x) / (POOL.rx + pad)) ** 2 + ((y - POOL.y) / (POOL.ry + pad * .6)) ** 2 < 1;
function inPool(x, y, pad = 0) { return false;   // v0.2: the hall has no pool (the dais is walkable)
}
function inPoolOld(x, y, pad = 0) { if (!POOLM || pad < 0) return inPoolE(x, y, pad); const r = Math.max(0, Math.round(pad));
  for (const [ox, oy] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]]) { const X = Math.round(x + ox), Y = Math.round(y + oy); if (X >= 0 && Y >= 0 && X < W && Y < H && POOLM[Y * W + X]) return true; } return false; }
function walkable(x, y) {
  if (x < ROOM.x0 || x > ROOM.x1 || y < ROOM.y0 || y > ROOM.y1) return false;
  if (inPool(x, y, 3)) return false;
  for (const [px, py, r] of PILLARS) if (hyp(x - px, (y - py) * 1.4) < r) return false;
  return true;
}
function moveBy(u, dx, dy) {
  const nx = u.x + dx, ny = u.y + dy;
  if (walkable(nx, ny)) { u.x = nx; u.y = ny; return true; }
  if (walkable(nx, u.y)) { u.x = nx; return true; }
  if (walkable(u.x, ny)) { u.y = ny; return true; }
  return false;
}
// a step around the pool: if the straight line is blocked, slide along the pool's edge
function steer(u, tx, ty) {
  let dx = tx - u.x, dy = ty - u.y; const d = hyp(dx, dy) || 1; dx /= d; dy /= d;
  const ax = u.x + dx * 14, ay = u.y + dy * 14;
  if (inPool(ax, ay, 8)) { const px = u.x - POOL.x, py = (u.y - POOL.y) * (POOL.rx / POOL.ry); let tx_ = -py, ty_ = px;
    if (tx_ * dx + ty_ * dy < 0) { tx_ = -tx_; ty_ = -ty_; } const n = hyp(tx_, ty_) || 1; dx = tx_ / n * .9 + dx * .1; dy = ty_ / n * .9 + dy * .1; }
  if (!walkable(u.x + dx * 8, u.y + dy * 8)) { const a0 = Math.atan2(dy, dx), side = u.side || (u.side = Math.random() < .5 ? 1 : -1);
    for (const o of [.52, -.52, 1.05, -1.05, 1.57, -1.57, 2.1, -2.1]) { const a = a0 + o * side; if (walkable(u.x + Math.cos(a) * 8, u.y + Math.sin(a) * 8)) { dx = Math.cos(a); dy = Math.sin(a); break; } } }
  return [dx, dy, d];
}

// ---- the party: who they are, how they hit, their dream slip, their move pool (all working names) ---------------------------
const ROSTER = {
  hero: {name: 'The boy', role: 'Fists. A quick three-hit combo.', hp: 120, spd: 64, sheet: 'hero', w: 16, h: 28, ox: 8, oy: 27, cols: 6,
    melee: {reach: 17, arc: 1.3, dmg: 10, kb: 70, cd: .26}, light: '255,190,120',
    slip: {name: 'Dream slip', desc: 'The world slows and every spirit opens up: your hits land double.'},
    moves: ['spin', 'dashstrike', 'shout', 'wind']},
  ranger: {name: 'The Ranger', role: 'Crossbow. Keeps his distance.', hp: 90, spd: 58, sheet: 'ranger', w: 28, h: 34, ox: 14, oy: 33, cols: 7, shoot: 6,
    shot: {spd: 270, dmg: 12, cd: .62, col: '255,226,170', len: 7}, keep: 92, light: '255,200,140',
    slip: {name: 'Still breath', desc: 'Time slows for him alone. Bolts fly through everything and hit harder.'},
    moves: ['volley', 'snare', 'longshot', 'hopback']},
  controller: {name: 'Controller', role: 'Frost wand. Slows what it touches.', hp: 80, spd: 60, sheet: 'controller', w: 40, h: 52, ox: 20, oy: 50, cols: 4,
    shot: {spd: 190, dmg: 7, cd: .55, col: '168,224,248', slow: 1.4, len: 3, spark: true}, keep: 84, light: '168,224,248',
    slip: {name: 'Frost hour', desc: 'Everything near her nearly stops. Frost spreads off her as she walks.'},
    moves: ['icering', 'blink', 'lance', 'hold']},
  striker: {name: 'Striker', role: 'Chains. Fast, wide swings.', hp: 120, spd: 70, sheet: 'striker', w: 40, h: 52, ox: 20, oy: 50, cols: 4,
    melee: {reach: 24, arc: 2.1, dmg: 9, kb: 60, cd: .3}, light: '255,214,120',
    slip: {name: 'Afterimage', desc: 'He moves at double speed and every swing hits twice.'},
    moves: ['whirl', 'uppercut', 'rush', 'stomp']},
  mender: {name: 'Mender', role: 'Satchel. Heals the party on her own.', hp: 85, spd: 60, sheet: 'mender', w: 40, h: 52, ox: 20, oy: 50, cols: 4,
    melee: {reach: 16, arc: 1.4, dmg: 6, kb: 50, cd: .5}, light: '200,240,130', heals: true,
    slip: {name: 'Warm hearth', desc: 'A slow, warm hush. The whole party heals while you hold it.'},
    moves: ['mend', 'ward', 'seeds', 'lift']},
  breaker: {name: 'Breaker', role: 'Car door. Slow, heavy, hard to knock down.', hp: 140, spd: 52, sheet: 'breaker', w: 40, h: 52, ox: 20, oy: 50, cols: 4,
    melee: {reach: 22, arc: 1.6, dmg: 18, kb: 170, cd: .72}, light: '255,170,140', armour: .7,
    slip: {name: 'Stand firm', desc: 'Nothing hurts him, and his hits throw spirits across the room.'},
    moves: ['doorslam', 'shieldup', 'charge', 'quake']},
  trickster: {name: 'Trickster', role: 'Parasol and cat. Quick pokes, mischief.', hp: 100, spd: 66, sheet: 'trickster', w: 40, h: 52, ox: 20, oy: 50, cols: 4,
    melee: {reach: 20, arc: 1.2, dmg: 8, kb: 60, cd: .38}, light: '240,150,210',
    slip: {name: 'Nobody here', desc: 'She fades out. Spirits lose her, and her hits leave them muddled.'},
    moves: ['decoy', 'parasol', 'hex', 'swap']},
};
const ORDER = ['ranger', 'controller', 'striker', 'mender', 'breaker', 'trickster'];
