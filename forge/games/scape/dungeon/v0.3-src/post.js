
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
  if (hyp(x - hero.x, y - hero.y) < 50) { x = DAIS[0] + (x > hero.x ? 60 : -60); y = DAIS[1]; rise = true; }   // never on top of him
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
  const n = Math.round(3 + wave * 1.4), q = [];
  for (let i = 0; i < n; i++) { let k = 'pip'; const r = Math.random();
    if (wave >= 2 && r < .35) k = 'moss';
    if (wave >= 3 && r > (wave >= 7 ? .75 : .85)) k = 'elder';
    q.push(k); }
  for (let i = 0; i < Math.floor(wave / 3); i++) q.splice(Math.floor(rnd(0, q.length)), 0, '*' + (wave >= 6 && i % 2 ? 'elder' : 'moss'));   // elites: gold-rimmed, they mend when guarded
  if (wave % 5 === 0) { q.length = Math.ceil(q.length * .4); q.unshift('!boss'); }
  spawnQ = q; spawnT = first ? 1.4 : 2.4;
  banner = {t: 2.4, text: 'WAVE ' + wave, sub: wave % 5 === 0 ? 'Something big stirs in the ring' : ''};
  if (!first) { hearts = Math.min(HMAX, hearts + 2); heartPulse = hearts < HMAX ? .6 : 0; }
}
function startRun() {
  Object.assign(hero, {x: 400, y: 470, dir: 1, walk: 0, moving: false, punch: 0, z: 0, inv: 1, flash: 0, kx: 0, ky: 0, dodge: null, dodgeCd: 0, down: 0, trail: [],
    move: 'jab1', combo: 0, comboT: 0, atkBuf: 0, held: 0, charge: null, charged: false, dashOk: 0, dashQ: false, cp: 0, grace: null});
  spirits = []; shots.length = 0; orbs.length = 0; fx.length = 0; parts.length = 0; timers = []; toks.clear(); tokCd = 0;
  hearts = HMAX; slip.on = false; slip.meter = 1; slip.k = 0; slip.counterT = 0; slip.ghosts = []; hitstop = 0;
  for (const k in stats) stats[k] = 0;
  wave = 0; calmed = 0; spawnQ = []; CAM.snap = true; nextWave(true); mode = 'play'; showScreen(null);
}

// ---- input: Act 1's keys ----------------------------------------------------------------------------------------------------
const MAP = {ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right',
  Space: 'punch', KeyK: 'punch', KeyJ: 'punch', ShiftLeft: 'run', ShiftRight: 'run', KeyQ: 'slip', KeyC: 'slip', Escape: 'esc'};
addEventListener('keydown', e => { const k = MAP[e.code]; if (k) { e.preventDefault(); if (!keys[k]) pressed[k] = true; keys[k] = true; if (k === 'punch' && !e.repeat) pTap = true; }
  if ((e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyL') && !e.repeat && mode === 'play') { startDodge(); e.preventDefault(); } });
addEventListener('keyup', e => { const k = MAP[e.code]; if (!k) return; e.preventDefault(); keys[k] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; });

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
  if (pressed.esc && mode === 'play') { mode = 'paused'; showScreen('pause'); for (const k in keys) keys[k] = false; return; }
  const [ws, hs] = slipStep(rdt), wdt = rdt * ws, dt = rdt * hs;        // the dream slows the world (wdt) more than him (dt); a hitstop freezes both
  anim += wdt; fxStep(rdt); banner.t -= rdt; flashT = Math.max(0, flashT - rdt);
  for (let i = timers.length - 1; i >= 0; i--) { timers[i].t -= rdt; if (timers[i].t <= 0) { const f = timers[i].f; timers.splice(i, 1); f(); } }
  let ix = (keys.right ? 1 : 0) - (keys.left ? 1 : 0), iy = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
  attackStep(rdt, dt, ix, iy); graceStep(dt);
  hero.inv = Math.max(0, hero.inv - dt); hero.flash = Math.max(0, hero.flash - dt); hero.dodgeCd = Math.max(0, hero.dodgeCd - dt);
  const knocked = Math.abs(hero.kx) + Math.abs(hero.ky) > 18;
  if (knocked) { const nx = hero.x + hero.kx * dt, ny = hero.y + hero.ky * dt; if (free(nx, ny)) { hero.x = nx; hero.y = ny; } else if (free(nx, hero.y)) hero.x = nx; else if (free(hero.x, ny)) hero.y = ny; }
  hero.kx *= Math.pow(.004, dt); hero.ky *= Math.pow(.004, dt);
  if (mode !== 'play' || hero.punch || hero.charge != null || knocked || hero.down) ix = iy = 0;
  const dodging = dodgeStep(dt);
  if (dodging) ix = iy = 0;
  hero.moving = !!(ix || iy);
  if (hero.moving) {
    hero.dir = DIRS[ix + ',' + iy];
    const k = (ix && iy) ? .7071 : 1, sp = (keys.run ? 72 : 44) * dt;
    const nx = hero.x + ix * k * sp, ny = hero.y + iy * k * sp;
    if (free(nx, ny)) { hero.x = nx; hero.y = ny; } else if (free(nx, hero.y)) hero.x = nx; else if (free(hero.x, ny)) hero.y = ny;
    hero.walk += dt * (keys.run ? 12 : 8);
  } else hero.walk = 0;
  spiritStep(wdt);
  // the horde keeps its own space: spirits never stack, and never sit inside him (unless lunging through)
  const L = spirits.filter(s => s.state !== 'calm' && s.state !== 'rise');
  for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const a = L[i], b = L[j], r = (a.K.r + b.K.r) * .75 + 3; let ex = b.x - a.x, ey = (b.y - a.y) * 1.3, d = hyp(ex, ey);
    if (d >= r) continue; if (d < .01) { ex = 1; ey = 0; d = 1; } const p = (r - d) / 2; moveSpirit(a, -ex / d * p, -ey / d * p / 1.3); moveSpirit(b, ex / d * p, ey / d * p / 1.3); }
  for (const s of L) if (!(s.state === 'attack' && s.atk === 'lunge') && !hero.down) { const ex = s.x - hero.x, ey = (s.y - hero.y) * 1.3, d = hyp(ex, ey), r = s.K.r * .6 + 6;
    if (d < r) { const n = d || 1; moveSpirit(s, (d ? ex / n : 1) * (r - d), (d ? ey / n : 0) * (r - d) / 1.3); } }
  spirits = spirits.filter(s => !(s.state === 'calm' && (s.fade || 0) > .5));
  for (let i = orbs.length - 1; i >= 0; i--) if (orbs[i].taken) orbs.splice(i, 1);
  partsStep(wdt);
  // the waves
  if (mode === 'play') {
    spawnT -= wdt;
    const alive = spirits.filter(s => s.state !== 'calm').length, cap = Math.min(9, 4 + Math.floor(wave / 2));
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
  glow(hero.x, hero.y - 4, 40, '255,190,120', .09);
  g.globalCompositeOperation = 'source-over';
  for (const [x, y] of BRAZ) fire(x, y - 7, 1); for (const [x, y] of TORCH) fire(x, y - 1, .7);
  drawFx(true);
  const items = [{y: hero.down ? hero.y - 20 : hero.y, d: drawHeroItem}];
  for (const s of spirits) items.push({y: s.y, d: () => { const a = (s.state === 'rise' ? s.ra : 1) * (s.fade ? Math.max(0, 1 - s.fade / .5) : 1); g.globalAlpha = a; drawSpirit(s); g.globalAlpha = 1; }});
  for (const o of orbs) items.push({y: o.y, d: () => drawOrb(o)});
  for (const o of shots) items.push({y: o.y, d: () => drawShot(o)});
  OCCL.forEach(([x, y, w, h], i) => items.push({y: y + h - 2, d: () => g.drawImage(IMG['pil' + i], x, y)}));
  items.sort((a, b) => a.y - b.y); for (const it of items) it.d();
  // behind a column: a faint see-through copy of him, so he never vanishes
  if (!hero.down && OCCL.some(([x, y, w, h]) => hero.x + 6 > x && hero.x - 6 < x + w && hero.y < y + h - 2 && hero.y > y + 6)) { g.globalAlpha = .38; blitHero(hero.x, hero.y - (hero.z || 0)); g.globalAlpha = 1; }
  drawParts(); drawFx(false);
  dreamOverlay();
  if (pipQ.length) { const placed = []; for (const q of pipQ) drawPips(...q, placed); pipQ.length = 0; }
  g.restore();
  g = gh; drawHUD(); g = gw;
  present();
}
function camStep(dt) { const tx = clamp(hero.x - VW / 2, 0, W - VW), ty = clamp(hero.y - 14 - VH / 2, 0, H - VH);
  if (CAM.snap) { CAM.x = tx; CAM.y = ty; CAM.snap = false; } else { const k = Math.min(1, dt * 7); CAM.x += (tx - CAM.x) * k; CAM.y += (ty - CAM.y) * k; } }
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
function drawHUD() {
  g.clearRect(0, 0, VW, VH);
  const x0 = 4, y0 = 4, pw = HMAX * 8 + 6 + 18, ph = 12;
  keyPlate(x0, y0, pw, ph);
  const hp = heartPulse > 0 && Math.floor(heartPulse * 12) % 2 === 0;
  for (let i = 0; i < HMAX; i++) { const full = i < hearts, fresh = hp && i >= hearts - 2 && full, hx_ = x0 + 3 + i * 8, hy_ = y0 + 2 + (i === hearts - 1 && hero.inv > .6 ? -1 : 0) - (fresh ? 1 : 0);
    HEART.forEach((r, j) => { for (let k = 0; k < 7; k++) { const ch = r[k]; if (ch === '.') continue;
      g.fillStyle = ch === 'o' ? '#080a14' : !full ? '#2c3254' : fresh ? (ch === 'H' ? '#ffffff' : '#ffb0a0') : ch === 'H' ? '#ffd8c8' : '#e0483e'; g.fillRect(hx_ + k, hy_ + j, 1, 1); } }); }
  drawSlipMeter(x0, y0 + ph + 4);
  keyPlate(VW - 88, 4, 84, 12); txt('WAVE', VW - 83, 10, '#fff3dc', 'left', 7); pixNum(wave, VW - 59, 8, '#fff3dc'); txt(calmed + ' calmed', VW - 8, 10, '#9a94b4', 'right', 7);
  const B = spirits.find(s => s.boss && s.state !== 'calm');
  if (B) { const w2 = Math.min(140, VW - 200), x2 = Math.round(VW / 2 - w2 / 2); keyPlate(x2, 5, w2, 8); g.fillStyle = '#0e1122'; g.fillRect(x2 + 3, 8, w2 - 6, 2);
    g.fillStyle = openLook(B) > .5 ? '#d8c4ff' : '#ff5a80'; g.fillRect(x2 + 3, 8, Math.round((w2 - 6) * Math.max(0, B.steps) / Math.max(B.start, B.steps)), 2); txt(B.K.name, VW / 2, 19, '#cfc0fa', 'center', 6); }
  if (banner.t > 0) { const a = Math.max(0, Math.min(1, banner.t * 2, (2.4 - banner.t) * 4)); txt(banner.text, VW / 2, VH * .3, '#fff3dc', 'center', 16, a); if (banner.sub) txt(banner.sub, VW / 2, VH * .3 + 15, '#c8b4ff', 'center', 7, a); }
}

// ---- screens -------------------------------------------------------------------------------------------------------------------
function showScreen(id) { for (const el of document.querySelectorAll('.screen')) el.classList.toggle('on', el.id === id); }
function spriteCanvas(id) { const R = ROSTER[id], c = document.createElement('canvas'); c.width = R.w; c.height = R.h; c.getContext('2d').drawImage(IMG[R.sheet + 'N'] || IMG[R.sheet], 0, 0, R.w, R.h, 0, 0, R.w, R.h); return c; }
function buildPick() {
  const box = document.getElementById('cards'); box.innerHTML = '';
  for (const id of ['hero', ...ORDER]) { const R = ROSTER[id], el = document.createElement('div'); el.className = 'card' + (id === 'hero' ? ' lock sel' : ' off');
    const c = spriteCanvas(id); c.style.width = (R.w * 3) + 'px'; c.style.height = (R.h * 3) + 'px';
    const holder = document.createElement('div'); holder.style.cssText = 'height:156px;display:flex;align-items:flex-end;justify-content:center'; holder.appendChild(c);
    el.appendChild(holder);
    el.insertAdjacentHTML('beforeend', id === 'hero' ? `<b>${R.name}</b><div class="r">Fists. Combo, heavy, dash-strike.</div><div class="s">Q · Altered state: Dream slip</div>` : `<b>${R.name}</b><div class="r">Locked</div>`);
    box.appendChild(el); }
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
window.__dg = {hero, get spirits() { return spirits; }, get wave() { return wave; }, get mode() { return mode; }, get hearts() { return hearts; }, set hearts(v) { hearts = v; },
  slip, stats, keys, startRun, startDodge, setWave(n) { wave = n - 1; spirits.length = 0; spawnQ = []; nextWave(false); }, get toks() { return toks.size; }, press() { pTap = true; }};
