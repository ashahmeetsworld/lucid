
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
