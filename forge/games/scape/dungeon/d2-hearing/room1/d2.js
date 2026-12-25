
// =====================================================================================================================
// Scape · Dungeon 2 · HEARING · the mine · Room 1 (24 Dec 2026). On the d3-smell engine: this file comes after d3.js and redeclares.
// His locks: pitch black, you can't see the floor, the lamp reaches arm's length; every sound comes FIRST (panned), its ring a beat
// later; only shadow creatures ring in this room; the Ranger plants to listen and the boy covers him. The dark is a substance.
// The rails that ran in under the boards outside are the way through: feel for them.
// =====================================================================================================================
const BEAT = .38;                                                       // the gap between hearing it and seeing its ring
const D2 = {rings: [], lamp: 30, lampTo: 30, plant: null, heard: null, noise: null, dark: null, stat: {sounds: 0, rings: 0, shots: 0, rangerHit: 0, grabs: 0}, log: []};
const D2SPR = {};
D3KINDS.masks = {name: 'Masks', spr: 'masks', r: 9, steps: 3, mover: true};
D3KINDS.hollow = {name: 'Hollow', spr: 'hollow', r: 11, steps: 5, faceL: true, mover: true};
D3KINDS.gathering = {name: 'Gathering', spr: 'gathering', r: 11, steps: 3, faceL: true, rooted: true};
const D2K = {masks: () => ({speed: 0, keep: 24, range: 52, wind: .85, recover: 1.1, cool: 2, attack: 'lunge', lunge: 175}), hollow: () => ({speed: 0, keep: 26, range: 60, wind: 1.0, recover: 1.4, cool: 2.4, attack: 'lunge', lunge: 215}), gathering: () => ({speed: 0, range: 0})};
const D2ROOM = {id: 2, x0: 178, y0: 184, x1: 594, y1: 440, wallH: 90, start: [400, 446], exit: [471, 118], obs: D2ROOMJ.obs, mush: [], seed: 71, trail: [], pockets: [], banks: []};
function loadAll(done) {
  const all = Object.assign({}, ASSETS); for (const k in D2A) all['d2:' + k] = D2A[k];
  const ks = Object.keys(all); let n = ks.length;
  for (const k of ks) { const im = new Image(); im.onload = () => { IMG[k] = im; if (--n === 0) { tintCrew(); d2Prep(); done(); } }; im.src = all[k]; }
}
function d2Prep() { for (const k of ['masks', 'hollow', 'gathering']) { const F = n => d3Frame(IMG['d2:sh-' + k + '-' + n]), a = k === 'hollow' ? [F('idle1'), F('idle1')] : [F('idle0'), F('idle1')]; a[1].ax = a[0].ax; const t = F('tell'); for (const q of [...a, t]) { q.rim = d2Rim(q.n, q); q.rimf = hrFlip(q.rim); q.hot = d2Edge(q.n, '#b9d2ff', false); q.hotf = hrFlip(q.hot); q.ech = d2Edge(q.n, '#8fbcf4', false); q.echf = hrFlip(q.ech); } if (t.W === a[0].W) t.ax = a[0].ax; D2SPR[k] = {idle: a, tell: t}; } }
function d2Edge(im, col, br) { const o = d3Tint(d3Outline(im), col), x = o.getContext('2d'), w = o.width, h = o.height, c = hrCan(w, h), y = c.getContext('2d'); y.drawImage(im, 1, 1); const p = y.getImageData(0, 0, w, h).data, A = (i, j) => i >= 0 && j >= 0 && i < w && j < h && p[(j * w + i) * 4 + 3] > 140 ? 1 : 0;   // a clean outer edge: holes in its smoke don't count
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (A(i - 1, j) + A(i + 1, j) + A(i, j - 1) + A(i, j + 1) > 1 && A(i - 1, j - 1) + A(i + 1, j - 1) + A(i - 1, j + 1) + A(i + 1, j + 1) < 3 || (br && D2N(i * .23, j * .23) > .56)) x.clearRect(i, j, 1, 1); return o; }
const d2Rim = im => d2Edge(im, '#2b3a5e', true);   // thin, broken, cold: only while it comes for you
function fumeAt() { return 0; }
function d3Walkable(x, y) {
  let ok = false; for (const [x0, y0, x1, y1] of D2ROOMJ.rects) if (x >= x0 + 8 && x <= x1 - 8 && y >= y0 + (y0 > 420 ? -10 : y0 === 96 ? 6 : 7) && y <= y1 - (y1 === 184 || y1 === 262 ? -9 : 5)) { ok = true; break; }
  if (!ok || y > 462 || (y < 196 && !D3.exitOpen && x > 440 && x < 502)) return false;
  for (const [ox, oy, r] of D2ROOM.obs) if (hyp(x - ox, (y - oy) * 1.5) < r + 3) return false;
  return true;
}

// ---- hearing: the sound now, its ring a beat later -----------------------------------------------------------------------------
Object.assign(D3SND, {
  masks: (a, o) => { for (const [t, f] of [[0, 620], [.085, 540], [.2, 690]]) { hrTone(a, o, t, 'triangle', f, f * .7, .07, .5, .002); hrNoise(a, o, t, .03, 'bandpass', 1900, 1300, 3, .5, .001); } },   // hollow wood knocking on wood
  hollow: (a, o) => { hrNoise(a, o, 0, .42, 'bandpass', 520, 260, 1.6, .9, .12); hrNoise(a, o, .1, .3, 'bandpass', 2600, 1500, 5, .22, .1); hrTone(a, o, .02, 'sine', 86, 58, .34, .5, .04); },             // something heavy dragged a step
  gathering: (a, o) => { for (const t of [0, .15, .3]) { hrTone(a, o, t, 'sine', 210, 120, .09, .7, .002); hrNoise(a, o, t, .035, 'lowpass', 1500, 500, 1, .6, .001); } },                                   // knuckles, three times, on stone
  breath: (a, o) => { hrNoise(a, o, 0, .7, 'bandpass', 700, 2100, 2.4, .55, .5); },                                                                                                               // it breathes in: it's coming
  snapj: (a, o) => { hrNoise(a, o, 0, .07, 'lowpass', 2600, 500, 1, 1, .001); hrTone(a, o, 0, 'square', 160, 70, .1, .2, .002); },
  bolt: (a, o) => { hrNoise(a, o, 0, .12, 'bandpass', 1800, 700, 1.4, .5, .002); hrTone(a, o, 0, 'triangle', 240, 110, .08, .25, .002); },
  gone: (a, o) => { [392, 523, 659].forEach((f, i) => hrTone(a, o, i * .1, 'sine', f, f * 1.01, .9, .09, .04)); hrNoise(a, o, 0, .8, 'highpass', 4200, 7000, .7, .05, .3); },
  drip: (a, o) => { hrTone(a, o, 0, 'sine', 900, 1500, .05, .16, .002); hrTone(a, o, .16, 'sine', 820, 1300, .04, .05, .002); },
  drain: (a, o) => { hrNoise(a, o, 0, 1.6, 'lowpass', 900, 120, 1, .5, .3); },
});
function d3Snd(type, x, y, vol = 1) { const L = units[lead] || BOY, dx = x - L.x, d = hyp(dx, (y - L.y) * 1.2), pan = clamp(dx / 95, -1, 1), v = vol * clamp(1.2 - d / 290, .16, 1);
  const a = hrAC(); if (a && D3SND[type]) { try { D3SND[type](a, hrOut(a, pan, v)); } catch (e) {} } }
function d2Sound(s, type, r = 74, vol = 1) { d3Snd(type, s.x, s.y, vol); D2.stat.sounds++; D2.heard = {x: s.x, y: s.y, s, t: D3.t};
  D2.log.push(['sound', type, +D3.t.toFixed(3)]); if (D2.log.length > 60) D2.log.shift();
  later(BEAT, () => { if (s.state === 'calm') return; D2.rings.push({x: s.x, y: s.y, t: 0, max: r / 78, r}); D2.stat.rings++; D2.log.push(['ring', type, +D3.t.toFixed(3)]); }); }

// ---- start -------------------------------------------------------------------------------------------------------------------------
function buildPick() { entStart(); }
function d3Start() {
  const R = D2ROOM; D3.room = R;
  Object.assign(D3, {t: 0, s: {}, exitOpen: false, exitK: 0, quiet: 0, cleared: 0, spawned: 0, hurtN: 0, revT: 0, prevH: 8, won: false, lost: false, bounces: 0, cleanHits: 0});
  Object.assign(D2, {rings: [], lamp: 30, lampTo: 30, plant: null, heard: null, drip: 2, stat: {sounds: 0, rings: 0, shots: 0, rangerHit: 0, grabs: 0}, log: []});
  const [sx, sy] = R.start;
  Object.assign(BOY, {hearts: 8, hmax: 8, x: sx, y: sy, dir: 1, walk: 0, moving: false, punch: 0, z: 0, inv: 1, flash: 0, kx: 0, ky: 0, dodge: null, dodgeCd: 0, down: 0, trail: [],
    move: 'jab1', combo: 0, comboT: 0, atkBuf: 0, held: 0, charge: null, charged: false, dashOk: 0, dashQ: false, cp: 0, grace: null, expo: 0,
    ain: {punch: false, tap: false, was: false}, ai: {t: 0, cd: 0, cd2: 2, hold: 0, mv: false, wd: 1, wt: 0}});
  units = [BOY]; lead = 0; hero = BOY;
  const Rg = makeCrew('ranger', sx + 21, sy + 8); Rg.dir = 1; units.push(Rg);
  spirits = []; shots.length = 0; orbs.length = 0; arrows.length = 0; fx.length = 0; parts.length = 0; timers = []; toks.clear(); tokCd = 0; spawnN = 0;
  slip.on = false; slip.meter = 1; slip.k = 0; slip.counterT = 0; slip.ghosts = []; hitstop = 0; pass = null; focusS = null; chain.n = 0; chain.used.clear(); PIN.punch = PIN.tap = PIN.was = false;
  for (const k in stats) stats[k] = 0;
  wave = 1; calmed = 0; spawnQ = []; CAM.snap = true; mode = 'play'; showScreen(null); anim = 0; banner = {t: 0, text: '', sub: ''}; shakeT = 0; fit();
}
function d3Over() { if (mode === 'over') return; mode = 'over'; document.getElementById('ovHead').textContent = 'ROOM CLEARED'; document.getElementById('ovWaves').textContent = Math.round(D3.t) + 's';
  document.getElementById('ovLine').textContent = [D3.cleared + ' shadows let go', 'hit ' + D3.hurtN + (D3.hurtN === 1 ? ' time' : ' times'), D2.stat.shots + ' bolts from the Ranger'].join(' · '); showScreen('over'); }
function d2Make(kind, x, y, o = {}) { const s = d3Make(kind, x, y, Object.assign({now: true, K: D2K[kind]()}, o)); s.alert = 0; s.cd = o.cd || 1.6; s.hop = o.hop == null ? rnd(.1, .6) : o.hop; s.hopS = 0; s.gt = 0; s.gs = 'wait'; s.onR = !!o.onR; return s; }

// ---- the room's beats: hear one > cover him > the hands under the floor -------------------------------------------------------------
const D2PLANT = [436, 344];
function d3Script(rdt) {
  const S = D3.s, B = BOY, Rg = units[1]; if (!S.step) { S.step = D3.cp || 1; S.t = D3.cp ? 1.2 : 2.2; D3.cp = 0; }
  if (D3.exitOpen || D3.won || mode !== 'play') return;
  if (S.t > 0) { S.t -= rdt; if (S.t > 0) return; S.at = D3.t;
    if (S.step === 1) d2Make('masks', 508, 372, {hop: 0, far: true});
    if (S.step === 2) { D2.plant = {x: D2PLANT[0], y: D2PLANT[1], on: false, broke: 0, cd: 1.4}; }
    if (S.step === 3) { D2.plant = null; d2Make('gathering', 498, 212, {hop: 1.1}); S.last = d2Make('hollow', 372, 250, {hop: .2}); }   // the last one, and it sounds like it: the big one, dragging itself in front of the way on
    return; }
  const alive = d3Alive();
  if (S.step === 1 && !alive && D3.t - S.at > 1.5) { S.step = 2; S.t = 1.6; }
  else if (S.step === 2) { const P = D2.plant;
    if (P && P.on && !S.sent) { S.sent = 1; S.at = D3.t; d2Make('masks', 566, 346, {hop: .5, onR: true}); later(3.4, () => { d2Make('masks', 330, 352, {hop: 0, onR: true}); S.all = true; }); }
    if (S.sent && S.all && !alive) { S.step = 3; S.t = 2.4; } }
  else if (S.step === 3 && S.last && (S.last.state === 'calm' || !spirits.includes(S.last))) { S.step = 4; for (const s of spirits) if (s.state !== 'calm') calmIt(s); D3.won = true; D3.quiet = 0; }   // when the big one goes, the hands by the door let go with it
}
function targetFor(s) { const R = units[1]; return s.tgt = s.onR && R && !R.down && D2.plant ? R : !BOY.down ? BOY : R || BOY; }

// ---- each one's nature: sound first, ring a beat later, and only then does it move, under its own ring --------------------------
function d3Kinds(rdt, dt) {
  for (const s of spirits) {
    s.hitT = Math.max(0, s.hitT - rdt);
    if (s.state === 'calm') { if (!s.rv) { s.rv = {t: 0}; D3.cleared++; d3Snd('gone', s.x, s.y); }
      s.rv.t += rdt; if (s.rv.t < 1.3) for (let i = 0; i < 2; i++) if (Math.random() < rdt * 40) puff(s.x + rnd(-12, 12), s.y - rnd(2, 34), rnd(-6, 6), -rnd(14, 34), Math.random() < .6 ? 'rgba(150,190,255,A)' : 'rgba(226,238,255,A)', 0, 0, 1, 1); continue; }
    const T = targetFor(s), dx = T.x - s.x, dy = T.y - s.y, d = hyp(dx, dy) || 1;
    if (s.kind === 'gathering') { d2Gather(s, rdt, dt); continue; }
    if (s.state === 'windup' && !s.breathed) { s.breathed = true; d2Sound(s, 'breath', 40, 1.1); } if (s.state !== 'windup') s.breathed = false;
    if (s.state !== 'notice') { s.hopS = 0; s.hop = Math.max(s.hop, .35); continue; }
    if (s.hopS > 0) { s.hopS -= dt; const k = 62 * dt; const side = Math.sin(s.i * 2.1 + s.n0) * .55; if (d > 26) { if (!moveSpirit(s, (dx / d - dy / d * side) * k, (dy / d + dx / d * side) * k * .85)) moveSpirit(s, dx / d * k, dy / d * k); } }
    if ((s.hop -= dt) <= 0) { s.n0 = (s.n0 || 0) + 1; d2Sound(s, s.kind, s.kind === 'hollow' ? 96 : 78); s.hop = (s.kind === 'hollow' ? 1.9 : 1.5) - (d < 70 ? .35 : 0); later(BEAT + .05, () => { if (s.state === 'notice') s.hopS = s.kind === 'hollow' ? .5 : .42; }); }
  }
}
function d2Gather(s, rdt, dt) {                                     // rooted: it knocks; stand on it and the floor shuts its teeth
  s.cd = 9; s.gt -= dt; const near = units.find(u => !u.down && hyp(u.x - s.x, (u.y - s.y) * 1.3) < 25);
  if (s.gs === 'wait') { if ((s.hop -= dt) <= 0) { d2Sound(s, 'gathering', 66); s.hop = 2.3; } if (near && s.gt <= 0) { s.gs = 'tell'; s.gt = .8; d2Sound(s, 'breath', 38, 1.1); } }
  else if (s.gs === 'tell' && s.gt <= 0) { s.gs = 'shut'; s.gt = 1.7; D2.stat.grabs++; d3Snd('snapj', s.x, s.y); shakeT = Math.max(shakeT, .12);
    for (const u of units) if (!u.down && !u.dodge && hyp(u.x - s.x, (u.y - s.y) * 1.3) < 27) { const p = hero; hero = u; hurtHero(s.x, s.y); hero = p; }
    for (let i = 0; i < 10; i++) puff(s.x + rnd(-16, 16), s.y - 2, rnd(-20, 20), rnd(-24, -4), 'rgba(120,112,120,A)', 0, 0, .5, 1); }
  else if (s.gs === 'shut' && s.gt <= 0) { s.gs = 'wait'; s.gt = .4; }
}
function d2Mark(s) { fx.push({k: 'ring', x: s.x, y: s.y - 12, r0: 2, r1: 11, t: 0, max: .2, col: '190,212,255', w: 1}); }
function landOnSpirit(s, P) { if (s.rooted || s.kind === 'gathering') s.vx = s.vy = 0; const f0 = fx.length; d3Land(s, P); for (let i = fx.length - 1; i >= f0; i--) if (fx[i].k === 'ring') fx.splice(i, 1); d3Snd('snapj', s.x, s.y, .5); }
function strike(u, s) { if (s.state === 'calm' || s.state === 'rise') return false; const ex = s.x - u.x, ey = s.y - u.y, d = hyp(ex, ey) || 1; stats.hits++; s.steps = Math.max(0, s.steps - 1); s.hitT = .16; d2Mark(s); chime(s.x, s.y - 10, CLEAN_A, 5); hitstop = Math.max(hitstop, .03);
  if (!s.K.rooted) { s.vx = ex / d * 40; s.vy = ey / d * 28; } if (s.steps <= 0) calmIt(s); else if (s.state === 'notice') { s.state = 'hurt'; s.t = .35; s.backAfter = .2; } return true; }
function calmIt(s) { s.state = 'calm'; s.calmT = .7; shakeT = Math.max(shakeT, .1); stats.calmed++; toks.delete(s); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; puff(s.x, s.y - 14, Math.cos(a) * 52, Math.sin(a) * 32, i % 2 ? 'rgba(226,238,255,A)' : 'rgba(140,184,255,A)', 0, 0, .8, 1); } }
function dropFrom(s) { if (Math.random() < (BOY.hearts > 7 ? 0 : s.kind === 'hollow' ? .8 : .25)) orbs.push({x: s.x, y: s.y + 2, tx: s.x, ty: s.y + 4, z: 6, vz: 50, t: 0, taken: false, col: [255, 120, 110], kind: 'heart'}); }

// ---- the Ranger. He doesn't need the light. When he plants he stands dead still, turns his head to each sound and shoots at what he
// hears; planted, he can't look after himself. That's the boy's job. A hit breaks it, and he needs a moment to settle again. ---------
function allyAI(u, dt) {
  if (u.id !== 'ranger') return [0, 0]; const B = BOY, A = u.ai, P = D2.plant; let gx, gy, want;
  if (P) { if (u.hearts < (P.h == null ? u.hearts : P.h)) { P.broke = 1.5; P.on = false; D2.stat.rangerHit++; } P.h = u.hearts; P.broke = Math.max(0, P.broke - dt);
    gx = P.x; gy = P.y; want = 3;
    if (hyp(gx - u.x, gy - u.y) < 6 && P.broke <= 0) { P.on = true; A.mv = false; P.cd -= dt; u.shotAnim = Math.max(u.shotAnim, .12); const H_ = D2.heard;
      if (H_ && D3.t - H_.t < 1.6) { const want_ = dirOf(H_.x - u.x, H_.y - u.y); if (D3.t - H_.t > .16) u.dir = want_;
        if (P.cd <= 0 && D3.t - H_.t > BEAT + .3 && H_.s.state !== 'calm' && spirits.includes(H_.s) && !(H_.s.kind === 'gathering')) { d3Fire(u, H_.s); d3Snd('bolt', u.x, u.y, .8); D2.stat.shots++; P.cd = 3; } }
      return [0, 0]; }
    if (P.broke > .4) { return [0, 0]; } }
  else { const nr = nearestSpirit(B.x, B.y, 70, s => s.kind !== 'gathering' || s.gs !== 'wait'), side = nr ? (nr.x > B.x ? -1.25 : 1.25) : u.x < B.x ? -1 : 1; gx = B.x + side * 23; gy = B.y + 9; want = 5; if (!walkable(gx, gy)) { gx = B.x - side * 23; if (!walkable(gx, gy)) { gx = B.x + 9; gy = B.y + 24; } } }
  const dist = hyp(gx - u.x, gy - u.y); if (!A.mv && dist > want + 5) A.mv = true; else if (A.mv && dist < want) A.mv = false;
  if (!A.mv) return [0, 0]; const [sx, sy] = steer(u, gx, gy), d8 = dirOf(sx, sy); if (d8 !== A.wd) { A.wt += dt; if (A.wt > .12 || !u.moving) { A.wd = d8; A.wt = 0; } } else A.wt = 0; return DIRV[A.wd]; }
function rangerStep(u, dt) { u.cd = Math.max(0, u.cd - dt); u.shotAnim = Math.max(0, u.shotAnim - dt); u.chg = null; }
function d3TailCheck() {} function fumeStep() {} function d3Expose() {}

function d3Common(rdt) {
  const B = BOY; for (const r of D2.rings) r.t += rdt; D2.rings = D2.rings.filter(r => r.t < r.max + .75);
  D2.lamp += (D2.lampTo - D2.lamp) * Math.min(1, rdt * 1.2);
  if ((D2.drip -= rdt) <= 0) { D2.drip = rnd(4, 8); d3Snd('drip', B.x + rnd(-160, 160), B.y - 80, .5); }
  if (D3.won && !D3.exitOpen) { D3.quiet += rdt; if (D3.quiet > .2 && !D3.s.dr) { D3.s.dr = 1; D2.lampTo = 46; d3Snd('drain', 471, 180); } if (D3.quiet > .9) { D3.exitOpen = true; D3.s.dc = .5; } }   // the dark lets go of the way on: the lamp gets its reach back
  // the way on is the one thing still making a sound: a drip in the doorway, then its ring
  if (D3.exitOpen) { D3.exitK = Math.min(1, D3.exitK + rdt * .6); const [ex, ey] = D3.room.exit; if (mode === 'play' && (D3.s.dc -= rdt) <= 0) { D3.s.dc = 2.4; const y = ey + 72; d3Snd('drip', ex, y, 1.2); later(BEAT, () => D2.rings.push({x: ex, y, t: 0, max: 1.5, r: 110})); } if (mode === 'play' && B.y < ey + 14) { mode = 'ending'; later(1.0, d3Over); } }
  if (B.hearts < D3.prevH) { D3.hurtN += D3.prevH - B.hearts; d3Snd('hurt', B.x, B.y); } D3.prevH = B.hearts;
  const Rg = units[1]; if (Rg && Rg.down) { if (!B.down && hyp(B.x - Rg.x, B.y - Rg.y) < 20) { D3.revT += rdt; if (D3.revT > 1.3) { Rg.down = 0; Rg.hearts = 3; Rg.inv = 2; D3.revT = 0; if (D2.plant) D2.plant.h = 3; } } else D3.revT = Math.max(0, D3.revT - rdt); }
}

// ---- the dark. Not a filter: it has an edge that creeps, and it reaches into the light in fingers ----------------------------------
const D2N = (() => { const r = mulberry(5), n = 64, a = Float32Array.from({length: n * n}, r); return (x, y) => { const ix = Math.floor(x), iy = Math.floor(y), u = x - ix, v = y - iy, s = u * u * (3 - 2 * u), t = v * v * (3 - 2 * v), q = (i, j) => a[((j % n + n) % n) * n + (i % n + n) % n];
  return (q(ix, iy) * (1 - s) + q(ix + 1, iy) * s) * (1 - t) + (q(ix, iy + 1) * (1 - s) + q(ix + 1, iy + 1) * s) * t; }; })();
let DKC = null, DKX = null, DKD = null;
function d2Dark() {
  const cx = Math.floor(CAM.x) - 3, cy = Math.floor(CAM.y) - 3, w = VW + 6, h = VH + 6; if (!DKC || DKC.width !== w || DKC.height !== h) { DKC = hrCan(w, h); DKX = DKC.getContext('2d'); DKD = DKX.createImageData(w, h); }
  const L = [[BOY.x, BOY.y - 4, D2.lamp + (Math.floor(anim * 6) % 3 === 0 ? .6 : 0), 1]]; for (const s of spirits) if (s.rv) { const t = s.rv.t; L.push([s.x, s.y - 6, 40 * Math.min(1, t * 6) * Math.max(0, 1 - t / 1.9), .8]); }
  for (const o of arrows) L.push([o.x, o.y + 12, 9, .7]); for (const o of orbs) if (!o.taken) L.push([o.x, o.y - 2, 5, .5]);
  const d = new Uint32Array(DKD.data.buffer); d.fill(0xff050202);
  for (const [lx, ly, r, a] of L) { if (r < 2) continue; const R_ = r * 1.35, x0 = Math.max(0, Math.floor(lx - R_ - cx)), x1 = Math.min(w, Math.ceil(lx + R_ - cx)), y0 = Math.max(0, Math.floor(ly - R_ * .8 - cy)), y1 = Math.min(h, Math.ceil(ly + R_ * .8 - cy));
    for (let j = y0; j < y1; j++) for (let i = x0; i < x1; i++) { const wx = cx + i, wy = cy + j, dx = wx - lx, dy = (wy - ly) / .76, ds = Math.sqrt(dx * dx + dy * dy), an = Math.atan2(dy, dx);
      const f = D2N(an * 3.6 + 20, anim * .55 + ds * .035) * .5 + D2N(wx * .16 + anim * .25, wy * .16) * .3, k = ds / r + (f - .36) * .62 + (BAYER[(wy & 3) * 4 + (wx & 3)] - .5) * .16;
      let al = k > 1 ? 255 : k > .84 ? 214 : k > .66 ? 148 : k > .44 ? 74 : 16; al = 255 - (255 - al) * a; const o = j * w + i, was = d[o] >>> 24; if (al < was) d[o] = (Math.round(al) << 24 | 0x050202) >>> 0; } }
  DKX.putImageData(DKD, 0, 0); g.drawImage(DKC, cx, cy);
}
// a ring of sound: pale and thin on the ground; the stone, timber and iron it is touching answer with their edges
let RGC = null, RGX = null;
function d2Rings() { if (!D2.rings.length) return; const cx = Math.floor(CAM.x) - 3, cy = Math.floor(CAM.y) - 3, w = VW + 6, h = VH + 6; if (!RGC || RGC.width !== w || RGC.height !== h) { RGC = hrCan(w, h); RGX = RGC.getContext('2d'); }
  RGX.globalCompositeOperation = 'source-over'; RGX.clearRect(0, 0, w, h);
  for (const r of D2.rings) { const q = Math.min(1, r.t / r.max), R_ = 4 + (r.r - 4) * q, al = r.t < r.max ? 1 : Math.max(0, 1 - (r.t - r.max) / .3), li = Math.max(0, 1 - Math.max(0, r.t - r.max * .55) / (r.max * .45 + .75));
    RGX.fillStyle = `rgba(255,255,255,${(.42 * li).toFixed(3)})`; RGX.beginPath(); RGX.ellipse(r.x - cx, r.y - cy, R_, R_ * .72, 0, 0, 6.284); RGX.fill();   // what it touched keeps answering for a moment, whole, then goes
    for (const [back, a, lw] of [[17, .3, 14], [8, .6, 10], [2, 1, 6]]) { if (R_ - back < 1) continue; RGX.strokeStyle = `rgba(255,255,255,${(a * al).toFixed(3)})`; RGX.lineWidth = lw; RGX.beginPath(); RGX.ellipse(r.x - cx, r.y - cy, R_ - back, (R_ - back) * .72, 0, 0, 6.284); RGX.stroke(); } }
  RGX.globalCompositeOperation = 'source-in'; RGX.drawImage(IMG['d2:r1-echo'], cx, cy, w, h, 0, 0, w, h); g.drawImage(RGC, cx, cy);
  for (const r of D2.rings) { if (r.t >= r.max) continue; const q = r.t / r.max, R_ = 4 + (r.r - 4) * q, al = Math.min(1, (1 - q) * 1.5), n = Math.round(R_ * 5); for (let i = 0; i < n; i++) { const a = i / n * 6.283, x = Math.round(r.x + Math.cos(a) * R_), y = Math.round(r.y + Math.sin(a) * R_ * .72); if ((i * 7 + Math.floor(R_)) % 5 > 3 - q * 1.5) continue; g.fillStyle = `rgba(${q < .3 ? '222,236,255' : '142,178,240'},${(al * .8).toFixed(3)})`; g.fillRect(x, y, 1, 1); }
    if (q < .22) { g.fillStyle = `rgba(226,238,255,${(.8 * (1 - q / .22)).toFixed(3)})`; g.fillRect(Math.round(r.x) - 2, Math.round(r.y), 5, 1); g.fillRect(Math.round(r.x), Math.round(r.y) - 1, 1, 3); } } }
function d3DrawSpirit(s) { const S = D2SPR[s.kind]; if (!S) return; const tell = s.kind === 'gathering' ? s.gs === 'tell' || (s.gs === 'shut' && s.gt > 1.35) : s.state === 'windup' || (s.state === 'attack' && s.atk === 'lunge'), F = tell ? S.tell : S.idle[Math.abs(Math.floor(anim * 2.4 + s.i * .7)) % 2], flip = s.H.faceL ? s.face > 0 : s.face < 0;
  let x = Math.round(s.x - (flip ? F.W - 1 - F.ax : F.ax)), y = Math.round(s.y - (F.H - 1)); if (s.state === 'windup' || s.gs === 'tell') x += Math.floor(anim * 18) % 2;
  if (s.rv) { const t = s.rv.t; if (t > .7) return; g.globalAlpha = (1 - t / .7) * .9; if (t < .1) { g.drawImage(flip ? F.wf : F.w, x, y); } else { const h = Math.max(1, Math.round(F.H * (1 - t / .7))); g.drawImage(flip ? F.f : F.n, 0, 0, F.W, h, x, y, F.W, h); } g.globalAlpha = 1; return; }
  if (tell) g.drawImage(flip ? F.rimf : F.rim, x - 1, y - 1); g.drawImage(flip ? F.f : F.n, x, y); if (s.hitT > 0) { g.globalAlpha = Math.min(1, s.hitT / .1) * .8; g.drawImage(flip ? F.hotf : F.hot, x - 1, y - 1); g.globalAlpha = 1; } }
function d2Echo(s) {   // a ring that reaches one of them shows its whole shape for a moment, then takes it back
  let k = 0; for (const r of D2.rings) { const R_ = 4 + (r.r - 4) * Math.min(1, r.t / r.max); if (hyp(s.x - r.x, (s.y - r.y) / .72) < R_ + 4) k = Math.max(k, 1 - r.t / (r.max + .75)); } if (k <= .02) return;
  const S = D2SPR[s.kind], tell = s.state === 'windup' || s.gs === 'tell', F = tell ? S.tell : S.idle[Math.abs(Math.floor(anim * 2.4 + s.i * .7)) % 2], flip = s.H.faceL ? s.face > 0 : s.face < 0;
  g.globalAlpha = Math.min(1, k * 1.25); g.drawImage(flip ? F.echf : F.ech, Math.round(s.x - (flip ? F.W - 1 - F.ax : F.ax)) - 1, Math.round(s.y - (F.H - 1)) - 1); g.globalAlpha = 1; }
const d2SY = s => s.kind === 'gathering' ? s.y : s.y - 14;   // its smoke never eats his face; only the hands come up in front of him
function d2Unit(u) { g.filter = 'brightness(1.32) saturate(1.12)'; u === BOY ? drawHeroItem() : drawCrew(u); g.filter = 'none'; }   // full colour: never the darkened pair
const OVC = hrCan(96, 96), OVX = OVC.getContext('2d');
function d2Over(u) { const ox = Math.round(u.x) - 48, oy = Math.round(u.y) - 64, G = g; OVX.setTransform(1, 0, 0, 1, 0, 0); OVX.globalCompositeOperation = 'source-over'; OVX.globalAlpha = 1; OVX.clearRect(0, 0, 96, 96); OVX.setTransform(1, 0, 0, 1, -ox, -oy); g = OVX; d2Unit(u);
  OVX.globalAlpha = 1; OVX.globalCompositeOperation = 'destination-out'; for (const o of D2ROOM.obs) if (o[1] > u.y && Math.abs(o[0] - u.x) < 60 && o[1] - u.y < 62) d2Prop(o); if (u.y < 186) OVX.drawImage(IMG['d2:r1-tunnel'], 424, 126);
  for (const s of spirits) if (!s.rv && d2SY(s) > u.y && s.y - u.y < 60 && Math.abs(s.x - u.x) < 60) d3DrawSpirit(s); OVX.globalCompositeOperation = 'source-over'; g = G; g.drawImage(OVC, ox, oy); }
function d2Prop(o) { const [x, y, , k] = o, im = IMG[k === 'cart' ? 'd2:r1-cart' : 'd2:r1-prop']; g.drawImage(im, x - (k === 'cart' ? 32 : 12), y - (k === 'cart' ? 43 : 58)); }
function d2Clot() {   // the dark standing in the way on, until the room is quiet: a wall of it, folding over itself
  const k = 1 - clamp((D3.quiet - .2) / .8, 0, 1); if (!D3.won || k > 0) { g.fillStyle = '#050509'; for (let i = 0; i < 30; i++) { const x = 445 + i * 1.75, h = (50 + D2N(i * .4, anim * .7) * 22) * k; g.fillRect(Math.round(x), Math.round(196 - h), 2, Math.round(h + D2N(i * .5 + 9, anim * .5) * 9 * k)); } } }
function d3Cam(dt) { const U = units[lead], tx = clamp(U.x - VW / 2, 150, Math.max(150, 625 - VW)), ty = clamp(U.y - 12 - VH / 2 - 20 * D3.exitK, 84, Math.max(84, 484 - VH));
  if (CAM.snap) { CAM.x = tx; CAM.y = ty; CAM.snap = false; } else { const k = Math.min(1, dt * 7); CAM.x += (tx - CAM.x) * k; CAM.y += (ty - CAM.y) * k; } }
function d3Draw() {
  if (!D3.room) return; TEXTQ = []; camStep(1 / 60); g.save(); g.fillStyle = '#020205'; g.fillRect(0, 0, W, H);
  if (shakeT > 0) g.translate(Math.round(rnd(-2, 2) * Math.min(1, shakeT * 6)), Math.round(rnd(-2, 2) * Math.min(1, shakeT * 6)));
  g.drawImage(IMG['d2:r1-base'], 0, 0); d2Clot();
  // the boy's lamp warms what it reaches
  g.globalCompositeOperation = 'soft-light'; pixDisc(BOY.x, BOY.y - 4, D2.lamp, D2.lamp * .78, 'rgba(255,186,116,.42)'); g.globalCompositeOperation = 'source-over'; pixDisc(BOY.x, BOY.y - 2, D2.lamp * .5, D2.lamp * .36, 'rgba(255,196,130,.07)');
  drawFx(true);
  const it1 = D2ROOM.obs.map(o => ({y: o[1], d: () => d2Prop(o)})); it1.push({y: 186, d: () => g.drawImage(IMG['d2:r1-tunnel'], 424, 126)});
  for (const s of spirits) it1.push({y: s.y, d: () => d3DrawSpirit(s)});
  for (const u of units) it1.push({y: u.down ? u.y - 20 : u.y, d: () => d2Unit(u)});
  it1.sort((a, b) => a.y - b.y); for (const i of it1) i.d();
  d2Dark(); d2Rings();
  // over the dark: the two of them (you never lose yourselves), and a shadow's face the moment it comes for you
  const it2 = units.map(u => ({y: u.down ? u.y - 20 : u.y, d: () => d2Over(u)}));
  for (const s of spirits) if (!s.rv && (s.state === 'windup' || s.state === 'attack' || s.gs === 'tell' || (s.gs === 'shut' && s.gt > 1.35) || s.hitT > 0)) it2.push({y: d2SY(s), d: () => d3DrawSpirit(s)});
  for (const s of spirits) if (!s.rv && !(s.kind === 'gathering' && s.gs === 'wait')) it2.push({y: d2SY(s) + .1, d: () => d2Echo(s)});
  for (const s of spirits) if (s.kind === 'gathering' && s.gs === 'tell') { const k = 1 - s.gt / .8; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + s.i, L = (9 + D2N(i * 3, s.i) * 12) * Math.min(1, k * 1.8); for (let q = 4; q < L + 4; q++) { g.fillStyle = q > L ? '#3c4a6c' : '#8fa2c8'; g.fillRect(Math.round(s.x + Math.cos(a + Math.sin(q * .7 + i) * .1) * q), Math.round(s.y + Math.sin(a) * q * .6), 1, 1); } } }   // the floor cracks under your feet first
  for (const o of orbs) it2.push({y: o.y, d: () => { g.globalAlpha = hyp(o.x - BOY.x, o.y - BOY.y) < D2.lamp ? 1 : .4; drawOrb(o); g.globalAlpha = 1; }}); it2.sort((a, b) => a.y - b.y); for (const i of it2) i.d();
  drawParts(); for (const o of arrows) drawArrow(o); drawFx(false);
  const Rg = units[1]; if (Rg && Rg.down && typeof gKeys !== 'function') { g.globalAlpha = .4 + .3 * Math.sin(anim * 4); pixEllipse(Rg.x, Rg.y, 10, 4, `rgb(${AMBER})`); g.globalAlpha = 1; if (D3.revT > 0) for (let i = 0; i < 24 * D3.revT / 1.3; i++) { const a = i / 24 * 6.283 - 1.57; g.fillStyle = `rgb(${AMBER})`; g.fillRect(Math.round(Rg.x + Math.cos(a) * 12), Math.round(Rg.y - 6 + Math.sin(a) * 6), 1, 1); } }
  dreamOverlay(); altOverlay(); g.restore(); d2Hud(); present();
}
let HUK = '', HUT = 0;   // the hearts sink back into the dark when nothing is happening to them
function d2Hud() { g = gh; const k = units.map(u => u.hearts).join() + (slip.on ? 1 : 0) + Math.floor(slip.meter * 6); if (k !== HUK) { HUK = k; HUT = D3.t; } if (D3.t < HUT) HUT = D3.t; drawHUD(); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.drawImage(g.canvas, 0, 0); g.restore();   // solid: echoes never show through it
  const a = clamp(1.6 - (D3.t - HUT) * .4, .5, 1); if (a < 1) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = `rgba(2,2,5,${(1 - a).toFixed(2)})`; g.fillRect(0, 0, VW, VH); g.globalCompositeOperation = 'source-over'; } g = gw; }
window.__d2 = {D2, get units() { return units; }, get spirits() { return spirits; }, get mode() { return mode; }};
