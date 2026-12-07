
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
  slip.on = false; slip.meter = 1; slip.k = 0; slip.counterT = 0; slip.ghosts = []; hitstop = 0; pass = null; focusS = null; chain.n = 0; chain.used.clear(); PIN.punch = PIN.tap = PIN.was = false;
  for (const k in stats) stats[k] = 0;
  wave = 0; calmed = 0; spawnQ = []; CAM.snap = true; nextWave(true); mode = 'play'; showScreen(null); anim = 0;
}

// ---- input: Act 1's keys ----------------------------------------------------------------------------------------------------
const MAP = {ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right',
  Space: 'punch', KeyK: 'punch', KeyJ: 'punch', ShiftLeft: 'run', ShiftRight: 'run', KeyQ: 'slip', KeyC: 'slip', Escape: 'esc'};
addEventListener('keydown', e => { const k = MAP[e.code]; if (k) { e.preventDefault(); if (!keys[k]) pressed[k] = true; keys[k] = true; if (k === 'punch') { PIN.punch = true; if (!e.repeat) PIN.tap = true; } }
  if ((e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyL') && !e.repeat && mode === 'play') { crewShift(units[lead]); hero = BOY; e.preventDefault(); }
  if (mode === 'play') { if (e.code === 'Tab') { e.preventDefault(); if (!e.repeat && !doPass()) swapTo(e.shiftKey ? -1 : 1); } const n = {Digit1: 0, Digit2: 1, Digit3: 2}[e.code]; if (n != null) swapTo(0, n); } });
addEventListener('keyup', e => { const k = MAP[e.code]; if (!k) return; e.preventDefault(); keys[k] = false; if (k === 'punch') PIN.punch = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; PIN.punch = false; });
let wheelAcc = 0, wheelCd = 0;
// v0.4: scroll no longer swaps (his call: it felt like abandoning a friend)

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
    if (!me && ws === 0) continue;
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
  arrowStep(wdt); teamStep(rdt, wdt);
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
  for (const s of spirits) if (s.mark && s.state !== 'calm') items.push({y: s.y - .5, d: () => drawMark(s)});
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
    pixEllipse(x, y, 6 + b, 2, '#ffce78'); g.globalAlpha = .5; pixEllipse(x, y, 3, 1, '#ffce78'); g.globalAlpha = 1; } }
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
  g.fillStyle = red ? 'rgba(120,20,10,.16)' : 'rgba(10,8,4,.16)';
  for (const b of red ? [1.1, .95] : [1.0, .92, .85, .78]) { const rx = VW * .62 * b, ry = VH * .62 * b;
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
  drawPass(); drawChainPop();
  // body swap, as keycaps only, under the one you're in for the first seconds
  if (units.length > 1 && wave === 1 && anim < 8 && !U.down && !pass) { const a = Math.min(1, (8 - anim) / 1.2), cx = Math.round(U.x - CAM.x), cy = Math.round(U.y - CAM.y + 18);
    g.globalAlpha = a; keyPlate(cx - 33, cy - 4, 30, 10); keyPlate(cx + 7, cy - 4, 22, 10);
    g.fillStyle = '#c8b4ff'; g.fillRect(cx - 1, cy, 3, 1); g.fillRect(cx - 1, cy - 1, 1, 1); g.fillRect(cx + 1, cy + 1, 1, 1);
    g.globalAlpha = 1; txt('1 2 3', cx - 18, cy + .5, '#e9e4f2', 'center', 7, a); txt('Tab', cx + 18, cy + .5, '#e9e4f2', 'center', 7, a); }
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
  setWave(n) { wave = n - 1; spirits.length = 0; spawnQ = []; nextWave(false); }, get toks() { return toks.size; }, get arrows() { return arrows; }, get pass() { return pass; }, chain, setMark, doPass, crewShift(){ crewShift(units[lead]); }};
