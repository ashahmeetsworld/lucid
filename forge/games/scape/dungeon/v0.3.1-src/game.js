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

// ---- sheets (Act 1's night set): walk 16x28, punch 32x34, moves 40x40 ------------------------------------------------------
function loadAll(done) {
  const ks = Object.keys(ASSETS); let n = ks.length;
  for (const k of ks) { const im = new Image(); im.onload = () => { IMG[k] = im; if (--n === 0) { tintCrew(); done(); } }; im.src = ASSETS[k]; }
}
function tintCrew() {   // the crew cards on the pick screen: the same cool underground light as the boy's night sheet
  for (const k of ['controller', 'striker', 'mender', 'breaker', 'trickster']) {
    const im = IMG[k], c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d');
    x.drawImage(im, 0, 0); x.globalCompositeOperation = 'multiply'; x.fillStyle = 'rgb(196,188,226)'; x.fillRect(0, 0, c.width, c.height);
    x.globalCompositeOperation = 'destination-in'; x.drawImage(im, 0, 0); IMG[k + 'N'] = c; }
  for (const k of ['hero', 'ranger', 'breaker']) IMG[k + 'N'] = IMG[k];
  PSHEET.n = IMG.punch; MSHEET.n = IMG.moves;
  IMG.rangerW = whiteSheet(IMG.ranger); IMG.breakerW = whiteSheet(IMG.breaker_body); for (const d of ['face', 'faceF', 'side', 'sideF']) IMG['door_' + d + 'W'] = whiteSheet(IMG['door_' + d]);
}
const PCF = META.punch, MCF = META.moves, PSHEET = {}, MSHEET = {};
const keys = {}, pressed = {};
const PIN = {punch: false, tap: false, was: false};   // the player's attack button; a friend on their own gets an IN of its own
let IN = PIN;
const BOY = {id: 'boy', hearts: 8, hmax: 8, x: 400, y: 470, dir: 1, walk: 0, moving: false, punch: 0, z: 0, inv: 0, flash: 0, kx: 0, ky: 0, dodge: null, dodgeCd: 0, down: 0, trail: [],
  move: 'jab1', combo: 0, comboT: 0, atkBuf: 0, held: 0, charge: null, dashOk: 0, dashQ: false, cp: 0, grace: null};
let hero = BOY, units = [BOY], lead = 0, picks = [];   // `hero` = the body the Act 1 code is working on right now (each spirit points it at its target)
let anim = 0, mode = 'pick', wave = 0, waveT = 0, spawnQ = [], spawnT = 0, calmed = 0, best = 0, banner = {t: 0, text: '', sub: ''}, timers = [];
let spirits = [], spawnN = 0, flashT = 0;
const shots = [], orbs = [], toks = new Set();
const HMAX = 8;
let orbCount = 0, hearts = HMAX, tokCd = 0, hudPulse = 0, heartPulse = 0, FREEZE = false;
const stats = {hits: 0, calmHits: 0, rages: 0, deflects: 0, refills: 0, graced: 0, warns: 0, breaks: 0, over: 0, hurt: 0, deaths: 0, perfect: 0, heartsPicked: 0, calmed: 0, t: 0};
const SIM = false;
const later = (t, f) => timers.push({t, f});
const free = (x, y) => walkable(x, y);
function moveSpirit(s, dx, dy) { const nx = s.x + dx, ny = s.y + dy; if (walkable(nx, ny)) { s.x = nx; s.y = ny; return true; } if (walkable(nx, s.y)) { s.x = nx; return true; } if (walkable(s.x, ny)) { s.y = ny; return true; } return false; }
// the horde turns up the pressure as the waves climb: more spirits may strike at once, the gap between strikes shrinks
const maxToks = () => wave < 3 ? 1 : wave < 7 ? 2 : 3;
const tokGap = () => .8 * (wave < 5 ? 1 : wave < 9 ? .75 : .6);
const onScreen = s => s.x > CAM.x + 8 && s.x < CAM.x + VW - 8 && s.y - s.z > CAM.y + 34 && s.y < CAM.y + VH - 4;
const hitCost = () => wave >= 10 ? 2 : 1;
// ===== ported from Act 1 (demo v0.18 r19.js), adapted for the horde =====
let PSTYLE = 1; const PDUR = [.24, .3, .5], PNAMES = ['Jab', 'Smear', 'Haymaker'];
const PSEQ = [[[.08, 0], [.32, 1], [.55, 2], [1, 3]],                   // Jab: a blink of wind-up, straight out
              [[.14, 0], [.36, 1], [.6, 2], [1, 3]],                    // Smear: the arc rides the extend frame
              [[.1, 0], [.38, 4], [.68, 5], [1, 3]]];                   // Haymaker: long wind-up with the bigger twist, then the hook
const lerp = (a, b, k) => a + (b - a) * k;
function punchPose() {
  const [dx, dy] = DIRV[hero.dir], mvName = hero.charge != null ? 'charge' : hero.move || 'jab1';
  let f, fk = 0, sh = 'p', live = false, pt = hero.punch;
  if (mvName === 'charge') { f = 4; }                                      // holding for the heavy: the Haymaker's big wind-up
  else if (mvName === 'jab1') { const seq = PSEQ[PSTYLE]; let i = 0; while (i < seq.length - 1 && pt >= seq[i][0]) i++;
    f = seq[i][1]; const t0 = i ? seq[i - 1][0] : 0; fk = (pt - t0) / (seq[i][0] - t0); live = f === 1 || f === 2 || f === 5; }
  else { const seq = MOVES[mvName].seq; let i = 0; while (i < seq.length - 1 && pt >= seq[i][0]) i++;
    const q = seq[i]; f = q[2]; sh = q[1]; live = !!q[3]; const t0 = i ? seq[i - 1][0] : 0; fk = (pt - t0) / (q[0] - t0); }
  const CF = sh === 'm' ? MCF : PCF, hx = Math.round(hero.x), hy = Math.round(hero.y);
  const m = CF.meta[hero.dir][f], mh = sh === 'p' && f === 5 ? PCF.meta[hero.dir][1] : m;   // the hook lands where the straight would
  const P = {pt, f, fk, sh, mv: mvName, sx: hx + m[0], sy: hy + m[1], dfx: hx + (m[4] ?? m[2]), dfy: hy + (m[5] ?? m[3]), live, bx: 0, by: 0, tx: 0, ty: 0};
  const n = Math.hypot(dx, dy * .8) || 1, reach = mvName === 'kick' ? 5 : mvName === 'heavy' ? 6 : 4;   // the blow reaches a little past the drawn knuckles
  P.fx = hx + mh[2] + dx / n * reach; P.fy = hy + mh[3] + dy * .8 / n * reach;
  P.ext = live ? 9 : (sh === 'p' && f === 3) ? 4 : 0;
  return P;
}
// =====================================================================================================================
// v0.9 · MOVES. Space / K is the attack button:
//   tap, tap, tap   -> 3-hit combo: jab (the 7/8/9 style), jab with the other hand, kick finisher (2 pips on an OPEN spirit)
//   during / just after a dodge -> dash-strike: a lunge punch that travels ~24px and hits anything along the way
//   hold >= .45s, release -> heavy haymaker: big knockback, dazes; on a GUARDED spirit it is a safe "break" (no rage)
// seq rows: [end of segment (0..1), sheet ('p' punch sheet | 'm' moves sheet), frame, live]
// =====================================================================================================================
const MOVES = {
  jab1:  {dur: () => PDUR[PSTYLE], step: 3},
  jab2:  {dur: () => .26, step: 3, seq: [[.14, 'p', 3, 0], [.6, 'm', 0, 1], [1, 'm', 1, 0]]},
  kick:  {dur: () => .44, step: 3, stepK: .55, seq: [[.32, 'm', 2, 0], [.7, 'm', 3, 1], [1, 'm', 4, 0]]},
  dash:  {dur: () => .3, step: 24, stepK: .7, seq: [[.7, 'm', 5, 1], [1, 'p', 3, 0]]},
  heavy: {dur: () => .46, step: 4, seq: [[.14, 'p', 4, 0], [.62, 'p', 5, 1], [1, 'p', 3, 0]]},
};
const COMBO = ['jab1', 'jab2', 'kick'], COMBO_WIN = .35, CHARGE_T = .45, DASH_WIN = .15;
const HEAVY = () => hero.move === 'heavy' || hero.move === 'kick' || (hero.move === 'jab1' && PSTYLE === 2);
// soft lock: a new hit turns him toward the nearest spirit in reach (8 directions), else toward the held stick
function softAim(ix, iy, reach) {
  let best = null, bd = reach;
  for (const s of spirits) { if (s.state === 'calm') continue; const d = Math.hypot(s.x - hero.x, (s.y - hero.y) * 1.2); if (d < bd) { bd = d; best = s; } }
  if (best) { const vx = best.x - hero.x, vy = best.y - hero.y, a = Math.atan2(vy, vx), o = Math.round(a / (Math.PI / 4));
    const v = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]][(o + 8) % 8]; hero.dir = DIRS[v[0] + ',' + v[1]]; return best; }
  if (ix || iy) hero.dir = DIRS[ix + ',' + iy];
  return null;
}
const moveLog = [];                                                                           // last moves thrown (QA hook)
function startMove(m, ix = 0, iy = 0) {
  moveLog.push(m); if (moveLog.length > 40) moveLog.shift();
  hero.broke = false; hero.move = m; hero.punch = .0001; hero.hitDone = false; hero.wasLive = false; hero.charge = null; hero.atkBuf = 0; hero.stepped = 0; hero.dust = false;
  hero.cp = slip.counterT > 0 ? slip.counterT : 0;
  softAim(ix, iy, m === 'dash' ? 46 : m === 'heavy' ? 36 : 30);
  if (m === 'dash') { hero.trail = []; hero.inv = Math.max(hero.inv, .16); for (let i = 0; i < 5; i++) { const [dx, dy] = DIRV[hero.dir]; puff(hero.x - dx * 4, hero.y, -dx * 30 + (Math.random() - .5) * 20, -dy * 16 - Math.random() * 6, 'rgba(206,190,150,A)', 0, 0, .4, 1); } }
  if (m === 'heavy') { shakeT = Math.max(shakeT, .05); }
}
function attackStep(rdt, dt, ix, iy) {
  const press = IN.tap || (IN.punch && !IN.was); IN.was = !!IN.punch; IN.tap = false;   // pTap: a tap shorter than a frame still counts
  hero.comboT = Math.max(0, hero.comboT - dt); hero.dashOk = Math.max(0, hero.dashOk - rdt); hero.atkBuf = Math.max(0, hero.atkBuf - rdt);
  if (press) { hero.held = 0; hero.atkBuf = .3; } else if (IN.punch) hero.held += dt;
  if (mode !== 'play' || hero.down) { hero.charge = null; return; }
  // dash-strike: a press during the dodge lunges out of it (once the hop is under way); just after it, straight away
  if (hero.dodge) { if (press) { hero.dashQ = true; hero.atkBuf = 0; }
    if (hero.dashQ && hero.dodge.t >= .14) { hero.dodge = null; hero.z = 0; hero.dashQ = false; startMove('dash', ix, iy); }
    return; }
  if (hero.dashQ) { hero.dashQ = false; startMove('dash', ix, iy); return; }
  if (press && hero.dashOk > 0 && !hero.punch) { hero.dashOk = 0; startMove('dash', ix, iy); return; }
  // charging the heavy
  if (hero.charge != null) {
    hero.charge += dt;
    if (hero.held >= CHARGE_T && !hero.charged) { hero.charged = true; chargeReady(); }
    if (!IN.punch) { const go_ = hero.charged; hero.charge = null; hero.charged = false; if (go_) startMove('heavy', ix, iy); else hero.combo = 0; }
    return; }
  if (hero.punch) {
    if (hero.hold) return;                                                                  // posed by a test hook
    const M = MOVES[hero.move], before = hero.punch;
    hero.punch += dt / M.dur();
    const sk = M.stepK || .4, k0 = Math.min(1, before / sk), k1 = Math.min(1, hero.punch / sk), [dx, dy] = DIRV[hero.dir], n = Math.hypot(dx, dy) || 1;
    if (k1 > k0) { const d_ = M.step * (k1 - k0), nx = hero.x + dx / n * d_, ny = hero.y + dy / n * d_;   // the step into each hit (the dash: the lunge itself)
      if (free(nx, ny)) { hero.x = nx; hero.y = ny; } else if (free(nx, hero.y)) hero.x = nx; else if (free(hero.x, ny)) hero.y = ny;
      if (hero.move === 'dash') hero.trail.push([hero.x, hero.y, .2]); }
    const P = punchPose();
    if (P.live) hero.wasLive = true;
    else if (hero.wasLive && !hero.hitDone && !hero.whiffed) { hero.whiffed = true; whoosh(P); }
    if (hero.punch >= 1) {
      const m = hero.move; hero.punch = 0; hero.hitDone = false; hero.cp = 0;
      if (IN.punch && hero.held > .12 && (m === 'jab1' || m === 'jab2')) { hero.charge = 0; hero.charged = false; return; }   // still holding: wind up the heavy
      if ((m === 'jab1' || m === 'jab2') && !hero.broke) { hero.combo = COMBO.indexOf(m) + 1; hero.comboT = COMBO_WIN; } else { hero.combo = 0; hero.comboT = 0; }
      if (hero.atkBuf > 0 && hero.combo) { startMove(COMBO[hero.combo], ix, iy); }        // a press in the second half of the hit chains on at once
    }
    return; }
  if (hero.atkBuf > 0 && !hero.dodge) { const i = hero.comboT > 0 ? hero.combo : 0; hero.comboT = 0; startMove(COMBO[i], ix, iy); }
  else if (IN.punch && hero.held > .2 && hero.charge == null) { hero.charge = 0; hero.charged = false; }
  if (hero.comboT <= 0 && !hero.punch) hero.combo = 0;
}
function chargeReady() {                                                                   // the heavy is ready: a small flash on the fist (r2: fist-sized, never over his body)
  const P = punchPose(); fx.push({k: 'ring', x: P.dfx, y: P.dfy, r0: 1, r1: 4, t: 0, max: .18, col: '255,236,190', w: 1});
  const [dx] = DIRV[hero.dir], bx = dx || 1;                                                    // two sparks flick off the fist AWAY from his body (never across his face)
  for (const vy of [-9, 9]) fx.push({k: 'star', x: P.dfx, y: P.dfy, vx: -bx * 14, vy, t: 0, max: .18, col: '255,220,150'});
}
// charge: a warm glow building on the drawn-back fist, sparks drawn in, a little dust at his feet
function chargeFx(P, under) {                                                                    // v0.9 r2: the glow sits on the FIST only (~6px), BEHIND his hand
  const k = Math.min(1, hero.held / CHARGE_T), x = P.dfx, y = P.dfy;                                 // (drawn before the sprite, so his body and arm stay clean)
  if (under) { if (Math.random() < .25 * k) puff(hero.x + (Math.random() - .5) * 10, hero.y, (Math.random() - .5) * 18, -Math.random() * 4, 'rgba(206,190,150,A)', 0, 0, .4, 1);
    stepGlow(x, y, 3, 3, hero.charged ? '255,214,140' : '255,180,110', .35 + .35 * k + (hero.charged && Math.sin(anim * 30) > 0 ? .2 : 0));
    const t = anim * 9; g.fillStyle = hero.charged ? '#fff6dc' : '#ffd8a0';                           // sparks drawn in toward the fist, also behind him
    for (let i = 0; i < 3; i++) { const a = t + i * 2.1, r = 5 - 3 * ((anim * 3 + i / 3) % 1); g.fillRect(Math.round(x + Math.cos(a) * r), Math.round(y + Math.sin(a) * r * .7), 1, 1); }
    return; }
  if (hero.charged && Math.sin(anim * 30) > 0) { g.fillStyle = '#fff6dc'; g.fillRect(Math.round(x), Math.round(y) - 1, 1, 1); }   // ready: a glint ON the knuckles
}
// a miss: a quick pale arc of air where the blow went
function whoosh(P) {
  const [dx, dy] = DIRV[hero.dir], big = hero.move === 'kick' || hero.move === 'heavy';
  fx.push({k: 'arc', x: P.sx, y: P.sy, ex: P.fx, ey: P.fy, t: 0, max: big ? .2 : .14, s: (hero.move === 'jab2' ? -1 : 1) * (dy < 0 ? -1 : 1), big});
}
// the new moves' own effects (jab 1 keeps the 7/8/9 style effects)
function moveSwoosh(P, hx, hy, dx, dy) {
  g.save();
  if (dy < 0) { g.beginPath(); g.rect(hx - 60, hy - 70, 120, 100); g.rect(hx - 8, hy - 29, 16, 17); g.clip('evenodd'); }   // facing away: nothing crosses his head
  const k = P.live ? Math.max(0, 1 - P.fk * .9) : 0, mv = P.mv;
  if (mv === 'jab2' && k > 0) {                                                                 // two short speed ticks, like the jab
    if (dx === 0) impact(P, dy, k);
    else { g.fillStyle = `rgba(255,240,206,${(.9 * k).toFixed(2)})`;                             // r2: toward / away from camera the ticks would ring the fist in white
    const ux = dx || (dy > 0 ? .3 : .2), uy = dy * (dx ? .35 : 1), m = Math.hypot(ux, uy), vx = ux / m, vy = uy / m;
    for (const s of [-1, 1]) g.fillRect(Math.round(P.dfx - vx * 4 - vy * s * 3), Math.round(P.dfy - vy * 4 + vx * s * 3), 2, 1); } }
  if (mv === 'kick' && k > 0) kickWhoosh(P, dx, dy, k);                                         // v0.9 r2: from the boot, along the kick
  if (mv === 'dash' && P.live) {                                                               // speed smear: long streaks streaming back from him
    const n = Math.hypot(dx, dy) || 1, vx = dx / n, vy = dy / n, a = 1 - P.fk * .6;
    for (let i = 0; i < 5; i++) { const o = (i - 2) * 3, L = 10 + ((i * 7) % 5) * 3, ox = hx - vy * o, oy = hy - 12 + vx * o * .8;
      for (let q = 6; q < 6 + L; q++) { g.fillStyle = `rgba(255,236,200,${(a * (1 - (q - 6) / L) * .8).toFixed(2)})`; g.fillRect(Math.round(ox - vx * q), Math.round(oy - vy * q * .8), 1, 1); } }
    if (dx === 0) impact(P, dy, a); }
  if (mv === 'heavy') {
    if (P.f === 5 && dx === 0) impact(P, dy, Math.max(0, 1 - Math.max(0, P.fk - .45) * 1.8));   // (the trail itself is drawn under the sprite: heavyTrail)
    if (P.f === 5 && !hero.dust) { hero.dust = true; for (let i = 0; i < 8; i++) puff(hero.x - dx * 4 + (Math.random() - .5) * 8, hero.y, -dx * 26 + (Math.random() - .5) * 24, -Math.random() * 8, 'rgba(214,186,140,A)', 0, 0, .5, 1); } }
  g.restore();
}
// v0.9 r2 kick whoosh: starts AT the boot and sweeps on in the kick's direction, 2px wide at the boot tapering to 1px,
// with a slight curl to the open side (a warm leading edge, pale core), so it reads as the foot's own path, not a loose ribbon
function kickWhoosh(P, dx, dy, a) {
  if (a <= .02) return;
  const n = Math.hypot(dx, dy * .8) || 1, vx = dx / n, vy = dy * .8 / n, side = dy === 0 ? 1 : dx === 0 ? 1 : -1, px = -vy * side, py = vx * side, L = 11, seen = new Set();
  for (let q = 1; q <= L; q++) { const k = q / L, bend = Math.sin(k * Math.PI * .8) * 1.6, wdt = k < .5 ? 2 : 1, al = a * (1 - k * .75);
    for (let w = 0; w < wdt; w++) { const x = Math.round(P.dfx + vx * q + px * (bend + w)), y = Math.round(P.dfy + vy * q + py * (bend + w)), key = x * 999 + y;
      if (seen.has(key)) continue; seen.add(key);
      g.fillStyle = w === 0 ? `rgba(255,236,196,${al.toFixed(2)})` : `rgba(214,138,72,${(al * .9).toFixed(2)})`; g.fillRect(x, y, 1, 1); } }
}
// Smear: a fat crescent in warm off-white swept around the shoulder and ending at the fist, for a couple of frames
function smear(P, dx, dy, a) {
  if (a <= .02) return;
  const cx = dx === 0 ? hero.x + 1 : P.sx, cy = dx === 0 ? hero.y - 10 : P.sy;
  const r = Math.max(7, Math.hypot(P.dfx - cx, P.dfy - cy)), th = Math.atan2(P.dfy - cy, P.dfx - cx);
  const [ux, uy] = dy === 0 ? [0, 1] : dx === 0 ? [1, 0] : [0, 1];                                 // sweep on the open side (below / to his right)
  const s = Math.cos(th + 1) * ux + Math.sin(th + 1) * uy > Math.cos(th - 1) * ux + Math.sin(th - 1) * uy ? 1 : -1;
  const n = Math.ceil(r * 2.2), seen = new Set();
  for (let i = 0; i <= n; i++) { const k = i / n, an = th + s * (1 - k) * 1.9, wdt = 1 + Math.round(k * 2.2);
    for (let q = 0; q < wdt; q++) { const rr = r + 1 - q, x = Math.round(cx + Math.cos(an) * rr), y = Math.round(cy + Math.sin(an) * rr), key = x * 999 + y;
      if (seen.has(key)) continue; seen.add(key);
      g.fillStyle = q === 0 ? `rgba(214,138,72,${(a * .9).toFixed(2)})` : `rgba(255,232,186,${a.toFixed(2)})`; g.fillRect(x, y, 1, 1); } }
}
// v0.9 r3 heavy release: a tapered warm streak trailing BEHIND the fist (back along the punch, 3px at the knuckles -> 1px),
// drawn under the sprite so his sleeve and fist always sit on top of it; two thin speed lines either side of the arm
function heavyTrail(P, dx, dy, a) {
  if (a <= .02 || dx === 0) return;                                                              // toward / away from camera: impact ticks instead
  const n = Math.hypot(dx, dy * .8) || 1, vx = dx / n, vy = dy * .8 / n, px = -vy, py = vx, L = 13, seen = new Set();
  for (let q = 2; q <= L; q++) { const k = q / L, wdt = k < .35 ? 3 : k < .7 ? 2 : 1, al = a * (1 - k * .8);
    for (let w = 0; w < wdt; w++) { const o = w - (wdt - 1) / 2, x = Math.round(P.dfx - vx * q + px * o), y = Math.round(P.dfy - vy * q + py * o), key = x * 999 + y;
      if (seen.has(key)) continue; seen.add(key);
      g.fillStyle = Math.abs(o) < .6 ? `rgba(255,236,196,${al.toFixed(2)})` : `rgba(214,138,72,${(al * .9).toFixed(2)})`; g.fillRect(x, y, 1, 1); } }
  g.fillStyle = `rgba(255,232,186,${(a * .8).toFixed(2)})`;
  for (const o of [-4, 4]) for (let q = 4; q < 10; q++) g.fillRect(Math.round(P.dfx - vx * q + px * o), Math.round(P.dfy - vy * q + py * o), 1, 1);
}
// impact ticks around the fist for punches toward / away from the camera, where a straight line can't show the motion
function impact(P, dy, k) { if (k <= 0) return;
  g.fillStyle = `rgba(255,236,196,${(.95 * k).toFixed(2)})`; const ox = P.dfx, oy = P.dfy + (dy > 0 ? 0 : -1);
  for (const [a, b] of [[1, -1], [1, 1], [-.4, dy]]) { g.fillRect(Math.round(ox + a * 5), oy + b * 5, 1, 1); g.fillRect(Math.round(ox + a * 6), oy + b * 6, 1, 1); }   // ticks on the open side only, never across his face
  g.fillRect(ox + 6, oy, 2, 1); }
function drawSwoosh(P, hx, hy, dx, dy) {
  const f = P.f, k = f === 1 ? 1 : f === 2 ? Math.max(0, 1 - P.fk * 1.4) : f === 5 ? Math.max(0, 1 - Math.max(0, P.fk - .45) * 1.8) : 0;   // full on the hit, fading through the hold
  if (k <= 0 && f !== 0) return;
  g.save();
  if (dy < 0) { g.beginPath(); g.rect(hx - 60, hy - 70, 120, 100); g.rect(hx - 8, hy - 29, 16, 17); g.clip('evenodd'); }   // facing away: no effect ever crosses his head
  swooshFx(P, f, k, dx, dy); g.restore();
}
function swooshFx(P, f, k, dx, dy) {
  if (k > 0 && dx === 0 && PSTYLE !== 1) impact(P, dy, k);
  if (PSTYLE === 0) { if (k > 0) { g.fillStyle = `rgba(255,240,206,${(.9 * k).toFixed(2)})`;   // two short speed ticks
      const ux = dx || (dy > 0 ? .3 : .2), uy = dy * (dx ? .35 : 1), m = Math.hypot(ux, uy), vx = ux / m, vy = uy / m;
      for (const s of [-1, 1]) g.fillRect(Math.round(P.dfx - vx * 4 - vy * s * 3), Math.round(P.dfy - vy * 4 + vx * s * 3), 2, 1); } }
  else if (PSTYLE === 1) smear(P, dx, dy, k);
  else if (f === 5) { /* Haymaker release: heavyTrail, drawn under the sprite in drawHero */ }
  else { if (k > 0) {                                                                            // (straight frames) heavy speed lines behind the fist
      const r = Math.hypot(P.dfx - P.sx, P.dfy - P.sy) || 1, vx = (P.dfx - P.sx) / r, vy = (P.dfy - P.sy) / r;
      g.fillStyle = `rgba(255,232,186,${(.85 * k).toFixed(2)})`;
      for (const o of [-4, 4]) for (let q = 3; q < 9; q++) g.fillRect(Math.round(P.dfx - vx * q - vy * o), Math.round(P.dfy - vy * q + vx * o), 1, 1); } }
  if (PSTYLE === 2) {                                                                             // Haymaker: dust from the planted foot
    if ((f === 1 || f === 5) && !hero.dust) { hero.dust = true; for (let i = 0; i < 6; i++) puff(hero.x - dx * 4 + (Math.random() - .5) * 6, hero.y, -dx * 20 + (Math.random() - .5) * 20, -Math.random() * 8, 'rgba(214,186,140,A)'); }
    if (f === 0) hero.dust = false; }
}
const parts = []; let shakeT = 0;
function puff(x, y, vx, vy, col, z = 0, vz = 0, life = .5, sz = 1) { parts.push({x, y, z, vx, vy, vz, life, max: life, col, sz}); }
function drawParts() { for (const p of parts) { const k = Math.min(1, p.life / p.max * 1.5);
  if (p.fe !== undefined) { const x = Math.round(p.x), y = Math.round(p.y - p.z), tilt = Math.sin(p.fe) > 0 ? 1 : -1;      // feather: quill tip + vane, rocking
    if (p.z > 0) { g.fillStyle = `rgba(30,18,28,${(.18 * k).toFixed(2)})`; g.fillRect(Math.round(p.x) - 1, Math.round(p.y) + 1, 3, 1); }
    const px_ = [[-1, 0], [0, 0], [1, 0], [2 * tilt, -1]];                                   // a curved 4px feather, rocking left/right
    g.fillStyle = `rgba(58,32,22,${(.55 * k).toFixed(2)})`; for (const [u, v] of px_) for (const [a2, b2] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) if (!px_.some(([u2, v2]) => u2 === u + a2 && v2 === v + b2)) g.fillRect(x + u + a2, y + v + b2, 1, 1);
    g.fillStyle = p.col.replace('A', k.toFixed(2)); for (const [u, v] of px_) g.fillRect(x + u, y + v, 1, 1); continue; }
  g.fillStyle = p.col.replace('A', k.toFixed(2)); g.fillRect(Math.round(p.x), Math.round(p.y - p.z), p.sz, p.sz); } }
const half = rows => rows.map(r => r + r.slice(0, -1).split('').reverse().join(''));
const SPIRIT_KINDS = {
  pip: {name: 'Pip', hp: 4, r: 6, speed: 30, notice: 84, range: 42, keep: 24, wind: .5, recover: .8, cool: 1.1, attack: 'lunge', lunge: 175, float: 7,
    grid: half(['....LL', '..LLWW', '.LWWWW', '.LWeWW', 'LWWeWW', 'LWWWWm', 'LWcWWW', '.LWWWW', '.LLWWW', '..MLLW', '...MLL', '....ML', '.....M']),
    col: {W: '#ecfff4', L: '#a6f0cc', M: '#5ec4a6', O: '#1c4c48', e: '#0f2a2c', m: '#2a6a5a', a: '#a6f0cc'}, glow: [150, 255, 210]},
  moss: {name: 'Moss', hp: 4, r: 7, speed: 22, notice: 104, range: 112, keep: 70, wind: .55, recover: .7, cool: 1.7, attack: 'orb', float: 5,
    grid: half(['......a', '....LLL', '...LWWW', '..LWWWW', '..LWeWW', '..LWeWW', '..LWcWm', '...LWWW', 'L..LLWW', 'LL.LWWW', '.LLLWWW', '...LWWW', '...MLWW', '...ML..', '...M...']),
    col: {W: '#f0ffe0', L: '#bcec9c', M: '#74c27a', O: '#1e4a30', e: '#14301c', m: '#3a6a3a', a: '#8ad86a'}, glow: [190, 255, 160]},
  elder: {name: 'Elder', hp: 5, r: 9, speed: 15, notice: 92, range: 96, keep: 46, wind: .75, recover: 1.0, cool: 2.0, attack: 'fan', lunge: 120, float: 9,
    grid: half(['a.a......', '.aa......', '..aa.LLLL', '...LLWWWW', '..LWWWWWW', '..LWWWWWW', '..LWeWWWW', '..LWeWWWW', '..LWcWWWm', '...LWWWWW', '..LLWWWWW', '.LWWWWWWW', 'LWWWWWWWW', 'LWWWWWWWW', '.LWWWWWWW', '.LWWWWWWW', '..MLWWLWW', '..M.MLM.L', '...M..M..']),
    col: {W: '#f2f4ff', L: '#c0c8fa', M: '#8090e0', O: '#283066', e: '#1a1e40', m: '#4a5090', a: '#e8dcff'}, glow: [175, 195, 255]},
};
const CALM_COL = {W: '#fff8ec', L: '#ffdcc8', M: '#f2acbc', O: '#7a3e58', e: '#5a2a3a', m: '#c0607a', a: '#ffe8a0', c: '#ff9ab0'};
// ---- A · CALM THE SPIRIT: a rule that belongs to an ENCOUNTER (this fight), not to spirits in general -------------------
// steps = mood pips to clear; open/guard = seconds of each half of the mood rhythm.
// A hit while OPEN calms it; what a hit while GUARDED does is the spirit type's `guardRule` (v0.9.1, see below).
// v0.9: pips split in halves (unit = 2 per pip; s.steps counts halves): a jab chips half a pip, the kick finisher,
// the dash-strike and the heavy a whole one (calm table), so a full combo clears two pips.
// v0.9 (fairer openings): OPEN ~2x longer, GUARDED shorter; ONE spirit attacks at a time (the attack token), the others
// hover at mid range; every attack has a clear >= minWind wind-up and a >= minRecover OPEN recover; dodging through or
// past an attack (within overPx during the dodge) leaves that spirit OVEREXTENDED: dazed + OPEN for `overext` seconds.
// The heavy: on OPEN 1 pip + big knockback + daze; on GUARDED a safe "break" (no rage, knockback, shorter daze) - in every rule.
//
// v0.9.1 · GUARD RULES. Each spirit TYPE picks what a (non-heavy) hit on it while GUARDED does: kinds[k].guardRule, falling
// back to the encounter's guardRule. No rule can ever push its pips above the starting max.
//   'bounce' : the blow deflects. No calm, no heal, no rage: a steel "clink" spark, the shell flashes, the hero is nudged
//              back (deflectPush) and his combo string is broken. The starter spirits (Pip, Moss, Elder) use this.
//   'refill' : the guard mends it: 1 lost pip comes back (refillUnits halves), never above its start. For tougher spirits.
//   'rage'   : the v0.9 rule, kept for reference: rageUnits back (capped at its start) and its next attack winds up faster.
// COMBO GRACE (all rules): once a combo opener / dash-strike / heavy lands while it is OPEN, the rest of that combo string
// counts as OPEN on that spirit even if it guards mid-string (ends with the string or after graceT seconds).
// GUARD WARNING: warnT seconds before an OPEN spirit guards, its corner brackets blink in 3x at half strength + a soft tick.
// v0.9.1 rebalance: with no rage heals each spirit gets one more pip (7 / 9 / 10) so a decent run stays ~60s.
const ENCOUNTERS = {
  spiritWood: {rule: 'calm', unit: 2, calm: {jab1: 1, jab2: 1, kick: 2, dash: 2, heavy: 2}, soothePush: 22, kickPush: 80, heavyPush: 110,
    guardRule: 'bounce', deflectPush: 90, refillUnits: 2, rageUnits: 2, rageWind: .8, rageCd: .25, graceT: .9, warnT: .5,
    minWind: .5, minRecover: .9, shaken: 3.4, shy: .9, shyPx: 40, overext: 1.5, overPx: 10, heavyDaze: 1.2, breakDaze: 1.0, tokenGap: .8, hoverMin: 54,
    kinds: {pip: {steps: 7, open: 2.5, guard: 1.0, guardRule: 'bounce'}, moss: {steps: 9, open: 2.9, guard: 1.2, guardRule: 'bounce'},   // steps in whole pips (x unit halves)
      elder: {steps: 10, open: 3.2, guard: 1.4, guardRule: 'bounce'}}},
};
// v0.9.1 · tiny WebAudio blips (the page had no sound before): armed by the first key / tap, silent in the headless sim
// and while sfx.muted. tick: three soft rising ticks across the guard warning; clink: a bright metallic deflect.
const sfx = (() => { let ac = null, armed = false, mute = false;
  const arm = () => { armed = true; }; addEventListener('keydown', arm, {once: true}); addEventListener('pointerdown', arm, {once: true});
  const ctx = () => { if (mute || SIM || !armed || document.hidden) return null;
    if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; try { ac = new A(); } catch (e) { mute = true; return null; } }
    if (ac.state === 'suspended') ac.resume().catch(() => {}); return ac; };
  const blip = (a, at, f0, f1, dur, type, vol) => { const t = a.currentTime + at, o = a.createOscillator(), v = a.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    v.gain.setValueAtTime(.0001, t); v.gain.exponentialRampToValueAtTime(vol, t + .005); v.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(v); v.connect(a.destination); o.start(t); o.stop(t + dur + .02); };
  return {
    tick() { const a = ctx(); if (!a) return; [[0, 660], [.16, 790], [.32, 940]].forEach(([at, f]) => blip(a, at, f, f * 1.12, .05, 'sine', .035)); },
    clink() { const a = ctx(); if (!a) return; blip(a, 0, 2350, 2150, .14, 'triangle', .06); blip(a, 0, 3520, 3300, .1, 'sine', .03); blip(a, .004, 1250, 1000, .04, 'square', .012); },
    get muted() { return mute; }, set muted(v) { mute = !!v; } }; })();
const guardRule = s => { const [E, C] = calmCfg(s); return (C && C.guardRule) || (E && E.guardRule) || 'bounce'; };
const calmCfg = s => { const E = s.enc && ENCOUNTERS[s.enc]; return E && E.rule === 'calm' ? [E, s.C || E.kinds[s.kind]] : [null, null]; };
function calmInit(s) { const [, C] = calmCfg(s); if (!C) return s;
  const E = ENCOUNTERS[s.enc]; s.U = E.unit || 1; s.steps = s.start = C.steps * s.U; s.open = true; s.ph = C.open * (.35 + .3 * s.i); s.openK = 1; s.rflash = 0; s.soft = 0; s.rage = false; s.daze = 0; s.backT = 0; s.orbit = s.i % 2 ? 1 : -1; return s; }
function hurtHero(fromX, fromY) {
  if (hero.inv > 0 || hero.down) return;
  hero.hearts = Math.max(0, hero.hearts - hitCost()); hero.inv = 1.0; hero.flash = .16; if (hero === units[lead]) shakeT = Math.max(shakeT, .16); stats.hurt++;   // 1s of blinking invulnerability
  const d = Math.hypot(hero.x - fromX, hero.y - fromY) || 1, nf = hero.alt && hero.alt.on && hero.id === 'breaker';   // Beast mode: nothing makes him flinch
  if (!nf) { hero.kx = (hero.x - fromX) / d * 150; hero.ky = (hero.y - fromY) / d * 110;
  hero.punch = 0; hero.charge = null; hero.charged = false; hero.combo = 0; hero.comboT = 0; hero.dodge = null; hero.atk = null; hero.chg = null; }
  for (let i = 0; i < 8; i++) puff(hero.x, hero.y - 12, (Math.random() - .5) * 70, (Math.random() - .5) * 40, 'rgba(255,240,230,A)', 0, 0, .45, 1);
  if (hero.hearts === 0) { hero.down = 1; stats.deaths++; if (hero.alt) hero.alt.on = false; downed(hero); }
}
// dazed = OPEN, can't move or attack; stars over its head. Used by overextension and by the heavy.
function daze(s, t) {
  if (s.state === 'calm') return;
  if (toks.delete(s)) tokCd = Math.max(tokCd, .3);
  if (s.boss) t *= .4; const was = s.state === 'dazed' ? s.t : 0; s.state = 'dazed'; s.t = Math.max(was, t); s.dazeMax = s.t; s.open = true;
}
function overextend(s) {
  if (s.state === 'calm' || s.state === 'dazed') return;
  const [E] = calmCfg(s); stats.over++;
  const dx = hero.x - s.x, dy = hero.y - s.y, d = Math.hypot(dx, dy) || 1;
  if (s.atk !== 'lunge') { s.vx = dx / d * 70; s.vy = dy / d * 50; } else { s.vx *= .25; s.vy *= .25; }   // a shooter stumbles after its shot
  daze(s, E ? E.overext : 1.5);
  fx.push({k: 'ring', x: s.x, y: s.y - s.z - 6, r0: 3, r1: 18, t: 0, max: .35, col: '255,244,200', w: 1});
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; fx.push({k: 'star', x: s.x, y: s.y - s.z - 6, vx: Math.cos(a) * 34, vy: Math.sin(a) * 22, t: 0, max: .4, col: '255,240,200'}); }
}
function spiritStep(dt) {
  let hx = hero.x, hy = hero.y;
  stats.t += dt; tokCd = Math.max(0, tokCd - dt);
  for (const t of [...toks]) if (!spirits.includes(t) || !['windup', 'attack', 'recover'].includes(t.state)) { toks.delete(t); tokCd = Math.max(tokCd, tokGap()); }
  for (const s of spirits) {
    hero = targetFor(s); hx = hero.x; hy = hero.y;
    if (s.state === 'rise') { s.t -= dt; s.bob += dt * 4; const k = 1 - Math.max(0, s.t) / .9; s.z = s.K.float * k - (s.rise ? 6 * (1 - k) : 0); s.ra = k;
      if (s.t <= 0) { s.state = 'notice'; s.alert = .55; s.cd = .5 + Math.random(); s.ra = 1; } continue; }
    const K = s.K, [E, C] = calmCfg(s); s.bob += dt * (s.state === 'calm' ? 3.2 : 4.4); s.flash = Math.max(0, s.flash - dt); s.t -= dt;
    if (C) { s.rflash = Math.max(0, s.rflash - dt); s.soft = Math.max(0, s.soft - dt); s.dflash = Math.max(0, (s.dflash || 0) - dt); }
    const dx = hx - s.x, dy = hy - s.y, dist = Math.hypot(dx, dy) || 1;
    if (Math.abs(dx) > 2 && s.state !== 'attack' && s.state !== 'dazed') s.face = dx > 0 ? 1 : -1;
    // mood drifts toward what the state wants (see note above)
    const want = {idle: .35, notice: .7, windup: 1, attack: 1, recover: .6, hurt: .8, dazed: .4, calm: 0}[s.state];
    s.mood += (Math.min(want, (C ? s.steps / s.start : s.hp / K.hp) + .2) - s.mood) * Math.min(1, dt * 1.5);
    if (s.state === 'calm') {                                                          // horde: it drifts up, warms and fades where it was calmed
      s.calmK = Math.min(1, s.calmK + dt * .8); s.z += (K.float + 16 - s.z) * Math.min(1, dt * 1.2);
      if (s.calmT > 0) { s.calmT -= dt; if (s.calmT <= 0 && !s.orbOut) { s.orbOut = true; dropFrom(s); } }
      s.fade = (s.fade || 0) + (s.calmK >= 1 ? dt : 0);
      continue; }
    s.vx *= Math.pow(.02, dt); s.vy *= Math.pow(.02, dt);
    if (Math.abs(s.vx) + Math.abs(s.vy) > 1) moveSpirit(s, s.vx * dt, s.vy * dt);
    const sp = K.speed * (.7 + .5 * s.mood) * dt;
    const go = (tx, ty, k = 1) => { const ex = tx - s.x, ey = ty - s.y, e = Math.hypot(ex, ey); if (e > 1) moveSpirit(s, ex / e * sp * k, ey / e * sp * k); };
    if (FREEZE) continue;
    if (C) {                                                                          // the mood rhythm: OPEN <-> GUARDED
      if (s.state === 'dazed') s.open = true;
      else if (s.state === 'windup' || s.state === 'attack') { s.open = false; s.ph = .3; }
      else if (s.state === 'recover') { s.open = true; s.ph = Math.max(s.ph, C.open * .5); }   // just after its attack: always OPEN
      else if ((s.ph -= dt) <= 0) { s.open = !s.open; s.ph = (s.open ? C.open : C.guard) * (.85 + Math.random() * .3); }
      // v0.9.1 guard warning: the last warnT of an OPEN spell (the brackets blink in, a soft rising tick)
      const w_ = s.open && s.ph < E.warnT && (s.state === 'notice' || s.state === 'hurt' || s.state === 'idle');
      if (w_ && !s.warn) { stats.warns++; if (s.state !== 'idle') sfx.tick(); }
      s.warn = w_;
      s.openK += ((s.open ? 1 : 0) - s.openK) * Math.min(1, dt * 9); }
    s.backT = Math.max(0, (s.backT || 0) - dt);
    switch (s.state) {
      case 'idle':
        if (s.t <= 0) { s.t = 1.6 + Math.random() * 2; s.tx = s.hx + (Math.random() - .5) * 50; s.ty = s.hy + (Math.random() - .5) * 30; }
        go(s.tx, s.ty, .5);
        if (!hero.down) { s.state = 'notice'; s.t = .55; s.alert = .55; s.cd = .6; }
        break;
      case 'notice': {                                                                 // engaged: the token holder closes in and strikes,
        s.alert = Math.max(0, (s.alert || 0) - dt); s.cd -= dt * (.6 + .6 * s.mood);   // the others hover at mid range
        const free_ = !E || toks.has(s) || (toks.size < maxToks() && tokCd <= 0), ready = free_ && s.cd <= 0;
        const keep = Math.min(VH * .36, ready || !E ? K.keep : Math.max(K.keep, E.hoverMin));
        if (s.alert <= 0) {
          if (s.backT > 0) go(s.x - dx, s.y - dy, 1.15);                               // backing off after taking a hit
          else if (E && s.open && !ready && dist < E.shyPx) go(s.x - dx, s.y - dy, E.shy);  // soft-glowing and not about to strike: it shies off (dash in to catch it)
          else if (dist > keep + 10) go(hx, hy); else if (dist < keep - 8) go(s.x - dx, s.y - dy, .8);
          else go(s.x - dy / dist * 20 * (s.orbit || 1), s.y + dx / dist * 20 * (s.orbit || 1), .5);   // circle round him a little
        }
        if (ready && s.alert <= 0 && s.backT <= 0 && dist < K.range && onScreen(s) && !hero.down) {
          s.state = 'windup'; s.t = Math.max(E ? E.minWind : 0, K.wind * (s.rage && E ? E.rageWind : 1)); s.rage = false; s.aim = [hx, hy - 10]; if (E) toks.add(s); stats.attacks = (stats.attacks || 0) + 1; }
        if (hero.down) { s.state = 'idle'; s.t = 0; }
        break; }
      case 'windup':
        if (s.t > .12) s.aim = [hx, hy - 10];                                          // the aim locks just before it goes
        if (s.t <= 0) { s.state = 'attack'; s.overDone = false;
          const kind = K.attack === 'fan' ? (s.alt++ % 2 ? 'lunge' : 'fan') : K.attack; s.atk = kind;
          const ax = s.aim[0] - s.x, ay = s.aim[1] + 10 - s.y, ad = Math.hypot(ax, ay) || 1;
          if (kind === 'lunge') { s.t = .32; s.vx = ax / ad * K.lunge; s.vy = ay / ad * K.lunge; s.hit = false; s.minD = undefined; s.perfDone = false; }
          else { s.t = .3; const n = kind === 'fan' ? (s.boss ? 7 : 3) : 1;
            for (let k = 0; k < n; k++) { const an = Math.atan2(ay, ax) + (k - (n - 1) / 2) * (n > 3 ? .27 : .38);
              shots.push({x: s.x, y: s.y, z: s.z + 6, vx: Math.cos(an) * 52, vy: Math.sin(an) * 52, life: 3.4, col: K.glow, from: s}); }
            s.vx = -ax / ad * 40; s.vy = -ay / ad * 40; } }
        break;
      case 'attack':
        if (s.atk === 'lunge') { moveSpirit(s, s.vx * dt, s.vy * dt);
          const d_ = Math.hypot(hx - s.x, (hy - 6) - s.y), R_ = K.r + 7;
          if (hero.dodge && !hero.down && d_ < R_ + (E ? E.overPx : 0) && !s.overDone) {            // dodged through / past it
            s.overDone = s.hit = true; if (slip.on && !s.perfDone) { s.perfDone = true; perfectSlip(); }
            if (E) { overextend(s); break; } }
          if (!s.hit && d_ < R_ && hero.inv <= 0) { s.hit = true; hurtHero(s.x, s.y); }
          else if (!s.hit) nearMiss(s, d_, R_, s.t <= 0); }
        if (s.t <= 0) { s.state = 'recover'; s.t = Math.max(E ? E.minRecover : 0, K.recover); s.vx *= .2; s.vy *= .2; if (s.boss && ++s.sum % 3 === 0) summon(s); }
        break;
      case 'recover': if (s.t <= 0) { s.state = 'notice'; s.cd = K.cool * (1.4 - .6 * s.mood); s.alert = 0; } break;
      case 'hurt': if (s.t <= 0) { s.state = 'notice'; s.cd = Math.max(s.cd, .9); s.alert = 0; s.backT = s.backAfter || .4; } break;
      case 'dazed': s.vx *= Math.pow(.2, dt); s.vy *= Math.pow(.2, dt);
        if (s.t <= 0) { s.state = 'notice'; s.cd = Math.max(s.cd, .7); s.alert = 0; s.backT = .5; if (C) { s.open = false; s.ph = s.shake_ ? E.shaken : C.guard * .7; s.shake_ = false; } }
        break;
    }
  }
  hero = BOY;
  // the hero's hit lands on a spirit (the dash-strike hits anything along its path)
  if (hero.punch && !hero.hitDone) { const P = punchPose();
    if (P.live) { const big = hero.move === 'kick' || hero.move === 'heavy' ? 3 : hero.move === 'dash' ? 2 : 0;
      for (const s of spirits) { if (s.state === 'calm') continue;
        const d1 = Math.hypot(P.fx - s.x, P.fy - (s.y - s.z - 6)), d2 = Math.hypot(P.fx - s.x, P.fy - s.y), d3 = hero.move === 'dash' ? Math.hypot(hero.x - s.x, hero.y - s.y) - 3 : 99;
        if (Math.min(d1, d2, d3) < s.K.r + 7 + big) { hero.hitDone = true; landOnSpirit(s, P); break; } } } }
  // orbs fired by spirits: slow, glowing, fade out
  for (let i = shots.length - 1; i >= 0; i--) { const o = shots[i]; o.life -= dt; o.x += o.vx * dt; o.y += o.vy * dt;
    if (Math.random() < dt * 20) puff(o.x, o.y - o.z, (Math.random() - .5) * 6, (Math.random() - .5) * 6, `rgba(${o.col.join(',')},A)`, 0, 0, .35, 1);
    for (const u of units) { if (u.down || o.life <= 0) continue; hero = u;
    const od = Math.hypot(o.x - hero.x, o.y - hero.y), E = o.from && calmCfg(o.from)[0];
    if (od < 7 + (E ? E.overPx : 0) && hero.dodge && !o.overDone && !hero.down) { o.overDone = true;           // dodged past its shot: it overreached
      if (od < 7 && slip.on && !o.perfDone) { o.perfDone = true; perfectSlip(); }
      if (E) overextend(o.from); }
    if (od < 7 && hero.inv <= 0 && !hero.down) { hurtHero(o.x - o.vx * .1, o.y - o.vy * .1); o.life = 0; }
    else if (!hero.down) nearMiss(o, od, 7, false);
    }
    hero = BOY;
    if (o.life <= 0 || !walkable(o.x, o.y) && o.life < 3.2) { for (let k = 0; k < 5; k++) puff(o.x, o.y - o.z, (Math.random() - .5) * 30, (Math.random() - .5) * 20, `rgba(${o.col.join(',')},A)`, 0, 0, .4, 1); shots.splice(i, 1); } }
  // dropped orbs and hearts: pop out, settle, get collected by walking over them
  for (const o of orbs) { if (o.taken) continue; o.t += dt;
    if (o.z > 0 || o.vz > 0) { o.x += (o.tx - o.x) * Math.min(1, dt * 3); o.y += (o.ty - o.y) * Math.min(1, dt * 3); o.vz -= 160 * dt; o.z = Math.max(0, o.z + o.vz * dt); if (o.z === 0 && o.vz < 0) o.vz = o.vz < -30 ? -o.vz * .35 : 0; }
    const taker = o.t > .6 && units.find(u => !u.down && Math.hypot(o.x - u.x, o.y - u.y) < 10); if (taker) { o.taken = true; hero = taker;
      if (o.kind === 'heart') { hero.hearts = Math.min(hero.hmax, hero.hearts + 1); if (hero === units[lead]) heartPulse = .6; stats.heartsPicked++; } else { orbCount++; hudPulse = .5; }
      for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; puff(o.x, o.y - 5, Math.cos(a) * 50, Math.sin(a) * 30 - 10, k % 2 ? 'rgba(255,250,220,A)' : `rgba(${o.col.join(',')},A)`, 0, 0, .7, 1); } } }
  hero = BOY;
}
// ---- B · DREAM SLIP: the hero's own skill (works in any fight scene). Each party member can get an entry in SKILLS. ----
// v0.9: while held the world runs at `world` speed AND every spirit counts as OPEN (its guard dissolves into the dream).
// The meter lasts ~3s (drain per real second); it refills mainly by landing calm hits (gainHit each, gainOn while
// slipping) plus a slow trickle (refill). Perfect slip (an attack passing within perfectPx while slipping) is a bonus:
// freeze-frame, counterWindow seconds to throw a counter worth counterSteps [late, quick] pips, and a refund.
const dreamSlip = {id: 'dreamSlip', name: 'Dream slip', keys: ['KeyQ', 'KeyC'], hold: true, world: .35, self: .85, drain: .34, refill: .03, refillDelay: .6,
  minStart: .2, perfectPx: 6, freeze: .16, counterWindow: 1, quick: .5, counterSteps: [2, 3], refund: .25, gainHit: .2, gainOn: .04, allOpen: true};
const SKILLS = {hero: {slip: dreamSlip}};
const slip = {cfg: SKILLS.hero.slip, on: false, lock: false, meter: 1, k: 0, idle: 0, shimmer: 0, flash: 0, counterT: 0, perfCd: 0, ghosts: [], ghostT: 0, gain: 0, gainFrom: 0};
let hitstop = 0;
const fx = [], hints = {};
function gainSlip() {                                                                    // a calm hit feeds the dream: the meter visibly fills
  const from = slip.meter; slip.meter = Math.min(1, slip.meter + (slip.on ? slip.cfg.gainOn : slip.cfg.gainHit));
  if (slip.meter > from + .001) { slip.gain = .7; slip.gainFrom = Math.min(slip.gainFrom && slip.gain > 0 ? slip.gainFrom : from, from); }
}
const slipOpen = () => slip.cfg.allOpen && slip.k > .5;                                   // every spirit counts as OPEN in the dream
function slipStep(rdt) {
  const c = slip.cfg, can = mode === 'play' && !BOY.down && units[lead] === BOY;
  if (!keys.slip) slip.lock = false;
  if (slip.on && (!keys.slip || slip.meter <= 0 || !can)) {                           // snap back with a short shimmer
    slip.on = false; slip.shimmer = .35; slip.idle = 0; if (slip.meter <= 0) slip.lock = true;
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; fx.push({k: 'star', x: hero.x + Math.cos(a) * 9, y: hero.y - 12 + Math.sin(a) * 7, vx: Math.cos(a) * 10, vy: Math.sin(a) * 6 - 6, t: 0, max: .45, col: '214,196,255'}); } }
  else if (!slip.on && keys.slip && !slip.lock && can && slip.meter >= c.minStart) { slip.on = true; slip.ghostT = 0; stats.slips = (stats.slips || 0) + 1; }
  if (slip.on) slip.meter = Math.max(0, slip.meter - c.drain * rdt);
  else if ((slip.idle += rdt) > c.refillDelay) slip.meter = Math.min(1, slip.meter + c.refill * rdt);
  slip.k += ((slip.on ? 1 : 0) - slip.k) * Math.min(1, rdt * (slip.on ? 8 : 14)); if (!slip.on && slip.k < .02) slip.k = 0;
  slip.shimmer = Math.max(0, slip.shimmer - rdt); slip.flash = Math.max(0, slip.flash - rdt); slip.ghostT -= rdt; slip.perfCd = Math.max(0, slip.perfCd - rdt);
  slip.gain = Math.max(0, slip.gain - rdt); if (slip.gain <= 0) slip.gainFrom = 0; heartPulse = Math.max(0, heartPulse - rdt);
  for (const gh of slip.ghosts) gh.a -= rdt * .9; slip.ghosts = slip.ghosts.filter(gh => gh.a > 0);
  if (hitstop > 0) { hitstop -= rdt; return [0, 0]; }                                  // freeze-frame
  slip.counterT = Math.max(0, slip.counterT - rdt);
  return [1 - (1 - c.world) * slip.k, 1 - (1 - c.self) * slip.k];
}
// an attack slid past him: track its closest pass; a pass within perfectPx while slipping is a PERFECT SLIP
function nearMiss(o, d, R, ending) {
  if (o.perfDone) return;
  if (d < R) { o.perfDone = true; return; }                                             // went through him without a dodge
  if (o.minD === undefined || d < o.minD) { o.minD = d; o.minSlip = slip.on; if (!ending) return; }
  if (o.minSlip && slip.on && o.minD < R + slip.cfg.perfectPx && (d > o.minD + 1.5 || ending)) { o.perfDone = true; perfectSlip(); }
}
function perfectSlip() {
  if (hero !== BOY || slip.perfCd > 0) return; const c = slip.cfg; slip.perfCd = .5; stats.perfect++;
  hitstop = c.freeze; slip.counterT = c.counterWindow; slip.flash = .1; slip.meter = Math.min(1, slip.meter + c.refund); hero.inv = Math.max(hero.inv, .5);
  fx.push({k: 'ring', x: hero.x, y: hero.y - 12, r0: 4, r1: 44, t: 0, max: .5, col: '214,196,255', w: 2}, {k: 'ring', x: hero.x, y: hero.y - 12, r0: 2, r1: 24, t: -.08, max: .4, col: '255,255,255', w: 1});
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; fx.push({k: 'star', x: hero.x, y: hero.y - 12, vx: Math.cos(a) * 46, vy: Math.sin(a) * 30, t: 0, max: .6, col: i % 2 ? '255,255,255' : '200,170,255'}); }
}
function chime(x, y, rgb, n = 7) {                                                       // soft, chime-like sparkle: no flash, no shake
  fx.push({k: 'ring', x, y, r0: 3, r1: 15, t: 0, max: .4, col: '210,240,255', w: 1});
  for (let i = 0; i < n; i++) fx.push({k: 'star', x: x + (Math.random() - .5) * 14, y: y + (Math.random() - .5) * 8, vx: (Math.random() - .5) * 8, vy: -10 - Math.random() * 10, t: -i * .05, max: .7 + Math.random() * .3, col: i % 3 === 0 ? '255,240,190' : i % 3 === 1 ? '220,245,255' : rgb.join(',')});
}
// hit sparks in the spirit's own colour, flung away from him; streaks + a white core on the contact point
function sparks(s, x, y, n) {
  const [dx, dy] = DIRV[hero.dir], base = Math.atan2(dy, dx), col = s.K.glow.join(',');
  if (hero.move === 'dash') fx.push({k: 'burst', x, y, rays: 5, rot: base, t: 0, max: .2});   // v0.9 r3: the dash lands as a 5-ray burst with a warm core (a thin ring read as a letter "C")
  else fx.push({k: 'ring', x, y, r0: 1, r1: 6 + n * .5, t: 0, max: .16, col: '255,255,255', w: 1});
  for (let i = 0; i < n; i++) { const a = base + (Math.random() - .5) * 2.2, v = 50 + Math.random() * 70;
    fx.push({k: 'spark', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * .7, t: 0, max: .18 + Math.random() * .16, col: i % 3 ? col : '255,255,255'}); }
}
// GUARDED, cracked by the heavy: its pale shell flies off in chips
function breakFx(s, y) {
  fx.push({k: 'ring', x: s.x, y, r0: 4, r1: 22, t: 0, max: .3, col: '226,232,246', w: 1});
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; fx.push({k: 'spark', x: s.x + Math.cos(a) * 6, y: y + Math.sin(a) * 6, vx: Math.cos(a) * 60, vy: Math.sin(a) * 40, t: 0, max: .35, col: i % 2 ? '226,232,246' : '255,255,255'}); }
}
// v0.9.1 deflect: the blow glances off the shell - steel sparks fan back toward the hero, a small pale ring, the shell flashes
function clinkFx(s, x, y) {
  const a0 = Math.atan2(hero.y - 10 - y, hero.x - x);
  fx.push({k: 'ring', x, y, r0: 1, r1: 7, t: 0, max: .18, col: '220,236,255', w: 1});
  for (let i = 0; i < 7; i++) { const a = a0 + (i - 3) * .32 + (Math.random() - .5) * .2, v = 70 + Math.random() * 50;
    fx.push({k: 'spark', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * .7, t: 0, max: .2 + Math.random() * .12, col: i % 2 ? '200,220,255' : '255,255,255'}); }
  fx.push({k: 'star', x, y, vx: 0, vy: 0, t: 0, max: .14, col: '255,255,255'});
  s.dflash = .22;
}
// v0.9.1 combo grace: hero.grace = {s, t} while a string that opened on an OPEN spirit is still going
function graceStep(dt) { const G = hero.grace; if (!G) return; G.t -= dt;
  if (G.t <= 0 || (!hero.punch && hero.comboT <= 0 && hero.atkBuf <= 0 && hero.charge == null && !hero.dashQ && !hero.dodge) || G.s.state === 'calm') hero.grace = null; }
// a hit lands on a spirit: counter > encounter rule (OPEN soothes; GUARDED per guardRule; the heavy breaks a guard) > plain hit
function landOnSpirit(s, P) {
  const [E, C] = calmCfg(s), K = s.K, [ddx, ddy] = DIRV[hero.dir], m = Math.hypot(ddx, ddy) || 1, cy_ = s.y - s.z - 6, mv = hero.move;
  const push = pw => { pw *= s.boss ? .15 : s.elite ? .6 : 1; s.vx = ddx / m * pw; s.vy = ddy / m * pw * .7; };
  const heavy = mv === 'heavy', fin = mv === 'kick', open0 = C && (s.openK > .4 || s.state === 'dazed' || slipOpen());
  const graced = C && !open0 && hero.grace && hero.grace.s === s && hero.grace.t > 0, open = open0 || graced;
  const rule = C ? guardRule(s) : null, bounce = C && !open && !heavy && hero.cp <= 0 && rule === 'bounce';
  let rage = false; stats.hits++; const why = graced ? 'grace' : slipOpen() && s.openK <= .4 ? 'slip' : s.state === 'dazed' ? 'dazed' : s.state === 'recover' ? 'recover' : s.openK > .4 ? 'open' : 'guarded';
  stats['by_' + why] = (stats['by_' + why] || 0) + 1;
  if (graced) stats.graced++;
  if (C && open0 && hero.cp <= 0 && (mv === 'jab1' || mv === 'dash' || mv === 'heavy' || (mv === 'jab2' && !hero.grace))) hero.grace = {s, t: E.graceT};   // arm (or re-arm) the grace
  // feel: a hitstop on every connect, sparks in its colour, a small shake on the finisher / heavy
  const hx_ = P ? (P.fx + s.x) / 2 : s.x, hy_ = P ? (P.fy + cy_) / 2 : cy_;
  if (bounce) { hitstop = Math.max(hitstop, .05); clinkFx(s, hx_, hy_); sfx.clink(); }
  else { hitstop = Math.max(hitstop, heavy || fin ? .075 : .04); sparks(s, hx_, hy_, heavy || fin ? 14 : 8); }
  if (heavy || fin) shakeT = Math.max(shakeT, heavy ? .2 : .14);
  if (hero.cp > 0) {                                                                      // DREAM COUNTER: 2-3 steps, whatever its mood
    const c = slip.cfg, n = hero.cp > c.counterWindow - c.quick ? c.counterSteps[1] : c.counterSteps[0];
    hero.cp = 0; slip.counterT = 0; hitstop = .09; shakeT = Math.max(shakeT, .26); push(170);
    if (C) { s.steps = Math.max(0, s.steps - n * s.U); s.open = false; s.openK = .3; s.ph = C.guard; } else s.hp -= n;
    s.soft = .8; s.lastDrop = n * (s.U || 1); stats.calmHits++; gainSlip();
    fx.push({k: 'ring', x: s.x, y: cy_, r0: 4, r1: 34, t: 0, max: .45, col: '230,214,255', w: 2}, {k: 'ring', x: s.x, y: cy_, r0: 2, r1: 20, t: -.06, max: .4, col: '255,255,255', w: 1});
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; fx.push({k: 'star', x: s.x, y: cy_, vx: Math.cos(a) * 60, vy: Math.sin(a) * 36, t: 0, max: .7, col: i % 2 ? '255,255,255' : '196,160,255'}); }
    chime(s.x, cy_, K.glow, 5);
  } else if (!C) {                                                                        // no encounter rule: the old hit
    s.hp--; s.flash = .14; shakeT = Math.max(shakeT, HEAVY() ? .16 : .09); push(HEAVY() ? 190 : 140);
    for (let i = 0; i < 9; i++) puff(s.x, s.y - s.z - 5, (Math.random() - .5) * 80, (Math.random() - .5) * 50, `rgba(${K.glow.join(',')},A)`, 0, 0, .5, 1);
  } else if (heavy) {                                                                     // HEAVY: OPEN -> 1 pip + daze; GUARDED -> a break (no rage)
    if (open) { s.steps = Math.max(0, s.steps - E.calm.heavy); s.soft = .7; s.lastDrop = E.calm.heavy; chime(s.x, cy_, K.glow); stats.calmHits++; gainSlip(); }
    else { breakFx(s, cy_); stats.breaks++; s.flash = .1; }
    push(E.heavyPush); if (open) s.shake_ = true; if (s.steps > 0) daze(s, open ? E.heavyDaze : E.breakDaze);
  } else if (open) {                                                                      // OPEN: it calms a step (the kick: two)
    const n = E.calm[mv] || 1; s.steps = Math.max(0, s.steps - n); s.soft = .7; s.lastDrop = n; chime(s.x, cy_, K.glow, fin ? 9 : 6); stats.calmHits++; gainSlip();
    if (fin) { push(E.kickPush); s.shake_ = true; if (s.state !== 'dazed') { s.open = false; s.ph = E.shaken * (.85 + Math.random() * .3); } }   // the finisher sends it reeling: it backs off and stays shut a while
    else push(E.soothePush);
  } else if (bounce) {                                                                    // GUARDED, 'bounce': deflected - nothing changes on it
    rage = true; stats.deflects++; hero.grace = null;
    const dx_ = hero.x - s.x, dy_ = hero.y - s.y, d_ = Math.hypot(dx_, dy_) || 1; hero.kx = dx_ / d_ * E.deflectPush; hero.ky = dy_ / d_ * E.deflectPush * .75;
    hero.combo = 0; hero.comboT = 0; hero.atkBuf = 0; hero.broke = true;                  // the string is broken: the next press starts a fresh combo
  } else if (rule === 'refill') {                                                         // GUARDED, 'refill': one lost pip comes back (never past its start)
    rage = true; stats.refills++; const was = s.steps; s.steps = Math.min(s.start, s.steps + E.refillUnits); s.lastRage = s.steps - was; s.rflash = .32; push(30);
    fx.push({k: 'ring', x: s.x, y: cy_, r0: 3, r1: 18, t: 0, max: .3, col: '255,60,90', w: 1});
    for (let i = 0; i < 8; i++) puff(s.x, cy_, (Math.random() - .5) * 80, (Math.random() - .5) * 50, i % 2 ? 'rgba(255,70,100,A)' : 'rgba(255,170,120,A)', 0, 0, .45, 1);
  } else {                                                                                // GUARDED, 'rage' (v0.9, reference): it RAGES
    rage = true; stats.rages++; s.steps = Math.min(s.start, s.steps + E.rageUnits); s.lastRage = E.rageUnits; s.rflash = .32; s.rage = true; s.mood = Math.min(1, s.mood + .3); s.ph = Math.max(s.ph, .6);
    shakeT = Math.max(shakeT, .12); push(30);
    fx.push({k: 'ring', x: s.x, y: cy_, r0: 3, r1: 18, t: 0, max: .3, col: '255,60,90', w: 1});
    for (let i = 0; i < 10; i++) puff(s.x, cy_, (Math.random() - .5) * 90, (Math.random() - .5) * 60, i % 2 ? 'rgba(255,70,100,A)' : 'rgba(255,170,120,A)', 0, 0, .45, 1);
    if (s.state === 'idle' || s.state === 'notice' || s.state === 'hurt') { s.state = 'notice'; s.alert = 0; s.cd = Math.min(s.cd > 0 ? s.cd : 9, E.rageCd); }
  }
  if (C ? s.steps <= 0 : s.hp <= 0) { s.state = 'calm'; s.calmT = .7; shakeT = Math.max(shakeT, .22); stats.calmed++; toks.delete(s);
    for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2; puff(s.x, s.y - s.z - 5, Math.cos(a) * 70, Math.sin(a) * 40, i % 2 ? 'rgba(255,236,200,A)' : 'rgba(255,190,210,A)', 0, 0, .9, 1); } }
  else if (!rage && !heavy && s.state !== 'dazed') { s.state = 'hurt'; s.t = fin ? .4 : .5; s.backAfter = fin || mv === 'dash' ? .7 : .35; }
}
function fxStep(rdt) { for (let i = fx.length - 1; i >= 0; i--) { const f = fx[i]; f.t += rdt; if (f.t >= f.max) { fx.splice(i, 1); continue; }
  if ((f.k === 'star' || f.k === 'spark') && f.t > 0) { f.px = f.x; f.py = f.y; f.x += f.vx * rdt; f.y += f.vy * rdt; f.vx *= Math.pow(f.k === 'spark' ? .02 : .1, rdt); f.vy *= Math.pow(f.k === 'spark' ? .02 : .3, rdt); } } }
function drawFx(gnd = false) {                                                                   // gnd: only the rings that lie on the ground (drawn under him)
  for (const f of fx) { if (f.t < 0 || !!f.gnd !== gnd) continue; const q = f.t / f.max, al = 1 - q;
    if (f.k === 'ring') { const r = f.r0 + (f.r1 - f.r0) * (1 - (1 - q) ** 3), n = Math.ceil(Math.PI * 2 * r);
      g.fillStyle = `rgba(${f.col},${(al * .9).toFixed(2)})`;
      for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; g.fillRect(Math.round(f.x + Math.cos(a) * r), Math.round(f.y + Math.sin(a) * r * (f.sq || .72)), f.w, f.w); } }
    else if (f.k === 'burst') {                                                                // impact burst: short thick rays round a warm core
      const x = Math.round(f.x), y = Math.round(f.y), L = 3 + Math.round(3 * Math.min(1, q * 2.5));
      for (let i = 0; i < f.rays; i++) { const an = f.rot + i / f.rays * Math.PI * 2, cx = Math.cos(an), cy = Math.sin(an) * .8;
        for (let r = 2; r <= L; r++) { g.fillStyle = r === L ? `rgba(255,150,60,${(al * .9).toFixed(2)})` : `rgba(255,240,200,${al.toFixed(2)})`; g.fillRect(Math.round(x + cx * r), Math.round(y + cy * r), 1, 1); } }
      g.fillStyle = `rgba(255,176,80,${al.toFixed(2)})`; g.fillRect(x - 1, y - 1, 3, 3);
      g.fillStyle = `rgba(255,248,224,${al.toFixed(2)})`; g.fillRect(x, y - 1, 1, 3); g.fillRect(x - 1, y, 3, 1); }
    else if (f.k === 'spark') {                                                                // a hit spark: a short streak along its flight, bright head
      const n = Math.hypot(f.vx, f.vy) || 1, L = Math.min(4, 1 + n / 40), x = f.x, y = f.y;
      g.fillStyle = `rgba(${f.col},${(al * .55).toFixed(2)})`; for (let q = 1; q <= L; q++) g.fillRect(Math.round(x - f.vx / n * q), Math.round(y - f.vy / n * q), 1, 1);
      g.fillStyle = `rgba(${f.col},${al.toFixed(2)})`; g.fillRect(Math.round(x), Math.round(y), 1, 1); }
    else if (f.k === 'arc') {                                                                  // a whiff: a thin pale crescent of air, from the shoulder past the blow
      const cx = f.x, cy = f.y, r = Math.max(6, Math.hypot(f.ex - cx, f.ey - cy)), th = Math.atan2(f.ey - cy, f.ex - cx), n = Math.ceil(r * 2);
      for (let i = 0; i <= n; i++) { const k = i / n, an = th + f.s * (k - .5) * (f.big ? 2.2 : 1.5), a2 = al * (1 - Math.abs(k - .6) * 1.3); if (a2 <= .02) continue;
        g.fillStyle = `rgba(240,236,226,${(a2 * .75).toFixed(2)})`; g.fillRect(Math.round(cx + Math.cos(an) * (r + 1)), Math.round(cy + Math.sin(an) * (r + 1) * .8), 1, 1);
        if (f.big && k > .3) g.fillRect(Math.round(cx + Math.cos(an) * r), Math.round(cy + Math.sin(an) * r * .8), 1, 1); } }
    else { const x = Math.round(f.x), y = Math.round(f.y), tw = Math.sin(f.t * 22 + f.x) > -.2;
      g.fillStyle = `rgba(${f.col},${al.toFixed(2)})`; g.fillRect(x, y, 1, 1);
      if (tw && al > .3) { g.fillRect(x - 1, y, 1, 1); g.fillRect(x + 1, y, 1, 1); g.fillRect(x, y - 1, 1, 1); g.fillRect(x, y + 1, 1, 1); g.fillStyle = `rgba(255,255,255,${al.toFixed(2)})`; g.fillRect(x, y, 1, 1); } } }
}
// GUARDED: a pale hard shell round it: four corner brackets (dark-backed, pale face), snapping in 1px now and then
// v0.9.1: mode 'warn' = the half-strength blink before it guards; s.dflash > 0 = a deflect: the shell pops out 1px, white
function drawAura(s, bx, by, bw, bh, hot0, mode) {
  if (hot0 <= .5 && mode !== 'warn') return;                                                     // same switch point as the pips' colour
  const df = s.dflash > 0 && mode !== 'warn', p = df ? -1 : Math.sin(anim * 5 + s.i * 1.3) > .7 ? 1 : 0, x0 = bx - 3 + p, y0 = by - 3 + p, x1 = bx + bw + 2 - p, y1 = by + bh + 1 - p, L = 3;
  const dk = slip.k, hot = hot0 * (1 - dk);                                                     // v0.9: in the dream the shell dissolves into violet motes
  if (dk > .02) for (const [cx, cy, sx, sy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) for (let k = 0; k <= L; k++) for (const [qx, qy] of [[cx + sx * k, cy], [cx, cy + sy * k]]) {
    const r = Math.sin(qx * 12.9898 + qy * 78.233 + s.i) * 43758.5453, fr = r - Math.floor(r), lift = Math.round(dk * (2 + fr * 6)), dr = Math.round((fr - .5) * dk * 4);
    g.fillStyle = `rgba(206,186,255,${(dk * (1 - dk * .6) * (fr > .3 ? .9 : .5)).toFixed(2)})`; g.fillRect(qx + dr, qy - lift, 1, 1); }
  if (hot <= .05) return;
  for (const [cx, cy, sx, sy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) {
    g.fillStyle = `rgba(14,16,30,${(.85 * hot).toFixed(2)})`;                                       // dark backing so it reads on any ground
    g.fillRect(Math.min(cx, cx + sx * L) - (sx < 0 ? 0 : 0), cy - sy, L + 1, 1); g.fillRect(cx - sx, Math.min(cy, cy + sy * L), 1, L + 1);
    g.fillStyle = df ? '#ffffff' : `rgba(226,232,246,${hot.toFixed(2)})`;
    for (let k = 0; k <= L; k++) { g.fillRect(cx + sx * k, cy, 1, 1); g.fillRect(cx, cy + sy * k, 1, 1); }
    g.fillStyle = `rgba(255,255,255,${hot.toFixed(2)})`; g.fillRect(cx, cy, 1, 1); }
}
// mood pips over its head (like the hearts HUD): filled = steps still to calm; cool when OPEN, hot when GUARDED, red past its start
const openLook = s => Math.max(s.openK, s.state === 'dazed' ? 1 : 0, slip.cfg.allOpen ? slip.k : 0);   // how OPEN it reads (dazed and the dream count)
// v0.9 r2: three proper 5px yellow five-point stars, dark-outlined, wheeling round above its head (the far ones dimmer)
const DSTAR = ['..Y..', '..Y..', 'YYYYY', '.YYY.', '.Y.Y.'];
function dazeStars(s, cx, y) {
  const st = [];
  for (let i = 0; i < 3; i++) { const a = anim * 4 + i * 2.094; st.push([Math.round(cx + Math.cos(a) * 8), Math.round(y + Math.sin(a) * 2), Math.sin(a)]); }
  st.sort((p, q) => p[2] - q[2]);                                                                // far side first
  for (const [x, yy, z] of st) { const x0 = x - 2, y0 = yy - 2, front = z > -.2;
    g.fillStyle = '#2a1608';
    for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) if (DSTAR[r][c] === 'Y') for (const [u, v] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      const rr = r + v, cc = c + u; if (rr < 0 || rr > 4 || cc < 0 || cc > 4 || DSTAR[rr][cc] !== 'Y') g.fillRect(x0 + cc, y0 + rr, 1, 1); }
    for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) if (DSTAR[r][c] === 'Y') { g.fillStyle = front ? (r < 2 || (r === 2 && c === 2) ? '#fff6a8' : '#ffd23a') : (r < 3 ? '#d8b040' : '#a88024'); g.fillRect(x0 + c, y0 + r, 1, 1); } }
}
// v0.9 r2: each spirit's pips carry its own tint (o: OPEN fill, e: empty slot, g: glint) so three bars never read as one;
// GUARDED stays the shared hot pink and rage the red, so the state still reads at a glance. Rows cap at 6 pips (the 7th+
// wrap onto a 2nd row), and a bar that would sit over another spirit or bar stacks straight up (r3: never sideways).
const PIPT = {boss: {o: '#d8c4ff', e: '#3a2c6e', g: '#ffffff'}, pip: {o: '#6ff0c4', e: '#1c4a44', g: '#eafff6'}, moss: {o: '#c6ec62', e: '#3a4a1e', g: '#f8ffe0'}, elder: {o: '#a4b0ff', e: '#30366e', g: '#f2f0ff'}};
const PIP_ROW = 6, pipQ = [];                                                                  // pipQ: bars queued by drawSpirit, drawn over the world
function spiritBox(t) { const G_ = t.K.grid, w = G_[0].length, h = G_.length, x = Math.round(t.x) - (w >> 1), y = Math.round(t.y - t.z) - h - 2; return [x, y, w, h + 3]; }
function drawPips(s, cx, y, al, placed = []) {                                                                // v0.9: each pip is two halves (a jab chips one half)
  const U = s.U || 1, pw = U > 1 ? 4 : 3, slots = Math.ceil(Math.max(s.start, s.steps) / U), op = openLook(s) > .5, st = Math.ceil(s.start / U);
  const T = PIPT[s.kind] || PIPT.pip, per = Math.min(PIP_ROW, slots), rows = Math.ceil(slots / PIP_ROW), w = per * (pw + 1) + 1;
  let top = y - (rows - 1) * 4, x0 = cx - (w >> 1);                                              // extra rows grow upward, away from its head
  // v0.9 r3: the bar stays CENTRED on its own head, always (never side-stepped toward a neighbour). If it would sit on
  // another spirit (its shell brackets included, 3px round the body) or on a bar already placed, it stacks straight UP.
  const H = rows * 4 + 3, hitB = bt => spirits.some(t => { if (t === s || (t.state === 'calm' && t.calmK >= 1)) return false; const [bx, by, bw, bh] = spiritBox(t);
      return x0 - 1 < bx + bw + 3 && x0 + w + 1 > bx - 3 && bt - 2 < by + bh + 2 && bt - 2 + H > by - 3; }),
    hitP = bt => placed.some(([px, py, pw2, ph]) => x0 - 1 < px + pw2 && x0 + w + 1 > px && bt - 2 < py + ph && bt - 2 + H > py);
  if (hitB(top) || hitP(top)) { let dy = 0; while (dy < 12 && (hitB(top - dy) || hitP(top - dy))) dy++;
    if (dy >= 12) { dy = 0; while (dy < 14 && hitP(top - dy)) dy++; }                                // no spot clear of both: at least never on another bar
    top -= dy; }
  placed.push([x0, top - 2, w, H]);
  g.globalAlpha = al; g.fillStyle = '#1a0f0a'; g.fillRect(x0, top - 1, w, rows * 4 + 1); g.fillRect(x0 + 1, top - 2, w - 2, rows * 4 + 3);
  const body = rage => rage ? '#ff3048' : op ? T.o : '#ff5a80', glint = rage => rage ? '#ffb0b8' : op ? T.g : '#ffd0dc';
  for (let i = 0; i < slots; i++) { const r = Math.floor(i / PIP_ROW), c = i % PIP_ROW, inRow = Math.min(PIP_ROW, slots - r * PIP_ROW);
    const px = x0 + 1 + c * (pw + 1) + (((per - inRow) * (pw + 1)) >> 1), py = top + r * 4, rage = i >= st, have = Math.max(0, Math.min(U, s.steps - i * U));
    g.fillStyle = T.e; g.fillRect(px, py, pw, 3);
    if (have > 0) { const fw = have >= U ? pw : Math.round(pw * have / U); g.fillStyle = body(rage); g.fillRect(px, py, fw, 3); g.fillStyle = glint(rage); g.fillRect(px, py, 1, 1); }
    if (s.soft > 0) { const lo = s.steps, hi = s.steps + (s.lastDrop || 1);                     // the part just calmed flashes white
      for (let u = 0; u < U; u++) { const k = i * U + u; if (k >= lo && k < hi) { g.fillStyle = `rgba(255,255,255,${Math.min(1, s.soft * 2).toFixed(2)})`; g.fillRect(px + Math.round(u * pw / U), py, Math.round(pw / U), 3); } } } }
  g.globalAlpha = 1;
}
// the slip meter: a violet bar on its own small keycap plate under the hearts, a crescent (dream) icon at its left
const MOON = ['.oo.', 'oMo.', 'oM..', 'oMo.', '.oo.'];
function drawSlipMeter(x, y) {
  const pw = HMAX * 8 + 6 + 18, w = pw - 15, c = slip.cfg, f = Math.round(w * slip.meter), bx = x + 11, by = y + 3;
  keyPlate(x, y, pw, 9);
  const hot = slip.counterT > 0 || hero.cp > 0, blink = hot && Math.sin(performance.now() / 70) > 0;
  MOON.forEach((r, j) => { for (let k = 0; k < 4; k++) { const ch = r[k]; if (ch === '.') continue;
    g.fillStyle = ch === 'o' ? (blink ? '#ffffff' : '#c8b0ff') : (blink ? '#ffffff' : '#efe6ff'); g.fillRect(x + 4 + k, y + 2 + j, 1, 1); } });
  g.fillStyle = '#080a14'; g.fillRect(bx - 1, by - 1, w + 2, 5); g.fillStyle = '#2c2a4a'; g.fillRect(bx, by, w, 3);
  const live = slip.on ? .75 + .25 * Math.sin(performance.now() / 90) : 1;
  g.fillStyle = slip.meter < c.minStart && !slip.on ? '#7a64a8' : `rgba(${slip.on ? '214,192,255' : '180,148,255'},${live.toFixed(2)})`; g.fillRect(bx, by, f, 3);
  g.fillStyle = '#efe6ff'; g.fillRect(bx, by, f, 1);
  if (slip.gain > 0) {                                                                             // v0.9: a calm hit just fed it: the new part flashes, a "+" pops
    const g0 = Math.round(w * slip.gainFrom), bl = Math.floor(slip.gain * 14) % 2 === 0;
    g.fillStyle = bl ? '#ffffff' : '#e6dcff'; g.fillRect(bx + g0, by - (bl ? 1 : 0), Math.max(1, f - g0), 3 + (bl ? 1 : 0));
    const px = bx + f + 2, py = y - 1 - Math.round((.7 - slip.gain) * 6); g.fillStyle = '#080a14'; g.fillRect(px - 1, py, 5, 3); g.fillRect(px, py - 1, 3, 5);
    g.fillStyle = '#ffffff'; g.fillRect(px, py + 1, 3, 1); g.fillRect(px + 1, py, 1, 3); }
  if (hot) { g.fillStyle = '#ffffff'; g.fillRect(x + 9, y + 1, 1, 1); g.fillRect(x + 3, y + 7, 1, 1); }
}
// the dream layer: violet tint, soft vignette, drifting motes; shimmer on the way out; flash on a perfect slip
const ghostPool = Array.from({length: 9}, () => { const c = document.createElement('canvas'); c.width = PCF.w; c.height = PCF.h; return c; }); let ghostI = 0;
function snapGhost() {
  if (!slip.on || slip.ghostT > 0 || hero.down) return; slip.ghostT = .07;
  const c = ghostPool[ghostI++ % ghostPool.length], cg = c.getContext('2d');
  const [sc, sox, soy] = heroSpr(); cg.globalCompositeOperation = 'source-over'; cg.clearRect(0, 0, c.width, c.height); cg.drawImage(sc, 0, 0);
  cg.globalCompositeOperation = 'source-atop'; cg.fillStyle = 'rgba(176,140,255,.7)'; cg.fillRect(0, 0, c.width, c.height); cg.globalCompositeOperation = 'source-over';
  slip.ghosts.push({c, ox: sox, oy: soy, x: Math.round(hero.x), y: Math.round(hero.y - (hero.z || 0)), a: .4}); if (slip.ghosts.length > 8) slip.ghosts.shift();
}
function drawGhosts() { for (const gh of slip.ghosts) { g.globalAlpha = Math.max(0, gh.a); g.drawImage(gh.c, gh.x - (gh.ox || 8), gh.y - (gh.oy || 27)); } g.globalAlpha = 1; }
function counterGlow() { const p = performance.now() / 60;
  stepGlow(hero.x, hero.y - 12, 16, 10, '190,150,255', .3 + .1 * Math.sin(p));
  const [dx] = DIRV[hero.dir], fx_ = Math.round(hero.x + dx * 6), fy_ = Math.round(hero.y - 10);
  g.fillStyle = Math.sin(p * 2) > 0 ? '#ffffff' : '#d4c0ff'; g.fillRect(fx_, fy_ - 1, 1, 3); g.fillRect(fx_ - 1, fy_, 3, 1); }

// ---- drawing the spirits ------------------------------------------------------------------------------------------
const hex = c => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
const mixc = (a, b, k) => { const A_ = hex(a), B_ = hex(b); return `rgb(${A_.map((v, i) => Math.round(v + (B_[i] - v) * k)).join(',')})`; };
const spc = document.createElement('canvas'); spc.width = 64; spc.height = 64; const sg = spc.getContext('2d');
function drawSpirit(s) {
  const K = s.K, G_ = K.grid, w = G_[0].length, h = G_.length;
  const wind = s.state === 'windup', shake = 0, leanDir = s.x >= hero.x ? 1 : -1;                  // wind-up: squash + lean back, away from him
  const bob = Math.round(Math.sin(s.bob) * (s.state === 'calm' ? 2 : 1.5));
  const lift = 0;
  const ox = Math.round(s.x) - (w >> 1) + shake, oy = Math.round(s.y - s.z) - h + bob - lift;
  // ground shadow: one flat tone, pixel ellipse, smaller and further below the higher it floats
  const sk = Math.max(.45, 1 - (s.z + lift) / 40), srx = Math.round(3 * sk + K.r * .4), sry = Math.max(1, Math.round(2 * sk)), sx0 = Math.round(s.x) + (s.z > 6 ? 1 : 0), sy0 = Math.round(s.y) + 1;
  g.fillStyle = 'rgba(4,8,10,.42)';
  for (let j = -sry; j <= sry; j++) { const hw = Math.round(srx * Math.sqrt(Math.max(0, 1 - (j / (sry + .5)) ** 2))); g.fillRect(sx0 - hw, sy0 + j, hw * 2 + 1, 1); }
  const [, C] = calmCfg(s), live = C && s.state !== 'calm', ol = openLook(s), ok = live ? ol : 1, hot = live ? 1 - ol : 0, hotShell = live ? 1 - Math.max(s.openK, s.state === 'dazed' ? 1 : 0) : 0;
  let gc = s.calmK > 0 ? K.glow.map((v, i) => Math.round(v + ([255, 214, 196][i] - v) * s.calmK * .4)) : K.glow;
  if (live) gc = gc.map((v, i) => Math.round(v + ([185, 225, 255][i] - v) * ok * .7 + ([150, 160, 190][i] - v) * hot * .5));   // OPEN: soft cool, GUARDED: cooled, shelled
  stepGlow(s.x, s.y + 1, 6 + K.r * .8, 2, gc.join(','), .07 + (wind ? .05 : 0));                            // its light on the ground
  stepGlow(s.x, oy + h / 2, 5 + K.r, 4 + K.r * .8, gc.join(','), (wind ? .11 : .06) + (live && ok > .5 ? .05 * ok : 0) + (Math.sin(anim * 3 + s.i) > .3 ? .02 : 0));   // 2-ring halo (OPEN: a touch brighter)
  const fl = s.flash > 0, cK = s.calmK * .35;                                                  // calm: keep its own hue, only warmed a touch
  const col = ch => { if (fl) return ch === 'e' ? K.col.e : '#ffffff'; if (live && s.rflash > 0 && Math.floor(s.rflash * 20) % 2 === 0) return ch === 'e' ? '#3a0a14' : ch === 'O' ? '#5a0a1a' : '#ff5a6a'; const base = K.col[ch] || K.col.L;
    if (ch === 'e' && wind) return '#ff3a5a';
    if (ch === 'c') return s.calmK > 0 ? mixc(K.col.L, CALM_COL.c, s.calmK) : K.col.L;
    return s.calmK > 0 ? mixc(base, CALM_COL[ch] || CALM_COL.L, cK) : base; };
  const sway = (r) => r > h - 5 ? Math.round(Math.sin(anim * 5 + s.i + r * .5) * (r - (h - 5)) * .5) : 0;
  const has = (x, y) => y >= 0 && y < h && x >= 0 && x < w && G_[y][x] !== '.';
  // drawn 1:1 into a small buffer (2px margin), then blitted (squashed on the wind-up) with nearest-neighbour scaling
  const M = 2, c = sg; c.clearRect(0, 0, 64, 64);
  const outline = live && s.rflash > 0 ? '#ff2a4a' : s.elite && s.calmK <= 0 ? '#f2b45a' : s.calmK > 0 ? mixc(K.col.O, CALM_COL.O, cK) : K.col.O;
  c.fillStyle = outline;                                                                      // outline stays on a hit flash too
  const isOut = (x, y) => !has(x, y) && (has(x - 1, y) || has(x + 1, y) || has(x, y - 1) || has(x, y + 1));
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (isOut(x, y)) { c.globalAlpha = y > h - 4 ? .35 : hot > .5 || fl ? .95 : .8; c.fillRect(M + x + sway(y), M + y, 1, 1); }
  if (wind && Math.sin(anim * 22) > -.2) {                                                    // wind-up: a 1px red outline, pulsing
    c.fillStyle = '#ff2a4a'; c.globalAlpha = .9;
    for (let y = -1; y <= h; y++) for (let x = -1; x <= w; x++) if (!has(x, y) && !isOut(x, y) && (isOut(x - 1, y) || isOut(x + 1, y) || isOut(x, y - 1) || isOut(x, y + 1)) && y < h - 3) c.fillRect(M + x + sway(y), M + y, 1, 1); }
  const armsUp = wind && s.kind === 'moss';
  const eyes = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let ch = G_[y][x]; if (ch === '.') continue;
    if (s.kind === 'moss' && (y === 8 || y === 9 || y === 10) && (x < 3 || x > w - 4) && armsUp) continue;
    if (ch === 'e' && !(G_[y + 1] && G_[y + 1][x] === 'e')) eyes.push([x, y]);
    if (ch === 'e' && s.calmK > .5 && !fl) {                                                  // happy eyes: ^ ^
      if (G_[y - 1] && G_[y - 1][x] === 'e') ch = 'W'; else { c.globalAlpha = 1; c.fillStyle = col('e'); c.fillRect(M + x, M + y, 1, 1); c.fillRect(M + x - 1, M + y + 1, 1, 1); c.fillRect(M + x + 1, M + y + 1, 1, 1); continue; } }
    if (ch === 'e' && live && ok > .5 && !wind && !fl && G_[y + 1] && G_[y + 1][x] === 'e') ch = 'W';   // OPEN: relaxed, half-lidded eyes
    if (ch === 'c' && s.calmK < .3) ch = 'W';
    if (ch === 'W' && (x > w * .64 || y > h * .74)) ch = 'L'; else if (ch === 'L' && x > w * .78 && y > 2) ch = 'M';
    if (fl && ch === 'e') { c.globalAlpha = 1; c.fillStyle = col('e'); c.fillRect(M + x + sway(y), M + y, 1, 1); continue; }
    c.globalAlpha = y > h - 3 ? .55 : y > h - 5 ? .8 : .96; c.fillStyle = col(ch); c.fillRect(M + x + sway(y), M + y, 1, 1); }
  if (armsUp) { c.globalAlpha = 1; c.fillStyle = col('L'); for (const sx of [0, w - 1]) for (let y = 3; y < 8; y++) c.fillRect(M + sx, M + y, 1, 1); }
  if (s.calmK > .3 && !fl) { c.globalAlpha = Math.min(1, (s.calmK - .3) * 2); c.fillStyle = '#ff8aa8';   // calm: a blush under each eye
    for (const [x, y] of eyes) { const d = x < w / 2 ? -1 : 1; c.fillRect(M + x + d, M + y + 2, 1, 1); c.fillRect(M + x + d * 2, M + y + 2, 1, 1); } }
  c.globalAlpha = 1;
  const bw = w + 2 * M, bh = h + 2 * M;
  if (wind) {                                                                                 // wind-up: squashed 2px (wider, feet kept), leaning back away from him
    const dh = bh - 2, dw = bw + 2;
    for (let j = 0; j < dh; j++) { const sr = Math.min(bh - 1, Math.floor(j * bh / dh)), lx = leanDir * Math.round(2.4 * (1 - j / dh));
      g.drawImage(spc, 0, sr, bw, 1, ox - M - 1 + lx, oy - M + 2 + j, dw, 1); }
  } else g.drawImage(spc, 0, 0, bw, bh, ox - M, oy - M, bw, bh);
  if (live && (hotShell > .05 || s.dflash > 0)) drawAura(s, ox, oy + (wind ? 2 : 0), w, h - (wind ? 2 : 0), Math.max(hotShell, s.dflash > 0 ? 1 : 0));
  else if (live && s.warn && slip.k < .02) { const wT = ENCOUNTERS[s.enc].warnT, q = 1 - Math.max(0, s.ph) / wT;   // v0.9.1: about to guard - blink in 3x at half strength
    if (Math.floor(q * 6) % 2 === 0) drawAura(s, ox, oy, w, h, .5, 'warn'); }
  if (live && s.state === 'dazed') dazeStars(s, Math.round(s.x), oy - 4);
  const pipY = oy - 9 - (s.kind === 'elder' ? 1 : 0) - (live && s.state === 'dazed' ? 5 : 0);   // dazed: the bar lifts over the stars                                         // lifted clear of horns and leaves
  if (C && !s.boss && (s.state !== 'calm' || s.calmK < 1)) pipQ.push([s, Math.round(s.x), pipY, s.state === 'calm' ? 1 - s.calmK : 1]);   // drawn over the world (and the dream tint) in draw()
  if (s.alert > 0 && s.state === 'notice') {                                                 // "!" pops over its head when it notices you
    const ax = Math.round(s.x), ay = pipY - 9 - Math.round((.55 - s.alert) * 6);
    g.fillStyle = '#1a0f0a'; g.fillRect(ax - 1, ay - 1, 3, 7); g.fillStyle = '#fff3dc'; g.fillRect(ax, ay, 1, 3); g.fillRect(ax, ay + 4, 1, 1); }
}
// a heart dropped by a calmed spirit: bobbing, softly glowing, restores two hearts
function drawHeartPickup(o) { const b = o.z > 0 ? 0 : Math.round(Math.sin(anim * 3.4 + o.x) * 1.5), x = Math.round(o.x), y = Math.round(o.y - o.z) - 6 + b;
  g.fillStyle = 'rgba(4,8,10,.35)'; g.fillRect(x - 2, Math.round(o.y), 5, 1);
  stepGlow(x, y, 6, 5, '255,120,110', .3 + (Math.sin(anim * 4) > 0 ? .08 : 0));
  HEART.forEach((r, j) => { for (let k = 0; k < 7; k++) { const ch = r[k]; if (ch === '.') continue;
    g.fillStyle = ch === 'o' ? '#1a0f0a' : ch === 'H' ? '#ffe8dc' : '#e0483e'; g.fillRect(x - 3 + k, y - 3 + j, 1, 1); } });
  if (Math.sin(anim * 2 + o.x) > .7) { g.fillStyle = '#ffffff'; g.fillRect(x + 4, y - 4, 1, 1); } }
function drawShot(o) { const x = Math.round(o.x), y = Math.round(o.y - o.z);
  g.fillStyle = 'rgba(4,8,10,.3)'; g.fillRect(x - 2, Math.round(o.y), 5, 1);
  stepGlow(x, y, 5, 4, o.col.join(','), .4);
  g.fillStyle = `rgb(${o.col.join(',')})`; g.fillRect(x - 1, y - 1, 3, 3); g.fillStyle = '#ffffff'; g.fillRect(x, y, 1, 1); }
function drawOrb(o) { if (o.taken) return; if (o.kind === 'heart') return drawHeartPickup(o); const b = o.z > 0 ? 0 : Math.round(Math.sin(anim * 3 + o.x) * 1.5), x = Math.round(o.x), y = Math.round(o.y - o.z) - 5 + b;
  g.fillStyle = 'rgba(4,8,10,.35)'; g.fillRect(x - 2, Math.round(o.y), 5, 1);
  stepGlow(x, y, 6, 5, o.col.join(','), .32 + (Math.sin(anim * 4) > 0 ? .08 : 0));
  g.fillStyle = '#1a2a30'; g.fillRect(x - 2, y - 1, 5, 3); g.fillRect(x - 1, y - 2, 3, 5);
  g.fillStyle = `rgb(${o.col.join(',')})`; g.fillRect(x - 1, y - 1, 3, 3); g.fillStyle = '#ffffff'; g.fillRect(x - 1, y - 1, 1, 1);
  if (Math.sin(anim * 2 + o.x) > .7) { g.fillStyle = '#ffffff'; g.fillRect(x + 3, y - 4, 1, 1); } }
const HEART = ['.oo.oo.', 'oRHoRRo', 'oHRRRRo', 'oRRRRRo', '.oRRRo.', '..oRo..', '...o...'];
// a proper 3x5 pixel font: round 0 / 6 / 8 / 9, open 2 / 3 / 5, so a zero never reads as a hollow box
const DIGITS = {0: ['.xxx.', 'xx.xx', 'xx.xx', 'xx.xx', '.xxx.'], 1: ['.x.', 'xx.', '.x.', '.x.', 'xxx'], 2: ['xx.', '..x', '.x.', 'x..', 'xxx'], 3: ['xx.', '..x', '.x.', '..x', 'xx.'],
  4: ['x.x', 'x.x', 'xxx', '..x', '..x'], 5: ['xxx', 'x..', 'xx.', '..x', 'xx.'], 6: ['.xx', 'x..', 'xx.', 'x.x', '.x.'], 7: ['xxx', '..x', '.x.', '.x.', '.x.'], 8: ['.x.', 'x.x', '.x.', 'x.x', '.x.'], 9: ['.x.', 'x.x', '.xx', '..x', 'xx.']};
function startDodge(ix0, iy0) {
  if (hero.dodge || mode !== 'play' || hero.down || (hero.dodgeCd || 0) > 0 || hitstop > 0) return;
  if (hero.punch || hero.charge != null) { hero.punch = 0; hero.charge = null; hero.charged = false; hero.hitDone = false; hero.combo = 0; hero.comboT = 0; }   // v0.9: a dodge cancels any attack
  hero.atk = null; hero.chg = null;
  let ix = ix0 != null ? ix0 : (keys.right ? 1 : 0) - (keys.left ? 1 : 0), iy = ix0 != null ? iy0 : (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
  if (!ix && !iy) [ix, iy] = DIRV[hero.dir]; else hero.dir = DIRS[ix + ',' + iy];
  const m = Math.hypot(ix, iy); hero.dodge = {t: 0, dur: .3, dx: ix / m, dy: iy / m}; hero.inv = Math.max(hero.inv || 0, .32); hero.trail = [];
  for (let i = 0; i < 6; i++) puff(hero.x - ix * 3 + (Math.random() - .5) * 6, hero.y, -ix * 24 + (Math.random() - .5) * 24, -iy * 12 - Math.random() * 6, 'rgba(206,190,150,A)', 0, 0, .45, Math.random() < .4 ? 2 : 1);
}
function dodgeStep(dt) {
  const D_ = hero.dodge; if (!D_) return false;
  D_.t += dt; const k = Math.min(1, D_.t / D_.dur), v = (200 * (1 - k) ** 1.4 + 26) * (hero.dodgeK || 1);
  const nx = hero.x + D_.dx * v * dt, ny = hero.y + D_.dy * v * dt;
  if (free(nx, ny)) { hero.x = nx; hero.y = ny; } else if (free(nx, hero.y)) hero.x = nx; else if (free(hero.x, ny)) hero.y = ny;
  hero.z = Math.sin(Math.PI * k) * 5; hero.trail.push([hero.x, hero.y - hero.z, .22]);
  if (k >= 1) { hero.dodge = null; hero.z = 0; hero.dodgeCd = .2; hero.dashOk = DASH_WIN;
    for (let i = 0; i < 5; i++) puff(hero.x + (Math.random() - .5) * 8, hero.y, (Math.random() - .5) * 40, Math.random() * 4, 'rgba(206,190,150,A)', 0, 0, .4, 1); }
  return true;
}
function stepGlow(x, y, rx, ry, rgb, al) {
  if (al <= 0) return; g.globalCompositeOperation = 'lighter';
  for (const [k, a2] of [[1, al * .55], [.62, al]]) { const RX = rx * k, RY = Math.max(1, Math.round(ry * k)); g.fillStyle = `rgba(${rgb},${a2.toFixed(3)})`;
    for (let j = -RY; j <= RY; j++) { const hw = Math.round(RX * Math.sqrt(Math.max(0, 1 - (j / (RY + .5)) ** 2))); if (hw > 0) g.fillRect(Math.round(x) - hw, Math.round(y) + j, hw * 2 + 1, 1); } }
  g.globalCompositeOperation = 'source-over';
}

// ===== v0.3.1 · the crew: his kits (8 Dec 2026). Every kit = Space tap combo, hold Space charged move, Shift dodge, Q Altered state.
//   Breaker: door jab, door jab, door shove (knockback + daze); hold = lift the car door overhead and slam: a ring-wide quake that
//            cracks every guard it catches. Altered state: Beast mode (no flinch, every hit lands as if open, shoves throw far).
//   Ranger:  arrows as fast as you tap; hold = draw and loose 3 in a wide fan (each cracks a guard). Altered state: Target mode
//            (tunnel vision: every arrow curves onto a spirit and never misses; guards still count).
// Friends you're not playing fight on their own, weaker and slower (you carry the fight).
const CREW = {
  boy: {name: 'The boy', hearts: 8, state: 'Dream slip'},
  breaker: {name: 'Breaker', hearts: 10, spd: 38, run: 60, dodgeK: .82, state: 'Beast mode', col: '255,120,96'},
  ranger: {name: 'The Ranger', hearts: 7, spd: 46, run: 74, dodgeK: 1, state: 'Target mode', col: '255,206,120'},
};
const B_MOVES = {jab1: {dur: .42, live: [.3, .55], reach: 15, kind: 'light', step: 3}, jab2: {dur: .42, live: [.3, .55], reach: 15, kind: 'light', step: 3},
  shove: {dur: .62, live: [.34, .6], reach: 18, kind: 'fin', step: 9}, slam: {dur: .6, live: [.3, .4], kind: 'quake'}};
const B_COMBO = ['jab1', 'jab2', 'shove'], B_CHARGE = 1.0, R_CHARGE = .7;
const arrows = [];
function makeCrew(id, x, y) {
  const C = CREW[id];
  return {id, hearts: C.hearts, hmax: C.hearts, spd: C.spd, run: C.run, dodgeK: C.dodgeK, x, y, dir: 1, walk: 0, moving: false, z: 0, inv: 1, flash: 0, kx: 0, ky: 0,
    dodge: null, dodgeCd: 0, down: 0, trail: [], atk: null, chg: null, charged: false, combo: 0, comboT: 0, held: 0, buf: 0, cd: 0, shotAnim: 0, broke: false,
    alt: {on: false, meter: 1, lock: false, idle: 0}, ain: {punch: false, tap: false, was: false}, ai: {t: 0, cd: 0, cd2: 2, hold: 0, mv: false, wd: 1, wt: 0}};
}
const isLead = u => u === units[lead];
const living = () => spirits.filter(s => s.state !== 'calm' && s.state !== 'rise');
function nearestSpirit(x, y, maxD = 1e9, pred) { let b = null, bd = maxD; for (const s of living()) { if (pred && !pred(s)) continue; const d = hyp(s.x - x, (s.y - y) * 1.2); if (d < bd) { bd = d; b = s; } } return b; }
// which friend a spirit goes for: the nearest one standing, leaning toward the one you're playing; it sticks with its pick
function targetFor(s) {
  const up = units.filter(u => !u.down); if (!up.length) return BOY;
  const score = u => hyp(u.x - s.x, u.y - s.y) * (isLead(u) ? .8 : 1);
  let best = up.reduce((a, b) => score(b) < score(a) ? b : a);
  if (s.tgt && !s.tgt.down && units.includes(s.tgt) && score(s.tgt) < score(best) * 1.4) best = s.tgt;
  return s.tgt = best;
}
function downed(u) {
  ring(u.x, u.y - 8, 20, '180,160,220', 1);
  if (units.every(q => q.down)) { mode = 'ending'; later(1.4, gameOver); return; }
  if (isLead(u)) later(.5, () => { if (units[lead].down) swapTo(1); });
}
function swapTo(step, idx) {
  if (mode !== 'play' || units.length < 2) return;
  let i = idx != null ? idx : lead;
  if (idx == null) for (let n = 0; n < units.length; n++) { i = (i + step + units.length) % units.length; if (!units[i].down) break; }
  if (!units[i] || units[i].down || i === lead) return;
  const was = units[lead]; if (was.alt) was.alt.on = false; PIN.punch = false; PIN.tap = false; PIN.was = false; was.ain.was = true;
  lead = i; const p = units[lead]; CAM.glide = .3; p.ain.punch = false;
  for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28; fx.push({k: 'star', x: p.x + Math.cos(a) * 10, y: p.y - 14 + Math.sin(a) * 8, vx: Math.cos(a) * 14, vy: Math.sin(a) * 9 - 6, t: 0, max: .4, col: '214,196,255'}); }
}
// the attack button, read the same way for the player and for a friend on their own
function readBtn(u, dt) { const I = isLead(u) ? PIN : u.ain, press = I.tap || (I.punch && !I.was); I.was = !!I.punch; I.tap = false;
  if (press) u.held = 0; else if (I.punch) u.held += dt; return [press, !!I.punch]; }
// ---- a hit from a friend lands on a spirit: the spirit wood's rules (OPEN calms, GUARDED bounces or mends, a heavy cracks a guard) ----
function strike(u, s, kind) {
  if (s.state === 'calm' || s.state === 'rise') return false;
  const [E, C] = calmCfg(s), prev = hero; hero = u;
  const beast = u.id === 'breaker' && u.alt.on, heavy = kind === 'quake' || kind === 'big', melee = kind !== 'arrow' && kind !== 'big';
  const open = s.openK > .4 || s.state === 'dazed' || slipOpen() || beast, cy_ = s.y - s.z - 6;
  const ex = s.x - u.x, ey = s.y - u.y, d = hyp(ex, ey) || 1;
  const push = pw => { pw *= s.boss ? .15 : s.elite ? .6 : 1; if (beast) pw *= kind === 'fin' ? 2.6 : 1.6; s.vx = ex / d * pw; s.vy = ey / d * pw * .7; };
  stats.hits++;
  if (!open && !heavy) {
    if (guardRule(s) === 'refill') { const was = s.steps; s.steps = Math.min(s.start, s.steps + E.refillUnits); s.lastRage = s.steps - was; s.rflash = .32; stats.refills++; push(30);
      fx.push({k: 'ring', x: s.x, y: cy_, r0: 3, r1: 18, t: 0, max: .3, col: '255,60,90', w: 1}); }
    else { hitstop = Math.max(hitstop, .04); clinkFx(s, s.x - ex / d * 5, cy_); sfx.clink(); stats.deflects++; }
    if (melee) { u.kx = -ex / d * 80; u.ky = -ey / d * 60; u.combo = 0; u.comboT = 0; u.buf = 0; u.broke = true; }
    hero = prev; return true; }
  if (heavy && !open) { breakFx(s, cy_); stats.breaks++; s.flash = .1; push(kind === 'quake' ? 150 : 90); daze(s, E.breakDaze); hitstop = Math.max(hitstop, .06); hero = prev; return true; }
  const n = isLead(u) ? (kind === 'light' || kind === 'arrow' ? 1 : 2) : 1;                 // friends on their own only ever chip
  s.steps = Math.max(0, s.steps - n); s.soft = .7; s.lastDrop = n; chime(s.x, cy_, s.K.glow, n > 1 ? 9 : 6); stats.calmHits++; gainAlt(u);
  sparks(s, s.x - ex / d * 4, cy_, heavy || kind === 'fin' ? 12 : 6); hitstop = Math.max(hitstop, heavy ? .07 : .035);
  if (heavy || kind === 'fin') shakeT = Math.max(shakeT, isLead(u) ? (heavy ? .2 : .12) : .04);
  push(kind === 'quake' ? 160 : kind === 'fin' ? 80 : kind === 'big' ? 60 : 22);
  if ((heavy || kind === 'fin') && s.steps > 0) { if (kind === 'fin') { s.shake_ = true; } daze(s, kind === 'fin' ? .8 : E.heavyDaze); }
  if (s.steps <= 0) calmIt(s);
  else if (!heavy && kind !== 'fin' && s.state !== 'dazed') { s.state = 'hurt'; s.t = .4; s.backAfter = .35; }
  hero = prev; return true;
}
function calmIt(s) { s.state = 'calm'; s.calmT = .7; shakeT = Math.max(shakeT, .12); stats.calmed++; toks.delete(s);
  for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2; puff(s.x, s.y - s.z - 5, Math.cos(a) * 70, Math.sin(a) * 40, i % 2 ? 'rgba(255,236,200,A)' : 'rgba(255,190,210,A)', 0, 0, .9, 1); } }
function gainAlt(u) { if (u.alt && !u.alt.on) u.alt.meter = Math.min(1, u.alt.meter + .08); }
// ---- Altered states for the crew (the boy's is Act 1's Dream slip) --------------------------------------------------------
function altStep(u, rdt) {
  const A_ = u.alt, want = isLead(u) && keys.slip && !u.down && mode === 'play';
  if (!keys.slip || !isLead(u)) A_.lock = false;
  if (A_.on && (!want || A_.meter <= 0)) { A_.on = false; A_.idle = 0; if (A_.meter <= 0) A_.lock = true; ring(u.x, u.y - 14, 18, CREW[u.id].col, 1); }
  else if (!A_.on && want && !A_.lock && A_.meter >= .2) { A_.on = true; ring(u.x, u.y - 14, 24, CREW[u.id].col, 2); shakeT = Math.max(shakeT, u.id === 'breaker' ? .2 : 0); }
  if (A_.on) A_.meter = Math.max(0, A_.meter - .3 * rdt); else if ((A_.idle += rdt) > .6) A_.meter = Math.min(1, A_.meter + .03 * rdt);
  if (A_.on && u.id === 'breaker' && Math.random() < rdt * 14) puff(u.x + rnd(-7, 7), u.y - 30 + rnd(0, 8), rnd(-8, 8), -14, 'rgba(255,150,120,A)', 0, 0, .5, 1);
}
// ---- the Breaker ------------------------------------------------------------------------------------------------------------
function breakerStep(u, dt) {
  const [press, down_] = readBtn(u, dt);
  u.comboT = Math.max(0, u.comboT - dt); u.buf = Math.max(0, u.buf - dt);
  if (press) u.buf = .3;
  if (u.down || u.dodge) { u.chg = null; return; }
  if (u.chg != null) {                                                                     // the door goes up over his head
    u.chg += dt; if (u.chg >= B_CHARGE && !u.charged) { u.charged = true; ring(u.x, u.y - 44, 8, '255,236,190', 1); }
    if (!down_) { const go = u.charged; u.chg = null; u.charged = false; if (go) startB(u, 'slam'); }
    return; }
  if (u.atk) {
    const M = B_MOVES[u.atk.m], before = u.atk.t; u.atk.t += dt / M.dur; const t = u.atk.t;
    if (M.step && t < .5) { const [dx, dy] = DIRV[u.dir], k = Math.min(.5, t) - Math.min(.5, before); moveBy2(u, dx * M.step * k * 2, dy * M.step * k * 1.6); }
    if (!u.atk.hit && t >= M.live[0] && t <= M.live[1]) {
      if (u.atk.m === 'slam') { u.atk.hit = true; quake(u); }
      else { const [dx, dy] = DIRV[u.dir], px = u.x + dx * 12, py = u.y + dy * 9;
        const hits = living().filter(s => hyp(s.x - px, (s.y - py) * 1.15) < s.K.r + M.reach - 4).sort((a, b) => hyp(a.x - px, a.y - py) - hyp(b.x - px, b.y - py));
        if (hits.length) { u.atk.hit = true; for (const s of u.atk.m === 'shove' ? hits : hits.slice(0, 1)) strike(u, s, M.kind); } } }
    if (t >= 1) { const m = u.atk.m; u.atk = null;
      if (m === 'jab1' || m === 'jab2') { if (u.broke) { u.combo = 0; } else { u.combo = B_COMBO.indexOf(m) + 1; u.comboT = .45; } } else { u.combo = 0; u.comboT = 0; }
      if (down_ && u.held > .15 && !u.broke) { u.chg = 0; u.charged = false; return; }
      if (u.buf > 0 && u.combo) startB(u, B_COMBO[u.combo]); }
    return; }
  if (u.buf > 0) { const i = u.comboT > 0 ? u.combo : 0; u.comboT = 0; startB(u, B_COMBO[i]); }
  else if (down_ && u.held > .22) { u.chg = 0; u.charged = false; }
}
function startB(u, m) { u.atk = {m, t: 0, hit: false}; u.buf = 0; u.broke = false;
  const s = nearestSpirit(u.x, u.y, m === 'slam' ? 0 : 40); if (s) u.dir = dirOf(s.x - u.x, (s.y - u.y) * 1.2); }
function quake(u) {                                                                         // the slam: a ring-wide shockwave through the floor
  const R = 58; shakeT = Math.max(shakeT, isLead(u) ? .35 : .12); hitstop = Math.max(hitstop, .08);
  fx.push({k: 'ring', x: u.x, y: u.y, r0: 4, r1: R, t: 0, max: .45, col: '255,226,180', w: 2, sq: .62, gnd: true}, {k: 'ring', x: u.x, y: u.y, r0: 2, r1: R * .6, t: -.06, max: .4, col: '255,170,110', w: 1, sq: .62, gnd: true});
  for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283; puff(u.x + Math.cos(a) * 10, u.y + Math.sin(a) * 6, Math.cos(a) * 110, Math.sin(a) * 60, i % 2 ? 'rgba(206,190,150,A)' : 'rgba(150,140,130,A)', 0, 10 + Math.random() * 20, .6, Math.random() < .4 ? 2 : 1); }
  for (const s of living()) if (hyp(s.x - u.x, (s.y - u.y) * 1.35) < R + s.K.r) strike(u, s, 'quake');
}
// ---- the Ranger -------------------------------------------------------------------------------------------------------------
function rangerStep(u, dt) {
  const [press, down_] = readBtn(u, dt);
  u.cd = Math.max(0, u.cd - dt); u.shotAnim = Math.max(0, u.shotAnim - dt);
  if (u.down || u.dodge) { u.chg = null; return; }
  if (u.chg != null) { u.chg += dt; if (u.chg >= R_CHARGE && !u.charged) { u.charged = true; ring(u.x + DIRV[u.dir][0] * 8, u.y - 16, 6, '255,236,190', 1); }
    if (!down_) { const go = u.charged; u.chg = null; u.charged = false; if (go) loose(u, 3); } return; }
  if (press && u.cd <= 0) { loose(u, 1); u.cd = isLead(u) ? .16 : .9; }
  else if (down_ && u.held > .2) { u.chg = 0; u.charged = false; }
}
function loose(u, n) {
  const home = u.alt.on, t0 = home ? nearestSpirit(u.x, u.y, 260) : null;
  let a0;
  if (t0) a0 = Math.atan2(t0.y - t0.z - 6 - (u.y - 14), t0.x - u.x);
  else { const [dx, dy] = DIRV[u.dir]; a0 = Math.atan2(dy, dx); const s = nearestSpirit(u.x, u.y, 200, q => { let da = Math.abs(Math.atan2(q.y - u.y, q.x - u.x) - a0); if (da > Math.PI) da = 2 * Math.PI - da; return da < .5; });
    if (s) a0 = Math.atan2(s.y - s.z - 6 - (u.y - 14), s.x - u.x); }
  if (t0 || n > 1) u.dir = dirOf(Math.cos(a0), Math.sin(a0));
  const targets = home ? living().sort((a, b) => hyp(a.x - u.x, a.y - u.y) - hyp(b.x - u.x, b.y - u.y)) : [];
  for (let i = 0; i < n; i++) { const a = a0 + (n > 1 ? (i - (n - 1) / 2) * .36 : 0);
    arrows.push({x: u.x + Math.cos(a) * 8, y: u.y - 14 + Math.sin(a) * 6, vx: Math.cos(a) * 270, vy: Math.sin(a) * 270, life: 1.2, from: u, kind: n > 1 ? 'big' : 'arrow', home: home ? (targets[i] || targets[0]) : null}); }
  u.shotAnim = .2; if (n > 1) shakeT = Math.max(shakeT, isLead(u) ? .08 : 0);
}
function arrowStep(dt) {
  for (let i = arrows.length - 1; i >= 0; i--) { const o = arrows[i]; o.life -= dt;
    if (o.home && o.home.state !== 'calm' && spirits.includes(o.home)) {                     // Target mode: it curves onto its spirit, every time
      const tx = o.home.x - o.x, ty = o.home.y - o.home.z - 6 - o.y, d = hyp(tx, ty) || 1, sp = hyp(o.vx, o.vy);
      o.vx += (tx / d * sp - o.vx) * Math.min(1, dt * 14); o.vy += (ty / d * sp - o.vy) * Math.min(1, dt * 14); o.life = Math.max(o.life, .3); }
    o.x += o.vx * dt; o.y += o.vy * dt;
    let hit = null; for (const s of living()) if (hyp(s.x - o.x, s.y - s.z - 6 - o.y) < s.K.r + 3) { hit = s; break; }
    if (hit) { strike(o.from, hit, o.kind); arrows.splice(i, 1); continue; }
    if (o.life <= 0 || (!o.home && !walkable(o.x, o.y + 12) && o.life < 1.1)) { for (let k = 0; k < 3; k++) puff(o.x, o.y, rnd(-20, 20), rnd(-14, 6), 'rgba(206,190,150,A)', 0, 0, .3, 1); arrows.splice(i, 1); } }
}
// ---- moving any body: Act 1's walk, knockback and dodge, for whoever `u` is ------------------------------------------------------
function moveBy2(u, dx, dy) { const nx = u.x + dx, ny = u.y + dy; if (free(nx, ny)) { u.x = nx; u.y = ny; } else if (free(nx, u.y)) u.x = nx; else if (free(u.x, ny)) u.y = ny; }
function bodyStep(u, dt, ix, iy, run) {
  hero = u;
  u.inv = Math.max(0, u.inv - dt); u.flash = Math.max(0, u.flash - dt); u.dodgeCd = Math.max(0, u.dodgeCd - dt);
  if (u.down) { u.moving = false; u.kx *= .8; u.ky *= .8; return; }
  const knocked = Math.abs(u.kx) + Math.abs(u.ky) > 18;
  if (knocked) moveBy2(u, u.kx * dt, u.ky * dt);
  u.kx *= Math.pow(.004, dt); u.ky *= Math.pow(.004, dt);
  const busy = u === BOY ? (u.punch || u.charge != null) : (u.atk || u.chg != null);
  if (mode !== 'play' || busy || knocked) ix = iy = 0;
  if (dodgeStep(dt)) ix = iy = 0;
  u.moving = !!(ix || iy);
  if (u.moving) { u.dir = DIRS[ix + ',' + iy];
    const k = (ix && iy) ? .7071 : 1, base = u === BOY ? 44 : u.spd * (u.alt && u.alt.on && u.id === 'breaker' ? 1.12 : 1), fast = u === BOY ? 72 : u.run, sp = (run ? fast : base) * dt;
    moveBy2(u, ix * k * sp, iy * k * sp); u.walk += dt * (run ? 12 : 8); } else u.walk = 0;
}
// ---- a friend on their own: close in (or keep range), strike when it's open, dodge a strike now and then ---------------------
function allyAI(u, dt) {
  const A = u.ai, I = u.ain; A.cd -= dt; A.cd2 -= dt; A.t -= dt;
  if (A.hold > 0) { A.hold -= dt; I.punch = A.hold > 0; } else I.punch = false;
  const t = nearestSpirit(u.x, u.y, 1e9);
  let gx, gy, want;
  const L = units[lead];
  if (!t) { const i = units.indexOf(u), a = i * 2.2 + 1; gx = L.x + Math.cos(a) * 22; gy = L.y + 8 + Math.sin(a) * 10; want = 8; }
  else { const d = hyp(t.x - u.x, (t.y - u.y) * 1.2), open = openLook(t) > .5;
    if (u.id === 'ranger') {
      if (A.rs !== 'flee' && d < 50) A.rs = 'flee'; else if (A.rs === 'flee' && d > 78) A.rs = 'hold';
      if (A.rs !== 'close' && d > 130) A.rs = 'close'; else if (A.rs === 'close' && d < 100) A.rs = 'hold';
      if (A.rs === 'flee') { gx = u.x - (t.x - u.x); gy = u.y - (t.y - u.y); want = 0; } else if (A.rs === 'close') { gx = t.x; gy = t.y; want = 90; } else { gx = u.x; gy = u.y; want = 999; }
      if (A.cd <= 0 && d < 150 && open) { u.dir = dirOf(t.x - u.x, (t.y - u.y) * 1.2); I.tap = true; A.cd = rnd(.9, 1.3); }
    } else {
      const a = units.indexOf(u) * 1.9 + .6; gx = t.x + Math.cos(a) * 12; gy = t.y + Math.sin(a) * 8; want = 4;
      const nearN = living().filter(s => hyp(s.x - u.x, (s.y - u.y) * 1.3) < 46).length;
      if (u.id === 'breaker' && A.cd2 <= 0 && nearN >= 3) { A.hold = B_CHARGE + .2; A.cd2 = rnd(7, 10); }
      else if (A.cd <= 0 && d < 22 && (open || (u === BOY && A.cd2 <= 0))) {
        if (open) { I.tap = true; A.cd = u === BOY ? rnd(.5, .8) : rnd(1.0, 1.4); } else { A.hold = .6; A.cd2 = rnd(4, 6); A.cd = 1; } } }
    // a spirit winding up close by: sometimes he hops out of the way
    const w = living().find(s => s.state === 'windup' && hyp(s.x - u.x, s.y - u.y) < 40 && s.tgt === u);
    if (w && !w.dodgeSeen) { w.dodgeSeen = true; if (Math.random() < .35 && !u.dodge) { hero = u; const ex = u.x - w.x, ey = u.y - w.y, n = hyp(ex, ey) || 1; startDodge(Math.round(-ey / n), Math.round(ex / n)); } } }
  gx = clamp(gx, ROOM.x0 + 8, ROOM.x1 - 8); gy = clamp(gy, ROOM.y0 + 8, ROOM.y1 - 8);
  const dist = hyp(gx - u.x, gy - u.y);
  if (want === 999) A.mv = false; else if (!A.mv && dist > want + 10) A.mv = true; else if (A.mv && dist < want + 3) A.mv = false;   // dead zone: no stop-start twitching
  let ix = 0, iy = 0;
  if (A.mv) { const [sx, sy] = steer(u, gx, gy), d8 = dirOf(sx, sy);
    if (d8 !== A.wd) { A.wt += dt; if (A.wt > .16 || !u.moving) { A.wd = d8; A.wt = 0; } } else A.wt = 0;   // heading only turns once the new one has held
    [ix, iy] = DIRV[A.wd]; }
  return [ix, iy];
}
// ---- drawing the crew ------------------------------------------------------------------------------------------------------------
const crewC = document.createElement('canvas'); crewC.width = 40; crewC.height = 52; const crewG = crewC.getContext('2d');
function whiteSheet(im) { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); return c; }
function drawCrew(u) {
  const x = Math.round(u.x), y = Math.round(u.y - (u.z || 0)), W_ = u.id === 'ranger' ? 28 : 40, H_ = u.id === 'ranger' ? 34 : 52, ox = u.id === 'ranger' ? 14 : 20, oy = u.id === 'ranger' ? 33 : 50;
  pixDisc(x, Math.round(u.y) + 1, u.id === 'breaker' ? 9 : 6, 2, 'rgba(4,6,10,.45)');
  const sheet = u.id === 'ranger' ? IMG.ranger : IMG.breaker_body, wsheet = u.id === 'ranger' ? IMG.rangerW : IMG.breakerW;
  if (u.down) { g.save(); g.globalAlpha = .7; g.translate(x, y - 3); g.rotate(-Math.PI / 2); g.drawImage(sheet, 0, 0, W_, H_, -oy + 2, -ox, W_, H_); g.restore(); g.globalAlpha = 1; return; }
  for (const tr of u.trail) { tr[2] -= 1 / 60; if (tr[2] > 0) { g.globalAlpha = tr[2] * .8; g.drawImage(wsheet, 0, u.dir * H_, W_, H_, Math.round(tr[0]) - ox, Math.round(tr[1]) - oy, W_, H_); } } g.globalAlpha = 1; u.trail = u.trail.filter(tr => tr[2] > 0);
  if (u.inv > 0 && !u.dodge && u.flash <= 0 && Math.floor(anim * 14) % 2 === 0) g.globalAlpha = .45;
  const fl = u.flash > 0;
  if (u.id === 'ranger') {
    const col = u.chg != null || u.shotAnim > 0 ? 6 : u.dodge ? 3 : u.moving ? 2 + (Math.floor(u.walk) % 4) : Math.floor(anim * 1.2) % 2;
    if (u.chg != null) { const [dx] = DIRV[u.dir], k = Math.min(1, u.chg / R_CHARGE); stepGlow(x + (dx || 1) * 8, y - 16, 3, 3, u.charged ? '255,214,140' : '255,180,110', .3 + .4 * k); }
    g.drawImage(fl ? wsheet : sheet, col * W_, u.dir * H_, W_, H_, x - ox, y - oy, W_, H_);
    if (u.alt.on) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = .25 + .1 * Math.sin(anim * 12); g.drawImage(wsheet, col * W_, u.dir * H_, W_, H_, x - ox, y - oy, W_, H_); g.globalCompositeOperation = 'source-over'; }
    g.globalAlpha = 1; return; }
  // the Breaker: body + the car door, posed for each move
  const [dx, dy] = DIRV[u.dir], D = META.door[u.dir], dimg = IMG['door_' + D.img], dW = IMG['door_' + D.img + 'W'];
  let fx_ = 0, fy_ = 0, bx = 0, by = 0, raised = false;
  if (u.chg != null) { const k = Math.min(1, u.chg / .25); fy_ = -30 * k; raised = k > .4; if (u.charged) fx_ = Math.floor(anim * 30) % 2; }
  else if (u.atk) { const t = u.atk.t, m = u.atk.m;
    if (m === 'slam') { if (t < .3) { const k = t / .3; fy_ = -30 + 34 * k * k + dy * 6 * k; fx_ = dx * 8 * k; raised = fy_ < -10; by = k > .7 ? 1 : 0; } else { fy_ = 4 + dy * 6; fx_ = dx * 8; by = t < .6 ? 1 : 0; } }
    else { const L0 = B_MOVES[m].live[0], k = t < L0 ? -.35 * (t / L0) : t < .62 ? 1 : 1 - (t - .62) / .38, dist = m === 'shove' ? 9 : 7;
      fx_ = Math.round(dx * dist * k); fy_ = Math.round(dy * dist * .7 * k); if (m === 'shove' && k > 0) { bx = dx * 2; by = dy; } } }
  const col = u.moving ? Math.floor(u.walk) % 4 : 0, bxp = x - ox + bx, byp = y - oy + by - (u.dodge ? 2 : 0), dxp = x - ox + D.x + Math.round(fx_), dyp = y - oy + D.y + Math.round(fy_);
  const under = D.under && !raised;
  if (u.alt.on) {                                                                            // Beast mode: a hot red rim round his body, pulsing
    crewG.clearRect(0, 0, 40, 52); crewG.drawImage(wsheet, col * W_, u.dir * H_, W_, H_, 0, 0, W_, H_); crewG.globalCompositeOperation = 'source-in';
    crewG.fillStyle = Math.floor(anim * 8) % 2 ? 'rgb(255,70,50)' : 'rgb(255,140,90)'; crewG.fillRect(0, 0, 40, 52); crewG.globalCompositeOperation = 'source-over';
    for (const [a, c] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) g.drawImage(crewC, bxp + a, byp + c); }
  if (under) g.drawImage(fl ? dW : dimg, dxp, dyp);
  g.drawImage(fl ? wsheet : sheet, col * W_, u.dir * H_, W_, H_, bxp, byp, W_, H_);
  if (!under) g.drawImage(fl ? dW : dimg, dxp, dyp);

  if (u.atk && u.atk.m !== 'slam' && u.atk.t > B_MOVES[u.atk.m].live[0] && u.atk.t < .6) {      // a short speed tick off the door's leading edge
    g.fillStyle = 'rgba(255,240,206,.8)'; const ex = dxp + dimg.width / 2 + dx * 9, ey = dyp + dimg.height / 2 + dy * 7;
    for (const s of [-1, 1]) g.fillRect(Math.round(ex - dy * s * 4), Math.round(ey + dx * s * 4), 2, 1); }
  g.globalAlpha = 1;
}
function drawArrow(o) { const n = hyp(o.vx, o.vy) || 1, ux = o.vx / n, uy = o.vy / n;
  g.fillStyle = '#3a2a1a'; for (let q = 1; q < 7; q++) g.fillRect(Math.round(o.x - ux * q), Math.round(o.y - uy * q), 1, 1);
  g.fillStyle = '#e8e0cc'; g.fillRect(Math.round(o.x), Math.round(o.y), 1, 1); g.fillStyle = o.home ? '#ffce78' : '#c8b49a'; g.fillRect(Math.round(o.x - ux * 6), Math.round(o.y - uy * 6) - 1, 1, 1); }

// ===== the horde =========================================================================================================
function scale2x(G) { const h = G.length, w = G[0].length, at = (x, y) => (x < 0 || y < 0 || x >= w || y >= h) ? '.' : G[y][x], out = [];
  for (let y = 0; y < h; y++) { let r0 = '', r1 = ''; for (let x = 0; x < w; x++) { const P = at(x, y), A = at(x, y - 1), B = at(x + 1, y), C = at(x - 1, y), D = at(x, y + 1);
    r0 += (C === A && C !== D && A !== B) ? A : P; r0 += (A === B && A !== C && B !== D) ? B : P; r1 += (D === C && D !== B && C !== A) ? C : P; r1 += (B === D && B !== A && D !== C) ? D : P; }
    out.push(r0, r1); } return out; }
// the big one: the Elder grown twice over (Scale2x keeps its pixel edges), slower, a 7-orb fan and a lunge, calls up little ones
SPIRIT_KINDS.boss = {name: 'The great Elder', hp: 9, r: 15, speed: 13, notice: 999, range: 120, keep: 60, wind: .9, recover: 1.2, cool: 1.6, attack: 'fan', lunge: 130, float: 12,
  grid: scale2x(SPIRIT_KINDS.elder.grid), col: {W: '#f6f0ff', L: '#cfc0fa', M: '#8c78e0', O: '#2a2060', e: '#1a1440', m: '#4a3a90', a: '#f4e4ff'}, glow: [205, 180, 255]};
const BASE_PIPS = {pip: 3, moss: 4, elder: 5};
const GATES = [[400, 92, 'door'], [400, 516, 'stairs'], [44, 301, 'west'], [756, 301, 'east'], ['dais'], ['dais']];
function makeSpirit(kind, x, y, o = {}) {
  const K = SPIRIT_KINDS[kind], E = ENCOUNTERS.spiritWood, base = E.kinds[kind] || E.kinds.elder, lvl = Math.floor((wave - 1) / 3);
  let C = {steps: BASE_PIPS[kind] + lvl, open: base.open * Math.max(.6, 1 - wave * .025), guard: base.guard * (1 + Math.min(.7, wave * .035)), guardRule: 'bounce'};
  if (o.elite) C = {...C, steps: Math.ceil(C.steps * 1.6), guardRule: 'refill'};                         // elites: a guarded hit mends a pip
  if (o.boss) C = {steps: 14 + wave, open: 2.2, guard: 1.7, guardRule: 'refill'};
  const s = {kind, K, i: spawnN++, x, y, hx: x, hy: y, z: o.rise ? -6 : K.float, vx: 0, vy: 0, state: 'rise', t: .9, rise: !!o.rise, ra: 0, hp: K.hp, mood: .35, calmK: 0, flash: 0, face: 1,
    tx: x, ty: y, cd: 1, shot: 0, bob: Math.random() * 6, orbOut: false, alt: 0, sum: 0, enc: 'spiritWood', C, elite: !!o.elite, boss: !!o.boss};
  return calmInit(s);
}
function spawnOne(code) {
  const elite = code[0] === '*', boss = code[0] === '!', kind = code.replace(/^[*!]/, '');
  const gate = boss ? ['dais'] : GATES[Math.floor(Math.random() * GATES.length)];
  let x, y, rise = false;
  if (gate[0] === 'dais') { const a = rnd(0, 6.28), r = boss ? 0 : rnd(.2, .8); x = DAIS[0] + Math.cos(a) * 50 * r; y = DAIS[1] + Math.sin(a) * 28 * r; rise = true; }
  else { x = gate[0] + rnd(-12, 12); y = gate[1]; }
  if (units.some(u => hyp(x - u.x, y - u.y) < 50)) { x = DAIS[0] + (x > hero.x ? 60 : -60); y = DAIS[1]; rise = true; }   // never on top of him
  spirits.push(makeSpirit(boss ? 'boss' : kind, x, y, {elite, boss, rise}));
  if (boss) { shakeT = .4; ring(x, y - 8, 60, '205,180,255', 2); }
  else ring(x, y, 10, kind === 'pip' ? '150,255,210' : kind === 'moss' ? '190,255,160' : '175,195,255', 1);
}
function summon(b) { for (let i = 0; i < 2; i++) { if (spirits.filter(s => s.state !== 'calm').length >= 10) break;
  const a = rnd(0, 6.28), x = b.x + Math.cos(a) * 34, y = b.y + Math.sin(a) * 20; if (walkable(x, y)) spirits.push(makeSpirit('pip', x, y, {rise: true})); }
  ring(b.x, b.y - 20, 40, '205,180,255', 2); }
function ring(x, y, r, col, w = 1) { fx.push({k: 'ring', x, y, r0: 3, r1: r, t: 0, max: .4, col, w}); }
// a calmed spirit leaves a heart now and then (elites always, the great Elder three)
function dropFrom(s) { const n = s.boss ? 3 : s.elite ? 1 : Math.random() < .2 ? 1 : 0;
  for (let i = 0; i < n; i++) { let tx = s.x + rnd(-10, 10), ty = s.y + rnd(0, 6); if (!walkable(tx, ty)) { tx = s.x; ty = s.y; }
    orbs.push({x: s.x, y: s.y + 2, tx, ty, z: s.z, vz: 58, t: 0, taken: false, col: [255, 120, 110], kind: 'heart'}); } }
function nextWave(first) {
  wave++; waveT = 0;
  const n = Math.round((3 + wave * 1.4) * (1 + (units.length - 1) * .45)), q = [];
  for (let i = 0; i < n; i++) { let k = 'pip'; const r = Math.random();
    if (wave >= 2 && r < .35) k = 'moss';
    if (wave >= 3 && r > (wave >= 7 ? .75 : .85)) k = 'elder';
    q.push(k); }
  for (let i = 0; i < Math.floor(wave / 3); i++) q.splice(Math.floor(rnd(0, q.length)), 0, '*' + (wave >= 6 && i % 2 ? 'elder' : 'moss'));   // elites: gold-rimmed, they mend when guarded
  if (wave % 5 === 0) { q.length = Math.ceil(q.length * .4); q.unshift('!boss'); }
  spawnQ = q; spawnT = first ? 1.4 : 2.4;
  banner = {t: 2.4, text: 'WAVE ' + wave, sub: wave % 5 === 0 ? 'Something big stirs in the ring' : ''};
  if (!first) for (const u of units) if (!u.down) { u.hearts = Math.min(u.hmax, u.hearts + 2); if (isLead(u) && u.hearts < u.hmax) heartPulse = .6; }
}
function startRun() {
  Object.assign(BOY, {hearts: 8, hmax: 8, x: 400, y: 470, dir: 1, walk: 0, moving: false, punch: 0, z: 0, inv: 1, flash: 0, kx: 0, ky: 0, dodge: null, dodgeCd: 0, down: 0, trail: [],
    move: 'jab1', combo: 0, comboT: 0, atkBuf: 0, held: 0, charge: null, charged: false, dashOk: 0, dashQ: false, cp: 0, grace: null,
    ain: {punch: false, tap: false, was: false}, ai: {t: 0, cd: 0, cd2: 2, hold: 0, mv: false, wd: 1, wt: 0}});
  const SLOT = [[372, 466], [428, 466]];
  units = [BOY, ...picks.map((id, i) => makeCrew(id, SLOT[i][0], SLOT[i][1]))]; lead = 0; hero = BOY;
  spirits = []; shots.length = 0; orbs.length = 0; arrows.length = 0; fx.length = 0; parts.length = 0; timers = []; toks.clear(); tokCd = 0;
  slip.on = false; slip.meter = 1; slip.k = 0; slip.counterT = 0; slip.ghosts = []; hitstop = 0; PIN.punch = PIN.tap = PIN.was = false;
  for (const k in stats) stats[k] = 0;
  wave = 0; calmed = 0; spawnQ = []; CAM.snap = true; nextWave(true); mode = 'play'; showScreen(null); anim = 0;
}

// ---- input: Act 1's keys ----------------------------------------------------------------------------------------------------
const MAP = {ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right',
  Space: 'punch', KeyK: 'punch', KeyJ: 'punch', ShiftLeft: 'run', ShiftRight: 'run', KeyQ: 'slip', KeyC: 'slip', Escape: 'esc'};
addEventListener('keydown', e => { const k = MAP[e.code]; if (k) { e.preventDefault(); if (!keys[k]) pressed[k] = true; keys[k] = true; if (k === 'punch') { PIN.punch = true; if (!e.repeat) PIN.tap = true; } }
  if ((e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyL') && !e.repeat && mode === 'play') { hero = units[lead]; startDodge(); hero = BOY; e.preventDefault(); }
  if (mode === 'play') { if (e.code === 'Tab') { e.preventDefault(); swapTo(e.shiftKey ? -1 : 1); } const n = {Digit1: 0, Digit2: 1, Digit3: 2}[e.code]; if (n != null) swapTo(0, n); } });
addEventListener('keyup', e => { const k = MAP[e.code]; if (!k) return; e.preventDefault(); keys[k] = false; if (k === 'punch') PIN.punch = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; PIN.punch = false; });
let wheelAcc = 0, wheelCd = 0;
addEventListener('wheel', e => { if (mode !== 'play') return; e.preventDefault(); wheelAcc += e.deltaY; if (wheelCd <= 0 && Math.abs(wheelAcc) > 30) { swapTo(wheelAcc > 0 ? 1 : -1); wheelAcc = 0; wheelCd = .14; } }, {passive: false});

// ---- the loop (Act 1's update order: the dream sets the clocks, then moves, then the spirits) ----------------------------------
let last = performance.now();
function frame(now) {
  const rdt = Math.min(.05, (now - last) / 1000); last = now;
  if (mode === 'play' || mode === 'ending') update(rdt);
  if (mode !== 'pick') draw();
  for (const k in pressed) pressed[k] = false;
  requestAnimationFrame(frame);
}
function update(rdt) {
  if (pressed.esc && mode === 'play') { mode = 'paused'; showScreen('pause'); for (const k in keys) keys[k] = false; PIN.punch = false; return; }
  hero = BOY;
  const [ws, hs] = slipStep(rdt), wdt = rdt * ws, dt = rdt * hs;        // the dream slows the world (wdt) more than the boy (dt); a hitstop freezes both
  anim += wdt; fxStep(rdt); banner.t -= rdt; flashT = Math.max(0, flashT - rdt); wheelCd -= rdt;
  for (let i = timers.length - 1; i >= 0; i--) { timers[i].t -= rdt; if (timers[i].t <= 0) { const f = timers[i].f; timers.splice(i, 1); f(); } }
  const L = units[lead];
  for (const u of units) {
    const me = u === L, udt = u === BOY && me ? dt : wdt;
    let ix = 0, iy = 0, run = false;
    if (me && mode === 'play') { ix = (keys.right ? 1 : 0) - (keys.left ? 1 : 0); iy = (keys.down ? 1 : 0) - (keys.up ? 1 : 0); run = !!keys.run; }
    else if (!u.down && mode === 'play' && ws > 0) [ix, iy] = allyAI(u, udt);
    hero = u;
    if (u === BOY) { IN = me ? PIN : u.ain; attackStep(rdt, udt, ix, iy); graceStep(udt); IN = PIN; }
    else { if (u.id === 'breaker') breakerStep(u, udt); else rangerStep(u, udt); altStep(u, rdt); }
    bodyStep(u, udt, ix, iy, run);
  }
  hero = BOY;
  // friends never stand inside each other: a hard push-apart (the one you're playing gives way less)
  const up = units.filter(u => !u.down);
  for (let i = 0; i < up.length; i++) for (let j = i + 1; j < up.length; j++) { const a = up[i], b = up[j]; let ex = b.x - a.x, ey = (b.y - a.y) * .95, d = hyp(ex, ey);
    if (d >= 15) continue; if (d < .01) { ex = 1; ey = 0; d = 1; } const p = (16 - d) / 2, nx = ex / d, ny = ey / d / .95, la = isLead(a) ? .3 : 1, lb = isLead(b) ? .3 : 1;
    moveBy2(a, -nx * p * la, -ny * p * la); moveBy2(b, nx * p * lb, ny * p * lb); }
  spiritStep(wdt); hero = BOY;
  arrowStep(wdt);
  // the horde keeps its own space: spirits never stack, and never sit inside anyone (unless lunging through)
  const LS = spirits.filter(s => s.state !== 'calm' && s.state !== 'rise');
  for (let i = 0; i < LS.length; i++) for (let j = i + 1; j < LS.length; j++) { const a = LS[i], b = LS[j], r = (a.K.r + b.K.r) * .75 + 3; let ex = b.x - a.x, ey = (b.y - a.y) * 1.3, d = hyp(ex, ey);
    if (d >= r) continue; if (d < .01) { ex = 1; ey = 0; d = 1; } const p = (r - d) / 2; moveSpirit(a, -ex / d * p, -ey / d * p / 1.3); moveSpirit(b, ex / d * p, ey / d * p / 1.3); }
  for (const s of LS) if (!(s.state === 'attack' && s.atk === 'lunge')) for (const u of up) { const ex = s.x - u.x, ey = (s.y - u.y) * 1.3, d = hyp(ex, ey), r = s.K.r * .6 + (u.id === 'breaker' ? 8 : 6);
    if (d < r) { const n = d || 1; moveSpirit(s, (d ? ex / n : 1) * (r - d), (d ? ey / n : 0) * (r - d) / 1.3); } }
  spirits = spirits.filter(s => !(s.state === 'calm' && (s.fade || 0) > .5));
  for (let i = orbs.length - 1; i >= 0; i--) if (orbs[i].taken) orbs.splice(i, 1);
  partsStep(wdt);
  if (mode === 'play') {
    spawnT -= wdt;
    const alive = spirits.filter(s => s.state !== 'calm').length, cap = Math.min(9 + (units.length - 1) * 2, 4 + Math.floor(wave / 2) + (units.length - 1) * 2);
    if (spawnQ.length && spawnT <= 0 && alive < cap) { spawnOne(spawnQ.shift()); spawnT = rnd(.5, 1.1); }
    if (!spawnQ.length && !spirits.some(s => s.state !== 'calm')) { waveT += rdt; if (waveT > 1.6) nextWave(false); }
  }
  calmed = stats.calmed;
}
function partsStep(dt) {
  shakeT = Math.max(0, shakeT - dt); hudPulse = Math.max(0, hudPulse - dt);
  for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.life -= dt; if (p.life <= 0) { parts.splice(i, 1); continue; }
    p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .92; p.vy *= .92;
    if (p.vz || p.z) { p.vz -= 220 * dt; p.z = Math.max(0, p.z + p.vz * dt); if (p.z === 0) { p.vz = 0; p.vx *= .6; p.vy *= .6; } } }
}

// ---- drawing the boy: Act 1's three sheets (walk, punch, moves), a white flash on a hit ----------------------------------------
const hc = document.createElement('canvas'); hc.width = 16; hc.height = 28; const hcg = hc.getContext('2d');
const pc = document.createElement('canvas'); pc.width = PCF.w; pc.height = PCF.h; const pg = pc.getContext('2d');
const mc = document.createElement('canvas'); mc.width = MCF.w; mc.height = MCF.h; const mg = mc.getContext('2d');
let curSpr = null, pcLive = false;
const heroSpr = () => (hero.punch || hero.charge != null) && pcLive && curSpr ? curSpr : [hc, 8, 27];
function blitHero(x, y) { const [c, ox, oy] = heroSpr(); g.drawImage(c, Math.round(x) - ox, Math.round(y) - oy); }
function whiteOut(cx, w, h) { if (hero.flash > 0) { cx.globalCompositeOperation = 'source-atop'; cx.fillStyle = 'rgba(255,255,255,.9)'; cx.fillRect(0, 0, w, h); cx.globalCompositeOperation = 'source-over'; } }
function drawHero() {
  const hx = Math.round(hero.x), hy = Math.round(hero.y - (hero.z || 0));
  const col = hero.dodge ? 3 : hero.moving ? 2 + (Math.floor(hero.walk) % 4) : hero.punch ? 0 : Math.floor(anim * 1.6) % 2;
  hcg.clearRect(0, 0, 16, 28); hcg.drawImage(IMG.hero, col * 16, hero.dir * 28, 16, 28, 0, 0, 16, 28); whiteOut(hcg, 16, 28);
  const blink = hero.inv > 0 && !hero.dodge && hero.flash <= 0 && Math.floor(anim * 14) % 2 === 0;
  if (blink) g.globalAlpha = .45;
  if (!(hero.punch || hero.charge != null)) { pcLive = false; g.drawImage(hc, hx - 8, hy - 27); g.globalAlpha = 1; return; }
  const P = punchPose(), [dx, dy] = DIRV[hero.dir], mv = P.sh === 'm', CF = mv ? MCF : PCF, SH = mv ? IMG.moves : IMG.punch, cc = mv ? mc : pc, cg = mv ? mg : pg, fw = CF.w, fh = CF.h;
  if (hero.charge != null) chargeFx(P, true);
  cg.clearRect(0, 0, fw, fh); cg.drawImage(SH, P.f * fw, hero.dir * fh, fw, fh, 0, 0, fw, fh); whiteOut(cg, fw, fh);
  pcLive = true; curSpr = [cc, CF.ox, CF.oy];
  if (P.sh === 'p' && P.f === 5 && (hero.move === 'heavy' || (hero.move === 'jab1' && PSTYLE === 2))) heavyTrail(P, dx, dy, Math.max(0, 1 - Math.max(0, P.fk - .45) * 1.8));
  g.drawImage(cc, hx - CF.ox, hy - CF.oy);
  if (hero.charge != null) chargeFx(P, false);
  else if (hero.move === 'jab1') drawSwoosh(P, hx, hy, dx, dy); else moveSwoosh(P, hx, hy, dx, dy);
  g.globalAlpha = 1;
}
function drawHeroItem() {
  hero = BOY;
  pixDisc(Math.round(hero.x), Math.round(hero.y) + 1, hero.z > 1 ? 5 : 7, 2, 'rgba(4,6,10,.45)');
  drawGhosts();
  if (hero.trail) { for (const tr of hero.trail) { tr[2] -= 1 / 60; if (tr[2] > 0) { g.globalAlpha = tr[2]; blitHero(tr[0], tr[1]); } } g.globalAlpha = 1; hero.trail = hero.trail.filter(tr => tr[2] > 0); }
  if (hero.down) { g.save(); g.globalAlpha = .75; g.translate(Math.round(hero.x), Math.round(hero.y) - 3); g.rotate(-Math.PI / 2); g.drawImage(IMG.hero, 0, 0, 16, 28, -26, -8, 16, 28); g.restore(); g.globalAlpha = 1; return; }
  drawHero(); snapGhost(); if (slip.counterT > 0 || hero.cp > 0) counterGlow();
}

// ---- drawing the hall -------------------------------------------------------------------------------------------------------
function fire(x, y, s) { const f = Math.floor(anim * 10 + x * .37); const cols = ['#ffe6a0', '#ffb44a', '#e8602a', '#8a2a1a'];
  const H_ = [[0, 6], [-2, 4], [2, 4], [-1, 5], [1, 5]];
  for (let k = 0; k < H_.length; k++) { const [dx, h0] = H_[k], h = Math.max(1, Math.round((h0 + ((f + k) % 3) - 1) * s));
    for (let j = 0; j < h; j++) { g.fillStyle = cols[Math.min(3, Math.floor(j / h * 3.2) + (k ? 1 : 0))]; g.fillRect(x + dx, y - j, 1, 1); } }
  if (f % 4 === 0) { g.fillStyle = '#ffb44a'; g.fillRect(x + (f % 3) - 1, Math.round(y - 8 * s), 1, 1); } }
// the dream: the hall tints violet, darker in pixel bands toward the edges, motes drift; a flash on a perfect slip
function dreamOverlay() {
  const k = slip.k;
  if (k > .02) { g.fillStyle = `rgba(70,40,140,${(.22 * k).toFixed(3)})`; g.fillRect(0, 0, W, H);
    g.fillStyle = `rgba(30,14,70,${(.18 * k).toFixed(3)})`; const cx = Math.round(hero.x), cy = Math.round(hero.y - 10);
    for (const b of [1.05, .85, .68]) { const rx = VW * .7 * b, ry = VH * .7 * b;
      for (let y = Math.max(0, Math.floor(CAM.y)); y < Math.min(H, CAM.y + VH + 1); y++) { const q = 1 - ((y - cy) / ry) ** 2; if (q <= 0) { g.fillRect(0, y, W, 1); continue; }
        const hw = Math.round(rx * Math.sqrt(q)); g.fillRect(0, y, Math.max(0, cx - hw), 1); g.fillRect(cx + hw, y, Math.max(0, W - cx - hw), 1); } }
    for (let i = 0; i < 28; i++) { const x = CAM.x + (i * 53.7 + anim * 6 * (1 + i % 3)) % VW, y = CAM.y + (i * 37.3 + Math.sin(anim + i) * 8 + VH) % VH;
      g.fillStyle = `rgba(225,205,255,${(.55 * k * (.5 + .5 * Math.sin(anim * 3 + i))).toFixed(2)})`; g.fillRect(x | 0, y | 0, 1, 1); } }
  if (slip.flash > 0) { g.fillStyle = `rgba(236,224,255,${Math.min(.45, slip.flash * 4.5).toFixed(3)})`; g.fillRect(0, 0, W, H); }
}
function draw() {
  TEXTQ = []; camStep(1 / 60);
  g.save();
  if (shakeT > 0) g.translate(Math.round(rnd(-2, 2) * Math.min(1, shakeT * 6)), Math.round(rnd(-2, 2) * Math.min(1, shakeT * 6)));
  g.drawImage(IMG.room2, 0, 0);
  g.fillStyle = 'rgba(4,6,12,.32)'; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'lighter';
  pixDisc(DAIS[0], DAIS[1], 58, 34, `rgba(120,90,200,${Math.floor(anim * 1.2) % 2 ? .07 : .045})`);
  for (const [x, y] of BRAZ) glow(x, y - 8, 78, '255,150,70', .2 + (Math.floor(anim * 7 + x) % 3) * .015);
  for (const [x, y] of TORCH) glow(x, y + 6, 46, '255,160,80', .16);
  for (const u of units) if (!u.down) glow(u.x, u.y - 4, 40, '255,190,120', .09);
  g.globalCompositeOperation = 'source-over';
  for (const [x, y] of BRAZ) fire(x, y - 7, 1); for (const [x, y] of TORCH) fire(x, y - 1, .7);
  drawFx(true);
  const Ld = units[lead]; if (units.length > 1 && !Ld.down) pixEllipse(Ld.x, Ld.y + 1, 9, 3, `rgba(242,180,90,${Math.floor(anim * 3) % 2 ? .7 : .45})`);   // the one you're in
  const items = units.map(u => ({y: u.down ? u.y - 20 : u.y, d: () => u === BOY ? drawHeroItem() : drawCrew(u)}));
  for (const s of spirits) items.push({y: s.y, d: () => { const a = (s.state === 'rise' ? s.ra : 1) * (s.fade ? Math.max(0, 1 - s.fade / .5) : 1); g.globalAlpha = a; drawSpirit(s); g.globalAlpha = 1; }});
  for (const o of orbs) items.push({y: o.y, d: () => drawOrb(o)});
  for (const o of shots) items.push({y: o.y, d: () => drawShot(o)});
  for (const o of arrows) items.push({y: o.y + 14, d: () => drawArrow(o)});
  OCCL.forEach(([x, y, w, h], i) => items.push({y: y + h - 2, d: () => g.drawImage(IMG['pil' + i], x, y)}));
  items.sort((a, b) => a.y - b.y); for (const it of items) it.d();
  // behind a column: a faint see-through copy of him, so he never vanishes
  { const u = Ld; if (!u.down && OCCL.some(([x, y, w, h]) => u.x + 6 > x && u.x - 6 < x + w && u.y < y + h - 2 && u.y > y + 6)) { g.globalAlpha = .38;
    if (u === BOY) { hero = BOY; blitHero(u.x, u.y - (u.z || 0)); } else { const R = u.id === 'ranger' ? [28, 34, 14, 33, IMG.ranger] : [40, 52, 20, 50, IMG.breaker_body]; g.drawImage(R[4], 0, u.dir * R[1], R[0], R[1], Math.round(u.x) - R[2], Math.round(u.y) - R[3], R[0], R[1]); }
    g.globalAlpha = 1; } }
  // Target mode: a small amber mark under the spirit his next arrow will find
  if (Ld.id === 'ranger' && Ld.alt.on) { const t = nearestSpirit(Ld.x, Ld.y, 260); if (t) { const x = Math.round(t.x), y = Math.round(t.y) + 3, b = Math.floor(anim * 6) % 2;
    g.fillStyle = '#ffce78'; for (const [a, c] of [[-5 - b, 0], [4 + b, 0], [0, -2], [0, 2]]) g.fillRect(x + a, y + c, a ? 2 : 1, 1); } }
  drawParts(); drawFx(false);
  dreamOverlay(); altOverlay();
  if (pipQ.length) { const placed = []; for (const q of pipQ) drawPips(...q, placed); pipQ.length = 0; }
  g.restore();
  g = gh; drawHUD(); g = gw;
  present();
}
function camStep(dt) { const U = units[lead], tx = clamp(U.x - VW / 2, 0, W - VW), ty = clamp(U.y - 14 - VH / 2, 0, H - VH);
  if (CAM.snap) { CAM.x = tx; CAM.y = ty; CAM.snap = false; } else { const k = Math.min(1, dt * (CAM.glide > 0 ? 14 : 7)); CAM.glide = (CAM.glide || 0) - dt; CAM.x += (tx - CAM.x) * k; CAM.y += (ty - CAM.y) * k; } }
function present() {
  const k = SC * DPR, cx = Math.round(CAM.x), cy = Math.round(CAM.y); hg.imageSmoothingEnabled = false;
  hg.drawImage(low, cx, cy, VW, VH, 0, 0, VW * k, VH * k); hg.drawImage(hudc, 0, 0, VW, VH, 0, 0, VW * k, VH * k);
  hg.textBaseline = 'middle'; if ('letterSpacing' in hg) hg.letterSpacing = '0.4px';
  for (const T of TEXTQ) { const x = T.w ? T.x - cx : T.x, y = T.w ? T.y - cy : T.y;
    hg.globalAlpha = T.a; hg.font = `${T.size === 16 ? 600 : 400} ${Math.round(T.size * k)}px "Pixelify Sans", sans-serif`; hg.textAlign = T.align;
    hg.fillStyle = '#080a14'; hg.fillText(T.s, (x + .6) * k, (y + .6) * k); hg.fillStyle = T.col; hg.fillText(T.s, x * k, y * k); }
  hg.globalAlpha = 1;
}
function keyPlate(x, y, w, h) {
  x = Math.round(x); y = Math.round(y);
  g.fillStyle = '#080a14'; g.fillRect(x - 1, y, w + 2, h + 2); g.fillRect(x, y - 1, w, h + 4);
  g.fillStyle = '#0e1122'; g.fillRect(x, y + h - 1, w, 2);
  g.fillStyle = '#4a5488'; g.fillRect(x + 1, y, w - 2, 1); g.fillRect(x, y + 1, 1, h - 2);
  g.fillStyle = '#2c3254'; g.fillRect(x + w - 1, y + 1, 1, h - 2); g.fillRect(x + 1, y + h - 2, w - 2, 1);
  g.fillStyle = '#161a30'; g.fillRect(x + 1, y + 1, w - 2, h - 3);
}
// numbers in Act 1's own 3x5 pixel digits (the font's 5 reads like an S)
function pixNum(n, x, y, col) { g.fillStyle = col; let cx = x; for (const ch of String(n)) { const d = DIGITS[ch]; d.forEach((r, j) => { for (let k = 0; k < r.length; k++) if (r[k] === 'x') g.fillRect(cx + k, y + j, 1, 1); }); cx += d[0].length + 1; } }
function txt(s, x, y, col = '#e9e4f2', align = 'left', size = 8, a = 1, w = false) { TEXTQ.push({s, x, y, col, align, size, a, w}); }
// HUD: Act 1's hearts plate and dream meter, top left; the wave, top right; the great Elder's pips, top centre
function heartsRow(x0, y0, u, small) {
  const hp = !small && heartPulse > 0 && Math.floor(heartPulse * 12) % 2 === 0;
  if (small) { for (let i = 0; i < u.hmax; i++) { g.fillStyle = i < u.hearts ? '#e0483e' : '#2c3254'; g.fillRect(x0 + i * 4, y0, 3, 3); g.fillStyle = i < u.hearts ? '#ffd8c8' : '#2c3254'; g.fillRect(x0 + i * 4, y0, 1, 1); } return; }
  for (let i = 0; i < u.hmax; i++) { const full = i < u.hearts, fresh = hp && i >= u.hearts - 2 && full, hx_ = x0 + 3 + i * 8, hy_ = y0 + 2 + (i === u.hearts - 1 && u.inv > .6 ? -1 : 0) - (fresh ? 1 : 0);
    HEART.forEach((r, j) => { for (let k = 0; k < 7; k++) { const ch = r[k]; if (ch === '.') continue;
      g.fillStyle = ch === 'o' ? '#080a14' : !full ? '#2c3254' : fresh ? (ch === 'H' ? '#ffffff' : '#ffb0a0') : ch === 'H' ? '#ffd8c8' : '#e0483e'; g.fillRect(hx_ + k, hy_ + j, 1, 1); } }); }
}
const ALT_ICON = {breaker: ['o...o', 'oo.oo', '.ooo.', 'o.o.o', '.ooo.'], ranger: ['..o..', '.o.o.', 'o.o.o', '.o.o.', '..o..']};
function altMeter(x, y, u) {   // the crew's Altered-state meter, in the dream meter's shape, in their own colour
  const pw = HMAX * 8 + 24, w = pw - 15, A_ = u.alt, col = CREW[u.id].col, f = Math.round(w * A_.meter), bx = x + 11, by = y + 3;
  keyPlate(x, y, pw, 9);
  ALT_ICON[u.id].forEach((r, j) => { for (let k = 0; k < 5; k++) if (r[k] === 'o') { g.fillStyle = `rgb(${col})`; g.fillRect(x + 3 + k, y + 2 + j, 1, 1); } });
  g.fillStyle = '#080a14'; g.fillRect(bx - 1, by - 1, w + 2, 5); g.fillStyle = '#2c2a3a'; g.fillRect(bx, by, w, 3);
  const live = A_.on ? .75 + .25 * Math.sin(performance.now() / 90) : 1;
  g.fillStyle = A_.meter < .2 && !A_.on ? '#7a6458' : `rgba(${col},${live.toFixed(2)})`; g.fillRect(bx, by, f, 3); g.fillStyle = '#fff3e0'; g.fillRect(bx, by, f, 1);
}
// the crew's Altered states on screen: Beast mode reddens the edges, Target mode narrows them (tunnel vision)
function altOverlay() {
  const u = units[lead]; if (!u.alt || !u.alt.on) return;
  const red = u.id === 'breaker', cx = Math.round(u.x), cy = Math.round(u.y - 10);
  g.fillStyle = red ? 'rgba(120,20,10,.16)' : 'rgba(10,8,4,.3)';
  for (const b of red ? [1.1, .95] : [.95, .8, .66]) { const rx = VW * .62 * b, ry = VH * .62 * b;
    for (let y = Math.max(0, Math.floor(CAM.y)); y < Math.min(H, CAM.y + VH + 1); y++) { const q = 1 - ((y - cy) / ry) ** 2; if (q <= 0) { g.fillRect(0, y, W, 1); continue; }
      const hw = Math.round(rx * Math.sqrt(q)); g.fillRect(0, y, Math.max(0, cx - hw), 1); g.fillRect(cx + hw, y, Math.max(0, W - cx - hw), 1); } }
}
function drawHUD() {
  g.clearRect(0, 0, VW, VH);
  const U = units[lead], x0 = 4, y0 = 4, pw = Math.max(HMAX, U.hmax) * 8 + 6;
  keyPlate(x0, y0, pw, 12); heartsRow(x0, y0, U);
  if (U === BOY) { hero = BOY; drawSlipMeter(x0, y0 + 16); } else altMeter(x0, y0 + 16, U);
  // the others: a small plate each under the meters, their number key and their hearts
  let py = y0 + 30;
  units.forEach((u, i) => { if (u === U) return; const w = u.hmax * 4 + 16; keyPlate(x0, py, w, 9); g.globalAlpha = u.down ? .4 : 1;
    pixNum(i + 1, x0 + 4, py + 2, '#c8b4ff'); heartsRow(x0 + 11, py + 3, u, true); g.globalAlpha = 1; py += 12; });
  keyPlate(VW - 88, 4, 84, 12); txt('WAVE', VW - 83, 10, '#fff3dc', 'left', 7); pixNum(wave, VW - 59, 8, '#fff3dc'); txt(calmed + ' calmed', VW - 8, 10, '#9a94b4', 'right', 7);
  const B = spirits.find(s => s.boss && s.state !== 'calm');
  if (B) { const w2 = Math.min(140, VW - 200), x2 = Math.round(VW / 2 - w2 / 2); keyPlate(x2, 5, w2, 8); g.fillStyle = '#0e1122'; g.fillRect(x2 + 3, 8, w2 - 6, 2);
    g.fillStyle = openLook(B) > .5 ? '#d8c4ff' : '#ff5a80'; g.fillRect(x2 + 3, 8, Math.round((w2 - 6) * Math.max(0, B.steps) / Math.max(B.start, B.steps)), 2); txt(B.K.name, VW / 2, 19, '#cfc0fa', 'center', 6); }
  if (banner.t > 0) { const a = Math.max(0, Math.min(1, banner.t * 2, (2.4 - banner.t) * 4)); txt(banner.text, VW / 2, VH * .3, '#fff3dc', 'center', 16, a); if (banner.sub) txt(banner.sub, VW / 2, VH * .3 + 15, '#c8b4ff', 'center', 7, a); }
  // body swap, as keycaps only, under the one you're in for the first seconds
  if (units.length > 1 && wave === 1 && anim < 8 && !U.down) { const a = Math.min(1, (8 - anim) / 1.2), cx = Math.round(U.x - CAM.x), cy = Math.round(U.y - CAM.y + 18);
    g.globalAlpha = a; keyPlate(cx - 33, cy - 4, 30, 10); keyPlate(cx + 7, cy - 4, 22, 10);
    g.fillStyle = '#c8b4ff'; g.fillRect(cx - 1, cy, 3, 1); g.fillRect(cx - 1, cy - 1, 1, 1); g.fillRect(cx + 1, cy + 1, 1, 1);
    g.globalAlpha = 1; txt('Scroll', cx - 18, cy + .5, '#e9e4f2', 'center', 7, a); txt('Tab', cx + 18, cy + .5, '#e9e4f2', 'center', 7, a); }
}

// ---- screens -------------------------------------------------------------------------------------------------------------------
function showScreen(id) { for (const el of document.querySelectorAll('.screen')) el.classList.toggle('on', el.id === id); }
function spriteCanvas(id) { const R = ROSTER[id], c = document.createElement('canvas'); c.width = R.w; c.height = R.h; c.getContext('2d').drawImage(IMG[R.sheet + 'N'] || IMG[R.sheet], 0, 0, R.w, R.h, 0, 0, R.w, R.h); return c; }
const PICKABLE = {breaker: 'Car door. Jab, jab, shove. Hold: the quake.', ranger: 'Bow. Arrows as fast as you tap. Hold: a 3-arrow fan.'};
function buildPick() {
  const box = document.getElementById('cards'); box.innerHTML = '';
  for (const id of ['hero', ...ORDER]) { const R = ROSTER[id], el = document.createElement('div'), can = !!PICKABLE[id];
    el.className = 'card' + (id === 'hero' ? ' lock sel' : picks.includes(id) ? ' sel' : can ? '' : ' off');
    const c = spriteCanvas(id); c.style.width = (R.w * 3) + 'px'; c.style.height = (R.h * 3) + 'px';
    const holder = document.createElement('div'); holder.style.cssText = 'height:156px;display:flex;align-items:flex-end;justify-content:center'; holder.appendChild(c);
    el.appendChild(holder);
    el.insertAdjacentHTML('beforeend', id === 'hero' ? `<b>${R.name}</b><div class="r">Fists. Combo, heavy, dash-strike.</div><div class="s">Q · Altered state: Dream slip</div><div class="r" style="color:#f2b45a">always goes down</div>`
      : can ? `<b>${CREW[id].name}</b><div class="r">${PICKABLE[id]}</div><div class="s">Q · Altered state: ${CREW[id].state}</div>` : `<b>${R.name}</b><div class="r">Locked</div>`);
    if (can) el.onclick = () => { picks = picks.includes(id) ? picks.filter(p => p !== id) : [...picks, id]; buildPick(); };
    box.appendChild(el); }
  document.getElementById('toLoad').textContent = picks.length ? 'Go down together' : 'Go down alone';
}
function gameOver() {
  mode = 'over'; const held = Math.max(0, wave - 1);
  if (held > best) { best = held; try { localStorage.setItem('scape-dungeon-best', best); } catch (e) {} }
  document.getElementById('ovWaves').textContent = held === 1 ? '1 wave' : held + ' waves';
  document.getElementById('ovLine').textContent = `${calmed} spirits calmed · best ${best} ${best === 1 ? 'wave' : 'waves'}`;
  showScreen('over');
}
try { best = +localStorage.getItem('scape-dungeon-best') || 0; } catch (e) {}
if (window.parent !== window) { const b = document.getElementById('toTitle'); b.style.display = ''; b.onclick = () => window.parent.postMessage('scape-dungeon-exit', '*'); }
document.getElementById('toLoad').onclick = startRun;
document.getElementById('again').onclick = startRun;
document.getElementById('repick').onclick = () => { mode = 'pick'; buildPick(); showScreen('pick'); };
document.getElementById('resume').onclick = () => { mode = 'play'; showScreen(null); last = performance.now(); };
document.getElementById('quit').onclick = () => { mode = 'pick'; buildPick(); showScreen('pick'); };
addEventListener('keydown', e => { if (e.code === 'Escape' && mode === 'paused') { e.stopImmediatePropagation(); keys.esc = true; mode = 'play'; showScreen(null); last = performance.now(); } }, true);
function fit() {   // Act 1's rule: base scale ~ screen height / 270, dungeons x1.5 closer
  DPR = devicePixelRatio || 1; const k0 = Math.max(1, Math.round(innerHeight / 270)); SC = Math.max(2, Math.round(k0 * 1.5));
  VW = Math.min(W, Math.ceil(innerWidth / SC)); VH = Math.min(H, Math.ceil(innerHeight / SC));
  cv.width = Math.round(VW * SC * DPR); cv.height = Math.round(VH * SC * DPR); cv.style.width = Math.round(VW * SC) + 'px'; cv.style.height = Math.round(VH * SC) + 'px'; CAM.snap = true; }
addEventListener('resize', fit); fit();
loadAll(() => { buildPick(); requestAnimationFrame(frame); });
// test hooks for the checker
window.__dg = {get hero() { return BOY; }, get units() { return units; }, get lead() { return lead; }, get spirits() { return spirits; }, get wave() { return wave; }, get mode() { return mode; },
  get hearts() { return units[lead].hearts; }, set hearts(v) { units[lead].hearts = v; }, slip, stats, keys, PIN, startRun, swapTo, pick(ids) { picks = ids; startRun(); }, startDodge() { hero = units[lead]; startDodge(); hero = BOY; },
  setWave(n) { wave = n - 1; spirits.length = 0; spawnQ = []; nextWave(false); }, get toks() { return toks.size; }, get arrows() { return arrows; }};
