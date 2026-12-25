
// =====================================================================================================================
// Scape · Dungeon 3 · SMELL · Room 1 test room v0.1 (23 Dec 2026). A design prototype on the v0.4 dungeon engine.
// An old shrine of blue-fire craft, rotted by a toxic green stench. The spirits here are MUTATED by the fumes; clean, they are
// spectral and blue. Before the witch joins you read the AIR: green fumes block paths and hurt; a clean trail (cool air, faint blue
// scorch marks: her earlier burned path) leads through. Mutants are IMMUNE inside the fumes (hits bounce); lure them or knock them
// into clean air, where hits land. Each one you clear loses its mutation: it reverts to its clean blue self, floats up and fades.
// Room 1 = mourner, bloom, pufflings, trail. The boy + the Ranger (AI).
// This file only ADDS to the engine: it redeclares the horde's loop / draw / AI functions (a later function declaration wins).
// =====================================================================================================================
var HRWIDE = false;   // (a var: fit() runs before this file's consts exist)
const FUME_T = .42;                                              // density at which air counts as fumes (immune spirits, hurts you)
const CLEAN = '150,205,255', CLEAN_A = [150, 205, 255], TOX = '140,240,90', TOX_A = [140, 240, 90], AMBER = '255,206,120';
const D3 = {room: null, t: 0, spr: null, s: {}, exitOpen: false, exitK: 0, quiet: 0, thin: 1, thinTo: 1, scent: [], scentT: 0, motes: [], spores: new Map(),
  cleared: 0, spawned: 0, hurtN: 0, fumeHurt: 0, bounces: 0, cleanHits: 0, tailHits: 0, floods: 0, splits: 0, regroups: 0, snaps: 0, revT: 0, prevH: 8, won: false, lostN: 0};
const D3KINDS = {
  mourner: {name: 'Mourner', spr: 'mourner', r: 11, steps: 4, mover: true},
  bloom: {name: 'Bloom', spr: 'bloom', r: 7, steps: 2, rooted: true},
  colony: {name: 'Pufflings', spr: 'pufflings', r: 10, steps: 1},
  runner: {name: 'Puffling', spr: 'runner', r: 5, steps: .5, mover: true},
  trail: {name: 'Trail', spr: 'trail', r: 10, steps: 3, faceL: true, mover: true},
};
ENCOUNTERS.shrine = Object.assign({}, ENCOUNTERS.spiritWood, {shaken: .01, hoverMin: 40, warnT: 0, minWind: .6, overext: 1.4});
function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// ---- loading: the v0.4 sheets + the d3 enemy sprites (normal, flipped, white flash, toxic outline) -----------------------------
function loadAll(done) {
  const all = Object.assign({}, ASSETS); for (const k in D3A) all['d3:' + k] = D3A[k];
  const ks = Object.keys(all); let n = ks.length;
  for (const k of ks) { const im = new Image(); im.onload = () => { IMG[k] = im; if (--n === 0) { tintCrew(); d3Prep(); done(); } }; im.src = all[k]; }
}
function hrCan(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function hrFlip(im) { const c = hrCan(im.width, im.height), x = c.getContext('2d'); x.translate(im.width, 0); x.scale(-1, 1); x.drawImage(im, 0, 0); return c; }
function hrFilter(im, f) { const c = hrCan(im.width, im.height), x = c.getContext('2d'); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, c.width, c.height), p = d.data;
  for (let i = 0; i < p.length; i += 4) { const o = f(p[i], p[i + 1], p[i + 2], p[i + 3], (i >> 2) / c.width | 0); if (!o) p[i + 3] = 0; else { p[i] = o[0]; p[i + 1] = o[1]; p[i + 2] = o[2]; p[i + 3] = o[3]; } }
  x.putImageData(d, 0, 0); return c; }
function d3Crop(im, x, y, w, h) { const c = hrCan(w, h); c.getContext('2d').drawImage(im, x, y, w, h, 0, 0, w, h); return c; }
// a 1px outline round the sprite's solid pixels (the toxic shell drawn while it stands in fumes)
function d3Outline(im) { const w = im.width + 2, h = im.height + 2, c = hrCan(w, h), x = c.getContext('2d'); x.drawImage(im, 1, 1);
  const src = x.getImageData(0, 0, w, h).data, out = x.createImageData(w, h), o = out.data, A = (i, j) => i >= 0 && j >= 0 && i < w && j < h && src[(j * w + i) * 4 + 3] > 140;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (!A(i, j) && (A(i - 1, j) || A(i + 1, j) || A(i, j - 1) || A(i, j + 1))) { const k = (j * w + i) * 4; o[k] = 255; o[k + 1] = 255; o[k + 2] = 255; o[k + 3] = 255; }
  x.clearRect(0, 0, w, h); x.putImageData(out, 0, 0); return c; }
function d3Tint(c, col) { const t = hrCan(c.width, c.height), x = t.getContext('2d'); x.drawImage(c, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, t.width, t.height); return t; }
function d3Frame(im) {   // one frame: anchor x = mean x of solid pixels in its lower half (its body / stem / head), ground = its last row
  const c = hrCan(im.width, im.height), x = c.getContext('2d'); x.drawImage(im, 0, 0); const p = x.getImageData(0, 0, c.width, c.height).data;
  let sx = 0, n = 0; for (let j = Math.floor(c.height * .45); j < c.height; j++) for (let i = 0; i < c.width; i++) if (p[(j * c.width + i) * 4 + 3] > 140) { sx += i; n++; }
  const w = hrFilter(im, (r, g_, b, a) => a > 140 ? [255, 255, 255, 255] : null), ol = d3Outline(im);
  return {n: im, f: hrFlip(im), w, wf: hrFlip(w), o: d3Tint(ol, '#9cff62'), of: hrFlip(d3Tint(ol, '#9cff62')), ow: ol, owf: hrFlip(ol), W: im.width, H: im.height, ax: n ? Math.round(sx / n) : im.width >> 1};
}
function d3Prep() {
  D3.spr = {};
  for (const k of ['mourner', 'bloom', 'pufflings', 'trail']) {
    const I = n => IMG['d3:' + k + '-' + n], idle = [d3Frame(I('idle0')), d3Frame(I('idle1'))];
    idle[1].ax = idle[0].ax;                                                                    // one anchor for the idle pair: no 1px swim
    const clean = [d3Frame(I('clean0')), d3Frame(I('clean1'))]; clean[1].ax = clean[0].ax;
    D3.spr[k] = {idle, tell: d3Frame(I('tell')), clean};
  }
  // a single puffling (a runner), cut from the colony: its mutated and its clean self
  const P = n => IMG['d3:pufflings-' + n];
  D3.spr.runner = {idle: [d3Frame(d3Crop(P('idle0'), 0, 5, 10, 14)), d3Frame(d3Crop(P('idle1'), 0, 5, 10, 15))], clean: [d3Frame(d3Crop(P('clean0'), 0, 3, 12, 19)), d3Frame(d3Crop(P('clean1'), 0, 3, 12, 19))]};
  D3.spr.runner.tell = D3.spr.runner.idle[0]; D3.spr.runner.idle[1].ax = D3.spr.runner.idle[0].ax; D3.spr.runner.clean[1].ax = D3.spr.runner.clean[0].ax;
  D3.spr.colony = D3.spr.pufflings;
}

// ---- sound: small synthesized cues, panned to where they happen ---------------------------------------------------------------
const HA = {ac: null, nb: null, armed: false, master: null};
addEventListener('keydown', () => { HA.armed = true; }); addEventListener('pointerdown', () => { HA.armed = true; });
function hrAC() {
  if (!HA.armed || document.hidden) return null;
  if (!HA.ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; try { HA.ac = new A(); } catch (e) { return null; }
    const n = HA.ac.sampleRate; HA.nb = HA.ac.createBuffer(1, n * 2, n); const d = HA.nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    HA.master = HA.ac.createGain(); HA.master.gain.value = .8; const comp = HA.ac.createDynamicsCompressor(); HA.master.connect(comp); comp.connect(HA.ac.destination); }
  if (HA.ac.state === 'suspended') HA.ac.resume().catch(() => {});
  return HA.ac;
}
function hrOut(a, pan, vol) { const v = a.createGain(); v.gain.value = vol; let n = v; if (a.createStereoPanner) { const p = a.createStereoPanner(); p.pan.value = pan; v.connect(p); n = p; } n.connect(HA.master); return v; }
function hrNoise(a, out, at, dur, type, f0, f1, q, vol, atk = .01) { const t = a.currentTime + at, s = a.createBufferSource(), f = a.createBiquadFilter(), v = a.createGain();
  s.buffer = HA.nb; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  v.gain.setValueAtTime(.0001, t); v.gain.exponentialRampToValueAtTime(vol, t + atk); v.gain.exponentialRampToValueAtTime(.0001, t + dur);
  s.connect(f); f.connect(v); v.connect(out); s.start(t, Math.random()); s.stop(t + dur + .05); }
function hrTone(a, out, at, type, f0, f1, dur, vol, atk = .005) { const t = a.currentTime + at, o = a.createOscillator(), v = a.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  v.gain.setValueAtTime(.0001, t); v.gain.exponentialRampToValueAtTime(vol, t + atk); v.gain.exponentialRampToValueAtTime(.0001, t + dur);
  o.connect(v); v.connect(out); o.start(t); o.stop(t + dur + .03); }
const D3SND = {
  rise: (a, o) => { for (let i = 0; i < 5; i++) hrTone(a, o, i * .07 + Math.random() * .03, 'sine', 180 + Math.random() * 120, 320 + Math.random() * 200, .09, .16, .01); hrNoise(a, o, 0, .5, 'lowpass', 500, 200, .7, .25, .1); },
  flood: (a, o) => { hrNoise(a, o, 0, 1.3, 'lowpass', 260, 900, .9, .7, .5); hrTone(a, o, 0, 'sawtooth', 70, 48, 1.2, .12, .4); },
  moan: (a, o) => { hrTone(a, o, 0, 'triangle', 190, 140, 1.1, .12, .3); hrTone(a, o, .05, 'sine', 285, 210, 1.0, .08, .3); },
  snap: (a, o) => { hrNoise(a, o, 0, .06, 'bandpass', 2400, 1400, 2, .6, .002); hrTone(a, o, 0, 'square', 520, 180, .08, .08); },
  rustle: (a, o) => { for (let i = 0; i < 4; i++) hrNoise(a, o, i * .06, .05, 'highpass', 3600, 3000, .7, .2, .005); },
  split: (a, o) => { for (let i = 0; i < 4; i++) hrTone(a, o, i * .045, 'sine', 600 + i * 140, 300, .07, .14, .003); },
  spore: (a, o) => { hrNoise(a, o, 0, .25, 'bandpass', 900, 500, 1.2, .35, .01); },
  sniff: (a, o) => { hrNoise(a, o, 0, .12, 'bandpass', 2200, 3200, 2, .3, .04); hrNoise(a, o, .16, .12, 'bandpass', 2200, 3400, 2, .3, .04); },
  lost: (a, o) => { hrTone(a, o, 0, 'triangle', 420, 300, .18, .12); hrTone(a, o, .14, 'triangle', 360, 470, .2, .1); },
  cough: (a, o) => { hrNoise(a, o, 0, .14, 'bandpass', 700, 400, 1.2, .45, .005); hrNoise(a, o, .17, .1, 'bandpass', 650, 380, 1.2, .3, .005); },
  hurt: (a, o) => { hrTone(a, o, 0, 'square', 300, 140, .16, .1); hrNoise(a, o, 0, .12, 'lowpass', 1200, 300, .7, .35, .002); },
  revert: (a, o) => { [660, 880, 1175, 1320].forEach((f, i) => hrTone(a, o, i * .09, 'triangle', f, f * 1.01, .7, .1, .01)); hrNoise(a, o, 0, .6, 'highpass', 5000, 9000, .7, .08, .2); },
  clear: (a, o) => { [523, 659, 784, 1047].forEach((f, i) => hrTone(a, o, i * .16, 'triangle', f, f, 1.1, .12, .02)); },
};
function d3Snd(type, x, y, vol = 1) { const L = units[lead] || BOY, dx = x - L.x, d = hyp(dx, (y - L.y) * 1.2), pan = clamp(dx / 150, -1, 1), v = vol * clamp(1.15 - d / 340, .1, 1);
  const a = hrAC(); if (a && D3SND[type]) { try { D3SND[type](a, hrOut(a, pan, v)); } catch (e) {} } }

// ---- the room: the shrine's first hall, a cavern (his cave picture d3-002, drawn from by eye, painted here in code) ----------------
// The hall is a union of rounded lobes with a wobbling rim: curving cliffs of stacked round stones, three stone-cluster islands,
// navy-black beyond. walkable() reads a mask eroded from that shape, so nobody stands in a cliff or an island.
const D3ROOM = {id: 1, x0: 170, y0: 130, x1: 630, y1: 440, wallH: 40, start: [400, 412], exit: [400, 130], seed: 31,
  trail: [[400, 432], [400, 398], [372, 370], [332, 352], [302, 324], [292, 294], [316, 264], [370, 248], [430, 242], [472, 224], [478, 194], [444, 168], [400, 154], [400, 128]],
  pockets: [[400, 400, 48, 30], [300, 298, 40, 28], [466, 214, 36, 26], [400, 158, 36, 20]],
  banks: [[522, 372, 104, 66], [250, 392, 92, 56], [218, 282, 74, 96], [424, 302, 84, 32], [566, 254, 84, 96], [268, 176, 104, 52], [566, 162, 74, 42], [338, 214, 34, 22]],
  lobes: [[400, 285, 200, 128], [262, 202, 80, 58], [540, 198, 82, 62], [258, 372, 80, 50], [548, 372, 80, 48], [400, 420, 36, 26], [400, 160, 32, 36], [592, 290, 38, 56], [206, 300, 36, 50], [448, 176, 46, 26]],
  obs: [[368, 404, 5, 'lantern'], [432, 404, 5, 'lantern'], [470, 300, 20, 'isle'], [338, 196, 18, 'isle'], [574, 332, 16, 'isle'], [566, 404, 8, 'roots'], [206, 210, 7, 'roots'], [592, 218, 6, 'roots'], [368, 166, 6, 'brazier'], [432, 166, 6, 'brazier']],
  mush: [[214, 168, 3], [314, 152, 2], [486, 150, 3], [604, 186, 2], [624, 300, 3], [612, 392, 2], [520, 418, 3], [300, 420, 2], [186, 362, 3], [182, 258, 2], [446, 318, 2], [356, 214, 2], [588, 350, 2]]};
const CAVE = {mask: null, walk: null, soft: null, gx: 130, gy: 80, gw: 540, gh: 400};
function caveD(x, y) { const R = D3ROOM; let d = 9; for (const [cx, cy, rx, ry] of R.lobes) d = Math.min(d, Math.sqrt(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2));
  return d - (.045 * Math.sin(x * .07 + y * .031) + .035 * Math.sin(y * .113 - x * .052 + 1.3) + .02 * Math.sin(x * .21 + 2.1)); }
function caveBuild() {
  if (CAVE.mask) return; const {gx, gy, gw, gh} = CAVE, M = new Uint8Array(gw * gh), Wk = new Uint8Array(gw * gh), S = new Float32Array(gw * gh);
  for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const d = caveD(gx + i, gy + j); M[j * gw + i] = d < 1 ? 1 : 0; S[j * gw + i] = clamp((1.03 - d) * 9, 0, 1); }
  const inM = (x, y) => { const i = Math.round(x) - gx, j = Math.round(y) - gy; return i >= 0 && j >= 0 && i < gw && j < gh && M[j * gw + i] === 1; };
  for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const x = gx + i, y = gy + j;
    Wk[j * gw + i] = inM(x, y) && inM(x - 8, y) && inM(x + 8, y) && inM(x, y - 7) && inM(x, y + 5) && inM(x - 6, y - 5) && inM(x + 6, y - 5) && inM(x - 6, y + 4) && inM(x + 6, y + 4) ? 1 : 0; }
  CAVE.mask = M; CAVE.walk = Wk; CAVE.soft = S; CAVE.inM = inM; }
function caveAt(arr, x, y) { const i = Math.round(x) - CAVE.gx, j = Math.round(y) - CAVE.gy; return i < 0 || j < 0 || i >= CAVE.gw || j >= CAVE.gh ? 0 : arr[j * CAVE.gw + i]; }
function d3Walkable(x, y) {
  const R = D3.room; if (!R) return false; caveBuild();
  if (!caveAt(CAVE.walk, x, y)) return false;
  for (const [ox, oy, r] of R.obs) if (hyp(x - ox, (y - oy) * 1.4) < r + 2) return false;
  return true;
}

// ---- the air: a grid of fume density. base (the room's stench), rot (the mourners' trails, spores), flood (an arms-up surge),
// clean (the burned trail and the clean pockets: the fumes can't settle there) ------------------------------------------------------
const FG = {cs: 4, x0: 0, y0: 0, w: 0, h: 0, base: null, rot: null, flood: null, clean: null, noise: null, scorch: []};
function d3Seg(px, py, ax, ay, bx, by) { const vx = bx - ax, vy = by - ay, l = vx * vx + vy * vy || 1, t = clamp(((px - ax) * vx + (py - ay) * vy) / l, 0, 1); return hyp(px - ax - vx * t, py - ay - vy * t); }
function fumeInit(R) {
  FG.x0 = R.x0 - 16; FG.y0 = R.y0 - 20; FG.w = Math.ceil((R.x1 - R.x0 + 32) / FG.cs); FG.h = Math.ceil((R.y1 - R.y0 + 36) / FG.cs);
  const N = FG.w * FG.h; FG.base = new Float32Array(N); FG.rot = new Float32Array(N); FG.flood = new Float32Array(N); FG.clean = new Float32Array(N);
  const rng = mulberry(R.seed * 7 + 1), NG = 24, ng = Array.from({length: NG * NG}, rng), vn = (x, y) => { const ix = Math.floor(x), iy = Math.floor(y), fx_ = x - ix, fy = y - iy,
    a = ng[((iy % NG + NG) % NG) * NG + ((ix % NG + NG) % NG)], b = ng[((iy % NG + NG) % NG) * NG + (((ix + 1) % NG + NG) % NG)], c = ng[(((iy + 1) % NG + NG) % NG) * NG + ((ix % NG + NG) % NG)], d = ng[(((iy + 1) % NG + NG) % NG) * NG + (((ix + 1) % NG + NG) % NG)];
    const sx = fx_ * fx_ * (3 - 2 * fx_), sy = fy * fy * (3 - 2 * fy); return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy; };
  for (let j = 0; j < FG.h; j++) for (let i = 0; i < FG.w; i++) {
    const x = FG.x0 + i * FG.cs + 2, y = FG.y0 + j * FG.cs + 2, k = j * FG.w + i;
    let b = 0; for (const [cx, cy, rx, ry] of R.banks) { const dn = Math.sqrt(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2); b = Math.max(b, clamp((1 - dn) * 2.4, 0, 1)); }
    b = clamp(b + (vn(x / 22, y / 22) - .5) * .5, 0, 1);
    if (x < R.x0 + 4 || x > R.x1 - 4 || y > R.y1 - 2) b *= .5;
    FG.base[k] = b;
    let c = 0; for (let s = 0; s < R.trail.length - 1; s++) { const [ax, ay] = R.trail[s], [bx, by] = R.trail[s + 1]; c = Math.max(c, clamp(1 - (d3Seg(x, y, ax, ay, bx, by) - 9) / 7, 0, 1)); }
    for (const [cx, cy, rx, ry] of R.pockets) { const dn = Math.sqrt(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2); c = Math.max(c, clamp((1 - dn) * 3.2, 0, 1)); }
    FG.clean[k] = c; }
  // the noise the haze is drawn with
  FG.noise = vn;
}
const fIdx = (x, y) => { const i = Math.floor((x - FG.x0) / FG.cs), j = Math.floor((y - FG.y0) / FG.cs); return i < 0 || j < 0 || i >= FG.w || j >= FG.h ? -1 : j * FG.w + i; };
const fCell = k => clamp(FG.base[k] * D3.thin + FG.rot[k] + FG.flood[k], 0, 1) * (1 - .9 * FG.clean[k]);
function fumeAt(x, y) { const k = fIdx(x, y); return k < 0 ? 0 : fCell(k); }
function fumeLerp(x, y) {   // smooth, for drawing
  const fx_ = (x - FG.x0) / FG.cs - .5, fy = (y - FG.y0) / FG.cs - .5, i = Math.floor(fx_), j = Math.floor(fy), u = fx_ - i, v = fy - j;
  const c = (a, b) => a < 0 || b < 0 || a >= FG.w || b >= FG.h ? 0 : fCell(b * FG.w + a);
  return (c(i, j) * (1 - u) + c(i + 1, j) * u) * (1 - v) + (c(i, j + 1) * (1 - u) + c(i + 1, j + 1) * u) * v; }
function stamp(arr, x, y, r, amt, cap = 1) {
  const i0 = Math.floor((x - r - FG.x0) / FG.cs), i1 = Math.floor((x + r - FG.x0) / FG.cs), j0 = Math.floor((y - r - FG.y0) / FG.cs), j1 = Math.floor((y + r - FG.y0) / FG.cs);
  for (let j = Math.max(0, j0); j <= Math.min(FG.h - 1, j1); j++) for (let i = Math.max(0, i0); i <= Math.min(FG.w - 1, i1); i++) {
    const cx = FG.x0 + i * FG.cs + 2, cy = FG.y0 + j * FG.cs + 2, d = hyp(cx - x, (cy - y) * 1.2); if (d > r) continue;
    const k = j * FG.w + i, f = 1 - d / r * .6; arr[k] = amt < 0 ? Math.max(0, arr[k] * (1 + amt * f)) : Math.min(cap, arr[k] + amt * f); } }
const d3Fumed = s => s.state !== 'calm' && fumeAt(s.x, s.y - 1) > FUME_T;
function fumeStep(rdt, wdt) {
  const N = FG.w * FG.h, dr = Math.pow(.9, wdt), df = Math.pow(.62, wdt);
  for (let k = 0; k < N; k++) { if (FG.rot[k] > 0) FG.rot[k] = FG.rot[k] * dr - .01 * wdt; if (FG.rot[k] < 0) FG.rot[k] = 0; if (FG.flood[k] > 0) { FG.flood[k] = FG.flood[k] * df - .02 * wdt; if (FG.flood[k] < 0) FG.flood[k] = 0; } }
  D3.thin += (D3.thinTo - D3.thin) * Math.min(1, rdt * .7);
  // spores: a puff of stench where each one lands
  for (const o of shots) if (o.from && o.from.kind === 'colony') D3.spores.set(o, [o.x, o.y]);
  for (const [o, p] of D3.spores) if (!shots.includes(o)) { stamp(FG.rot, p[0], p[1], 13, .75); for (let k = 0; k < 8; k++) puff(p[0] + rnd(-6, 6), p[1] - 2, rnd(-14, 14), rnd(-12, 0), `rgba(${TOX},A)`, 0, 0, .6, 1); D3.spores.delete(o); }
  // motes: bubbles of stench rising out of the thick of it
  const cx = CAM.x, cy = CAM.y;
  for (let n = 0; n < 10; n++) { const x = cx + Math.random() * VW, y = cy + Math.random() * VH, d = fumeAt(x, y); if (d > .5 && Math.random() < rdt * 22 * d) D3.motes.push({x, y, t: 0, max: rnd(.9, 1.6), vy: -rnd(7, 13), ph: Math.random() * 6, L: 2 + Math.floor(Math.random() * 4)}); }
  for (const m of D3.motes) { m.t += rdt; m.y += m.vy * rdt; } D3.motes = D3.motes.filter(m => m.t < m.max);
}

// ---- painting the cavern ---------------------------------------------------------------------------------------------------------
// Drawn from his cave picture (d3-002) by eye, every pixel placed here: a dark slate-teal floor, deep green clover-moss pools,
// curving cliffs of stacked round stones with moss caps, navy-black beyond, pale-blue glowing mushrooms, little stone steps.
// Palette hand-picked in that family (not eyedropped).
const RS = {o: '#16182a', s0: '#2c2a3c', s1: '#363448', s2: '#3e3e50', s3: '#4c4c5e', s4: '#5a5a6a', s5: '#6c6c80', t0: '#1e383c', t1: '#365a5c', t2: '#5a9094', t3: '#86b4ac',
  m0: '#1a2c14', m1: '#26401c', m2: '#4c6230', m3: '#74882c', m4: '#a2ae44', v0: '#03051a', v1: '#070c24', mu0: '#96aac4', mu1: '#d4f0fa', mu2: '#eefaff', mu3: '#b4e4cc'};
function d3Stone(P, cx, cy, w, h, rng, teal, moss) {   // one rounded stone: dark outline, lit top-left, shaded base, maybe a mossy cap with drips
  const rx = w / 2, ry = h / 2, B = teal ? [RS.t0, RS.t1, RS.t1, RS.t2, RS.t3] : [RS.s0, RS.s1, RS.s2, RS.s3, RS.s4];
  for (let yy = -Math.ceil(ry) - 1; yy <= Math.ceil(ry) + 1; yy++) { const hw = rx * Math.sqrt(Math.max(0, 1 - (yy / (ry + 1)) ** 2)); if (hw <= 0) continue; P(RS.o, cx - hw - 1, cy + yy, hw * 2 + 2, 1); }
  for (let yy = -Math.ceil(ry); yy <= Math.ceil(ry); yy++) { const hw = rx * Math.sqrt(Math.max(0, 1 - (yy / (ry + .5)) ** 2)); if (hw <= 0) continue; const t = (yy + ry) / (2 * ry);
    for (let xx = -Math.floor(hw); xx < Math.ceil(hw); xx++) { const u = xx / (hw || 1); let l = 2 + (t < .3 ? 1 : 0) - (t > .72 ? 1 : 0) - (t > .9 ? 1 : 0) + (u < -.3 && t < .55 ? 1 : 0) - (u > .55 ? 1 : 0);
      if (t < .22 && u < 0 && (xx + yy) % 2) l++; P(B[Math.max(0, Math.min(4, l))], cx + xx, cy + yy); } }
  if (moss) { const mw = Math.round(w * (.4 + rng() * .4)), mx = cx - rx * .6 + rng() * rx * .4;
    P(RS.m1, mx, cy - ry, mw, 2); P(RS.m2, mx + 1, cy - ry - 1, mw - 2, 2); P(RS.m3, mx + 1, cy - ry - 1, Math.max(1, mw * .5), 1);
    for (let k = 0; k < 3; k++) if (rng() < .6) { const dx = mx + rng() * mw, L = 2 + rng() * h * .7; P(RS.m1, dx, cy - ry + 1, 1, L); P(RS.m2, dx, cy - ry + 1, 1, L * .5); } } }
function d3Mush(P, x, y, s, rng) {   // a glowing pale-blue mushroom cluster: round white-blue caps, thin pale stalks
  for (let k = 0; k < 3 + rng() * 3; k++) { const sx = x + (rng() - .5) * s * 3, h = 3 + rng() * 6; P('#6a7c90', sx, y - h, 1, h); P(RS.mu0, sx - 1, y - h - 1, 3, 1); P(RS.mu1, sx, y - h - 1, 1, 1); }
  const r = s; for (let yy = -r; yy <= 0; yy++) { const hw = Math.round(r * 1.1 * Math.sqrt(1 - (yy / (r + .5)) ** 2)); P(RS.o, x - hw - 1, y - 2 + yy, hw * 2 + 2, 1); }
  for (let yy = -r + 1; yy <= 0; yy++) { const hw = Math.round(r * 1.1 * Math.sqrt(1 - (yy / (r + .5)) ** 2)) - 1; P(yy < -r / 2 ? RS.mu2 : RS.mu1, x - hw, y - 2 + yy, hw * 2 + 1, 1); P(RS.mu0, x + hw - 1, y - 2 + yy, 1, 1); }
  P('#fff', x - 1, y - r - 1, 2, 1); P(RS.mu3, x - r, y - 1, 2, 1); P('#6a7c90', x - 1, y - 1, 3, 2); }
function d3Pipe(P, x, y, rng) {   // a lone thin stalk with a round pale head (the little ghost-pipes along his rims)
  const h = 5 + Math.floor(rng() * 6), bend = rng() < .5 ? -1 : 1; P('#5c6c7c', x, y - h, 1, h); P('#8a9cb0', x + bend, y - h - 1, 1, 1); P(RS.mu0, x + bend, y - h - 2, 2, 2); P(RS.mu2, x + bend, y - h - 2, 1, 1); }
function d3Paint(R) {
  caveBuild();
  const c = hrCan(W, H), x = c.getContext('2d'), rng = mulberry(R.seed), P = (col, px, py, w = 1, h = 1) => { x.fillStyle = col; x.fillRect(Math.round(px), Math.round(py), Math.max(1, Math.round(w)), Math.max(1, Math.round(h))); };
  const inM = CAVE.inM, nz = FG.noise, BY = (px, py) => BAYER[(py & 3) * 4 + (px & 3)];
  const {gx, gy, gw, gh} = CAVE;
  // the deep beyond: navy-black, a faint grain
  x.fillStyle = RS.v0; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 1400; i++) P(rng() < .6 ? RS.v1 : '#0a1030', rng() * W, rng() * H, rng() < .3 ? 2 : 1, 1);
  // the floor: dark slate-teal, mottled in big soft patches (calm), dithered between four tones; darker where it meets the rim
  const FT = ['#1a3135', '#1d3538', '#20393b', '#233d3e', '#274241'];
  const near = (px, py, r) => !inM(px - r, py) || !inM(px + r, py) || !inM(px, py - r) || !inM(px, py + r);
  for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const px = gx + i, py = gy + j; if (!inM(px, py)) continue;
    let v = .4 + .3 * nz(px / 52, py / 40) + .18 * nz(px / 15 + 40, py / 12) + .12 * nz(px / 4, py / 4);
    if (near(px, py, 3)) v -= .5; else if (near(px, py, 7)) v -= .25;
    const l = Math.max(0, Math.min(4, Math.floor((v - .35) * 3.2 + BY(px, py) * 1.2)));
    x.fillStyle = FT[l]; x.fillRect(px, py, 1, 1); }
  // moss pools: deep green clover beds in a few big soft shapes (decor, you walk over them)
  const pools = [[300, 372, 46, 26], [486, 402, 40, 18], [246, 236, 30, 22], [532, 262, 34, 30], [420, 226, 30, 14], [596, 240, 18, 26]];
  const poolV = (px, py) => { let v = -9; for (const [cx, cy, rx, ry] of pools) v = Math.max(v, 1 - Math.hypot((px - cx) / rx, (py - cy) / ry)); return v < -.15 ? -1 : v + (nz(px / 7 + 13, py / 6 + 5) - .5) * .34; };
  for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const px = gx + i, py = gy + j; if (!inM(px, py) || near(px, py, 4)) continue; const v = poolV(px, py); if (v < .05) continue;
    x.fillStyle = v < .12 ? (BY(px, py) < .5 ? RS.m0 : '#1a3028') : v < .3 ? RS.m0 : '#1f361a'; x.fillRect(px, py, 1, 1); }
  for (let n = 0; n < 1500; n++) { const px = Math.round(gx + rng() * gw), py = Math.round(gy + rng() * gh); if (!inM(px, py) || poolV(px, py) < .14) continue;   // the clover: little trefoils, lit top-left
    const r = rng(), cA = r < .4 ? '#2a4a22' : r < .75 ? '#335a28' : '#2c5236', cL = rng() < .3 ? '#4f7a34' : '#41682e';
    P(RS.m0, px - 1, py + 1, 4, 1); P(cA, px - 1, py, 1, 1); P(cA, px + 1, py, 1, 1); P(cA, px, py - 1, 1, 1); P(cL, px, py - 1, 1, 1); if (rng() < .5) P(cL, px - 1, py, 1, 1); }
  // tufts and pebbles on the bare floor (sparse: the floor stays calm)
  for (let n = 0; n < 120; n++) { const px = Math.round(gx + rng() * gw), py = Math.round(gy + rng() * gh); if (!inM(px, py) || near(px, py, 6) || poolV(px, py) > 0) continue;
    if (rng() < .55) { P('#12222a', px, py + 1, 3, 1); P(rng() < .5 ? '#3a5654' : '#34504e', px, py, 2, 1); P('#527472', px, py, 1, 1); }
    else { P('#1e4030', px, py, 1, 2); P('#2a5a3a', px + 1, py - 1, 1, 2); P('#2a5a3a', px - 1, py, 1, 1); } }
  // pale cyan light pools on the floor where the light falls through (his glowing patches)
  for (const [lx, ly, lr] of [[488, 172, 26], [574, 214, 20], [356, 262, 18]]) for (let yy = -lr; yy <= lr; yy++) for (let xx = -lr * 1.3; xx <= lr * 1.3; xx++) { const px = Math.round(lx + xx), py = Math.round(ly + yy * .7); if (!inM(px, py)) continue;
    const k = 1 - Math.hypot(xx / 1.3, yy) / lr; if (k <= 0) continue; if (k * .9 > BY(px, py) + .25) { x.fillStyle = k > .55 ? 'rgba(110,220,200,.32)' : 'rgba(80,190,180,.22)'; x.fillRect(px, py, 1, 1); } }
  // the burned trail: faint blue scorch marks (her path through the rot), no band, just marks
  FG.scorch = [];
  let side = 1, acc = 0;
  for (let q = 0; q < R.trail.length - 1; q++) { const [ax, ay] = R.trail[q], [bx, by] = R.trail[q + 1], L = hyp(bx - ax, by - ay), nx = -(by - ay) / L, ny = (bx - ax) / L;
    for (let t = 0; t < L; t += 1) { acc += 1; if (acc < 7 + ((q * 5 + t) % 6)) continue; acc = 0; side = -side; if (rng() < .25) continue;
      const px = Math.round(ax + (bx - ax) * t / L + nx * side * 4 + (rng() - .5) * 3), py = Math.round(ay + (by - ay) * t / L + ny * side * 3 + (rng() - .5) * 2); if (!inM(px, py) || !inM(px, py - 4)) continue;
      x.fillStyle = 'rgba(4,8,20,.4)'; x.fillRect(px - 3, py, 7, 1); x.fillRect(px - 2, py - 1, 5, 3);                      // a soft char
      x.fillStyle = 'rgba(80,140,230,.42)'; x.fillRect(px - 2, py, 4, 1); P(rng() < .5 ? '#3a6aae' : '#4a80cc', px, py, 1, 1);   // a faint blue burn
      if (rng() < .6) { x.fillStyle = 'rgba(90,150,235,.3)'; x.fillRect(px + (rng() < .5 ? -3 : 2), py - 1, 1, 1); }
      FG.scorch.push([px, py - 1, rng() * 6.28]); } }
  // the rim: rounded stones heaped along every edge, stacked into cliffs where the edge faces you (the top and the upper sides)
  const stones = [];
  for (let py = gy + 2; py < gy + gh - 2; py += 3) for (let px = gx + 2; px < gx + gw - 2; px += 3) { if (inM(px, py)) continue;
    let k = 0; for (const [dx, dy] of [[0, 4], [0, -4], [4, 0], [-4, 0], [0, 7], [0, -7], [7, 0], [-7, 0], [5, 5], [-5, 5], [5, -5], [-5, -5]]) if (inM(px + dx, py + dy)) k++;
    if (!k || rng() > .42) continue;
    const cliff = inM(px, py + 6) || inM(px, py + 9);                                                            // floor below it: a cliff face
    const gap = (Math.abs(px - 400) < 22 && (py > 425 || py < 140));                                            // the steps in and out
    if (gap) continue;
    stones.push([px + (rng() - .5) * 3, py, 8 + rng() * 6, 6 + rng() * 3, rng() < .22, rng() < (cliff ? .35 : .2)]);
    if (cliff) for (let t = 1; t <= 3; t++) if (rng() < .85 - t * .12) stones.push([px + (rng() - .5) * 5 + (t % 2) * 3, py - t * 7, 10 + rng() * 6 - t, 7 + rng() * 2, rng() < .25, t === 3 || rng() < .22]); }
  stones.sort((a, b) => a[1] - b[1]);
  for (const [sx, sy, w, h, teal, moss] of stones) d3Stone(P, sx, sy, w, h, rng, teal, moss);
  // dark stones scattered out in the black, fading
  for (let n = 0; n < 700; n++) { const px = Math.round(gx + rng() * gw), py = Math.round(gy + rng() * gh); if (inM(px, py)) continue; let dm = 99;
    for (let r = 10; r <= 40 && dm === 99; r += 6) for (const [dx, dy] of [[r, 0], [-r, 0], [0, r], [0, -r]]) if (inM(px + dx, py + dy)) { dm = r; break; }
    if (dm === 99 || rng() > (1 - dm / 44)) continue; x.globalAlpha = .35 + .4 * (1 - dm / 44); P(RS.o, px - 1, py - 1, 6, 4); P(rng() < .6 ? '#141a30' : '#16263a', px, py - 1, 4, 3); P('#1e2a44', px, py - 1, 2, 1); x.globalAlpha = 1; }
  // pale mushrooms and ghost-pipes along the rims
  for (const [mx, my, ms] of R.mush) d3Mush(P, mx, my, ms, rng);
  for (let n = 0; n < 90; n++) { const px = Math.round(gx + rng() * gw), py = Math.round(gy + rng() * gh); if (!inM(px, py) || !near(px, py, 9) || near(px, py, 3)) continue; d3Pipe(P, px, py, rng); }
  // little stone steps: in at the bottom, up and out at the top
  for (let k = 0; k < 3; k++) { const yy = 436 + k * 4, w = 30 - k * 2; P(RS.o, 400 - w / 2 - 1, yy - 1, w + 2, 5); P(RS.s3, 400 - w / 2, yy, w, 2); P(RS.s4, 400 - w / 2, yy, w, 1); P(RS.s1, 400 - w / 2, yy + 2, w, 2); }
  for (const sx of [-21, 21]) for (let k = 0; k < 2; k++) d3Stone(P, 400 + sx, 438 + k * 6, 10, 7, rng, k === 0, k === 0);
  const [ex] = R.exit; P(RS.o, ex - 15, 96, 30, 34); P('#02040c', ex - 13, 98, 26, 32); P('#02040c', ex - 10, 94, 20, 4);
  for (let k = 0; k < 3; k++) { const yy = 120 + k * 4, w = 22 + k * 3; P(RS.o, ex - w / 2 - 1, yy - 1, w + 2, 5); P(RS.s3, ex - w / 2, yy, w, 2); P(RS.s5, ex - w / 2, yy, w, 1); P(RS.s1, ex - w / 2, yy + 2, w, 2); }
  for (const sx of [-18, 18]) for (let k = 0; k < 4; k++) d3Stone(P, ex + sx + (rng() - .5) * 3, 100 + k * 8, 10, 8, rng, k === 1, k === 0);
  d3Stone(P, ex, 92, 30, 8, rng, false, true);
  return c;
}
// an island: a heap of round stones stacked in tiers, mossy caps and drips, a mushroom at its foot (rendered once, then reused)
function d3Isle(o) {
  const [X, Y, r] = o, w = Math.round(r * 2.6 + 16), h = Math.round(r * 2.4 + 20), c = hrCan(w, h), x = c.getContext('2d'), rr = mulberry(X * 31 + Y * 7);
  const P = (col, px, py, ww = 1, hh = 1) => { x.fillStyle = col; x.fillRect(Math.round(px), Math.round(py), Math.max(1, Math.round(ww)), Math.max(1, Math.round(hh))); };
  const ox = w / 2, oy = h - 6, rx = r * 1.15, ry = r / 1.4;
  x.fillStyle = 'rgba(2,4,10,.55)'; x.beginPath(); x.ellipse(ox, oy + 1, rx + 3, ry * .7 + 2, 0, 0, 6.3); x.fill();
  const st = [];
  for (let t = 0; t < 4; t++) { const k = 1 - t * .22, n = Math.max(2, Math.round(5 * k + 1));
    for (let i = 0; i < n; i++) { const a = Math.PI + (i + .5) / n * Math.PI, bx = ox + Math.cos(a) * rx * k * .85, by = oy - t * 8 + Math.sin(a) * ry * k * .5;   // back half of the ring
      st.push([bx + (rr() - .5) * 3, by, 11 + rr() * 5 - t, 7 + rr() * 2, rr() < .25, t === 3 || rr() < .25]); }
    for (let i = 0; i < n; i++) { const a = (i + .5) / n * Math.PI, bx = ox + Math.cos(a) * rx * k * .85, by = oy - t * 8 + Math.sin(a) * ry * k * .6;           // front half
      st.push([bx + (rr() - .5) * 3, by, 11 + rr() * 5 - t, 7 + rr() * 2, rr() < .25, t === 3 || rr() < .3]); } }
  st.sort((a, b) => a[1] - b[1]); for (const [sx, sy, ww, hh, teal, moss] of st) d3Stone(P, sx, sy, ww, hh, rr, teal, moss);
  P(RS.o, ox - 3, oy - 18, 5, 7); P('#0a0c18', ox - 2, oy - 17, 3, 5);                                         // a dark crevice
  d3Mush(P, ox + rx * .55, oy + 2, 2, rr);
  o._c = c; o._ox = X - ox; o._oy = Y - oy; }
// props (drawn sorted with everyone): stone lanterns, islands, mushroom heaps, blue-fire braziers
function d3Prop(o) { const [x, y, r, k] = o, X = Math.round(x), Y = Math.round(y), P = (col, px, py, w = 1, h = 1) => { g.fillStyle = col; g.fillRect(px, py, w, h); };
  const fl = Math.floor(anim * 8 + X) % 3;
  if (k === 'lantern') { P('rgba(2,4,4,.5)', X - 6, Y, 13, 2); P('#1a2220', X - 5, Y - 3, 11, 4); P('#4e5a56', X - 4, Y - 3, 9, 2); P('#2c3634', X - 2, Y - 11, 5, 8); P('#55625e', X - 2, Y - 11, 1, 8);
    P('#1a2220', X - 5, Y - 18, 11, 7); P('#4e5a56', X - 4, Y - 17, 9, 5); P('#0a1214', X - 2, Y - 16, 5, 3); P(fl ? '#5aa0ff' : '#8cc8ff', X - 1, Y - 16 + (fl === 2 ? 1 : 0), 3, 2); P('#dff0ff', X, Y - 15, 1, 1);
    P('#1a2220', X - 7, Y - 21, 15, 3); P('#64716c', X - 6, Y - 21, 13, 1); P('#2f4a28', X - 6, Y - 21, 4, 1); P('#46703a', X + 3, Y - 22, 3, 1); P('#64716c', X - 1, Y - 23, 3, 2); }
  else if (k === 'isle') { if (!o._c) d3Isle(o); g.drawImage(o._c, Math.round(o._ox), Math.round(o._oy)); const k3 = .5 + .5 * Math.sin(anim * 2 + X); P(`rgba(235,253,254,${(.25 + .4 * k3).toFixed(2)})`, Math.round(X + r * .63) - 1, Y - 3, 3, 1); }
  else if (k === 'roots') { const rr = mulberry(X * 7 + Y), Q = (col, px, py, w = 1, h = 1) => P(col, Math.round(px), Math.round(py), Math.max(1, Math.round(w)), Math.max(1, Math.round(h)));   // a mossy stone heap with glowing mushrooms
    P('rgba(2,4,8,.55)', X - r - 3, Y - 1, r * 2 + 6, 3);
    d3Stone(Q, X - 4, Y - 3, 11, 7, rr, true, true); d3Stone(Q, X + 5, Y - 2, 9, 6, rr, false, false);
    const k3 = .5 + .5 * Math.sin(anim * 2 + X); d3Mush(Q, X + 1, Y - 4, 3, rr); P(`rgba(235,253,254,${(.3 + .4 * k3).toFixed(2)})`, X - 1, Y - 10, 3, 1); }
  else if (k === 'brazier') { P('rgba(2,4,4,.5)', X - 7, Y, 15, 2); P('#151d1c', X - 3, Y - 9, 7, 10); P('#4e5a56', X - 2, Y - 9, 5, 9); P('#7a5e28', X - 2, Y - 6, 5, 1);
    P('#151d1c', X - 7, Y - 14, 15, 5); P('#5a6662', X - 6, Y - 14, 13, 3); P('#c9a044', X - 6, Y - 14, 13, 1); P('#2c3634', X - 5, Y - 11, 11, 1);
    const h = 7 + fl; for (let i = 0; i < 9; i++) { const fx_ = X - 4 + i, hh = Math.max(1, h - Math.abs(i - 4) * 1.6 + ((i + fl) % 2)); P('#2a5ab8', fx_, Y - 15 - hh, 1, hh); if (hh > 3) P('#6aa8ff', fx_, Y - 15 - hh + 2, 1, hh - 3); if (hh > 5) P('#dff0ff', fx_, Y - 15 - hh + 4, 1, Math.max(1, hh - 6)); }
    P('#8cc8ff', X - 1 + (fl - 1), Y - 25 - fl, 1, 1); }
}

// ---- enemies: engine spirits with d3 kinds (the engine's states, tokens, wind-ups and lunges do the fighting) ------------------------
function d3Make(kind, x, y, o = {}) {
  const H_ = D3KINDS[kind], K = Object.assign({name: H_.name, hp: 5, notice: 999, float: 0, glow: TOX_A, grid: ['x'], speed: 0, keep: 30, range: 0, wind: .8, recover: 1, cool: 2, attack: 'lunge', lunge: 0, r: H_.r, rooted: !!H_.rooted}, o.K || {});
  const C = {steps: o.steps || H_.steps, open: 99, guard: .01, guardRule: 'bounce'};
  const s = {kind, K, H: H_, i: spawnN++, x, y, hx: x, hy: y, z: 0, vx: 0, vy: 0, state: o.now ? 'notice' : 'rise', t: o.rise || .9, rise: true, ra: o.now ? 1 : 0, hp: 5, mood: .35, calmK: 0, flash: 0, face: -1,
    tx: x, ty: y, cd: 1 + Math.random(), shot: 0, bob: Math.random() * 6, orbOut: false, alt: 0, sum: 0, enc: 'shrine', C, elite: false, boss: false, D3: true,
    hitT: 0, dflash: 0, pow: 0, path: [{x, y}], since: 9, tell: 0};
  calmInit(s); s.ph = 99; s.open = true; s.openK = 1;
  if (kind === 'mourner') { s.mt = 0; s.floodT = o.firstFlood || rnd(6, 8); }
  if (kind === 'bloom') { s.bl = 'shut'; s.blT = 0; s.blCd = .5; }
  if (kind === 'runner') { s.ru = {t: 0, g: o.g}; s.vx = o.vx || 0; s.vy = o.vy || 0; }
  if (kind === 'trail') { s.lost = 0; s.sniffT = rnd(1, 2); }
  if (kind === 'colony') { s.ct = 0; s.ccd = 1.5; }
  spirits.push(s); if (kind !== 'runner') D3.spawned++;
  if (!o.now) { d3Snd('rise', x, y, .7); for (let i = 0; i < 10; i++) puff(x + rnd(-8, 8), y - rnd(0, 6), rnd(-10, 10), rnd(-18, -6), `rgba(${TOX},A)`, 0, 0, .8, 1); }
  return s;
}
function daze(s, t) {
  if (s.state === 'calm' || s.K.rooted) return;
  if (toks.delete(s)) tokCd = Math.max(tokCd, .3);
  const was = s.state === 'dazed' ? s.t : 0; s.state = 'dazed'; s.t = Math.max(was, t); s.dazeMax = s.t; s.open = true;
}
function setMark() {}
function doPass() { return false; }
function swapTo() {}                                                                     // Room 1: you are the boy; the Ranger is your AI friend
function dropFrom(s) { if (!s.H || s.kind === 'runner') return; const p = s.kind === 'mourner' ? .6 : .15; if (Math.random() > p) return;
  orbs.push({x: s.x, y: s.y + 2, tx: s.x, ty: s.y + 4, z: 6, vz: 50, t: 0, taken: false, col: [255, 120, 110], kind: 'heart'}); }
function downed(u) {
  ring(u.x, u.y - 8, 20, '180,160,220', 1); d3Snd('hurt', u.x, u.y);
  if (u === BOY) { D3.lost = true; D3.lostN++; D3.cp = D3.s.step > 1 && D3.s.step < 4 ? D3.s.step : 0; mode = 'ending'; later(1.7, () => { if (mode === 'ending' && D3.lost) d3Start(); }); return; }
}
const d3Alive = () => spirits.filter(s => s.D3 && s.state !== 'calm').length;

// ---- the fight's rule: inside the fumes a mutant is immune. Outside, it's the spirit wood's open hit. -----------------------------
function d3TailPt(s) { return [s.x - s.face * 15, s.y - s.z - 15]; }
function landOnSpirit(s, P) {
  if (s.kind === 'bloom' && s.bl !== 'open') return d3Poke(s, hero);
  if (d3Fumed(s)) return d3Bounce(s, hero, P, hero.move === 'heavy');
  if (s.kind === 'colony') return d3Split(s);
  d3Land(s, P);
}
function strike(u, s, kind) {                                                            // a friend's hit (the Ranger's arrows)
  if (s.state === 'calm' || s.state === 'rise') return false;
  if (s.kind === 'bloom' && s.bl !== 'open') { d3Poke(s, u); return true; }
  if (d3Fumed(s)) { d3Bounce(s, u, null, false); return true; }
  if (s.kind === 'colony') { d3Split(s); return true; }
  const prev = hero; hero = u; const ex = s.x - u.x, ey = s.y - u.y, d = hyp(ex, ey) || 1, cy_ = s.y - s.z - 6;
  stats.hits++; D3.cleanHits++; s.steps = Math.max(0, s.steps - 1); s.soft = .7; s.lastDrop = 1; s.hitT = .14;
  chime(s.x, cy_, CLEAN_A, 6); const g0 = s.K.glow; s.K.glow = CLEAN_A; sparks(s, s.x - ex / d * 4, cy_, 6); s.K.glow = g0; hitstop = Math.max(hitstop, .03);
  if (!s.K.rooted) { s.vx = ex / d * 22; s.vy = ey / d * 15; }
  if (s.steps <= 0) calmIt(s); else if (s.state !== 'dazed' && !s.K.rooted && s.state !== 'windup' && s.state !== 'attack') { s.state = 'hurt'; s.t = .4; s.backAfter = .35; }
  hero = prev; return true;
}
// in the fumes: the blow glances off its toxic shell. A heavy still SHOVES it (that's how you knock one out into clean air).
function d3Bounce(s, u, P, shove) {
  D3.bounces++; stats.deflects++; s.dflash = .3; const cy_ = s.y - s.z - 8, ex = s.x - u.x, ey = s.y - u.y, d = hyp(ex, ey) || 1;
  const prev = hero; hero = u; clinkFx(s, s.x - ex / d * 5, cy_); hero = prev; sfx.clink(); hitstop = Math.max(hitstop, .05);
  fx.push({k: 'ring', x: s.x, y: cy_, r0: 3, r1: 16, t: 0, max: .32, col: TOX, w: 1});
  for (let i = 0; i < 8; i++) puff(s.x + rnd(-5, 5), cy_ + rnd(-6, 6), rnd(-30, 30), rnd(-26, 6), `rgba(${TOX},A)`, 0, 0, .5, 1);
  if (shove && !s.K.rooted) { s.vx = ex / d * 240; s.vy = ey / d * 170; shakeT = Math.max(shakeT, .14); if (s.state === 'windup') { s.state = 'notice'; toks.delete(s); s.cd = 1; } }
  if (u === BOY) { if (!shove) { u.kx = -ex / d * 80; u.ky = -ey / d * 60; } u.combo = 0; u.comboT = 0; u.atkBuf = 0; u.broke = true; u.grace = null; }
}
// the bloom's shut bud: a poke makes it snap at you (no harm to it)
function d3Poke(s, u) {
  if (s.bl === 'shut') { s.bl = 'rustle'; s.blT = .26; d3Snd('rustle', s.x, s.y); }
  for (let i = 0; i < 5; i++) puff(s.x + rnd(-4, 4), s.y - rnd(6, 16), rnd(-16, 16), rnd(-14, 0), 'rgba(170,210,190,A)', 0, 0, .4, 1);
  if (u === BOY) { const ex = BOY.x - s.x, ey = BOY.y - s.y, d = hyp(ex, ey) || 1; BOY.kx = ex / d * 60; BOY.ky = ey / d * 45; BOY.combo = 0; BOY.comboT = 0; }
}
// the colony, hit in clean air: it bursts apart into runners
function d3Split(s) {
  D3.splits++; d3Snd('split', s.x, s.y); hitstop = Math.max(hitstop, .05); toks.delete(s);
  const g_ = {id: D3.splits, t: 0}; spirits = spirits.filter(q => q !== s); s.gone = true;
  for (let i = 0; i < (s.n || 4); i++) { const a = -2.4 + i * 1.1 + rnd(-.2, .2); d3Make('runner', s.x + Math.cos(a) * 6, s.y + Math.sin(a) * 4, {now: true, g: g_, vx: Math.cos(a) * 90, vy: Math.sin(a) * 60}); }
  fx.push({k: 'ring', x: s.x, y: s.y - 6, r0: 3, r1: 22, t: 0, max: .35, col: '220,235,200', w: 1});
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28; puff(s.x, s.y - 6, Math.cos(a) * 50, Math.sin(a) * 30, i % 2 ? `rgba(${TOX},A)` : 'rgba(220,220,200,A)', 0, 0, .5, 1); }
}
// a clean hit (it's in clean air: it's open). The spirit wood's numbers: jab 1, kick 2, heavy 2, dash 2, dream counter 2-3.
function d3Land(s, P) {
  const E = ENCOUNTERS.shrine, [ddx, ddy] = DIRV[hero.dir], m = hyp(ddx, ddy) || 1, cy_ = s.y - s.z - 6, mv = hero.move, heavy = mv === 'heavy', fin = mv === 'kick';
  const push = pw => { if (s.K.rooted) return; s.vx = ddx / m * pw; s.vy = ddy / m * pw * .7; };
  stats.hits++; D3.cleanHits++; s.hitT = .14;
  if (hero.cp <= 0 && (mv === 'jab1' || mv === 'dash' || mv === 'heavy' || (mv === 'jab2' && !hero.grace))) hero.grace = {s, t: E.graceT};
  const hx_ = P ? (P.fx + s.x) / 2 : s.x, hy_ = P ? (P.fy + cy_) / 2 : cy_, g0 = s.K.glow; s.K.glow = CLEAN_A;
  hitstop = Math.max(hitstop, heavy || fin ? .075 : .04); sparks(s, hx_, hy_, heavy || fin ? 14 : 8); if (heavy || fin) shakeT = Math.max(shakeT, heavy ? .2 : .14);
  let n;
  if (hero.cp > 0) { const c = slip.cfg; n = hero.cp > c.counterWindow - c.quick ? c.counterSteps[1] : c.counterSteps[0]; hero.cp = 0; slip.counterT = 0; hitstop = .09; shakeT = Math.max(shakeT, .26); push(170);
    fx.push({k: 'ring', x: s.x, y: cy_, r0: 4, r1: 34, t: 0, max: .45, col: '230,214,255', w: 2}); }
  else if (heavy) { n = E.calm.heavy; push(E.heavyPush); }
  else { n = E.calm[mv] || 1; push(fin ? E.kickPush : E.soothePush); }
  s.steps = Math.max(0, s.steps - n); s.soft = .7; s.lastDrop = n; chime(s.x, cy_, CLEAN_A, fin ? 9 : 6); stats.calmHits++; gainSlip(); s.K.glow = g0;
  if (s.steps <= 0) calmIt(s);
  else if (heavy) daze(s, E.heavyDaze);
  else if (s.state !== 'dazed' && !s.K.rooted && s.state !== 'windup') { s.state = 'hurt'; s.t = fin ? .4 : .5; s.backAfter = fin || mv === 'dash' ? .7 : .35; if (s.kind === 'mourner') s.mt = 0; }
}
function calmIt(s) { s.state = 'calm'; s.calmT = .7; shakeT = Math.max(shakeT, .12); stats.calmed++; toks.delete(s); s.mt = 0;
  for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; puff(s.x, s.y - s.z - 8, Math.cos(a) * 60, Math.sin(a) * 36, i % 2 ? 'rgba(220,240,255,A)' : `rgba(${CLEAN},A)`, 0, 0, .8, 1); } }

// ---- start / restart the room ---------------------------------------------------------------------------------------------------
function startRun() { d3Start(); }
function buildPick() { d3Start(); }
function d3Start() {
  const R = D3ROOM; D3.room = R; fumeInit(R); if (!R.floorC) R.floorC = d3Paint(R);
  Object.assign(D3, {t: 0, s: {}, exitOpen: false, exitK: 0, quiet: 0, thin: 1, thinTo: 1, scent: [], scentT: 0, motes: [], cleared: 0, spawned: 0, hurtN: 0, fumeHurt: 0, bounces: 0, cleanHits: 0,
    tailHits: 0, floods: 0, splits: 0, regroups: 0, snaps: 0, revT: 0, prevH: 8, won: false, lost: false}); D3.spores.clear();
  const [sx, sy] = R.start;
  Object.assign(BOY, {hearts: 8, hmax: 8, x: sx, y: sy, dir: 1, walk: 0, moving: false, punch: 0, z: 0, inv: 1, flash: 0, kx: 0, ky: 0, dodge: null, dodgeCd: 0, down: 0, trail: [],
    move: 'jab1', combo: 0, comboT: 0, atkBuf: 0, held: 0, charge: null, charged: false, dashOk: 0, dashQ: false, cp: 0, grace: null, expo: 0,
    ain: {punch: false, tap: false, was: false}, ai: {t: 0, cd: 0, cd2: 2, hold: 0, mv: false, wd: 1, wt: 0}});
  units = [BOY]; lead = 0; hero = BOY;
  const Rg = makeCrew('ranger', sx + 22, sy + 4); Rg.dir = 1; Rg.expo = 0; Rg.ai.cd = 1.5; units.push(Rg);
  spirits = []; shots.length = 0; orbs.length = 0; arrows.length = 0; fx.length = 0; parts.length = 0; timers = []; toks.clear(); tokCd = 0; spawnN = 0;
  slip.on = false; slip.meter = 1; slip.k = 0; slip.counterT = 0; slip.ghosts = []; hitstop = 0; pass = null; focusS = null; chain.n = 0; chain.used.clear(); PIN.punch = PIN.tap = PIN.was = false;
  for (const k in stats) stats[k] = 0;
  wave = 1; calmed = 0; spawnQ = []; CAM.snap = true; mode = 'play'; showScreen(null); anim = 0; banner = {t: 0, text: '', sub: ''}; shakeT = 0;
  fit();
}
function d3Over() {
  if (mode === 'over') return; mode = 'over';
  document.getElementById('ovHead').textContent = 'ROOM CLEARED';
  document.getElementById('ovWaves').textContent = Math.round(D3.t) + 's';
  document.getElementById('ovLine').textContent = [D3.cleared + ' spirits cleared', 'hit ' + D3.hurtN + (D3.hurtN === 1 ? ' time' : ' times'), D3.bounces + ' blows lost in the fumes'].join(' · ');
  showScreen('over');
}
addEventListener('keydown', e => {
  if (e.code === 'KeyR' && D3.room && (mode === 'play' || mode === 'ending' || mode === 'over' || mode === 'paused')) { e.preventDefault(); d3Start(); }
  else if (mode === 'over' && (e.code === 'Enter' || e.code === 'Space')) { e.preventDefault(); d3Start(); } });

// ---- the room's beats: one mourner first (the lesson), then the blooms and the pufflings, then a mourner with two trails -----------
// each fight won, the air is a little cleaner, and the boy gets a breath back: you can see how far you've come
function thinner(k) { D3.thinTo = k; BOY.hearts = Math.min(8, BOY.hearts + 2); D3.prevH = BOY.hearts; d3Snd('clear', BOY.x, BOY.y, .5); for (let i = 0; i < 24; i++) D3.motes.push({x: CAM.x + Math.random() * VW, y: CAM.y + Math.random() * VH, t: 0, max: rnd(1, 2), vy: -rnd(8, 16), ph: Math.random() * 6, up: true}); }
function d3Script(rdt) {
  const S = D3.s, B = BOY; if (!S.step) { S.step = D3.cp || 1; D3.cp = 0; S.t = 1.1; D3.thinTo = [1, 1, .9, .78][S.step]; }
  if (D3.exitOpen || D3.won || mode !== 'play') return;
  if (S.t > 0) { S.t -= rdt; if (S.t <= 0) {
    if (S.step === 1) { S.a = d3Make('mourner', 474, 366, {steps: 4, firstFlood: 13}); }
    if (S.step === 2) { d3Make('bloom', 300, 326, {now: false}); later(1.2, () => d3Make('colony', 226, 262, {K: d3ColonyK()})); }
    if (S.step === 3) { d3Make('mourner', 552, 214, {steps: 3, firstFlood: 7}); later(1.4, () => d3Make('trail', 548, 166, {K: d3TrailK()})); }
    S.at = D3.t; } return; }
  const alive = d3Alive();
  if (S.step === 1 && alive === 0 && D3.t - S.at > 2) { S.step = 2; S.t = 1; thinner(.9); }
  else if (S.step === 2 && alive === 0 && D3.t - S.at > 4) { S.step = 3; S.t = 1; thinner(.78); }
  else if (S.step === 3 && alive === 0 && D3.t - S.at > 3) { S.step = 4; D3.won = true; D3.quiet = 0; }
}
const d3ColonyK = () => ({speed: 0, range: 0});
const d3TrailK = () => ({speed: 0, keep: 24, range: 54, wind: .72, recover: .95, cool: 1.8, attack: 'lunge', lunge: 185});

// ---- the loop -------------------------------------------------------------------------------------------------------------------
function d3Update(rdt) {
  rdt = Math.max(0, rdt);
  if (pressed.esc && mode === 'play') { mode = 'paused'; showScreen('pause'); for (const k in keys) keys[k] = false; PIN.punch = false; return; }
  hero = BOY;
  const [ws, hs] = slipStep(rdt), wdt = rdt * ws, dt = rdt * hs;
  anim += wdt; fxStep(rdt); banner.t -= rdt; D3.t += rdt;
  for (let i = timers.length - 1; i >= 0; i--) { timers[i].t -= rdt; if (timers[i].t <= 0) { const f = timers[i].f; timers.splice(i, 1); f(); } }
  const L = units[lead];
  for (const u of units) {
    const me = u === L, udt = u === BOY && me ? dt : wdt;
    let ix = 0, iy = 0, run = false;
    if (me && mode === 'play') { ix = (keys.right ? 1 : 0) - (keys.left ? 1 : 0); iy = (keys.down ? 1 : 0) - (keys.up ? 1 : 0); run = !!keys.run; }
    else if (!u.down && mode === 'play' && ws > 0) [ix, iy] = allyAI(u, udt);
    if (!me && ws === 0) continue;
    hero = u;
    if (u === BOY) { IN = me ? PIN : u.ain; attackStep(rdt, udt, ix, iy); graceStep(udt); IN = PIN; }
    else rangerStep(u, udt);
    bodyStep(u, udt, ix, iy, run);
  }
  hero = BOY;
  const up = units.filter(u => !u.down);
  for (let i = 0; i < up.length; i++) for (let j = i + 1; j < up.length; j++) { const a = up[i], b = up[j]; let ex = b.x - a.x, ey = (b.y - a.y) * .95, d = hyp(ex, ey);
    if (d >= 15) continue; if (d < .01) { ex = 1; ey = 0; d = 1; } const p = (16 - d) / 2, nx = ex / d, ny = ey / d / .95, la = isLead(a) ? .3 : 1, lb = isLead(b) ? .3 : 1;
    moveBy2(a, -nx * p * la, -ny * p * la); moveBy2(b, nx * p * lb, ny * p * lb); }
  d3TailCheck();
  spiritStep(wdt); hero = BOY;
  arrowStep(wdt);
  const LS = spirits.filter(s => s.state !== 'calm' && s.state !== 'rise');
  for (let i = 0; i < LS.length; i++) for (let j = i + 1; j < LS.length; j++) { const a = LS[i], b = LS[j], r = (a.K.r + b.K.r) * .75 + 3; let ex = b.x - a.x, ey = (b.y - a.y) * 1.3, d = hyp(ex, ey);
    if (d >= r) continue; if (d < .01) { ex = 1; ey = 0; d = 1; } const p = (r - d) / 2, ka = a.K.rooted ? 0 : b.K.rooted ? 2 : 1, kb = b.K.rooted ? 0 : a.K.rooted ? 2 : 1;
    moveSpirit(a, -ex / d * p * ka, -ey / d * p / 1.3 * ka); moveSpirit(b, ex / d * p * kb, ey / d * p / 1.3 * kb); }
  for (const s of LS) if (!(s.state === 'attack' && s.atk === 'lunge') && !s.K.rooted) for (const u of up) { const ex = s.x - u.x, ey = (s.y - u.y) * 1.3, d = hyp(ex, ey), r = s.K.r * .6 + 6;
    if (d < r) { const n = d || 1; moveSpirit(s, (d ? ex / n : 1) * (r - d), (d ? ey / n : 0) * (r - d) / 1.3); } }
  for (const s of LS) if (s.K.rooted) for (const u of up) { const ex = u.x - s.x, ey = (u.y - s.y) * 1.3, d = hyp(ex, ey), r = 9; if (d < r) moveBy2(u, ex / (d || 1) * (r - d), ey / (d || 1) * (r - d) / 1.3); }
  d3Kinds(rdt, wdt);
  fumeStep(rdt, wdt);
  d3Expose(rdt, wdt);
  for (let i = orbs.length - 1; i >= 0; i--) if (orbs[i].taken) orbs.splice(i, 1);
  partsStep(wdt);
  if (mode === 'play' || mode === 'ending') { d3Script(rdt); d3Common(rdt); }
  calmed = stats.calmed;
}
// the boy leaves a scent (the trails hunt along it)
function d3Common(rdt) {
  const B = BOY;
  if ((D3.scentT -= rdt) <= 0) { D3.scentT = .08; D3.scent.push({x: B.x, y: B.y, t: D3.t}); if (D3.scent.length > 50) D3.scent.shift(); }
  // the quiet beat: the hall's last mutant reverts > a hush > the air thins > the arch opens
  if (D3.won && !D3.exitOpen) { D3.quiet += rdt;
    if (D3.quiet > .4 && D3.thinTo > .62) { D3.thinTo = .62; for (let i = 0; i < 40; i++) D3.motes.push({x: CAM.x + Math.random() * VW, y: CAM.y + Math.random() * VH, t: 0, max: rnd(1, 2), vy: -rnd(8, 16), ph: Math.random() * 6, up: true}); }
    if (D3.quiet > 1.4) { D3.exitOpen = true; d3Snd('clear', B.x, B.y); } }
  if (D3.exitOpen) { D3.exitK = Math.min(1, D3.exitK + rdt * .6); const [ex, ey] = D3.room.exit;
    if (mode === 'play' && hyp(B.x - ex, B.y - ey - 12) < 20) { mode = 'ending'; d3Snd('revert', B.x, B.y); later(1.0, d3Over); } }
  if (B.hearts < D3.prevH) { D3.hurtN += D3.prevH - B.hearts; d3Snd('hurt', B.x, B.y); } D3.prevH = B.hearts;
  const Rg = units.find(u => u.id === 'ranger');                                       // the Ranger down: stand by him and he gets up
  if (Rg && Rg.down) { if (!B.down && hyp(B.x - Rg.x, B.y - Rg.y) < 20) { D3.revT += rdt; if (D3.revT > 1.3) { Rg.down = 0; Rg.hearts = 3; Rg.inv = 2; Rg.expo = 0; D3.revT = 0; ring(Rg.x, Rg.y - 14, 22, AMBER, 1); } } else D3.revT = Math.max(0, D3.revT - rdt); }
}
// the fumes hurt: breathe them too long and you lose a heart (a dodge holds your breath)
function d3Expose(rdt, wdt) {
  for (const u of units) { if (u.down || mode !== 'play') continue;
    const d = fumeAt(u.x, u.y - 3);
    if (d > FUME_T && !u.dodge) { u.expo = (u.expo || 0) + wdt * (.36 + (d - FUME_T) * .8); if (Math.random() < wdt * 6) puff(u.x + rnd(-4, 4), u.y - rnd(4, 18), rnd(-6, 6), -rnd(8, 16), `rgba(${TOX},A)`, 0, 0, .6, 1); }
    else u.expo = Math.max(0, (u.expo || 0) - rdt * .7);
    if (u.expo >= 1) { u.expo = .3; if (u.inv <= 0) { const prev = hero; hero = u; u.hearts = Math.max(0, u.hearts - 1); u.inv = .7; u.flash = .16; D3.fumeHurt++; stats.hurt++; d3Snd('cough', u.x, u.y);
      for (let i = 0; i < 10; i++) puff(u.x, u.y - 12, rnd(-30, 30), rnd(-26, 4), `rgba(${TOX},A)`, 0, 0, .6, 1);
      if (u.hearts === 0) { u.down = 1; stats.deaths++; downed(u); } hero = prev; } } }
}
// a punch on a trail's drifting tail: it loses your scent
function d3TailCheck() {
  const B = BOY; if (!B.punch || B.hitDone) return; hero = B; const P = punchPose(); if (!P.live) return;
  for (const s of spirits) { if (s.kind !== 'trail' || s.state === 'calm' || s.state === 'rise') continue; const [tx, ty] = d3TailPt(s), dt_ = hyp(P.fx - tx, P.fy - ty), dh = hyp(P.fx - s.x, P.fy - (s.y - 12));
    const bt = hyp(B.x - tx, B.y - 10 - ty), bh = hyp(B.x - s.x, B.y - s.y);                     // you're on its tail side (behind it): the blow catches the tail
    if ((dt_ < 12 && dt_ < dh) || (bt < 18 && bt < bh && Math.min(dt_, dh) < 22)) { B.hitDone = true; d3Tail(s); return; } }
}
function d3Tail(s) {
  D3.tailHits++; s.lost = 3.2; s.cd = 1.2; toks.delete(s); if (s.state === 'windup') { s.state = 'notice'; } hitstop = Math.max(hitstop, .04);
  const [tx, ty] = d3TailPt(s); d3Snd('lost', s.x, s.y);
  for (let i = 0; i < 14; i++) { const a = rnd(0, 6.28); puff(tx, ty, Math.cos(a) * 40, Math.sin(a) * 26, `rgba(${TOX},A)`, 0, 0, .7, 1); }
  fx.push({k: 'ring', x: tx, y: ty, r0: 2, r1: 12, t: 0, max: .3, col: '230,255,210', w: 1});
}
// each kind's own nature (the engine runs the states; this moves them and runs the tells it doesn't have)
function d3Kinds(rdt, dt) {
  for (const s of spirits) {
    s.hitT = Math.max(0, s.hitT - rdt); s.dflash = Math.max(0, (s.dflash || 0) - rdt); s.pow = Math.max(0, s.pow - dt);
    if (s.state === 'calm') { if (!s.rv) { s.rv = {t: 0}; D3.cleared++; d3Snd('revert', s.x, s.y);
        stamp(FG.base, s.x, s.y, 30, -.5);                                                 // a cleared spirit takes a little stench with it
        for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28; fx.push({k: 'star', x: s.x, y: s.y - 14, vx: Math.cos(a) * 34, vy: Math.sin(a) * 20 - 8, t: 0, max: .8, col: i % 2 ? CLEAN : '230,244,255'}); } }
      s.rv.t += rdt; if (s.rv.t < .7 && Math.random() < rdt * 30) puff(s.x + rnd(-7, 7), s.y - s.z - rnd(4, 30), rnd(-10, 10), rnd(8, 22), `rgba(${TOX},A)`, 0, 0, .5, 1);   // the green sloughs off
      continue; }
    if (s.state === 'rise') continue;
    if (fumeAt(s.x, s.y) > FUME_T && FG.rot[fIdx(s.x, s.y)] + FG.flood[fIdx(s.x, s.y)] > .3 && s.kind !== 'mourner') s.pow = Math.max(s.pow, .6);   // the mourner's rot powers the others
    // the path it leaves (for the mourner's rot trail)
    const lp = s.path[s.path.length - 1]; if (hyp(s.x - lp.x, s.y - lp.y) >= 3) { s.path.push({x: s.x, y: s.y}); if (s.path.length > 44) s.path.shift();
      if (s.kind === 'mourner' && s.path.length > 6) { const q = s.path[s.path.length - 6]; stamp(FG.rot, q.x, q.y, 8, .5, .8); } }
    if (s.kind === 'mourner') d3Mourner(s, dt);
    else if (s.kind === 'bloom') d3Bloom(s, dt);
    else if (s.kind === 'runner') d3Runner(s, dt);
    else if (s.kind === 'trail') d3Trail(s, dt);
    else if (s.kind === 'colony') d3Colony(s, dt);
    if (s.pow > 0 && Math.random() < rdt * 10) puff(s.x + rnd(-6, 6), s.y - rnd(2, 12), 0, -rnd(10, 20), `rgba(${TOX},A)`, 0, 0, .5, 1);
  }
  spirits = spirits.filter(s => !(s.state === 'calm' && s.rv && s.rv.t > 2.1));
  // pufflings regroup: a group of runners that's still standing together again becomes a colony
  const groups = new Map(); for (const s of spirits) if (s.kind === 'runner' && s.state !== 'calm') { const k = s.ru.g; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(s); }
  for (const [g_, rs] of groups) { if (rs.length < 2 || g_.t < 5) continue; const cx = rs.reduce((a, s) => a + s.x, 0) / rs.length, cy = rs.reduce((a, s) => a + s.y, 0) / rs.length;
    if (rs.every(s => hyp(s.x - cx, s.y - cy) < 9)) { D3.regroups++; spirits = spirits.filter(s => !rs.includes(s)); const c = d3Make('colony', cx, cy, {now: true, K: {speed: 12, keep: 44, range: 96, wind: .95, recover: 1.1, cool: 2.8, attack: 'orb'}}); c.n = rs.length; D3.spawned--;
      d3Snd('split', cx, cy, .6); fx.push({k: 'ring', x: cx, y: cy - 6, r0: 18, r1: 3, t: 0, max: .35, col: TOX, w: 1}); } }
  for (const [g_] of groups) g_.t += dt;
}
// the mourner: slow, it drifts after you along the stench and leaves rot behind it. Arms up = its trail floods.
function d3Mourner(s, dt) {
  if (s.state === 'dazed' || s.state === 'hurt') { s.mt = 0; return; }
  const B = s.tgt && !s.tgt.down ? s.tgt : BOY, dB = hyp(B.x - s.x, (B.y - s.y) * 1.2);
  s.armsT = Math.max(0, (s.armsT || 0) - dt);
  if (s.mt > 0) { s.mt -= dt; if (s.mt <= 0) { d3Flood(s); s.armsT = .45; } return; }
  if (s.state !== 'notice') return;
  s.floodT -= dt;
  if (s.floodT <= 0 && dB < 120 && onScreen(s) && !B.down) { s.mt = 1.3; s.floodT = rnd(7.5, 9.5); d3Snd('moan', s.x, s.y); return; }
  if (dB < 24) return;
  const sp = 10 * dt; let best = null, bs = 1e9;
  for (let a = 0; a < 8; a++) { const an = a / 8 * 6.283, nx = s.x + Math.cos(an) * 6, ny = s.y + Math.sin(an) * 6; if (!walkable(nx, ny)) continue;
    const sc = Math.abs(hyp(B.x - nx, (B.y - ny) * 1.2) - 24) - 4 * Math.min(1, fumeAt(nx, ny) / FUME_T); if (sc < bs) { bs = sc; best = an; } }
  if (best != null) { s.wa = s.wa == null ? best : s.wa + Math.atan2(Math.sin(best - s.wa), Math.cos(best - s.wa)) * Math.min(1, dt * 3); moveSpirit(s, Math.cos(s.wa) * sp, Math.sin(s.wa) * sp * .8); }
}
function d3Flood(s) {
  D3.floods++; d3Snd('flood', s.x, s.y); shakeT = Math.max(shakeT, .22);
  for (const p of s.path.slice(-30)) stamp(FG.flood, p.x, p.y, 11, .9);
  stamp(FG.flood, s.x, s.y, 30, .95);
  fx.push({k: 'ring', x: s.x, y: s.y - 2, r0: 6, r1: 34, t: 0, max: .55, col: TOX, w: 2, gnd: true});
  for (let i = 0; i < 24; i++) { const a = i / 24 * 6.28; puff(s.x, s.y - 4, Math.cos(a) * 70, Math.sin(a) * 40, `rgba(${TOX},A)`, 0, 0, .8, 1); }
  for (const q of spirits) if (q !== s && q.state !== 'calm' && hyp(q.x - s.x, q.y - s.y) < 120) q.pow = 5;
}
// the bloom: looks harmless, shut. Step close and it snaps open (it bites); hit it while it's open.
function d3Bloom(s, dt) {
  s.blCd -= dt; s.blT -= dt;
  const near = units.filter(u => !u.down).map(u => [u, hyp(u.x - s.x, (u.y - s.y) * 1.25)]).sort((a, b) => a[1] - b[1])[0];
  if (s.bl === 'shut') { if (near && near[1] < 30 && s.blCd <= 0 && mode === 'play' && onScreen(s)) { s.bl = 'rustle'; s.blT = .42; d3Snd('rustle', s.x, s.y); } }
  else if (s.bl === 'rustle') { if (s.blT <= 0) { s.bl = 'open'; s.blT = 1.9; D3.snaps++; d3Snd('snap', s.x, s.y); fx.push({k: 'ring', x: s.x, y: s.y - 12, r0: 3, r1: 14, t: 0, max: .25, col: '230,255,220', w: 1});
      for (const u of units) if (!u.down && hyp(u.x - s.x, (u.y - s.y) * 1.25) < 21 && u.inv <= 0 && !u.dodge) { const prev = hero; hero = u; hurtHero(s.x, s.y); hero = prev; } } }
  else if (s.bl === 'open' && s.blT <= 0) { s.bl = 'shut'; s.blCd = 1.1; }
}
// the pufflings: a colony that waddles after you; close in, it swells and puffs a cloud of spores round itself (stench, and it hurts)
function d3Colony(s, dt) {
  s.ccd -= dt; if (s.state === 'dazed' || s.state === 'hurt') { s.ct = 0; return; }
  const B = s.tgt && !s.tgt.down ? s.tgt : BOY, d = hyp(B.x - s.x, (B.y - s.y) * 1.2);
  if (s.ct > 0) { s.ct -= dt; if (s.ct <= 0) { d3Snd('spore', s.x, s.y); stamp(FG.flood, s.x, s.y - 2, 22, .85); fx.push({k: 'ring', x: s.x, y: s.y - 4, r0: 4, r1: 24, t: 0, max: .45, col: TOX, w: 1, gnd: true});
      for (let i = 0; i < 18; i++) { const a = i / 18 * 6.28; puff(s.x, s.y - 8, Math.cos(a) * 46, Math.sin(a) * 28 - 6, `rgba(${TOX},A)`, 0, 0, .7, 1); }
      for (const u of units) if (!u.down && hyp(u.x - s.x, (u.y - s.y) * 1.25) < 21 && u.inv <= 0 && !u.dodge) { const prev = hero; hero = u; hurtHero(s.x, s.y); hero = prev; } s.ccd = rnd(2.6, 3.2); } return; }
  if (s.state !== 'notice') return;
  if (d < 30 && s.ccd <= 0 && onScreen(s) && !B.down) { s.ct = .95; return; }
  if (d > 16) { const ex = B.x - s.x, ey = B.y - s.y, n = hyp(ex, ey) || 1, sp = 15 * (s.pow > 0 ? 1.35 : 1) * dt; moveSpirit(s, ex / n * sp, ey / n * sp); s.face = ex > 0 ? 1 : -1; }
}
// a runner: scatters from you, then (after a few seconds) runs back to the others
function d3Runner(s, dt) {
  s.ru.t += dt; if (s.state !== 'notice' && s.state !== 'hurt') return;
  const sp = (s.ru.g.t > 5 ? 30 : 34) * dt; let tx, ty;
  if (s.ru.g.t > 5) { const rs = spirits.filter(q => q.kind === 'runner' && q.ru.g === s.ru.g && q.state !== 'calm'); tx = rs.reduce((a, q) => a + q.x, 0) / rs.length; ty = rs.reduce((a, q) => a + q.y, 0) / rs.length;
    if (rs.length < 2) {                                                                     // the last one, alone: it wanders out to clean ground, lost
      if (!s.home || fumeAt(s.home[0], s.home[1]) > FUME_T * .6) { s.home = null; for (let r = 6; r <= 120 && !s.home; r += 6) for (let a = 0; a < 6.28; a += .4) { const px = s.x + Math.cos(a) * r, py = s.y + Math.sin(a) * r * .8; if (walkable(px, py) && fumeAt(px, py) < FUME_T * .5) { s.home = [px + Math.cos(a) * 8, py + Math.sin(a) * 6]; break; } } }
      if (s.home) { tx = s.home[0] + Math.sin(D3.t * 2 + s.i) * 6; ty = s.home[1] + Math.cos(D3.t * 1.7 + s.i) * 4; } else tx = undefined; } }
  if (tx === undefined) { const u = units.filter(q => !q.down).sort((a, b) => hyp(a.x - s.x, a.y - s.y) - hyp(b.x - s.x, b.y - s.y))[0]; if (!u) return;
    const ex = s.x - u.x, ey = s.y - u.y, d = hyp(ex, ey) || 1; if (d > 90) { s.face = ex > 0 ? -1 : 1; return; }
    let best = null, bs = -1e9; for (let a = 0; a < 12; a++) { const an = a / 12 * 6.283 + Math.sin(D3.t * 2 + s.i) * .3, nx = s.x + Math.cos(an) * 12, ny = s.y + Math.sin(an) * 9; if (!walkable(nx, ny)) continue;   // they panic across clean ground
      const sc = hyp(nx - u.x, ny - u.y) - 40 * Math.min(1, fumeAt(nx, ny) / FUME_T) + (fumeAt(s.x, s.y) > FUME_T ? 0 : 0); if (sc > bs) { bs = sc; best = [nx, ny]; } }
    if (!best) return; [tx, ty] = best; }
  const ex = tx - s.x, ey = ty - s.y, d = hyp(ex, ey); if (d < 1) return;
  if (!moveSpirit(s, ex / d * Math.min(d, sp), ey / d * Math.min(d, sp))) moveSpirit(s, -ey / d * sp, ex / d * sp);
  s.face = ex > 0 ? 1 : -1;
}
// the trail: hunts you by smell, fast and weaving, along where you've just been. Hit its tail and it loses you.
function d3Trail(s, dt) {
  if (s.lost > 0) { s.lost -= dt; s.cd = Math.max(s.cd, .8); toks.delete(s);
    if (s.state === 'notice') { if (!s.wt || hyp(s.wt[0] - s.x, s.wt[1] - s.y) < 4 || Math.random() < dt * .5) s.wt = [s.x + rnd(-40, 40), s.y + rnd(-26, 26)];
      const ex = s.wt[0] - s.x, ey = s.wt[1] - s.y, d = hyp(ex, ey) || 1; moveSpirit(s, ex / d * 12 * dt, ey / d * 12 * dt); if (Math.abs(ex / d) > .25) s.mface = ex > 0 ? 1 : -1; } if (s.mface) s.face = s.mface;
    if (Math.random() < dt * 8) { const [tx, ty] = d3TailPt(s); puff(tx, ty, rnd(-10, 10), rnd(-8, 4), `rgba(${TOX},A)`, 0, 0, .6, 1); }
    if (s.lost <= 0) { s.sniffT = .2; } return; }
  if (s.state !== 'notice') return;
  if ((s.sniffT -= dt) <= 0) { s.sniffT = rnd(1.4, 2.4); d3Snd('sniff', s.x, s.y, .7); }
  const B = s.tgt || BOY; let sc = B;
  if (B === BOY) { const want = D3.t - .45; for (let i = D3.scent.length - 1; i >= 0; i--) if (D3.scent[i].t <= want) { sc = D3.scent[i]; break; } }
  const ex = sc.x - s.x, ey = sc.y - s.y, d = hyp(ex, ey) || 1, dB = hyp(B.x - s.x, B.y - s.y), sp = 36 * (s.pow > 0 ? 1.35 : 1) * dt;
  let mx;
  if (dB > 24) { const w = Math.sin(D3.t * 5.2 + s.i * 2) * .8, nx = ex / d - ey / d * w, ny = ey / d + ex / d * w, n = hyp(nx, ny) || 1; mx = nx / n;
    if (!moveSpirit(s, nx / n * sp, ny / n * sp * .85)) moveSpirit(s, ex / d * sp, ey / d * sp); }
  else { moveSpirit(s, -ey / d * sp * .4, ex / d * sp * .4); mx = -ey / d; }
  if (Math.abs(mx) > .25) s.mface = mx > 0 ? 1 : -1; if (s.mface) s.face = s.mface;                                        // it faces where it's going: its tail drifts behind
}

// ---- the Ranger on his own: keeps near the boy in CLEAN air, and only shoots what's out of the fumes ---------------------------
function allyAI(u, dt) {
  const A = u.ai; A.cd -= dt; if (u.id !== 'ranger') return [0, 0];
  const B = BOY, t = nearestSpirit(B.x, B.y, 220), side = u.x < B.x ? -1 : 1;
  let gx = B.x + side * 20, gy = B.y + 10, want = 10;
  if (t) { const ex = B.x - t.x, ey = B.y - t.y, n = hyp(ex, ey) || 1; gx = B.x + ex / n * 26 + side * 8; gy = B.y + ey / n * 18; }
  const R_ = D3.room; gx = clamp(gx, R_.x0 + 12, R_.x1 - 12); gy = clamp(gy, R_.y0 + 14, R_.y1 - 8);
  if (fumeAt(gx, gy) > FUME_T * .7 || !walkable(gx, gy)) { let bx = null, bd = 1e9;                 // find clean air near where he wants to be
    for (let r = 6; r <= 72 && bx == null; r += 6) for (let a = 0; a < 6.28; a += .45) { const x = gx + Math.cos(a) * r, y = gy + Math.sin(a) * r * .8; if (!walkable(x, y) || fumeAt(x, y) > FUME_T * .6) continue; const d = hyp(x - B.x, y - B.y); if (d < bd) { bd = d; bx = [x, y]; } }
    if (bx) [gx, gy] = bx; }
  const tg = nearestSpirit(u.x, u.y, 170, s => !d3Fumed(s) && !(s.kind === 'bloom' && s.bl !== 'open') && onScreen(s));
  if (tg && A.cd <= 0 && !u.dodge && mode === 'play') { d3Fire(u, tg); A.cd = rnd(1.0, 1.45); }
  const dist = hyp(gx - u.x, gy - u.y);
  if (!A.mv && dist > want + 8) A.mv = true; else if (A.mv && dist < want + 2) A.mv = false;
  let ix = 0, iy = 0;
  if (A.mv) { const [sx, sy] = steer(u, gx, gy), d8 = dirOf(sx, sy);
    if (d8 !== A.wd) { A.wt += dt; if (A.wt > .14 || !u.moving) { A.wd = d8; A.wt = 0; } } else A.wt = 0;
    [ix, iy] = DIRV[A.wd]; }
  return [ix, iy];
}
function d3Fire(u, t) { const tx = t.x, ty = t.y - t.z - 6, a = Math.atan2(ty - (u.y - 14), tx - u.x); u.dir = dirOf(Math.cos(a), Math.sin(a)); u.shotAnim = .25;
  arrows.push({x: u.x + Math.cos(a) * 8, y: u.y - 14 + Math.sin(a) * 6, vx: Math.cos(a) * 270, vy: Math.sin(a) * 270, life: 1.2, from: u, kind: 'arrow', home: t}); }

// ---- drawing --------------------------------------------------------------------------------------------------------------------
const HRdk = hrCan(W, H), dkx = HRdk.getContext('2d');
let FC = null, FCX = null, FID = null;
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);
const FCOL = [[0, 0, 0, 0], [70, 132, 58, 60], [90, 166, 68, 96], [126, 210, 82, 124], [182, 246, 116, 150]];
function d3Lights() {
  const Ls = [], L = (x, y, r, a = 1, sq = .62, rgb = null) => Ls.push({x, y, r, a, sq, rgb});
  for (const u of units) if (!u.down) L(u.x, u.y - 10, u === BOY ? 40 : 26, u === BOY ? 1 : .8, .8, u === BOY ? '255,170,90' : null);
  for (const o of D3.room.obs) { if (o[3] === 'brazier') L(o[0], o[1] - 16, 70 + (Math.floor(anim * 5 + o[0]) % 2) * 2, 1, .62, '90,150,255'); else if (o[3] === 'lantern') L(o[0], o[1] - 14, 34, .85, .62, '90,150,255'); else if (o[3] === 'roots') L(o[0], o[1] - 6, 26, .7, .62, '170,225,240'); }
  for (const [mx, my, ms] of D3.room.mush) L(mx, my - 4, 14 + ms * 4, .75, .62, '170,225,240');
  for (const o of D3.room.obs) if (o[3] === 'isle') L(o[0] + o[2] * .63, o[1] - 2, 16, .6, .62, '170,225,240');
  for (const s of spirits) if (s.rv) L(s.x, s.y - s.z - 14, 34 * Math.max(0, 1 - s.rv.t / 2.1), 1, .7, CLEAN);
  for (const o of arrows) L(o.x, o.y, 6, .8, .8);
  for (const o of orbs) if (!o.taken) L(o.x, o.y - 6, 9, .7, .8, '255,120,110');
  if (D3.exitOpen) { const [ex, ey] = D3.room.exit; L(ex, ey + 4, 54 * D3.exitK + 6, D3.exitK, .62, '150,200,255'); }
  return Ls;
}
function hrCut(Lt) { const bands = [[1, .45], [.74, .7], [.48, 1]];
  for (const [k, a] of bands) { const rx = Lt.r * k, ry = Math.max(1, Math.round(rx * Lt.sq)); dkx.fillStyle = `rgba(0,0,0,${(a * Lt.a).toFixed(3)})`; const x = Math.round(Lt.x), y = Math.round(Lt.y);
    for (let j = -ry; j <= ry; j++) { const hw = Math.round(rx * Math.sqrt(Math.max(0, 1 - (j / (ry + .5)) ** 2))); if (hw > 0) dkx.fillRect(x - hw, y + j, hw * 2 + 1, 1); } } }
function d3Dark(Ls) {
  const cx = Math.floor(CAM.x) - 4, cy = Math.floor(CAM.y) - 4, w = VW + 8, h = VH + 8;
  dkx.globalCompositeOperation = 'source-over'; dkx.clearRect(cx, cy, w, h); dkx.fillStyle = 'rgba(2,4,8,.5)'; dkx.fillRect(cx, cy, w, h);
  dkx.globalCompositeOperation = 'destination-out';
  for (const Lt of Ls) if (Lt.x + Lt.r > cx && Lt.x - Lt.r < cx + w && Lt.y + Lt.r > cy && Lt.y - Lt.r < cy + h) hrCut(Lt);
  dkx.globalCompositeOperation = 'source-over'; g.drawImage(HRdk, cx, cy, w, h, cx, cy, w, h);
}
// the stench: AIR. Two soft translucent haze layers (a slow low teal-green body, faster pale wisps over it) rendered at a third of
// the resolution and smoothed up, so its edges are soft and the floor reads through; then the crisp breathing seam where blows
// start to bounce, drawn on top. Never over anyone: everyone is drawn on top of it.
let FL = null, FLX = null, FLD = null;
function d3Fumes() {
  const cx = Math.floor(CAM.x), cy = Math.floor(CAM.y), w = VW + 2, h = VH + 2, t = anim, nz = FG.noise, S = 3;
  const ox = Math.floor(cx / S) * S - S, oy = Math.floor(cy / S) * S - S, lw = Math.ceil(w / S) + 3, lh = Math.ceil(h / S) + 3;
  if (!FL || FL.width !== lw || FL.height !== lh) { FL = hrCan(lw, lh); FLX = FL.getContext('2d'); FLD = FLX.createImageData(lw, lh); }
  const d = FLD.data; d.fill(0);
  for (let j = 0; j < lh; j++) for (let i = 0; i < lw; i++) { const x = ox + i * S, y = oy + j * S, sf = caveAt(CAVE.soft, x, y); if (sf <= 0) continue;
    const v = fumeLerp(x, y) * sf; if (v < .1) continue;
    const k = clamp((v - .1) / .5, 0, 1), kk = k * k * (3 - 2 * k);
    const n1 = nz(x / 30 + t * .2, y / 20 - t * .11), n2 = nz(x / 12 - t * .46, y / 9 + t * .24);
    const aA = kk * (.3 + .7 * n1) * .22, aB = kk * Math.max(0, n2 - .45) * 1.8 * .2, a = aA + aB * (1 - aA);
    if (a < .01) continue; const q = (j * lw + i) * 4, wb = aB / a;
    d[q] = 104 + (206 - 104) * wb; d[q + 1] = 176 + (248 - 176) * wb; d[q + 2] = 128 + (140 - 128) * wb; d[q + 3] = Math.min(255, a * 255); }
  FLX.putImageData(FLD, 0, 0);
  g.imageSmoothingEnabled = true; g.drawImage(FL, 0, 0, lw, lh, ox - S / 2, oy - S / 2, lw * S, lh * S); g.imageSmoothingEnabled = false;
  // the seam: where the air turns to fumes (and blows start to bounce), a bright dashed line that breathes
  const br = .5 + .5 * Math.sin(t * 1.7), x0 = cx & ~1, y0 = cy & ~1, gw2 = (w >> 1) + 2, gh2 = (h >> 1) + 2, on = new Uint8Array(gw2 * gh2);
  for (let j = 0; j < gh2; j++) for (let i = 0; i < gw2; i++) { const x = x0 + i * 2, y = y0 + j * 2; on[j * gw2 + i] = caveAt(CAVE.mask, x, y) && fumeLerp(x, y) >= FUME_T ? 1 : 0; }
  for (let j = 0; j < gh2 - 1; j++) for (let i = 0; i < gw2 - 1; i++) { const a = on[j * gw2 + i]; if (a === on[j * gw2 + i + 1] && a === on[(j + 1) * gw2 + i]) continue;
    const x = x0 + i * 2, y = y0 + j * 2, r = on[j * gw2 + i + 1], b = on[(j + 1) * gw2 + i];                                    // clean air has a hard rim: pale and solid on its own side, sour and moving on the other
    const px = (X, Y, gas) => { g.fillStyle = gas ? ((X + Y + Math.floor(t * 8) * 2) % 8 < 5 ? `rgba(190,226,120,${(.4 + .35 * br).toFixed(2)})` : 'rgba(120,180,90,.25)') : 'rgba(176,220,246,.62)'; g.fillRect(X, Y, 1, 1); };
    if (a !== r) for (const q of [0, 1]) { px(x + 1, y + q, a); px(x + 2, y + q, r); } if (a !== b) for (const q of [0, 1]) { px(x + q, y + 1, a); px(x + q, y + 2, b); } }
  for (const m of D3.motes) { const q = m.t / m.max, al = Math.min(1, q * 4) * (1 - q) * .8;                                  // wisps curling up off the thick
    if (m.up) { g.fillStyle = `rgba(200,230,255,${al.toFixed(2)})`; g.fillRect(Math.round(m.x + Math.sin(m.ph + m.t * 4)), Math.round(m.y), 1, 1); continue; }
    for (let k = 0; k < (m.L || 1); k++) { g.fillStyle = `rgba(${k ? '150,226,100' : '200,255,150'},${(al * (k ? .4 : .7)).toFixed(2)})`; g.fillRect(Math.round(m.x + Math.sin(m.ph + m.t * 4 + k * .7) * 1.5), Math.round(m.y) + k, 1, 1); } }
  // the clean trail: cool, faint blue embers along her burned path
  for (const [x, y, ph] of FG.scorch) { if (x < cx || x > cx + w || y < cy || y > cy + h) continue; const k = Math.sin(anim * 1.7 + ph * 3);
    if (k > .55) { g.fillStyle = k > .9 ? 'rgba(200,230,255,.85)' : 'rgba(110,170,255,.6)'; g.fillRect(x, y - (k > .9 ? 1 : 0), 1, 1); } }
}
function d3FrameOf(s) {
  const S = D3.spr[s.H.spr];
  if (s.rv) return [S, S.clean[Math.abs(Math.floor(anim * 2.6 + s.i * .7)) % 2]];
  let tell = false;
  if (s.kind === 'mourner') tell = s.mt > 0 || s.armsT > 0;
  else if (s.kind === 'bloom') tell = s.bl === 'open';
  else if (s.kind === 'colony') tell = s.ct > 0;
  else tell = s.state === 'windup' || (s.state === 'attack' && s.atk === 'lunge');
  return [S, tell ? S.tell : S.idle[Math.abs(Math.floor(anim * 2.6 + s.i * .7)) % 2]];
}
function d3SprPos(s, F, flip) { let x = Math.round(s.x - (flip ? F.W - 1 - F.ax : F.ax)), y = Math.round(s.y - s.z - (F.H - 1));
  if (s.kind === 'bloom' && s.bl === 'rustle') x += Math.floor(anim * 30) % 2 ? 1 : -1;
  if (s.state === 'windup' && s.kind === 'trail') x += Math.floor(anim * 20) % 2;
  if (s.kind === 'mourner' && s.mt > 0) x += Math.floor(anim * 16) % 2;
  if (s.state === 'rise') y += Math.round((1 - s.ra) * 6);
  return [x, y]; }
function d3DrawSpirit(s) {
  if (!s.H) return drawSpirit(s);
  const [S, F] = d3FrameOf(s), flip = s.H.faceL ? s.face > 0 : s.face < 0 && s.kind !== 'bloom' && s.kind !== 'mourner', [x, y] = d3SprPos(s, F, flip);
  let a = s.state === 'rise' ? s.ra : 1;
  if (s.rv) { const t = s.rv.t; a = t < 1.3 ? 1 : Math.max(0, 1 - (t - 1.3) / .8);
    if (t < .55) { const [, M] = [S, S.idle[0]], [mx, my] = d3SprPos(Object.assign({}, s, {rv: null}), M, flip), k = clamp((t - .12) / .43, 0, 1);   // revert: white flash > the green fades off > its clean self
      if (t < .12) { g.drawImage(flip ? M.wf : M.w, mx, my); return; }
      g.globalAlpha = 1 - k; g.drawImage(flip ? M.f : M.n, mx, my); g.globalAlpha = k * .9; g.drawImage(flip ? M.wf : M.w, mx, my); g.globalAlpha = k; g.drawImage(flip ? F.f : F.n, x, y); g.globalAlpha = 1; return; }
    stepGlow(s.x, s.y - s.z - F.H * .45, F.W * .7, F.H * .5, CLEAN, .16 * a); }
  if (a <= 0) return;
  g.globalAlpha = a; g.drawImage(flip ? F.f : F.n, x, y); g.globalAlpha = 1;
  if (s.rv) return;
  if (s.hitT > 0) { g.globalAlpha = Math.min(1, s.hitT / .14) * .85; g.drawImage(flip ? F.wf : F.w, x, y); g.globalAlpha = 1; }
  // the toxic shell: a green outline while it stands in the fumes (blows glance off). Gone in clean air.
  if (s.dflash > 0) { const k = s.dflash / .3, r = Math.max(F.W, 14) * .5 + 3 + (1 - k) * 5; g.globalAlpha = k; pixEllipse(s.x, s.y - s.z - F.H * .45, r, r * .9 + F.H * .15, '#c8ff9a'); g.globalAlpha = k * .6; pixEllipse(s.x, s.y - s.z - F.H * .45, r + 2, r * .9 + F.H * .15 + 2, `rgb(${TOX})`); g.globalAlpha = 1; }
  if (s.state !== 'rise' && d3Fumed(s)) { const p = .45 + .25 * Math.sin(anim * 6 + s.i); g.globalAlpha = s.dflash > 0 ? 1 : p; g.drawImage(s.dflash > 0 && Math.floor(anim * 30) % 2 ? (flip ? F.owf : F.ow) : (flip ? F.of : F.o), x - 1, y - 1); g.globalAlpha = 1; }
}
// on the ground, under everyone: a bloom's reach while it rustles, a mourner's flood coming, the boy's breath in the fumes
function d3Ground() {
  for (const s of spirits) if (s.kind === 'bloom' && s.bl === 'rustle') { g.globalAlpha = .5; pixEllipse(s.x, s.y, 21, 16, '#dfffd0'); g.globalAlpha = 1; }
  for (const s of spirits) if (s.kind === 'mourner' && s.mt > 0) { const k = 1 - s.mt / 1.3; g.globalAlpha = .35 + .4 * k; pixEllipse(s.x, s.y, 8 + 22 * k, (8 + 22 * k) * .6, `rgb(${TOX})`); g.globalAlpha = 1; }
  for (const u of units) { if (u.down || (u.expo || 0) < .08) continue; const k = clamp(u.expo, 0, 1), x = Math.round(u.x), y = Math.round(u.y) + 1, n = 26;
    for (let i = 0; i < n; i++) { const a = i / n * 6.283 - 1.57; g.fillStyle = i / n < k ? (k > .7 && Math.floor(anim * 10) % 2 ? '#e4ffb0' : '#8fe05a') : 'rgba(20,30,16,.6)'; g.fillRect(Math.round(x + Math.cos(a) * 8), Math.round(y + Math.sin(a) * 3), 1, 1); } }
}
// over everyone: the pips of a hurt spirit, the bloom's reach while it rustles, the boy's breath in the fumes, the arch's glow
function d3Over_() {
  for (const s of spirits) { if (s.rv || s.state === 'rise' || s.kind === 'runner' || s.steps >= s.start) continue; const [, F] = d3FrameOf(s), n = Math.ceil(s.start / 2), on = Math.ceil(s.steps / 2), w = n * 4 + 1, x = Math.round(s.x - w / 2), y = Math.round(s.y - s.z - F.H - 4);
    g.fillStyle = 'rgba(8,10,20,.85)'; g.fillRect(x - 1, y - 1, w + 2, 5); for (let i = 0; i < n; i++) { g.fillStyle = i < on ? '#9fd4ff' : '#2c3254'; g.fillRect(x + 1 + i * 4, y, 3, 3); if (i < on) { g.fillStyle = '#e8f6ff'; g.fillRect(x + 1 + i * 4, y, 1, 1); } } }
  const Rg = units.find(u => u.id === 'ranger');
  if (Rg && Rg.down) { const x = Math.round(Rg.x), y = Math.round(Rg.y); g.globalAlpha = .4 + .3 * Math.sin(anim * 4); pixEllipse(x, y, 10, 4, `rgb(${AMBER})`); g.globalAlpha = 1;
    if (D3.revT > 0) { const k = D3.revT / 1.3; g.fillStyle = `rgb(${AMBER})`; for (let i = 0; i < 24 * k; i++) { const a = i / 24 * 6.283 - 1.57; g.fillRect(Math.round(x + Math.cos(a) * 12), Math.round(y - 6 + Math.sin(a) * 6), 1, 1); } } }
  for (const o of arrows) drawArrow(o);
  if (D3.exitOpen) { const [ex, ey] = D3.room.exit; for (let i = 0; i < 10; i++) { const a = anim * 1.5 + i; g.fillStyle = `rgba(170,215,255,${(.7 * D3.exitK).toFixed(2)})`; g.fillRect(Math.round(ex + Math.sin(a * 1.3) * 10), Math.round(ey + 6 - ((anim * 14 + i * 7) % 34)), 1, 1); }
    g.globalAlpha = D3.exitK * .8; g.fillStyle = '#5a9aff'; g.fillRect(ex - 11, ey - 30, 22, 30); g.fillStyle = '#a8d4ff'; g.fillRect(ex - 8, ey - 26, 16, 26); g.fillStyle = '#e8f6ff'; g.fillRect(ex - 4, ey - 20, 8, 20); g.globalAlpha = 1; }
}
function d3Cam(dt) { const U = units[lead], R = D3.room; if (!R) return;
  const fitX = (lo, hi, v, span) => hi - lo + 60 <= span ? (lo + hi) / 2 - span / 2 : clamp(v, lo - 30, hi + 30 - span);
  const tx = fitX(R.x0, R.x1, U.x - VW / 2, VW), ty = fitX(R.y0 - R.wallH, R.y1 + 12, U.y - 14 - VH / 2 - 26 * D3.exitK, VH);   // once the arch opens the view leans up toward it
  if (CAM.snap) { CAM.x = tx; CAM.y = ty; CAM.snap = false; } else { const k = Math.min(1, dt * 7); CAM.x += (tx - CAM.x) * k; CAM.y += (ty - CAM.y) * k; } }
function d3Draw() {
  if (!D3.room) return;
  TEXTQ = []; camStep(1 / 60); const Ls = d3Lights();
  g.save();
  if (shakeT > 0) g.translate(Math.round(rnd(-2, 2) * Math.min(1, shakeT * 6)), Math.round(rnd(-2, 2) * Math.min(1, shakeT * 6)));
  g.drawImage(D3.room.floorC, 0, 0);
  for (const Lt of Ls) if (Lt.rgb && Lt.r > 6) stepGlow(Lt.x, Lt.y + 4, Lt.r * .8, Lt.r * .8 * Lt.sq, Lt.rgb, (Lt.r > 60 ? .07 : .1) * Lt.a);
  for (const [mx, my, ms] of D3.room.mush) { const k = .5 + .5 * Math.sin(anim * 1.6 + mx);   // the mushrooms breathe light
    g.fillStyle = `rgba(221,247,254,${(.2 + .3 * k).toFixed(2)})`; g.fillRect(mx - ms, my - ms - 3, ms * 2 + 1, 1); }
  d3Dark(Ls);
  d3Fumes(); d3Ground();
  drawFx(true);
  const items = units.map(u => ({y: u.down ? u.y - 20 : u.y, d: () => u === BOY ? drawHeroItem() : drawCrew(u)}));
  for (const s of spirits) items.push({y: s.y, d: () => d3DrawSpirit(s)});
  for (const o of orbs) items.push({y: o.y, d: () => drawOrb(o)});
  for (const o of shots) items.push({y: o.y, d: () => drawShot(o)});
  for (const o of D3.room.obs) items.push({y: o[1], d: () => d3Prop(o)});
  items.sort((a, b) => a.y - b.y); for (const it of items) it.d();
  drawParts();
  d3Over_(); drawFx(false);
  dreamOverlay(); altOverlay();
  g.restore();
  g = gh; drawHUD(); g = gw;
  present();
}
function drawHUD() {
  g.clearRect(0, 0, VW, VH);
  const U = units[lead], x0 = 4, y0 = 4, pw = Math.max(HMAX, U.hmax) * 8 + 6;
  keyPlate(x0, y0, pw, 12); heartsRow(x0, y0, U);
  hero = BOY; drawSlipMeter(x0, y0 + 16);
  let py = y0 + 30;
  units.forEach((u, i) => { if (u === U) return; const w = u.hmax * 4 + 16; keyPlate(x0, py, w, 9); g.globalAlpha = u.down ? .4 : 1;
    pixNum(i + 1, x0 + 4, py + 2, '#c8b4ff'); heartsRow(x0 + 11, py + 3, u, true); g.globalAlpha = 1; py += 12; });
}
function fit() {   if (window.__zoom) { DPR = devicePixelRatio || 1; SC = window.__zoom; VW = Math.min(W, Math.ceil(innerWidth / SC)); VH = Math.min(H, Math.ceil(innerHeight / SC)); cv.width = Math.round(VW * SC * DPR); cv.height = Math.round(VH * SC * DPR); cv.style.width = Math.round(VW * SC) + 'px'; cv.style.height = Math.round(VH * SC) + 'px'; CAM.snap = true; return; }
  // the real game's scale (cap-dive: ~6x at 780px tall): about 144 world rows on screen
  DPR = devicePixelRatio || 1; SC = Math.max(2, Math.round(innerHeight / (window.__entOn ? 270 : 144)));   // outlands view at the entrance, close dungeon view inside
  VW = Math.min(W, Math.ceil(innerWidth / SC)); VH = Math.min(H, Math.ceil(innerHeight / SC));
  cv.width = Math.round(VW * SC * DPR); cv.height = Math.round(VH * SC * DPR); cv.style.width = Math.round(VW * SC) + 'px'; cv.style.height = Math.round(VH * SC) + 'px'; CAM.snap = true; }
fit();
window.__d3 = {D3, FG, get units() { return units; }, get spirits() { return spirits; }, get mode() { return mode; }, get shots() { return shots; }, BOY, start: d3Start, fumeAt, fumed: d3Fumed, slip, keys, stats,
  tail: d3TailPt, get cam() { return {x: CAM.x, y: CAM.y, w: VW, h: VH}; }};
