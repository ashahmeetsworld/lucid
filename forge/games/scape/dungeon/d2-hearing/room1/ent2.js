
// =====================================================================================================================
// Scape · Dungeon 2 · HEARING · the OUTSIDE of the mine (24 Dec 2026): the sealed mouth in cliff country, on the mountain's shadow side.
// Outlands zoom: round(innerHeight / 270). No enemies, no text. The dark leaks out along the rails; the fireflies near it are going out.
// =====================================================================================================================
const ENT = {ent: true, start: [400, 378], door: [402, 252], obs: []};
const ENTS = {on: false, fade: 0, fadeDir: 0, flies: [], wisps: []};
const EOBS = [[358, 380, 25, 8], [372, 384, 14, 8], [344, 430, 36, 4], [486, 428, 34, 4], [482, 292, 30, 12], [262, 338, 52, 22]];   // cart, stakes, cut timber, spoil heap
function entWalk(x, y) {
  if (y < 278 && x > 390 && x < 414) return y > 244;
  if (y > 500 || x < 150 || x > 650 || y < D2ENT.b1[Math.round(x)] + 13) return false;
  for (const [cx, cy, rx, ry] of EOBS) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 1) return false;
  return true; }
function walkable(x, y) { return D3.room && D3.room.ent ? entWalk(x, y) : d3Walkable(x, y); }
function entStart() {
  D3.room = ENT; ENTS.on = true; window.__entOn = true; ENTS.fade = 1; ENTS.fadeDir = -1; ENTS.wisps = [];
  const rr = mulberry(19); ENTS.flies = [[330, 318], [468, 330], [300, 372], [516, 366], [432, 402], [282, 420], [548, 330], [438, 292], [366, 290], [596, 410], [226, 396], [500, 440]].map(([x, y], i) => ({x, y, ph: rr() * 6.28, sp: .5 + rr() * .5, near: hyp(x - 400, y - 262) < 60, i}));
  const [sx, sy] = ENT.start;
  Object.assign(BOY, {hearts: 8, hmax: 8, x: sx, y: sy, dir: 1, walk: 0, moving: false, punch: 0, z: 0, inv: 0, flash: 0, kx: 0, ky: 0, dodge: null, dodgeCd: 0, down: 0, trail: [],
    move: 'jab1', combo: 0, comboT: 0, atkBuf: 0, held: 0, charge: null, charged: false, dashOk: 0, dashQ: false, cp: 0, grace: null, expo: 0,
    ain: {punch: false, tap: false, was: false}, ai: {t: 0, cd: 0, cd2: 2, hold: 0, mv: false, wd: 1, wt: 0}});
  units = [BOY]; lead = 0; hero = BOY; const Rg = makeCrew('ranger', sx + 20, sy + 6); Rg.dir = 1; units.push(Rg);
  spirits = []; shots.length = 0; orbs.length = 0; arrows.length = 0; fx.length = 0; parts.length = 0; timers = []; toks.clear();
  slip.on = false; slip.meter = 1; slip.k = 0; slip.ghosts = []; hitstop = 0; PIN.punch = PIN.tap = PIN.was = false;
  mode = 'play'; showScreen(null); anim = 0; shakeT = 0; CAM.snap = true; fit();
}
function entFollow(u) { const A = u.ai, side = u.x < BOY.x ? -1 : 1; let tx = BOY.x + side * 17, ty = BOY.y + 9; if (BOY.y < 290 || !walkable(tx, ty)) { tx = BOY.x; ty = BOY.y + 19; }
  const d = hyp(tx - u.x, ty - u.y); if (!A.mv && d > 11) A.mv = true; else if (A.mv && d < 4) A.mv = false; if (!A.mv) return [0, 0];
  const [sx, sy] = steer(u, tx, ty), d8 = dirOf(sx, sy); if (d8 !== A.wd) { if ((A.wt += 1 / 60) > .12 || !u.moving) { A.wd = d8; A.wt = 0; } } else A.wt = 0; return DIRV[A.wd]; }
function entUpdate(rdt) {
  if (pressed.esc && mode === 'play') { mode = 'paused'; showScreen('pause'); for (const k in keys) keys[k] = false; PIN.punch = false; return; }
  rdt = Math.max(0, rdt); anim += rdt; fxStep(rdt); D3.t += rdt;
  if (ENTS.fadeDir) { ENTS.fade = clamp(ENTS.fade + ENTS.fadeDir * rdt / .55, 0, 1);
    if (ENTS.fadeDir > 0 && ENTS.fade >= 1) { ENTS.on = false; window.__entOn = false; d3Start(); ENTS.fade = 1; ENTS.fadeDir = -1; return; }
    if (ENTS.fadeDir < 0 && ENTS.fade <= 0) ENTS.fadeDir = 0; }
  for (const u of units) { let ix = 0, iy = 0, run = false;
    if (u === BOY) { if (ENTS.fadeDir <= 0) { ix = (keys.right ? 1 : 0) - (keys.left ? 1 : 0); iy = (keys.down ? 1 : 0) - (keys.up ? 1 : 0); run = !!keys.run; } hero = u; IN = PIN; attackStep(rdt, rdt, ix, iy); graceStep(rdt); }
    else { [ix, iy] = entFollow(u); run = !!keys.run; }
    hero = u; bodyStep(u, rdt, ix, iy, run); }
  hero = BOY; partsStep(rdt); const [ex, ey] = ENT.door; if (ENTS.fadeDir === 0 && BOY.y < ey + 3 && Math.abs(BOY.x - ex) < 14) ENTS.fadeDir = 1;
  if (Math.random() < rdt * 16) { const a = Math.random(); ENTS.wisps.push({x: 366 + a * 68, y: a > .3 && a < .7 ? 262 : 214 + Math.random() * 46, t: 0, max: 1.4 + Math.random() * 1.6, ph: Math.random() * 6, v: 5 + Math.random() * 9}); }
  for (const m of ENTS.wisps) { m.t += rdt; m.y -= m.v * rdt; m.x += Math.sin(m.ph + m.t * 2.2) * rdt * 7; } ENTS.wisps = ENTS.wisps.filter(m => m.t < m.max);
}
function update(rdt) { if (ENTS.on) return entUpdate(rdt); if (ENTS.fadeDir < 0) { ENTS.fade = Math.max(0, ENTS.fade - rdt / .8); if (!ENTS.fade) ENTS.fadeDir = 0; } d3Update(rdt); }
function camStep(dt) { if (!ENTS.on) return d3Cam(dt); const U = units[lead], tx = clamp(U.x - VW / 2, Math.min(90, (W - VW) / 2), Math.max(710 - VW, (W - VW) / 2)), ty = clamp(U.y - VH * .82, 96, Math.max(96, 540 - VH));
  if (CAM.snap) { CAM.x = tx; CAM.y = ty; CAM.snap = false; } else { const k = Math.min(1, dt * 5); CAM.x += (tx - CAM.x) * k; CAM.y += (ty - CAM.y) * k; } }
// shadow as a substance: it creeps out under the boards in fingers, holds to the rails, thins, draws back
const EF = [[-24, 20, .9], [-17, 30, 1.6], [-9, 46, .4], [-4, 58, 2.2], [3, 40, 3.1], [8, 64, 1.1], [14, 34, 2.7], [21, 24, .2], [27, 15, 1.9]];
function entSeep() { for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; pixDisc(400 + Math.cos(a) * 21, 267 + Math.sin(a) * 5, 13 + D2N(i, anim * .4) * 7, 5 + D2N(i + 40, anim * .4) * 4, '#050509'); } for (const [ox, L0, ph] of EF) { const L = L0 * (.62 + .38 * Math.sin(anim * .55 + ph)), sway = Math.sin(anim * .4 + ph * 2) * 3; for (let k = 0; k < L; k++) { const q = k / L, w = Math.max(1, (1 - q) * 9 + D2N(k * .3 + ph * 9, anim * .5) * 3 - 1), x = 400 + ox + ox * q * .5 + Math.sin(k * .16 + ph + anim * .5) * 2.4 * q + sway * q * q; g.fillStyle = q > .8 ? 'rgba(5,5,9,.62)' : '#050509'; g.fillRect(Math.round(x - w / 2), 262 + k, Math.round(w), 1); if (k % 5 === 0) { g.fillStyle = 'rgba(5,5,9,.4)'; g.fillRect(Math.round(x - w / 2) - 2, 262 + k, Math.round(w) + 4, 1); } } } }
function entFly(f) { const t = anim * f.sp, x = Math.round(f.x + Math.sin(t + f.ph) * 13 + Math.sin(t * 2.3 + f.i) * 4), y = Math.round(f.y - 16 + Math.cos(t * 1.4 + f.ph) * 7), b = f.near ? Math.max(0, Math.sin(t * 2.6 + f.ph) - .72) * 2 : clamp(.55 + .6 * Math.sin(t * 1.9 + f.ph), 0, 1); if (b < .04) { g.fillStyle = 'rgba(120,120,80,.5)'; g.fillRect(x, y, 1, 1); return; }
  pixDisc(x, y + 14, 13, 6, `rgba(214,222,110,${(.075 * b).toFixed(3)})`); pixDisc(x, y, 5, 5, `rgba(214,230,120,${(.1 * b).toFixed(3)})`); pixDisc(x, y, 2, 2, `rgba(226,236,130,${(.28 * b).toFixed(3)})`); g.fillStyle = `rgba(250,255,190,${b.toFixed(3)})`; g.fillRect(x, y, 1, 1); if (b > .6) { g.fillStyle = `rgba(226,236,130,${(b * .6).toFixed(3)})`; g.fillRect(x - 1, y, 3, 1); g.fillRect(x, y - 1, 1, 3); } }
const EC = [[-22, 30, .3], [-12, 21, 1.4], [16, 38, 2.2], [25, 26, .8]];   // and it climbs the boards
function entClimb() { for (const [ox, L0, ph] of EC) { const L = L0 * (.7 + .3 * Math.sin(anim * .5 + ph)); for (let k = 0; k < L; k++) { const q = k / L, w = Math.max(1, (1 - q) * 6 + D2N(k * .3 + ph * 5, anim * .4) * 2 - 1); g.fillStyle = q > .82 ? 'rgba(5,5,9,.6)' : '#050509'; g.fillRect(Math.round(400 + ox + Math.sin(k * .2 + ph + anim * .4) * 2.5 * q - w / 2), 265 - k, Math.round(w), 1); } } }
let ELC = null;
function entLamp() { if (!ELC) { ELC = hrCan(112, 72); const x = ELC.getContext('2d'); for (let j = 0; j < 72; j++) for (let i = 0; i < 112; i++) { const k = 1 - hyp((i - 56) / 54, (j - 36) / 34); if (k <= 0) continue; const v = Math.floor(k * 5 + BAYER[(j & 3) * 4 + (i & 3)]) / 5; if (v > 0) { x.fillStyle = `rgba(255,184,104,${(v * .62).toFixed(3)})`; x.fillRect(i, j, 1, 1); } } }
  const X = Math.round(BOY.x) - 56, Y = Math.round(BOY.y) - 38; g.globalCompositeOperation = 'soft-light'; g.drawImage(ELC, X, Y); g.globalCompositeOperation = 'source-over'; g.globalAlpha = .14; g.drawImage(ELC, X, Y); g.globalAlpha = 1; }
function entDraw() {
  TEXTQ = []; camStep(1 / 60); g.save(); g.drawImage(IMG['d2:ent-base'], 0, 0); entSeep();
  entLamp();   // his lamp
  drawFx(true); const items = units.map(u => ({y: u.y, d: () => d2Unit(u)}));
  for (const k in D2ENT.front) { const [x, y, s] = D2ENT.front[k]; items.push({y: s, d: () => { g.drawImage(IMG['d2:ent-' + k], x, y); if (k === 'frame') entClimb(); if (k === 'frame') for (const m of ENTS.wisps) { const q = m.t / m.max, r = q < .5 ? 2 : 1; g.fillStyle = `rgba(5,5,9,${(Math.min(1, q * 5) * (1 - q)).toFixed(2)})`; g.fillRect(Math.round(m.x), Math.round(m.y), r + 1, r + 1); g.fillRect(Math.round(m.x) - 1, Math.round(m.y) + 3, 1, 2); } }}); }
  items.sort((a, b) => a.y - b.y); for (const i of items) i.d(); drawParts(); for (const f of ENTS.flies) entFly(f); drawFx(false); g.restore();
  g = gh; g.clearRect(0, 0, VW, VH); g = gw; present();
}
function draw() { if (!D3.room) return; if (ENTS.on) entDraw(); else d3Draw(); if (ENTS.fade > 0) { hg.fillStyle = `rgba(2,2,5,${ENTS.fade.toFixed(3)})`; hg.fillRect(0, 0, cv.width, cv.height); } }
function entOff() { ENTS.on = false; window.__entOn = false; ENTS.fade = 0; ENTS.fadeDir = 0; }
addEventListener('keydown', e => { if (e.code === 'KeyE' && (mode === 'play' || mode === 'over' || mode === 'paused')) { e.preventDefault(); entStart(); } });
addEventListener('keydown', e => { if (e.code === 'KeyR' && ENTS.on) entOff(); }, true);
document.getElementById('quit').onclick = () => { entOff(); d3Start(); };
window.__ent = {ENTS, ENT, start: entStart};
