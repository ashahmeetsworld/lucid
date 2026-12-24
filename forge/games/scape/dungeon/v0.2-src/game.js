// =====================================================================================================================
// Scape · Dungeon mode v0.1 (7 Dec 2026). His ask: pick the boy plus 2-3 of the party, drop into one room, endless rounds
// of hordes; it's over when the whole party is down. Scroll wheel body-swaps; the others fight on their own. Each member has
// their own dream slip (hold Q) and two equipped moves (E, R) from a small pool of four.
// Sprites: the boy (night walk + punch sheets) and the Ranger from demo v0.18; the five crew picks from art/crew (crew4.py);
// the room is the v0.18 underground pool room. Enemies are Act 1 spirits (Pip, Moss, Elder grids from v0.18): calmed, not killed.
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
// melee: {reach, arc, dmg, kb, cd}; shot: {spd, dmg, cd, col, slow, pierce}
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

// move: {name, desc, cd, ai: when the AI should use it, fn(u)}
const MOVES = {
  spin:       {name: 'Spin kick', desc: 'Hits everything around you.', cd: 5, ai: 'crowd', r: 34, fn: u => aoe(u, 34, 16, 150, {ring: '255,210,150'})},
  dashstrike: {name: 'Dash strike', desc: 'Lunge forward through a line.', cd: 4, ai: 'reach', r: 70, fn: u => dash(u, 70, 18, '255,210,150')},
  shout:      {name: 'Big shout', desc: 'Stuns spirits close by.', cd: 9, ai: 'crowd', r: 70, fn: u => aoe(u, 70, 2, 90, {stun: 1.6, ring: '255,240,200'})},
  wind:       {name: 'Second wind', desc: 'Get back on your feet: heal yourself.', cd: 14, ai: 'hurt', fn: u => heal(u, 40)},
  volley:     {name: 'Volley', desc: 'Five bolts in a fan.', cd: 5, ai: 'reach', r: 140, fn: u => shots(u, 5, .5, {dmg: 10})},
  snare:      {name: 'Snare', desc: 'A trap that holds what walks in.', cd: 7, ai: 'crowd', r: 60, fn: u => trap(u)},
  longshot:   {name: 'Long shot', desc: 'One bolt that goes through all of them.', cd: 6, ai: 'reach', r: 220, fn: u => shots(u, 1, 0, {dmg: 30, pierce: true, spd: 380, len: 12})},
  hopback:    {name: 'Hop back', desc: 'Leap away and fire three.', cd: 6, ai: 'close', r: 30, fn: u => { leap(u, -46); shots(u, 3, .3, {dmg: 9}); }},
  icering:    {name: 'Ice ring', desc: 'Frost bursts around her. Slows for a while.', cd: 6, ai: 'crowd', r: 46, fn: u => aoe(u, 46, 10, 60, {slow: 3, ring: '168,224,248'})},
  blink:      {name: 'Blink', desc: 'Step through the dream, leave frost behind.', cd: 5, ai: 'close', r: 26, fn: u => { aoe(u, 30, 6, 40, {slow: 2, ring: '168,224,248'}); leap(u, 72, true); }},
  lance:      {name: 'Frost lance', desc: 'A long shard that goes through.', cd: 4, ai: 'reach', r: 200, fn: u => shots(u, 1, 0, {dmg: 16, pierce: true, slow: 2, spd: 300, len: 10, col: '200,240,255'})},
  hold:       {name: 'Hold', desc: 'Freeze the nearest spirit solid.', cd: 7, ai: 'reach', r: 130, fn: u => freezeNearest(u, 130, 4)},
  whirl:      {name: 'Whirl', desc: 'Chains all the way round, twice.', cd: 5, ai: 'crowd', r: 34, fn: u => { aoe(u, 34, 11, 90, {ring: '255,214,120'}); later(.18, () => u.alive && aoe(u, 34, 11, 90, {ring: '255,214,120'})); }},
  uppercut:   {name: 'Uppercut', desc: 'One huge hit straight ahead.', cd: 5, ai: 'close', r: 26, fn: u => cone(u, 26, 1.1, 34, 260, '255,240,180')},
  rush:       {name: 'Rush', desc: 'Charge through everything in the way.', cd: 5, ai: 'reach', r: 80, fn: u => dash(u, 84, 12, '255,214,120')},
  stomp:      {name: 'Stomp', desc: 'Shake the floor. Stuns close spirits.', cd: 7, ai: 'crowd', r: 32, fn: u => aoe(u, 32, 8, 60, {stun: 1.4, ring: '230,210,180'})},
  mend:       {name: 'Mend', desc: 'Heal the whole party.', cd: 10, ai: 'partyhurt', fn: u => { for (const p of party) if (p.alive) heal(p, 30); }},
  ward:       {name: 'Ward', desc: 'Shield the most hurt friend for 4 s.', cd: 8, ai: 'partyhurt', fn: u => { const p = weakest(); if (p) { p.ward = 4; ring(p.x, p.y - 10, 18, '200,240,130'); } }},
  seeds:      {name: 'Seed burst', desc: 'Seeds snap open and hold spirits in place.', cd: 6, ai: 'crowd', r: 42, fn: u => aoe(u, 42, 8, 30, {root: 1.8, ring: '200,240,130'})},
  lift:       {name: 'Lift up', desc: 'Bring a fallen friend back.', cd: 30, ai: 'down', fn: u => revive(u)},
  doorslam:   {name: 'Door slam', desc: 'A wide shove that sends them flying.', cd: 5, ai: 'close', r: 40, fn: u => cone(u, 40, 1.4, 20, 280, '255,190,160')},
  shieldup:   {name: 'Shield up', desc: 'Door up: no damage for 3 s, and they all come at him.', cd: 10, ai: 'crowd', r: 60, fn: u => { u.shield = 3; ring(u.x, u.y - 12, 20, '255,190,160'); }},
  charge:     {name: 'Charge', desc: 'Run them down.', cd: 6, ai: 'reach', r: 76, fn: u => dash(u, 76, 16, '255,190,160', 220)},
  quake:      {name: 'Quake', desc: 'Drop the door flat. Stuns everything near.', cd: 8, ai: 'crowd', r: 56, fn: u => aoe(u, 56, 10, 80, {stun: 1.1, ring: '230,210,180'})},
  decoy:      {name: 'Cat decoy', desc: 'Her cat runs out. Spirits chase it for 4 s.', cd: 9, ai: 'crowd', r: 80, fn: u => { const [dx, dy] = DIRV[u.dir]; decoy.x = clamp(u.x + dx * 26, ROOM.x0, ROOM.x1); decoy.y = clamp(u.y + dy * 20, ROOM.y0, ROOM.y1); if (inPool(decoy.x, decoy.y)) { decoy.x = u.x; decoy.y = u.y; } decoy.t = 4; }},
  parasol:    {name: 'Parasol spin', desc: 'Spin and push everything back.', cd: 5, ai: 'crowd', r: 32, fn: u => aoe(u, 32, 10, 200, {ring: '240,150,210'})},
  hex:        {name: 'Hex', desc: 'Spirits nearby turn on each other for 3 s.', cd: 9, ai: 'crowd', r: 64, fn: u => aoe(u, 64, 0, 0, {confuse: 3, ring: '240,150,210'})},
  swap:       {name: 'Swap', desc: 'Trade places with the nearest spirit. It reels.', cd: 6, ai: 'reach', r: 120, fn: u => swapWith(u)},
};

// ---- assets ---------------------------------------------------------------------------------------------------------------
function loadAll(done) {
  const ks = Object.keys(ASSETS); let n = ks.length;
  for (const k of ks) { const im = new Image(); im.onload = () => { IMG[k] = im; if (--n === 0) { tintCrew(); done(); } }; im.src = ASSETS[k]; }
}
// the crew sheets are lit for daylight: put them through the same cool underground light as the boy's night sheet
function tintCrew() {
  if (IMG.poolmask) { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); x.drawImage(IMG.poolmask, 0, 0); const d = x.getImageData(0, 0, W, H).data;
    POOLM = new Uint8Array(W * H); for (let i = 0; i < W * H; i++) POOLM[i] = d[i * 4] > 128 ? 1 : 0; }
  for (const k of ['controller', 'striker', 'mender', 'breaker', 'trickster']) {
    const im = IMG[k], c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d');
    x.drawImage(im, 0, 0); x.globalCompositeOperation = 'multiply'; x.fillStyle = 'rgb(196,188,226)'; x.fillRect(0, 0, c.width, c.height);
    x.globalCompositeOperation = 'destination-in'; x.drawImage(im, 0, 0); IMG[k + 'N'] = c;
  }
  for (const k of ['hero', 'punch', 'ranger']) IMG[k + 'N'] = IMG[k];
  // a white silhouette per sheet for hit flashes
  for (const k of ['hero', 'punch', 'ranger', 'controller', 'striker', 'mender', 'breaker', 'trickster']) {
    const im = IMG[k], c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d');
    x.drawImage(im, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); IMG[k + 'W'] = c;
  }
}

// ---- spirits (Act 1 enemy family): grids from demo v0.18 ------------------------------------------------------------------------
const half = rows => rows.map(r => r + r.slice(0, -1).split('').reverse().join(''));
const KINDS = {
  pip: {hp: 22, r: 6, speed: 34, range: 40, keep: 20, wind: .5, recover: .7, cool: 1.0, attack: 'lunge', lunge: 175, dmg: 8, float: 7,
    grid: half(['....LL', '..LLWW', '.LWWWW', '.LWeWW', 'LWWeWW', 'LWWWWm', 'LWcWWW', '.LWWWW', '.LLWWW', '..MLLW', '...MLL', '....ML', '.....M']),
    col: {W: '#ecfff4', L: '#a6f0cc', M: '#5ec4a6', e: '#0f2a2c', m: '#2a6a5a', c: '#ffb8c8', a: '#a6f0cc'}, glow: [150, 255, 210]},
  moss: {hp: 26, r: 7, speed: 22, range: 120, keep: 80, wind: .6, recover: .7, cool: 1.8, attack: 'orb', dmg: 7, float: 5,
    grid: half(['......a', '....LLL', '...LWWW', '..LWWWW', '..LWeWW', '..LWeWW', '..LWcWm', '...LWWW', 'L..LLWW', 'LL.LWWW', '.LLLWWW', '...LWWW', '...MLWW', '...ML..', '...M...']),
    col: {W: '#f0ffe0', L: '#bcec9c', M: '#74c27a', e: '#14301c', m: '#3a6a3a', c: '#ffc0b0', a: '#8ad86a'}, glow: [190, 255, 160]},
  elder: {hp: 70, r: 9, speed: 16, range: 100, keep: 46, wind: .8, recover: 1.0, cool: 2.0, attack: 'fan', lunge: 130, dmg: 10, float: 9,
    grid: half(['a.a......', '.aa......', '..aa.LLLL', '...LLWWWW', '..LWWWWWW', '..LWWWWWW', '..LWeWWWW', '..LWeWWWW', '..LWcWWWm', '...LWWWWW', '..LLWWWWW', '.LWWWWWWW', 'LWWWWWWWW', 'LWWWWWWWW', '.LWWWWWWW', '.LWWWWWWW', '..MLWWLWW', '..M.MLM.L', '...M..M..']),
    col: {W: '#f2f4ff', L: '#c0c8fa', M: '#8090e0', e: '#1a1e40', m: '#4a5090', c: '#ffc8e0', a: '#e8dcff'}, glow: [175, 195, 255]},
};
function scale2x(G) { const h = G.length, w = G[0].length, at = (x, y) => (x < 0 || y < 0 || x >= w || y >= h) ? '.' : G[y][x], out = [];
  for (let y = 0; y < h; y++) { let r0 = '', r1 = ''; for (let x = 0; x < w; x++) { const P = at(x, y), A = at(x, y - 1), B = at(x + 1, y), C = at(x - 1, y), D = at(x, y + 1);
    r0 += (C === A && C !== D && A !== B) ? A : P; r0 += (A === B && A !== C && B !== D) ? B : P; r1 += (D === C && D !== B && C !== A) ? C : P; r1 += (B === D && B !== A && D !== C) ? D : P; }
    out.push(r0, r1); } return out; }
KINDS.boss = {hp: 650, r: 15, speed: 14, range: 130, keep: 64, wind: .95, recover: .9, cool: 1.5, attack: 'boss', lunge: 150, dmg: 14, float: 12,
  grid: scale2x(KINDS.elder.grid), col: {W: '#f6f0ff', L: '#cfc0fa', M: '#8c78e0', e: '#1a1440', m: '#4a3a90', c: '#ffc8e0', a: '#f4e4ff'}, glow: [205, 180, 255]};
// pre-render each kind (normal + white flash) once
const SPR = {};
function bakeSpirits() {
  for (const [k, K] of Object.entries(KINDS)) {
    const S = K.scale || 1, w = K.grid[0].length * S, h = K.grid.length * S, mk = tone => { const c = document.createElement('canvas'); c.width = w + 2; c.height = h + 2; const x = c.getContext('2d');
      const paint = (col, ox, oy) => K.grid.forEach((row, j) => [...row].forEach((ch, i) => { if (ch === '.') return; x.fillStyle = col || K.col[ch] || K.col.W; x.fillRect(1 + ox + i * S, 1 + oy + j * S, S, S); }));
      if (tone === 'gold') { for (const [ox, oy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) paint('#f2b45a', ox, oy); paint(null, 0, 0); }   // elites: a gold rim
      else paint(tone === 'white' ? '#ffffff' : null, 0, 0); return c; };
    SPR[k] = {n: mk(), w: mk('white'), gold: mk('gold'), gw: w + 2, gh: h + 2};
  }
}

// ---- state ------------------------------------------------------------------------------------------------------------------
let party = [], spirits = [], shotsL = [], fx = [], traps = [], timers = [], floaters = [];
let lead = 0, wave = 0, waveT = 0, spawnQ = [], spawnT = 0, calmed = 0, mode = 'pick', hitstop = 0, shake = 0, anim = 0, banner = {t: 0, text: '', sub: ''};
const decoy = {x: 0, y: 0, t: 0};
const AUTO = {on: false};   // test hook: the body you're in fights on its own too
let picks = [], loadout = {}, best = 0;
try { best = +localStorage.getItem('scape-dungeon-best') || 0; } catch (e) {}
const later = (t, f) => timers.push({t, f});

function makeUnit(id, i) {
  const R = ROSTER[id], SLOT = [[400, 480], [372, 470], [428, 470], [400, 460]];
  return {id, R, x: SLOT[i][0], y: SLOT[i][1], wantDir: 1, dirHold: 0, mv: false, dir: 1, hp: R.hp, max: R.hp, alive: true, atkT: 0, atkAnim: 0, combo: 0, comboT: 0,
    cds: [0, 0], slots: loadout[id].slice(), slip: 1, slipOn: false, slipIdle: 0, slipLock: false, flash: 0, inv: 0, dodge: null, dodgeCd: 0,
    walk: 0, moving: false, ward: 0, shield: 0, kx: 0, ky: 0, shotAnim: 0, think: rnd(0, .3), tgt: null, aiMove: rnd(0, 1), downT: 0, punchF: -1};
}
function startRun() {
  party = ['hero', ...picks].map(makeUnit); lead = 0; spirits = []; shotsL = []; fx = []; traps = []; timers = []; floaters = [];
  wave = 0; calmed = 0; spawnQ = []; decoy.t = 0; CAM.snap = true; nextWave(true); mode = 'play'; showScreen(null);
}
function nextWave(first) {
  wave++; waveT = 0;
  const n = Math.round(6 + wave * 2.6), q = [];
  for (let i = 0; i < n; i++) {
    let k = 'pip'; const r = Math.random();
    if (wave >= 2 && r < .35) k = 'moss';
    if (wave >= 4 && r > (wave >= 7 ? .78 : .86)) k = 'elder';
    q.push(k);
  }
  for (let i = 0; i < Math.floor(wave / 3); i++) q.splice(Math.floor(rnd(0, q.length)), 0, '*' + (wave >= 6 && i % 2 ? 'elder' : 'moss'));   // elites, gold-rimmed
  if (wave % 5 === 0) { q.length = Math.ceil(q.length * .5); q.unshift('!boss'); }                                                          // the big one, then its escort
  spawnQ = q; spawnT = first ? 1.2 : 2.2;
  banner = {t: 2.4, text: 'WAVE ' + wave, sub: wave % 5 === 0 ? 'Something big stirs in the pool' : first ? 'They rise from the pool' : ''};
  if (!first) for (const p of party) if (p.alive) p.hp = Math.min(p.max, p.hp + p.max * .15);
}
const GATES = [[400, 76, 'door'], [400, 524, 'stairs'], [36, 301, 'west'], [764, 301, 'east'], ['pool']];
function spawnOne(k) {
  const elite = k[0] === '*', boss = k[0] === '!'; k = k.replace(/^[*!]/, '');
  const K = KINDS[k], m = (1 + (wave - 1) * .12) * (elite ? 2.4 : 1) * (boss ? 1 + (wave / 5 - 1) * .6 : 1); let x, y, z = 0, rise = 0;
  const gate = boss ? ['pool'] : GATES[Math.floor(Math.random() * GATES.length)];
  if (gate[0] === 'pool') { const a = rnd(0, 6.28), r = boss ? 0 : rnd(.2, .8); x = DAIS[0] + Math.cos(a) * 50 * r; y = DAIS[1] + Math.sin(a) * 28 * r; rise = 1; }   // they rise out of the glyph ring
  else { x = gate[0] + rnd(-12, 12); y = gate[1]; }
  spirits.push({k, K, x, y, z, hp: K.hp * m, max: K.hp * m, state: 'rise', t: .8, rise, vx: 0, vy: 0, flash: 0, slow: 0, stun: 0, root: 0, frozen: 0, confuse: 0,
    bob: rnd(0, 6), calm: 0, tgt: null, hitSet: null, fanN: 0, speedM: rnd(.9, 1.15), elite, boss, rise: boss ? 1 : rise, dmgM: elite ? 1.3 : 1});
  if (boss) { shake = .4; ring(x, y, 60, '205,180,255'); }
}

// ---- input ------------------------------------------------------------------------------------------------------------------
const keys = {}; const pressed = {};
const KEYMAP = {ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down',
  Space: 'atk', KeyJ: 'atk', ShiftLeft: 'dodge', ShiftRight: 'dodge', KeyL: 'dodge', KeyQ: 'slip', KeyC: 'slip', KeyE: 'm0', KeyR: 'm1', Tab: 'swap',
  Digit1: 'p1', Digit2: 'p2', Digit3: 'p3', Digit4: 'p4', Escape: 'esc'};
addEventListener('keydown', e => { const k = KEYMAP[e.code]; if (!k) return; e.preventDefault(); if (!keys[k]) pressed[k] = true; keys[k] = true; });
addEventListener('keyup', e => { const k = KEYMAP[e.code]; if (!k) return; e.preventDefault(); keys[k] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
let wheelAcc = 0, wheelCd = 0;
addEventListener('wheel', e => { if (mode !== 'play') return; e.preventDefault(); wheelAcc += e.deltaY; if (wheelCd <= 0 && Math.abs(wheelAcc) > 30) { swapTo(wheelAcc > 0 ? 1 : -1); wheelAcc = 0; wheelCd = .14; } }, {passive: false});

function swapTo(step, idx) {
  if (party.every(p => !p.alive)) return;
  let i = idx != null ? idx : lead;
  if (idx == null) { for (let n = 0; n < party.length; n++) { i = (i + step + party.length) % party.length; if (party[i].alive) break; } }
  if (!party[i] || !party[i].alive || i === lead) return;
  const was = party[lead]; if (was) { was.slipOn = false; }
  lead = i; const p = party[lead]; p.swapT = .5; CAM.glide = .28;
  for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28; fx.push({k: 'star', x: p.x + Math.cos(a) * 10, y: p.y - 14 + Math.sin(a) * 8, vx: Math.cos(a) * 14, vy: Math.sin(a) * 9 - 6, t: 0, max: .4, col: '214,196,255'}); }
}

// ---- combat helpers ---------------------------------------------------------------------------------------------------------
const living = () => spirits.filter(s => s.state !== 'rise' && s.calm === 0);
function nearestSpirit(x, y, maxD = 1e9) { let b = null, bd = maxD; for (const s of living()) { const d = hyp(s.x - x, (s.y - y) * 1.2); if (d < bd) { bd = d; b = s; } } return b; }
function weakest() { let b = null; for (const p of party) if (p.alive && (!b || p.hp / p.max < b.hp / b.max)) b = p; return b; }
function slipOf(u) { return u === party[lead] && u.slipOn; }
const anySlip = () => party[lead] && party[lead].slipOn;
function dmgMul(u) { let m = u === party[lead] ? 1 : .35;   // friends on their own hit far softer: you carry the fight
  if (slipOf(u) && u.id === 'hero') m *= 2; if (slipOf(u) && u.id === 'ranger') m *= 1.5; if (slipOf(u) && u.id === 'striker') m *= 1.6; return m; }
function hitSpirit(s, dmg, kbx, kby, kb, opt = {}, src) {
  if (s.calm > 0 || s.state === 'rise') return;
  s.hp -= dmg; s.flash = .12; hitstop = Math.max(hitstop, dmg >= 18 ? .07 : .035); if (dmg >= 18) shake = Math.max(shake, .14);
  const n = hyp(kbx, kby) || 1; if (s.boss) kb *= .15; else if (s.elite) kb *= .6; if (opt.stun && s.boss) opt = {...opt, stun: opt.stun * .3}; if (kb) { const km = src && slipOf(src) && src.id === 'breaker' ? 2 : 1; s.vx += kbx / n * kb * km; s.vy += kby / n * kb * .8 * km; }
  if (opt.slow) s.slow = Math.max(s.slow, opt.slow);
  if (opt.stun) { s.stun = Math.max(s.stun, opt.stun); if (s.state === 'windup' || s.state === 'attack') { s.state = 'recover'; s.t = opt.stun; } }
  if (opt.root) s.root = Math.max(s.root, opt.root);
  if (opt.confuse) s.confuse = Math.max(s.confuse, opt.confuse);
  if (src && slipOf(src) && src.id === 'trickster') s.confuse = Math.max(s.confuse, 2);
  sparks(s.x, s.y - s.z - 6, s.K.glow.join(','), dmg >= 18 ? 12 : 6);
  if (src) { src.slip = Math.min(1, src.slip + .025); }
  if (s.state !== 'attack' && s.state !== 'windup' && !s.boss) { s.state = 'hurt'; s.t = .22; }
  if (s.hp <= 0) calmSpirit(s);
}
function calmSpirit(s) {
  s.calm = .001; s.state = 'calm'; calmed++;
  ring(s.x, s.y - s.z - 6, 16, '255,230,200');
  for (let i = 0; i < 8; i++) fx.push({k: 'star', x: s.x, y: s.y - s.z - 6, vx: rnd(-20, 20), vy: rnd(-30, -6), t: 0, max: rnd(.5, .9), col: '255,236,210'});
}
function arcHit(u, reach, arc, dmg, kb, col, opt = {}) {
  const [dx, dy] = DIRV[u.dir], a0 = Math.atan2(dy, dx); let hit = 0;
  for (const s of living()) {
    const ex = s.x - u.x, ey = (s.y - u.y) * 1.25, d = hyp(ex, ey); if (d > reach + s.K.r) continue;
    let da = Math.abs(Math.atan2(ey, ex) - a0); if (da > Math.PI) da = 2 * Math.PI - da;
    if (d > 8 && da > arc / 2) continue;
    hitSpirit(s, dmg * dmgMul(u), ex, ey, kb, opt, u); hit++;
    if (slipOf(u) && u.id === 'striker') later(.08, () => s.calm === 0 && hitSpirit(s, dmg * .6, ex, ey, kb * .4, {}, u));
  }
  fx.push({k: 'arc', x: u.x, y: u.y - 10, a: a0, arc, r: reach, t: 0, max: .16, col});
  return hit;
}
function aoe(u, r, dmg, kb, opt = {}) {
  for (const s of living()) { const ex = s.x - u.x, ey = (s.y - u.y) * 1.25; if (hyp(ex, ey) < r + s.K.r) hitSpirit(s, dmg * dmgMul(u), ex, ey, kb, opt, u); }
  if (opt.ring) ring(u.x, u.y - 6, r, opt.ring);
}
function cone(u, r, arc, dmg, kb, col) { arcHit(u, r, arc, dmg, kb, col); shake = Math.max(shake, .12); }
function shots(u, n, spread, o = {}) {
  const S = u.R.shot || {spd: 260, dmg: 10, col: '255,226,170', len: 6}, t = u === party[lead] ? null : u.tgt;
  let a0 = t ? Math.atan2(t.y - t.z - 6 - (u.y - 12), t.x - u.x) : Math.atan2(DIRV[u.dir][1], DIRV[u.dir][0]);
  if (!t && u === party[lead]) { const s = nearestSpirit(u.x, u.y, 160); if (s) { const [dx, dy] = DIRV[u.dir], aa = Math.atan2(s.y - u.y, s.x - u.x); let da = Math.abs(aa - Math.atan2(dy, dx)); if (da > Math.PI) da = 2 * Math.PI - da; if (da < .6) a0 = aa; } }
  for (let i = 0; i < n; i++) {
    const a = a0 + (n > 1 ? (i / (n - 1) - .5) * spread * 2 : 0), sp = o.spd || S.spd;
    shotsL.push({x: u.x + Math.cos(a) * 8, y: u.y - 12 + Math.sin(a) * 6, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, from: u, dmg: (o.dmg || S.dmg) * dmgMul(u),
      pierce: o.pierce || (slipOf(u) && u.id === 'ranger'), slow: o.slow || S.slow, col: o.col || S.col, len: o.len || S.len, spark: S.spark, life: 1.4, hit: new Set()});
  }
  u.shotAnim = .22;
}
function dash(u, dist, dmg, col, kb = 140) {
  const [dx, dy] = DIRV[u.dir], n = hyp(dx, dy); const hit = new Set();
  u.dashing = {vx: dx / n, vy: dy / n, left: dist, dmg, col, kb, hit}; u.inv = Math.max(u.inv, .25);
}
function leap(u, dist, blink) {
  const [dx, dy] = DIRV[u.dir], n = hyp(dx, dy); let x = u.x, y = u.y;
  for (let k = 0; k < Math.abs(dist); k += 2) { const nx = x + dx / n * 2 * Math.sign(dist), ny = y + dy / n * 2 * Math.sign(dist); if (!walkable(nx, ny)) { if (blink) continue; break; } x = nx; y = ny; }
  if (blink && !walkable(x, y)) return;
  for (let k = 0; k < 6; k++) fx.push({k: 'ghost', x: u.x + (x - u.x) * k / 6, y: u.y + (y - u.y) * k / 6, u, t: 0, max: .3});
  u.x = x; u.y = y; u.inv = Math.max(u.inv, .2);
}
function heal(p, n) { if (!p.alive) return; p.hp = Math.min(p.max, p.hp + n); floaters.push({x: p.x + rnd(-6, 6), y: p.y - 34 - floaters.length % 3 * 6, text: '+' + Math.round(n), col: '#bdf08a', t: 0}); ring(p.x, p.y - 8, 14, '200,240,130'); }
function revive(u) { const p = party.find(q => !q.alive); if (!p) return false; p.alive = true; p.hp = p.max * .4; p.inv = 1.2; ring(p.x, p.y - 10, 24, '255,240,190'); floaters.push({x: p.x, y: p.y - 34, text: 'Back up', col: '#fff3dc', t: 0}); return true; }
function trap(u) { const [dx, dy] = DIRV[u.dir]; let x = u.x + dx * 30, y = u.y + dy * 22; if (!walkable(x, y)) { x = u.x; y = u.y; } traps.push({x, y, t: 8, r: 18}); }
function freezeNearest(u, r, t) { const s = nearestSpirit(u.x, u.y, r); if (!s) return; s.frozen = s.boss ? 1 : t; s.state = 'recover'; s.t = s.frozen; ring(s.x, s.y - s.z - 6, 14, '200,240,255'); hitSpirit(s, 4, 0, 0, 0, {}, u); }
function swapWith(u) { const s = nearestSpirit(u.x, u.y, 120); if (!s || s.boss) return; const ox = u.x, oy = u.y; if (!walkable(s.x, s.y)) return; ring(u.x, u.y - 10, 12, '240,150,210'); u.x = s.x; u.y = s.y; s.x = ox; s.y = oy; s.stun = 1.6; s.state = 'recover'; s.t = 1.6; ring(u.x, u.y - 10, 12, '240,150,210'); }
function ring(x, y, r, col) { fx.push({k: 'ring', x, y, r0: 3, r1: r, t: 0, max: .36, col}); }
function sparks(x, y, col, n) { for (let i = 0; i < n; i++) { const a = rnd(0, 6.28), v = rnd(30, 90); fx.push({k: 'spark', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * .7, t: 0, max: rnd(.2, .4), col}); } }

function hurtUnit(p, dmg, sx, sy) {
  if (!p.alive || p.inv > 0) return;
  if (p.ward > 0 || p.shield > 0 || (slipOf(p) && p.id === 'breaker')) { ring(p.x, p.y - 12, 12, '255,255,255'); return; }
  dmg *= (p.R.armour || 1) * Math.min(2.3, 1 + wave * .1); p.hp -= dmg; p.flash = .14; p.inv = .45; shake = Math.max(shake, p === party[lead] ? .16 : .06);
  const n = hyp(p.x - sx, p.y - sy) || 1; p.kx = (p.x - sx) / n * 90; p.ky = (p.y - sy) / n * 70;
  if (p.hp <= 0) { p.hp = 0; p.alive = false; p.slipOn = false; p.downT = 0; ring(p.x, p.y - 8, 20, '180,160,220');
    if (party.every(q => !q.alive)) { mode = 'ending'; later(1.6, gameOver); }
    else if (p === party[lead]) later(.35, () => { if (!party[lead].alive) swapTo(1); }); }
}

// ---- the player's body ----------------------------------------------------------------------------------------------------------
function playerStep(u, dt) {
  let ix = (keys.right ? 1 : 0) - (keys.left ? 1 : 0), iy = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
  // dream slip: hold Q
  if (!keys.slip) u.slipLock = false;
  if (u.slipOn && (!keys.slip || u.slip <= 0)) { u.slipOn = false; u.slipIdle = 0; if (u.slip <= 0) u.slipLock = true; ring(u.x, u.y - 12, 16, '214,196,255'); }
  else if (!u.slipOn && keys.slip && !u.slipLock && u.slip > .15) { u.slipOn = true; ring(u.x, u.y - 12, 22, '214,196,255'); }
  if (pressed.dodge && !u.dodge && u.dodgeCd <= 0) {
    const [dx, dy] = (ix || iy) ? [ix, iy] : DIRV[u.dir]; const n = hyp(dx, dy) || 1; u.dodge = {vx: dx / n, vy: dy / n, t: 0}; u.dodgeCd = .45; u.inv = Math.max(u.inv, .26);
  }
  if (pressed.atk) u.atkQ = .25;
  for (const m of [0, 1]) if (pressed['m' + m]) useMove(u, m);
  if (u.dodge || u.dashing) return;
  const sp = u.R.spd * (slipOf(u) && u.id === 'striker' ? 1.7 : 1) * (u.punchT > 0 ? .25 : 1) * (u.shield > 0 ? .6 : 1);
  if (ix || iy) { const n = hyp(ix, iy); u.dir = DIRS[ix + ',' + iy]; moveBy(u, ix / n * sp * dt, iy / n * sp * dt * .9); u.moving = true; u.walk += dt * 8; }
  else u.moving = false;
  if (u.atkQ > 0 && u.atkT <= 0) { u.atkQ = 0; basicAttack(u, true); }
  if (u.id === 'controller' && slipOf(u) && Math.random() < dt * 12) fx.push({k: 'spark', x: u.x + rnd(-8, 8), y: u.y + rnd(-2, 2), vx: 0, vy: -6, t: 0, max: .6, col: '200,240,255'});
}
function basicAttack(u, player) {
  const R = u.R;
  // soft aim: turn toward the nearest spirit in reach
  const reach = R.melee ? R.melee.reach + 14 : 170, s = nearestSpirit(u.x, u.y, reach);
  if (s && (!player || true)) u.dir = dirOf(s.x - u.x, (s.y - u.y) * 1.2);
  if (R.melee) {
    const M = R.melee; let dmg = M.dmg, kb = M.kb, reachN = M.reach, cd = M.cd;
    if (u.id === 'hero') { // jab, jab, hook
      u.combo = u.comboT > 0 ? (u.combo + 1) % 3 : 0; u.comboT = .5;
      if (u.combo === 2) { dmg = 16; kb = 160; reachN += 3; cd = .42; u.punchSeq = 'hook'; } else u.punchSeq = 'jab';
      u.punchT = cd * .95; u.punchDur = u.punchT;
      later(cd * .35, () => u.alive && arcHit(u, reachN, M.arc, dmg, kb, u.combo === 2 ? '255,214,160' : '255,236,210'));
    } else { u.atkAnim = .2; later(.07, () => u.alive && arcHit(u, reachN, M.arc, dmg, kb, R.light)); }
    u.atkT = cd;
  } else { shots(u, 1, 0); u.atkT = R.shot.cd; }
  if (!player) u.atkT *= 2;                                  // and swing slower
}
function useMove(u, m) {
  const id = u.slots[m]; if (!id || u.cds[m] > 0) return false; const M = MOVES[id];
  if (id === 'lift' && !party.some(p => !p.alive)) return false;
  const s = nearestSpirit(u.x, u.y, 200); if (s && id !== 'hopback' && id !== 'blink') u.dir = dirOf(s.x - u.x, (s.y - u.y) * 1.2);
  if (id === 'blink' || id === 'hopback') { if (s) u.dir = dirOf(s.x - u.x, (s.y - u.y) * 1.2); if (id === 'blink') u.dir = dirOf(u.x - (s ? s.x : u.x - DIRV[u.dir][0]), u.y - (s ? s.y : u.y - DIRV[u.dir][1])); }
  M.fn(u); u.cds[m] = M.cd; u.atkAnim = .22; if (u.id === 'hero') { u.punchT = .3; u.punchDur = .3; u.punchSeq = 'hook'; }
  let fy = u.y - (u.id === 'hero' ? 30 : u.id === 'ranger' ? 36 : headTop(u.id) + 6); for (const f of floaters) if (Math.abs(f.x - u.x) < 40 && Math.abs((f.y - f.t * 10) - fy) < 9) fy = f.y - f.t * 10 - 9;
  floaters.push({x: u.x, y: fy, text: M.name, col: '#fff3dc', t: 0, small: true});
  return true;
}

// ---- the others fight on their own ------------------------------------------------------------------------------------------------
function allyStep(u, dt) {
  u.think -= dt;
  const R = u.R, ranged = !!R.shot, leader = party[lead];
  if (u.think <= 0) { u.think = rnd(.25, .45); u.tgt = nearestSpirit(u.x, u.y);
    // mender: heals before anything else
    for (const m of [0, 1]) { const id = u.slots[m]; if (u.cds[m] > 0 || !id) continue; const M = MOVES[id]; let go = false;
      const near = M.r ? living().filter(s => hyp(s.x - u.x, (s.y - u.y) * 1.25) < M.r + 6).length : 0;
      if (M.ai === 'crowd') go = near >= 3 && Math.random() < .35;
      else if (M.ai === 'reach') go = !!u.tgt && hyp(u.tgt.x - u.x, u.tgt.y - u.y) < M.r && Math.random() < .12;
      else if (M.ai === 'close') go = near >= 2 && Math.random() < .15;
      else if (M.ai === 'hurt') go = u.hp < u.max * .45;
      else if (M.ai === 'partyhurt') go = party.some(p => p.alive && p.hp < p.max * .35) && Math.random() < .5;
      else if (M.ai === 'down') go = party.some(p => !p.alive);
      if (go && useMove(u, m)) break; }
  }
  if (u.dashing) return;
  const t = u.tgt && u.tgt.calm === 0 ? u.tgt : null;
  let gx, gy, want;
  if (R.heals && party.some(p => p.alive && p !== u && p.hp < p.max * .7)) { const w = weakest(); gx = w.x + 10; gy = w.y + 6; want = 12; }
  else if (t) {
    const d = hyp(t.x - u.x, (t.y - u.y) * 1.2);
    if (ranged) { // keep-distance with hysteresis: back off until comfortable, close in until comfortable, else hold
      if (u.rs !== 'flee' && d < R.keep * .55) u.rs = 'flee'; else if (u.rs === 'flee' && d > R.keep * .85) u.rs = 'hold';
      if (u.rs !== 'close' && d > R.keep * 1.5) u.rs = 'close'; else if (u.rs === 'close' && d < R.keep * 1.1) u.rs = 'hold';
      if (u.rs === 'flee') { gx = u.x - (t.x - u.x); gy = u.y - (t.y - u.y); want = 0; } else if (u.rs === 'close') { gx = t.x; gy = t.y; want = R.keep; } else { gx = u.x; gy = u.y; want = 999; } }
    else { const a = party.indexOf(u) * 1.9 + .6; gx = t.x + Math.cos(a) * (R.melee.reach - 6); gy = t.y + Math.sin(a) * (R.melee.reach - 6) * .7; want = 3; }
    if (u.atkT <= 0 && ((ranged && d < 200) || (!ranged && d < R.melee.reach + t.K.r + 2))) basicAttack(u, false);
    else if (u.atkT <= 0 && R.heals && d < 26) basicAttack(u, false);
  } else { // no spirits: walk with the one you're playing, a little behind and to the side
    const i = party.indexOf(u), a = (i + 1) * 2.1; gx = leader.x + Math.cos(a) * 24; gy = leader.y + 8 + Math.sin(a) * 10; want = 6; }
  gx = clamp(gx, ROOM.x0 + 8, ROOM.x1 - 8); gy = clamp(gy, ROOM.y0 + 8, ROOM.y1 - 8);
  let dx = 0, dy = 0;
  const dist = hyp(gx - u.x, gy - u.y);
  if (want === 999) u.mv = false; else if (!u.mv && dist > want + 10) u.mv = true; else if (u.mv && dist < want + 3) u.mv = false;   // dead-zone: no stop-start twitching
  if (u.detour && (u.detour.t -= dt) > 0) { gx = u.detour.x; gy = u.detour.y; u.mv = true; } else u.detour = null;
  if (u.mv) { const [sx, sy] = steer(u, gx, gy); dx = sx; dy = sy; }
  const n = hyp(dx, dy);
  let want_ = u.dir;
  if (n > .2) { const sp = R.spd * .92, ox = u.x, oy = u.y; moveBy(u, dx / n * sp * dt, dy / n * sp * dt * .9);
    if (hyp(u.x - ox, u.y - oy) < sp * dt * .3) { u.stuck = (u.stuck || 0) + dt;      // blocked: stop walking on the spot, take a short way round
      if (u.stuck > .25) { u.stuck = 0; u.side = -(u.side || 1); for (let k = 0; k < 12; k++) { const a = rnd(0, 6.28), x = u.x + Math.cos(a) * 30, y = u.y + Math.sin(a) * 22; if (walkable(x, y)) { u.detour = {x, y, t: .7}; break; } } }
      u.moving = false; } else { u.stuck = 0; u.moving = true; u.walk += dt * 8; }
    want_ = (!t || dist > 30) ? dirOf(dx, dy) : dirOf(t.x - u.x, (t.y - u.y) * 1.2); }
  else { u.moving = false; if (t) want_ = dirOf(t.x - u.x, (t.y - u.y) * 1.2); }
  faceToward(u, want_, dt);
}

// facing only turns once the new heading has held for a moment (attacks still snap it)
function faceToward(u, d, dt) { if (d === u.dir) { u.dirHold = 0; return; } if (d !== u.wantDir) { u.wantDir = d; u.dirHold = 0; } u.dirHold += dt; if (u.dirHold > .16) { u.dir = d; u.dirHold = 0; } }
// friends never stand inside each other: a hard push-apart after everyone has moved
function separate() { const P = party.filter(p => p.alive);
  for (let it = 0; it < 2; it++) for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const a = P[i], b = P[j]; let ex = b.x - a.x, ey = (b.y - a.y) * .95, d = hyp(ex, ey);
    if (d >= 17) continue; if (d < .01) { ex = 1; ey = 0; d = 1; } const push = (18 - d) / 2, nx = ex / d, ny = ey / d / .95;
    const la = a === party[lead], lb = b === party[lead];            // the body you're in gives way less
    moveBy(a, -nx * push * (la ? .3 : 1), -ny * push * (la ? .3 : 1)); moveBy(b, nx * push * (lb ? .3 : 1), ny * push * (lb ? .3 : 1)); } }
function unitStep(u, dt) {
  u.flash -= dt; u.inv -= dt; u.atkT -= dt; u.atkAnim -= dt; u.comboT -= dt; u.shotAnim -= dt; u.ward -= dt; u.shield -= dt; u.dodgeCd -= dt; u.punchT = (u.punchT || 0) - dt; u.swapT = (u.swapT || 0) - dt;
  for (const m of [0, 1]) u.cds[m] = Math.max(0, u.cds[m] - dt);
  if (!u.alive) { u.downT += dt; return; }
  if (u.slipOn) u.slip = Math.max(0, u.slip - dt * .3); else if ((u.slipIdle += dt) > .8) u.slip = Math.min(1, u.slip + dt * .1);
  if (u.kx || u.ky) { moveBy(u, u.kx * dt, u.ky * dt); u.kx *= Math.pow(.002, dt); u.ky *= Math.pow(.002, dt); if (Math.abs(u.kx) + Math.abs(u.ky) < 2) u.kx = u.ky = 0; }
  if (u.dodge) { const D = u.dodge; D.t += dt; moveBy(u, D.vx * 230 * dt, D.vy * 200 * dt); if (Math.random() < .6) fx.push({k: 'ghost', x: u.x, y: u.y, u, t: 0, max: .2}); if (D.t > .17) u.dodge = null; }
  if (u.dashing) { const D = u.dashing, st = Math.min(D.left, 380 * dt); D.left -= st;
    if (!moveBy(u, D.vx * st, D.vy * st)) D.left = 0;
    fx.push({k: 'ghost', x: u.x, y: u.y, u, t: 0, max: .22});
    for (const s of living()) if (!D.hit.has(s) && hyp(s.x - u.x, (s.y - u.y) * 1.25) < 14 + s.K.r) { D.hit.add(s); hitSpirit(s, D.dmg * dmgMul(u), s.x - u.x, s.y - u.y, D.kb, {}, u); }
    if (D.left <= 0) u.dashing = null; }
}

// ---- spirits ---------------------------------------------------------------------------------------------------------------------
function targetFor(s) {
  if (decoy.t > 0 && hyp(decoy.x - s.x, decoy.y - s.y) < 200) return decoy;
  const b = party.find(p => p.alive && p.shield > 0 && hyp(p.x - s.x, p.y - s.y) < 110); if (b) return b;
  if (s.confuse > 0) { let o = null, od = 1e9; for (const q of living()) if (q !== s) { const d = hyp(q.x - s.x, q.y - s.y); if (d < od) { od = d; o = q; } } if (o) return o; }
  let best = null, bd = 1e9;
  for (const p of party) if (p.alive && !(slipOf(p) && p.id === 'trickster')) { const d = hyp(p.x - s.x, p.y - s.y) * (p === party[lead] ? .85 : 1); if (d < bd) { bd = d; best = p; } }
  return best;
}
function spiritStep(s, dt) {
  const K = s.K; s.bob += dt * 3; s.flash -= dt;
  if (s.calm > 0) { s.calm += dt; s.z += dt * 14; return; }
  for (const k of ['slow', 'stun', 'root', 'frozen', 'confuse']) s[k] = Math.max(0, s[k] - dt);
  if (s.frozen > 0) return;
  const sm = s.slow > 0 ? .45 : 1;
  // knockback glide
  s.x += s.vx * dt; s.y += s.vy * dt; s.vx *= Math.pow(.01, dt); s.vy *= Math.pow(.01, dt);
  s.x = clamp(s.x, ROOM.x0, ROOM.x1); s.y = clamp(s.y, ROOM.y0 - 4, ROOM.y1);
  const fz = K.float + Math.sin(s.bob) * 1.5;
  if (s.state === 'rise') { s.t -= dt; s.z = s.rise ? fz * (1 - s.t / .8) - 10 * (s.t / .8) : fz; if (s.t <= 0) { s.state = 'idle'; s.t = rnd(.2, .6); } return; }
  s.z += (fz - s.z) * Math.min(1, dt * 6);
  if (inPool(s.x, s.y, -4)) { const ex = s.x - POOL.x, ey = (s.y - POOL.y) * (POOL.rx / POOL.ry), n = hyp(ex, ey) || 1; s.x += ex / n * 46 * dt; s.y += ey / n * 30 * dt; }   // spirits drift off the pool onto the floor
  if (s.stun > 0) return;
  const T = targetFor(s); s.tgt = T; if (!T) return;
  const dx = T.x - s.x, dy = T.y - s.y, d = hyp(dx, dy) || 1;
  s.t -= dt * sm;
  // spirits keep a little space from each other
  for (const q of spirits) if (q !== s && q.calm === 0) { const ex = s.x - q.x, ey = s.y - q.y, dd = hyp(ex, ey); if (dd < 12 && dd > 0) { s.x += ex / dd * 20 * dt; s.y += ey / dd * 20 * dt; } }
  switch (s.state) {
    case 'idle': case 'hurt': {
      if (s.root <= 0) { const want = K.attack === 'lunge' ? K.range * .7 : K.keep; const k = d > want ? 1 : d < want * .6 ? -1 : 0;
        s.x += dx / d * K.speed * s.speedM * sm * k * dt; s.y += dy / d * K.speed * s.speedM * sm * k * dt * .8;
        s.x += Math.cos(s.bob * .7) * 6 * dt; }
      if (s.t <= 0 && d < K.range + 12) { s.state = 'windup'; s.t = K.wind; s.ax = dx / d; s.ay = dy / d; }
      else if (s.t <= 0) s.t = .3;
      break; }
    case 'windup': if (s.t <= 0) { s.state = 'attack'; s.hitSet = new Set();
        if (K.attack === 'boss') { const c = s.fanN++ % 3;
          if (c === 2) { s.lunging = false; s.t = .3; for (let i = 0; i < 2; i++) if (living().length < 14) spawnOne('pip'); ring(s.x, s.y - 20, 40, '205,180,255'); break; }
          if (c === 1) { s.lx = dx / d; s.ly = dy / d; s.t = .38; s.lunging = true; shake = Math.max(shake, .2); break; } }
        if (K.attack === 'lunge' || (K.attack === 'fan' && (s.fanN++ % 2 === 1) && d < 70)) { s.lx = dx / d; s.ly = dy / d; s.t = .3; s.lunging = true; }
        else { s.lunging = false; s.t = .2; const n = K.attack === 'boss' ? 7 : K.attack === 'fan' ? 3 : 1, a0 = Math.atan2(dy, dx);
          for (let i = 0; i < n; i++) { const a = a0 + (n > 1 ? (i - (n - 1) / 2) * (n > 3 ? .26 : .32) : 0); shotsL.push({x: s.x, y: s.y - s.z - 6, vx: Math.cos(a) * 95, vy: Math.sin(a) * 95, from: s, dmg: K.dmg * s.dmgM, enemy: true, col: K.glow.join(','), life: 3, hit: new Set(), orb: true}); } } }
      break;
    case 'attack':
      if (s.lunging && s.root <= 0) { s.x += s.lx * K.lunge * sm * dt; s.y += s.ly * K.lunge * sm * dt * .8;
        const victims = T === decoy || T.K ? [T] : party;
        for (const p of victims) { if (p === decoy) continue; if (p.K) { if (!s.hitSet.has(p) && hyp(p.x - s.x, p.y - s.y) < 12) { s.hitSet.add(p); hitSpirit(p, 8, p.x - s.x, p.y - s.y, 80); } continue; }
          if (p.alive && !s.hitSet.has(p) && hyp(p.x - s.x, (p.y - s.y) * 1.2) < 11 + K.r * .4) { s.hitSet.add(p); hurtUnit(p, K.dmg * s.dmgM, s.x, s.y); s.lunging = false; s.vx = -s.lx * 70; s.vy = -s.ly * 50; s.t = 0; break; } } }
      if (s.t <= 0) { s.state = 'recover'; s.t = K.recover; }
      break;
    case 'recover': if (s.t <= 0) { s.state = 'idle'; s.t = K.cool * rnd(.7, 1.3) / (1 + wave * .05); } break;
  }
  if (s.x < ROOM.x0 || s.x > ROOM.x1) s.x = clamp(s.x, ROOM.x0, ROOM.x1);
  if (!s.lunging) for (const p of party) if (p.alive) { const ex = s.x - p.x, ey = s.y - p.y, d = hyp(ex, ey), r = 8 + K.r * .4; if (d < r) { const n = d || 1; s.x = p.x + (d ? ex / n : 1) * r; s.y = p.y + (d ? ey / n : 0) * r; } }
}

// ---- the loop ----------------------------------------------------------------------------------------------------------------------
let last = performance.now();
function frame(now) {
  let rdt = Math.min(.05, (now - last) / 1000); last = now;
  if (mode === 'play' || mode === 'ending') update(rdt);
  if (mode !== 'pick' && mode !== 'load') draw();
  for (const k in pressed) pressed[k] = false;
  requestAnimationFrame(frame);
}
function update(rdt) {
  anim += rdt; wheelCd -= rdt; banner.t -= rdt;
  if (pressed.esc && mode === 'play') { mode = 'paused'; showScreen('pause'); return; }
  if (pressed.swap) swapTo(keys.dodge ? -1 : 1);
  for (let i = 1; i <= 4; i++) if (pressed['p' + i] && party[i - 1]) swapTo(0, i - 1);
  if (hitstop > 0) { hitstop -= rdt; return; }
  shake = Math.max(0, shake - rdt);
  const slipping = anySlip(), U = party[lead];
  const wdt = rdt * (slipping ? (U.id === 'controller' ? .25 : .38) : 1);         // the world
  const pdt = rdt * (slipping ? .9 : 1);                                               // the body you're in
  const adt = rdt * (slipping ? .5 : 1);                                               // the friends fighting beside you
  for (let i = timers.length - 1; i >= 0; i--) { timers[i].t -= wdt; if (timers[i].t <= 0) { const f = timers[i].f; timers.splice(i, 1); f(); } }
  if (mode === 'play' && U && U.alive && !AUTO.on) playerStep(U, pdt);
  for (const p of party) { unitStep(p, p === U ? pdt : adt); if ((p !== U || AUTO.on) && p.alive && mode === 'play') allyStep(p, adt); }
  separate();
  for (const s of spirits) if (s.boss && s.calm === 0) { for (const p of party) if (p.alive) { const ex = p.x - s.x, ey = (p.y - s.y) * 1.4, d = hyp(ex, ey), r = s.K.r * .9 + 6; if (d < r) { const n = d || 1; moveBy(p, (d ? ex / n : 1) * (r - d), (d ? ey / n / 1.4 : 0) * (r - d)); } }
    for (const [px, py, pr] of PILLARS) { const ex = s.x - px, ey = s.y - py, d = hyp(ex, ey), r = pr + s.K.r * .6; if (d < r) { const n = d || 1; s.x = px + ex / n * r; s.y = py + ey / n * r; } } }
  if (slipping && U.id === 'mender') for (const p of party) if (p.alive) p.hp = Math.min(p.max, p.hp + 7 * rdt);
  if (slipping && U.id === 'controller') for (const s of living()) if (hyp(s.x - U.x, s.y - U.y) < 110) s.slow = Math.max(s.slow, .5);
  decoy.t -= wdt;
  for (const s of spirits) spiritStep(s, wdt);
  spirits = spirits.filter(s => s.calm < 1.1);
  for (const T of traps) { T.t -= wdt; for (const s of living()) if (hyp(s.x - T.x, (s.y - T.y) * 1.3) < T.r && s.root <= 0) { s.root = 2.2; hitSpirit(s, 6, 0, 0, 0); T.t = Math.min(T.t, .4); } }
  traps = traps.filter(T => T.t > 0);
  // shots
  for (const o of shotsL) { const dt = o.enemy ? wdt : adt; o.x += o.vx * dt; o.y += o.vy * dt; o.life -= dt;
    if (o.x < ROOM.x0 - 10 || o.x > ROOM.x1 + 10 || o.y < ROOM.y0 - 30 || o.y > ROOM.y1 + 6) o.life = 0;
    if (o.enemy) { for (const p of party) if (p.alive && hyp(p.x - o.x, p.y - 12 - o.y) < 9) { hurtUnit(p, o.dmg, o.x, o.y); o.life = 0; break; }
      if (decoy.t > 0 && hyp(decoy.x - o.x, decoy.y - 4 - o.y) < 8) o.life = 0; }
    else for (const s of living()) { if (o.hit.has(s)) continue; if (hyp(s.x - o.x, s.y - s.z - 6 - o.y) < s.K.r + 4) { o.hit.add(s); hitSpirit(s, o.dmg, o.vx, o.vy, 40, {slow: o.slow}, o.from); if (!o.pierce) { o.life = 0; break; } } }
    if (o.spark && Math.random() < .5) fx.push({k: 'spark', x: o.x, y: o.y, vx: 0, vy: 0, t: 0, max: .25, col: o.col}); }
  shotsL = shotsL.filter(o => o.life > 0);
  for (const f of fx) { f.t += rdt; if (f.vx != null) { f.x += f.vx * rdt; f.y += f.vy * rdt; } } fx = fx.filter(f => f.t < f.max);
  for (const f of floaters) f.t += rdt; floaters = floaters.filter(f => f.t < 1.1);
  // waves
  if (mode === 'play') {
    spawnT -= wdt;
    if (spawnQ.length && spawnT <= 0 && living().length < 16) { spawnOne(spawnQ.shift()); spawnT = rnd(.35, .9); }
    if (!spawnQ.length && !spirits.some(s => s.calm === 0)) { waveT += rdt; if (waveT > 1.4) nextWave(false); }
  }
}

// ---- drawing ----------------------------------------------------------------------------------------------------------------------
// a live pixel flame: tongues that flicker, white-hot core
function fire(x, y, s) { const f = Math.floor(anim * 10 + x * .37); const cols = ['#ffe6a0', '#ffb44a', '#e8602a', '#8a2a1a'];
  const H_ = [[0, 6], [-2, 4], [2, 4], [-1, 5], [1, 5]];
  for (let k = 0; k < H_.length; k++) { const [dx, h0] = H_[k], h = Math.max(1, Math.round((h0 + ((f + k) % 3) - 1) * s));
    for (let j = 0; j < h; j++) { g.fillStyle = cols[Math.min(3, Math.floor(j / h * 3.2) + (k ? 1 : 0))]; g.fillRect(x + dx, y - j, 1, 1); } }
  if (f % 4 === 0) { g.fillStyle = '#ffb44a'; g.fillRect(x + (f % 3) - 1, Math.round(y - 8 * s), 1, 1); } }
function shadow(x, y, rx) { pixDisc(x, y + 1, rx, 1.4, 'rgba(8,6,20,.45)'); }
function drawUnit(u) {
  const R = u.R, x = Math.round(u.x), y = Math.round(u.y);
  shadow(x, y, u.id === 'hero' ? 6 : 8);
  if (!u.alive) { // down: lying on the floor, dimmed
    g.save(); g.globalAlpha = .7; g.translate(x, y - 3); g.rotate(-Math.PI / 2);
    g.drawImage(IMG[R.sheet + 'N'], 0, 0, R.w, R.h, -R.oy + 2, -R.ox, R.w, R.h); g.restore(); g.globalAlpha = 1; return;
  }
  if (u.inv > 0 && !u.dodge && !u.dashing && Math.floor(anim * 20) % 2 && u.flash <= 0) g.globalAlpha = .55;
  if (slipOf(u) && u.id === 'trickster') g.globalAlpha = .6 + (Math.floor(anim * 8) % 2) * .1;
  let lx = 0, ly = 0; if (u.atkAnim > 0 && !R.shot) { const [dx, dy] = DIRV[u.dir]; lx = Math.round(dx * 2); ly = Math.round(dy * 2); }
  const flash = u.flash > 0;
  if (u.id === 'hero' && u.punchT > 0) {     // the punch sheet: wind-up, extend, impact, recover (the hook rides frame 5)
    const k = 1 - u.punchT / u.punchDur, seq = u.punchSeq === 'hook' ? [[.18, 4], [.6, 5], [1, 3]] : [[.14, 0], [.4, 1], [.62, 2], [1, 3]];
    let f = 3; for (const [t, fr] of seq) if (k <= t) { f = fr; break; }
    g.drawImage(IMG[flash ? 'punchW' : 'punchN'], f * 32, u.dir * 34, 32, 34, x - 16, y - 32, 32, 34);
  } else {
    let col;
    if (u.id === 'hero') col = u.dodge ? 3 : u.moving ? 2 + (Math.floor(u.walk) % 4) : Math.floor(anim * 1.6) % 2;
    else if (u.id === 'ranger') col = u.shotAnim > 0 ? 6 : u.moving ? 2 + (Math.floor(u.walk) % 4) : Math.floor(anim * 1.2) % 2;
    else col = u.moving ? Math.floor(u.walk) % 4 : 0;
    g.drawImage(IMG[R.sheet + (flash ? 'W' : 'N')], col * R.w, u.dir * R.h, R.w, R.h, x - R.ox + lx, y - R.oy + ly - (u.dodge ? 2 : 0), R.w, R.h);
  }
  g.globalAlpha = 1;
  if (u.ward > 0 || u.shield > 0 || (slipOf(u) && u.id === 'breaker')) pixEllipse(x, y - 12, 12, 16, `rgba(${u.shield > 0 || u.id === 'breaker' ? '255,200,170' : '200,240,130'},${Math.floor(anim * 8) % 2 ? .7 : .45})`);
}
function drawSpirit(s) {
  const S = SPR[s.k], x = Math.round(s.x), y = Math.round(s.y), zz = Math.round(s.z + Math.sin(s.bob) * 1.2);
  const a = s.calm > 0 ? Math.max(0, 1 - s.calm / 1.1) : 1;
  shadow(x, y, 2 + Math.round(S.gw * .25));
  const gc = s.calm > 0 ? '255,230,200' : s.frozen > 0 ? '200,240,255' : s.confuse > 0 ? '240,150,210' : s.K.glow.join(',');
  g.globalCompositeOperation = 'lighter'; glow(x, y - zz - S.gh / 2, S.gw * 1.3, gc, .16 * a); g.globalCompositeOperation = 'source-over';
  // wind-up: a one-pixel crouch and a white blink, so the attack reads before it comes
  const wind = s.state === 'windup', crouch = wind ? 1 : 0, blink = wind && Math.floor(anim * 14) % 2 === 0;
  g.globalAlpha = a * (s.state === 'rise' && s.rise ? Math.min(1, 1.2 - s.t) : 1);
  g.drawImage(s.flash > 0 || blink ? S.w : s.elite ? S.gold : S.n, x - (S.gw >> 1), y - zz - S.gh + crouch);
  if (s.frozen > 0) { g.globalAlpha = .4; g.drawImage(S.w, x - (S.gw >> 1), y - zz - S.gh); }
  g.globalAlpha = 1;
  if (s.root > 0) { pixLine(x - 4, y, x - 2, y - zz + 2, 'rgba(200,240,130,.8)'); pixLine(x + 4, y, x + 2, y - zz + 2, 'rgba(200,240,130,.8)'); }
  if (s.stun > 0) for (let i = 0; i < 3; i++) { const aa = anim * 5 + i * 2.1; g.fillStyle = '#fff3dc'; g.fillRect(Math.round(x + Math.cos(aa) * 6), Math.round(y - zz - S.gh - 3 + Math.sin(aa) * 2), 1, 1); }
  if (s.calm === 0 && s.hp < s.max && s.state !== 'rise' && !s.boss) { const bw = Math.max(10, S.gw); g.fillStyle = 'rgba(8,10,20,.8)'; g.fillRect(x - (bw >> 1) - 1, y - zz - S.gh - 5, bw + 2, 3); g.fillStyle = `rgb(${s.K.glow.join(',')})`; g.fillRect(x - (bw >> 1), y - zz - S.gh - 4, Math.round(bw * s.hp / s.max), 1); }
}
function drawDecoy() { if (decoy.t <= 0) return; const x = Math.round(decoy.x), y = Math.round(decoy.y), b = Math.floor(anim * 8) % 2;
  shadow(x, y, 3);
  const CAT = ['.k...k.', '.kk.kk.', '.kkkkk.', '.kykyk.', '..kkk..', '.kkkkk.', 'kkkkkkk', '.k.k.kk'];
  CAT.forEach((r, j) => [...r].forEach((c, i) => { if (c === '.') return; g.fillStyle = c === 'y' ? '#e8e060' : '#141018'; g.fillRect(x - 3 + i, y - 8 + j - (b && j < 6 ? 1 : 0), 1, 1); })); }
function drawSlip(U) {   // dream slip: the room tints toward the dream, darker in three bands toward the edges
  g.fillStyle = 'rgba(70,40,140,.2)'; g.fillRect(0, 0, W, H);
  g.fillStyle = 'rgba(30,14,70,.16)'; const cx = Math.round(U.x), cy = Math.round(U.y - 10);
  for (const b of [1.05, .85, .68]) { const rx = W * .62 * b, ry = H * .62 * b;
    for (let y = 0; y < H; y++) { const k = 1 - ((y - cy) / ry) ** 2; if (k <= 0) { g.fillRect(0, y, W, 1); continue; } const hw = Math.round(rx * Math.sqrt(k)); g.fillRect(0, y, Math.max(0, cx - hw), 1); g.fillRect(cx + hw, y, Math.max(0, W - cx - hw), 1); } } }
function draw() {
  TEXTQ = []; camStep(1 / 60);
  g.save();
  if (shake > 0) g.translate(Math.round(rnd(-2, 2) * shake * 8), Math.round(rnd(-2, 2) * shake * 8));
  g.drawImage(IMG.room2, 0, 0);
  g.fillStyle = 'rgba(4,6,12,.32)'; g.fillRect(0, 0, W, H);                                                              // the hall is dark; fire carves it out
  g.globalCompositeOperation = 'lighter';
  pixDisc(DAIS[0], DAIS[1], 58, 34, `rgba(120,90,200,${Math.floor(anim * 1.2) % 2 ? .07 : .045})`);                   // the glyph ring breathes
  for (const [x, y] of BRAZ) glow(x, y - 8, 78, '255,150,70', .2 + (Math.floor(anim * 7 + x) % 3) * .015);                 // braziers
  for (const [x, y] of TORCH) glow(x, y + 6, 46, '255,160,80', .16);
  for (const p of party) if (p.alive) glow(p.x, p.y - 4, 40, p.R.light, .09);                                               // the light each friend carries
  g.globalCompositeOperation = 'source-over';
  for (const [x, y] of BRAZ) fire(x, y - 7, 1); for (const [x, y] of TORCH) fire(x, y - 1, .7);
  for (const T of traps) { pixEllipse(T.x, T.y, T.r, T.r * .55, `rgba(255,226,170,${Math.floor(anim * 6) % 2 ? .7 : .4})`); g.fillStyle = '#8a6a44'; g.fillRect(Math.round(T.x) - 3, Math.round(T.y) - 1, 7, 2); }
  const U = party[lead];
  if (U && U.alive) pixEllipse(U.x, U.y + 1, 9, 3, `rgba(242,180,90,${Math.floor(anim * 3) % 2 ? .85 : .6})`);           // the one you're in: a ring at the feet
  for (const f of fx) if (f.k === 'ghost') { const R = f.u.R; g.globalAlpha = .35 * (1 - f.t / f.max); g.drawImage(IMG[R.sheet + 'W'], (f.u.id === 'hero' ? 3 : 0) * R.w, f.u.dir * R.h, R.w, R.h, Math.round(f.x) - R.ox, Math.round(f.y) - R.oy, R.w, R.h); g.globalAlpha = 1; }
  // y-sorted: people, spirits, the cat, and the columns (so you pass behind them)
  const items = [];
  for (const p of party) items.push({y: p.alive ? p.y : p.y - 20, d: () => drawUnit(p)});
  for (const s of spirits) items.push({y: s.y, d: () => drawSpirit(s)});
  if (decoy.t > 0) items.push({y: decoy.y, d: drawDecoy});
  OCCL.forEach(([x, y, w, h], i) => items.push({y: y + h - 2, d: () => g.drawImage(IMG['pil' + i], x, y)}));
  items.sort((a, b) => a.y - b.y); for (const it of items) it.d();
  for (const o of shotsL) { if (o.orb) { glow(o.x, o.y, 5, o.col, .5); g.fillStyle = '#ffffff'; g.fillRect(Math.round(o.x) - 1, Math.round(o.y) - 1, 2, 2); continue; }
    const n = hyp(o.vx, o.vy); pixLine(o.x, o.y, o.x - o.vx / n * o.len, o.y - o.vy / n * o.len, `rgb(${o.col})`); }
  for (const f of fx) { const k = f.t / f.max;
    if (f.k === 'ring') { const r = f.r0 + (f.r1 - f.r0) * Math.sqrt(k); pixEllipse(f.x, f.y, r, r * .6, `rgba(${f.col},${k < .5 ? 1 : .5})`); }
    else if (f.k === 'spark' || f.k === 'star') { g.fillStyle = `rgba(${f.col},${k < .6 ? 1 : .5})`; g.fillRect(Math.round(f.x), Math.round(f.y), 1, 1); }
    else if (f.k === 'arc') { const s = .75 + k * .25, c = `rgba(${f.col},${k < .5 ? .9 : .45})`; pixEllipse(f.x, f.y, f.r * s, f.r * .6 * s, c, f.a - f.arc / 2, f.a + f.arc / 2); pixEllipse(f.x, f.y, f.r * s - 1, f.r * .6 * s - 1, c, f.a - f.arc / 2, f.a + f.arc / 2); } }
  if (U && U.slipOn) drawSlip(U);
  for (const f of floaters) { const a = 1 - Math.max(0, f.t - .6) / .5; txt(f.text, Math.round(f.x), Math.round(f.y - f.t * 10), f.col, 'center', 7, a, true); }
  g.restore();
  g = gh; drawHUD(); g = gw;
  present();
}
// the camera: dungeons sit close, like Act 1's (its scale x1.5: about 320x180 of room on a 1080p screen), and follow the one you're in
function camStep(dt) { const U = party[lead]; if (!U) return; const tx = clamp(U.x - VW / 2, 0, W - VW), ty = clamp(U.y - 14 - VH / 2, 0, H - VH);
  if (CAM.snap) { CAM.x = tx; CAM.y = ty; CAM.snap = false; } else { const k = Math.min(1, dt * (CAM.glide > 0 ? 14 : 7)); CAM.glide = (CAM.glide || 0) - dt; CAM.x += (tx - CAM.x) * k; CAM.y += (ty - CAM.y) * k; } }
// the low-res world goes up through the camera at a whole-number scale; text is drawn at the screen's own resolution so it stays sharp
function present() {
  const k = SC * DPR, cx = Math.round(CAM.x), cy = Math.round(CAM.y); hg.imageSmoothingEnabled = false;
  hg.drawImage(low, cx, cy, VW, VH, 0, 0, VW * k, VH * k); hg.drawImage(hudc, 0, 0, VW, VH, 0, 0, VW * k, VH * k);
  hg.textBaseline = 'middle'; if ('letterSpacing' in hg) hg.letterSpacing = '0.4px';
  for (const T of TEXTQ) { const x = T.w ? T.x - cx : T.x, y = T.w ? T.y - cy : T.y; if (T.w && (x < -40 || x > VW + 40 || y < -10 || y > VH + 10)) continue;
    hg.globalAlpha = T.a; hg.font = `${T.size === 16 ? 600 : 400} ${Math.round(T.size * k)}px "Pixelify Sans", sans-serif`; hg.textAlign = T.align;
    hg.fillStyle = '#080a14'; hg.fillText(T.s, (x + .6) * k, (y + .6) * k); hg.fillStyle = T.col; hg.fillText(T.s, x * k, y * k); }
  hg.globalAlpha = 1;
}
function keyPlate(x, y, w, h) {   // the game's keycap language: dark edge, light rim, navy face, a darker base lip
  x = Math.round(x); y = Math.round(y);
  g.fillStyle = '#080a14'; g.fillRect(x - 1, y, w + 2, h + 2); g.fillRect(x, y - 1, w, h + 4);
  g.fillStyle = '#0e1122'; g.fillRect(x, y + h - 1, w, 2);
  g.fillStyle = '#4a5488'; g.fillRect(x + 1, y, w - 2, 1); g.fillRect(x, y + 1, 1, h - 2);
  g.fillStyle = '#2c3254'; g.fillRect(x + w - 1, y + 1, 1, h - 2); g.fillRect(x + 1, y + h - 2, w - 2, 1);
  g.fillStyle = '#161a30'; g.fillRect(x + 1, y + 1, w - 2, h - 3);
}
function txt(s, x, y, col = '#e9e4f2', align = 'left', size = 8, a = 1, w = false) { TEXTQ.push({s, x, y, col, align, size, a, w}); }
function drawHUD() {   // drawn on the screen-sized HUD layer (VW x VH), compact so it fits the close camera
  g.clearRect(0, 0, VW, VH);
  keyPlate(4, 4, 70, 12); txt('WAVE ' + wave, 9, 10, '#fff3dc', 'left', 7); txt(calmed + ' calmed', 70, 10, '#9a94b4', 'right', 7);
  // party: a column of small plates, bottom left
  const pw = 50, ph = 17;
  party.forEach((p, i) => { const x = 4, y = VH - 6 - (party.length - i) * (ph + 3) + 3, on = i === lead, R = p.R;
    keyPlate(x, y, pw, ph); if (on) { g.fillStyle = '#f2b45a'; g.fillRect(x - 3, y + 1, 2, ph - 2); }
    const hh = 12, hw = 13, sx = R.id === 'hero' ? 1 : Math.round(R.w / 2 - 6), sy = R.id === 'hero' ? 0 : R.h - 2 - (R.id === 'ranger' ? 32 : headTop(p.id));
    g.save(); g.beginPath(); g.rect(x + 2, y + 2, 13, ph - 4); g.clip(); g.globalAlpha = p.alive ? 1 : .35;
    g.drawImage(IMG[R.sheet + 'N'], sx, R.id === 'ranger' ? 2 : sy, hw, hh, x + 2, y + 2, hw, hh); g.restore(); g.globalAlpha = 1;
    const bx = x + 17, bw = pw - 20;
    g.fillStyle = '#0e1122'; g.fillRect(bx, y + 3, bw, 3); g.fillStyle = p.alive ? (p.hp / p.max < .3 ? '#e0483e' : '#bde08a') : '#2c3254'; g.fillRect(bx, y + 3, Math.round(bw * p.hp / p.max), 3);
    g.fillStyle = '#0e1122'; g.fillRect(bx, y + 7, bw, 1); g.fillStyle = p.slipOn ? '#ffffff' : '#a890e8'; g.fillRect(bx, y + 7, Math.round(bw * p.slip), 1);
    for (const m of [0, 1]) { const ready = p.cds[m] <= 0, mx = bx + m * 16; g.fillStyle = ready && p.alive ? '#f2b45a' : '#2c3254'; g.fillRect(mx, y + 10, 13, 2); if (!ready) { g.fillStyle = '#6a6488'; g.fillRect(mx, y + 10, Math.round(13 * (1 - p.cds[m] / MOVES[p.slots[m]].cd)), 2); } }
    if (!p.alive) { g.fillStyle = 'rgba(8,10,20,.6)'; g.fillRect(x + 1, y + 1, pw - 2, ph - 3); }
  });
  // the body you're in: its slip and two moves, bottom right
  const U = party[lead]; if (!U) return;
  const bw = 112, bx = VW - bw - 4, by = VH - 40; keyPlate(bx, by, bw, 34);
  const cap = (k, x, y) => { keyPlate(x, y - 4, 10, 9); txt(k, x + 5, y + .5, '#e9e4f2', 'center', 6); };
  txt(U.R.name, bx + 4, by + 5.5, '#f2b45a', 'left', 6);
  cap('Q', bx + 3, by + 14); txt(U.R.slip.name, bx + 17, by + 14, U.slipOn ? '#ffffff' : '#c8b4ff', 'left', 6);
  for (const m of [0, 1]) { const my = by + 23 + m * 0, mx = bx + 3 + m * 55, cd = U.cds[m]; cap(m ? 'R' : 'E', mx, my);
    txt(MOVES[U.slots[m]].name, mx + 13, my, cd > 0 ? '#6a6488' : '#e9e4f2', 'left', 6); if (cd > 0) txt(Math.ceil(cd) + 's', mx + 52, my + 7, '#6a6488', 'right', 5); }
  const B = spirits.find(s => s.boss && s.calm === 0);
  if (B) { const w2 = Math.min(150, VW - 100), x2 = Math.round(VW / 2 - w2 / 2 + 20); keyPlate(x2, 5, w2, 8); g.fillStyle = '#0e1122'; g.fillRect(x2 + 3, 8, w2 - 6, 2); g.fillStyle = '#cfc0fa'; g.fillRect(x2 + 3, 8, Math.round((w2 - 6) * Math.max(0, B.hp) / B.max), 2); txt('Pool spirit', x2 + w2 / 2, 17, '#cfc0fa', 'center', 6); }
  if (banner.t > 0) { const a = Math.max(0, Math.min(1, banner.t * 2, (2.4 - banner.t) * 4)); txt(banner.text, VW / 2, VH * .3, '#fff3dc', 'center', 16, a); if (banner.sub) txt(banner.sub, VW / 2, VH * .3 + 15, '#c8b4ff', 'center', 7, a); }
  // body swap, shown as keycaps only, below the one you're in for the first seconds (only with friends to swap to)
  if (party.length > 1 && wave === 1 && anim < 8 && U.alive) { const a = Math.min(1, (8 - anim) / 1.2), cx = Math.round(U.x - CAM.x), cy = Math.round(U.y - CAM.y + 18);
    g.globalAlpha = a; keyPlate(cx - 33, cy - 4, 30, 10); keyPlate(cx + 7, cy - 4, 22, 10);
    g.fillStyle = '#c8b4ff'; g.fillRect(cx - 1, cy, 3, 1); g.fillRect(cx - 1, cy - 1, 1, 1); g.fillRect(cx + 1, cy + 1, 1, 1);
    g.globalAlpha = 1; txt('Scroll', cx - 18, cy + .5, '#e9e4f2', 'center', 7, a); txt('Tab', cx + 18, cy + .5, '#e9e4f2', 'center', 7, a); }
}
const HEADTOP = {};
function headTop(id) { // first non-empty row of the front frame, from the bottom
  if (HEADTOP[id] != null) return HEADTOP[id];
  const R = ROSTER[id], c = document.createElement('canvas'); c.width = R.w; c.height = R.h; const x = c.getContext('2d'); x.drawImage(IMG[R.sheet], 0, 0, R.w, R.h, 0, 0, R.w, R.h);
  const d = x.getImageData(0, 0, R.w, R.h).data; let top = 0; for (let y = 0; y < R.h; y++) { let any = false; for (let i = 0; i < R.w; i++) if (d[(y * R.w + i) * 4 + 3]) { any = true; break; } if (any) { top = y; break; } }
  if (id === 'trickster') top += 6;    // under the parasol
  return HEADTOP[id] = R.h - 2 - top;
}

// ---- screens ------------------------------------------------------------------------------------------------------------------------
function showScreen(id) { for (const el of document.querySelectorAll('.screen')) el.classList.toggle('on', el.id === id); }
function spriteCanvas(id, scale) { const R = ROSTER[id], c = document.createElement('canvas'); c.width = R.w; c.height = R.h; c.getContext('2d').drawImage(IMG[R.sheet], 0, 0, R.w, R.h, 0, 0, R.w, R.h); return c; }
function buildPick() {
  const box = document.getElementById('cards'); box.innerHTML = '';
  for (const id of ['hero', ...ORDER]) { const R = ROSTER[id], el = document.createElement('div'); el.className = 'card' + (id === 'hero' ? ' lock sel' : picks.includes(id) ? ' sel' : '');
    const c = spriteCanvas(id); c.style.width = (R.w * 3) + 'px'; c.style.height = (R.h * 3) + 'px';
    const holder = document.createElement('div'); holder.style.cssText = 'height:156px;display:flex;align-items:flex-end;justify-content:center'; holder.appendChild(c);
    el.appendChild(holder);
    el.insertAdjacentHTML('beforeend', `<b>${R.name}</b><div class="r">${R.role}</div><div class="s">${R.slip.name}</div>${id === 'hero' ? '<div class="r" style="color:#f2b45a">always goes down</div>' : ''}`);
    if (id !== 'hero') el.onclick = () => { if (picks.includes(id)) picks = picks.filter(p => p !== id); else if (picks.length < 3) picks.push(id); buildPick(); };
    box.appendChild(el); }
  document.getElementById('toLoad').disabled = false;
  document.getElementById('toLoad').textContent = picks.length ? 'Choose moves' : 'Go in alone';
}
const LONEXT = {};
function buildLoad() {
  const box = document.getElementById('loList'); box.innerHTML = '';
  for (const id of ['hero', ...picks]) { const R = ROSTER[id]; if (!loadout[id]) loadout[id] = R.moves.slice(0, 2);
    const el = document.createElement('div'); el.className = 'lom'; const c = spriteCanvas(id); c.style.width = (R.w * 2) + 'px'; c.style.height = (R.h * 2) + 'px'; el.appendChild(c);
    const right = document.createElement('div'); right.innerHTML = `<h3>${R.name}</h3><div class="slip">Q · ${R.slip.name}: ${R.slip.desc}</div>`;
    const chips = document.createElement('div'); chips.className = 'chips';
    for (const mid of R.moves) { const M = MOVES[mid], i = loadout[id].indexOf(mid), b = document.createElement('button'); b.className = 'chip' + (i >= 0 ? ' on' : '');
      b.innerHTML = `${i >= 0 ? `<span class="k">${i === 0 ? 'E' : 'R'}</span>` : ''}${M.name}<i>${M.desc} · ${M.cd}s</i>`;
      b.onclick = () => { const L = loadout[id]; if (L.includes(mid)) return; const s = LONEXT[id] = 1 - (LONEXT[id] ?? 0); L[s] = mid; buildLoad(); };   // fills R, then E, then R...
      chips.appendChild(b); }
    right.appendChild(chips); el.appendChild(right); box.appendChild(el); }
}
function gameOver() {
  mode = 'over'; const held = Math.max(0, wave - 1);
  if (held > best) { best = held; try { localStorage.setItem('scape-dungeon-best', best); } catch (e) {} }
  document.getElementById('ovWaves').textContent = held === 1 ? '1 wave' : held + ' waves';
  document.getElementById('ovLine').textContent = `${calmed} spirits calmed · best ${best} ${best === 1 ? 'wave' : 'waves'}`;
  showScreen('over');
}
// inside the Act 1 title menu (an iframe): a way back to the title
if (window.parent !== window) { const b = document.getElementById('toTitle'); b.style.display = ''; b.onclick = () => window.parent.postMessage('scape-dungeon-exit', '*'); }
document.getElementById('toLoad').onclick = () => { mode = 'load'; buildLoad(); showScreen('load'); };
document.getElementById('back1').onclick = () => { mode = 'pick'; buildPick(); showScreen('pick'); };
document.getElementById('dive').onclick = startRun;
document.getElementById('again').onclick = startRun;
document.getElementById('repick').onclick = () => { mode = 'pick'; buildPick(); showScreen('pick'); };
document.getElementById('resume').onclick = () => { mode = 'play'; showScreen(null); last = performance.now(); };
document.getElementById('quit').onclick = () => { mode = 'pick'; buildPick(); showScreen('pick'); };
addEventListener('keydown', e => { if (e.code === 'Escape' && mode === 'paused') { e.stopImmediatePropagation(); pressed.esc = false; keys.esc = true; mode = 'play'; showScreen(null); last = performance.now(); } }, true);

function fit() {   // Act 1's rule: base scale ~ screen height / 270, dungeons x1.5 closer
  DPR = devicePixelRatio || 1; const k0 = Math.max(1, Math.round(innerHeight / 270)); SC = Math.max(2, Math.round(k0 * 1.5));
  VW = Math.min(W, Math.ceil(innerWidth / SC)); VH = Math.min(H, Math.ceil(innerHeight / SC));
  cv.width = Math.round(VW * SC * DPR); cv.height = Math.round(VH * SC * DPR); cv.style.width = Math.round(VW * SC) + 'px'; cv.style.height = Math.round(VH * SC) + 'px'; CAM.snap = true; }
addEventListener('resize', fit); fit();
loadAll(() => { bakeSpirits(); buildPick(); requestAnimationFrame(frame); });
// test hooks for the checker
window.__dg = {get party() { return party; }, get spirits() { return spirits; }, get wave() { return wave; }, get mode() { return mode; }, get lead() { return lead; },
  pick(ids) { picks = ids; for (const id of ['hero', ...ids]) loadout[id] = ROSTER[id].moves.slice(0, 2); startRun(); }, swapTo, keys, pressed, useMove, AUTO, setWave(n) { wave = n - 1; spirits.length = 0; spawnQ = []; nextWave(false); }};
