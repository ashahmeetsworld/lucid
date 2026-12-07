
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
const B_COMBO = ['jab1', 'jab2', 'shove'], B_CHARGE = .95, R_CHARGE = .6;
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
  if (keys.slip) { if (p.alt) p.alt.lock = true; if (p === BOY) slip.lock = true; }
  for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28; fx.push({k: 'star', x: p.x + Math.cos(a) * 10, y: p.y - 14 + Math.sin(a) * 8, vx: Math.cos(a) * 14, vy: Math.sin(a) * 9 - 6, t: 0, max: .4, col: '214,196,255'}); }
}
// the attack button, read the same way for the player and for a friend on their own
function readBtn(u, dt) { const I = isLead(u) ? PIN : u.ain, press = I.tap || (I.punch && !I.was); I.was = !!I.punch; I.tap = false;
  if (press) u.held = 0; else if (I.punch) u.held += dt; return [press, !!I.punch]; }
// ---- a hit from a friend lands on a spirit: the spirit wood's rules (OPEN calms, GUARDED bounces or mends, a heavy cracks a guard) ----
function strike(u, s, kind) {
  if (s.state === 'calm' || s.state === 'rise') return false;
  const TAGN = {tag: 2, tagfin: 3, bowl: 1, barge: 1}[kind]; if (TAGN) kind = kind === 'tagfin' ? 'fin' : 'light';
  if (isLead(u)) { focusS = s; focusT = 3; }
  const [E, C] = calmCfg(s), prev = hero; hero = u;
  const beast = u.id === 'breaker' && u.alt.on, heavy = kind === 'quake' || kind === 'big', melee = kind !== 'arrow' && kind !== 'big';
  const open = s.openK > .4 || s.state === 'dazed' || slipOpen() || beast || !!TAGN, cy_ = s.y - s.z - 6;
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
  const n = TAGN || (isLead(u) ? (kind === 'light' || kind === 'arrow' ? 1 : 2) : 1);                 // friends on their own only ever chip
  s.steps = Math.max(0, s.steps - n); s.soft = .7; s.lastDrop = n; chime(s.x, cy_, s.K.glow, n > 1 ? 9 : 6); stats.calmHits++; gainAlt(u);
  sparks(s, s.x - ex / d * 4, cy_, heavy || kind === 'fin' ? 12 : 6); hitstop = Math.max(hitstop, heavy ? .07 : .035);
  if (heavy || kind === 'fin') shakeT = Math.max(shakeT, isLead(u) ? (heavy ? .2 : .12) : .04);
  push(kind === 'quake' ? 160 : kind === 'fin' ? 80 : kind === 'big' ? 60 : 22);
  if ((heavy || kind === 'fin') && s.steps > 0) { if (kind === 'fin') { s.shake_ = true; } daze(s, kind === 'fin' ? .8 : E.heavyDaze); }
  if (s.steps <= 0) calmIt(s);
  else if (!heavy && kind !== 'fin' && s.state !== 'dazed') { s.state = 'hurt'; s.t = .4; s.backAfter = .35; }
  hero = prev; return true;
}
function fizzle(x, y) { for (let k = 0; k < 5; k++) puff(x + rnd(-3, 3), y, rnd(-16, 16), rnd(-18, -4), 'rgba(206,196,180,A)', 0, 0, .35, 1); }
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
  u.comboT = Math.max(0, u.comboT - dt); u.buf = Math.max(0, u.buf - dt); if (u.buf <= 0) u.bufN = 0;
  if (press) { u.buf = .45; u.bufN = Math.min(2, (u.bufN || 0) + 1); }
  if (u.down || u.dodge) { u.chg = null; return; }
  if (u.chg != null) {                                                                     // the door goes up over his head
    u.chg += dt; if (u.chg >= B_CHARGE && !u.charged) { u.charged = true; ring(u.x, u.y - 56, 8, '255,236,190', 1); }
    if (!down_) { const go = u.charged; u.chg = null; u.charged = false; if (go) startB(u, 'slam'); else fizzle(u.x, u.y - 40); }
    return; }
  if (u.atk) {
    const M = B_MOVES[u.atk.m], before = u.atk.t; u.atk.t += dt / M.dur; const t = u.atk.t;
    if (u.bufN && (u.atk.m === 'jab1' || u.atk.m === 'jab2') && u.atk.hit && t > M.live[1] + .08) u.atk.t = 1;
    if (M.step && t < .5) { const [dx, dy] = DIRV[u.dir], k = Math.min(.5, t) - Math.min(.5, before); moveBy2(u, dx * M.step * k * 2, dy * M.step * k * 1.6); }
    if (!u.atk.hit && t >= M.live[0] && t <= M.live[1]) {
      if (u.atk.m === 'slam') { u.atk.hit = true; quake(u); }
      else { const [dx, dy] = DIRV[u.dir], px = u.x + dx * 12, py = u.y + dy * 9;
        const hits = living().filter(s => hyp(s.x - px, (s.y - py) * 1.15) < s.K.r + M.reach - 4).sort((a, b) => hyp(a.x - px, a.y - py) - hyp(b.x - px, b.y - py));
        if (hits.length) { u.atk.hit = true; for (const s of u.atk.m === 'shove' ? hits : hits.slice(0, 1)) strike(u, s, M.kind); } } }
    if (t >= 1) { const m = u.atk.m; u.atk = null;
      if (m === 'jab1' || m === 'jab2') { if (u.broke) { u.combo = 0; } else { u.combo = B_COMBO.indexOf(m) + 1; u.comboT = .45; } } else { u.combo = 0; u.comboT = 0; }
      if (down_ && u.held > .15 && !u.broke && !u.bufN) { u.chg = u.held; u.charged = false; return; }
      if (u.buf > 0 && u.bufN && u.combo) startB(u, B_COMBO[u.combo]); }
    return; }
  if (u.buf > 0 && u.bufN && !(down_ && u.held > .22)) { const i = u.comboT > 0 ? u.combo : 0; u.comboT = 0; startB(u, B_COMBO[i]); }
  else if (down_ && u.held > .22) { u.chg = u.held; u.charged = false; u.bufN = 0; u.buf = 0; }
}
function startB(u, m) { u.atk = {m, t: 0, hit: false}; u.bufN = Math.max(0, (u.bufN || 0) - 1); if (!u.bufN) u.buf = 0; u.broke = false;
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
    if (!down_) { const go = u.charged; u.chg = null; u.charged = false; if (go) loose(u, 3); else fizzle(u.x + DIRV[u.dir][0] * 8, u.y - 16); } return; }
  if (press) u.rbuf = .25; else u.rbuf = Math.max(0, (u.rbuf || 0) - dt);
  if (u.rbuf > 0 && u.cd <= 0) { loose(u, 1); u.rbuf = 0; u.cd = isLead(u) ? .12 : .9; }
  else if (down_ && u.held > .2) { u.chg = u.held; u.charged = false; u.rbuf = 0; }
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
    if (hit) { strike(o.from, hit, o.kind); if (o.pin) pinIt(o.from, hit); arrows.splice(i, 1); continue; }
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
  const t = focusTarget(u); A.hopCd = (A.hopCd || 0) - dt;
  let gx, gy, want;
  const L = units[lead], dl = hyp(u.x - L.x, u.y - L.y), i_ = units.indexOf(u);
  if (!t) { const a = i_ * 2.2 + 1, r = u.id === 'ranger' ? 34 : 20; gx = L.x + Math.cos(a) * r; gy = L.y + 8 + Math.sin(a) * r * .5; want = 8; }
  else { const d = hyp(t.x - u.x, (t.y - u.y) * 1.2), open = openLook(t) > .5;
    if (u.id === 'ranger') {                                                                // long leash: covers the fight from range, flanking your side
      if (d < 44 && A.hopCd <= 0 && !u.dodge && u.chg == null) { startHop(u); A.hopCd = rnd(1.8, 2.6); }
      const side = (i_ % 2 ? 1 : -1) * .75, ang = Math.atan2(L.y - t.y, L.x - t.x) + side;
      gx = t.x + Math.cos(ang) * 112; gy = t.y + Math.sin(ang) * 80; want = 8;
      if (dl < 40) { const ox = u.x - L.x, oy = u.y - L.y, on = hyp(ox, oy) || 1; gx = u.x + ox / on * 50; gy = u.y + oy / on * 40; want = 4; }
      if (dl > 170) { gx = L.x; gy = L.y; want = 110; }
      if (A.cd <= 0 && d < 170 && open) { u.dir = dirOf(t.x - u.x, (t.y - u.y) * 1.2); I.tap = true; A.cd = rnd(.6, .95); }
    } else {                                                                                 // melee: shoulder to shoulder with you, between you and it
      const ex = L.x - t.x, ey = L.y - t.y, n_ = hyp(ex, ey) || 1, side = u === BOY ? -1 : 1;
      gx = t.x + ex / n_ * 11 - ey / n_ * 10 * side; gy = t.y + ey / n_ * 8 + ex / n_ * 7 * side; want = 4;
      if (dl > 64) { gx = (L.x * 2 + t.x) / 3; gy = (L.y * 2 + t.y) / 3; want = 10; }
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
    if (u.alt.on) { crewG.clearRect(0, 0, 40, 52); crewG.drawImage(wsheet, col * W_, u.dir * H_, W_, H_, 0, 0, W_, H_); crewG.globalCompositeOperation = 'source-in';
      crewG.fillStyle = Math.floor(anim * 6) % 2 ? 'rgb(255,190,90)' : 'rgb(255,222,150)'; crewG.fillRect(0, 0, 40, 52); crewG.globalCompositeOperation = 'source-over';
      for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) g.drawImage(crewC, x - ox + a, y - oy + b); }
    g.drawImage(fl ? wsheet : sheet, col * W_, u.dir * H_, W_, H_, x - ox, y - oy, W_, H_);
    g.globalAlpha = 1; return; }
  // the Breaker: body + the car door, posed for each move
  const [dx, dy] = DIRV[u.dir], D = META.door[u.dir], dimg = IMG['door_' + D.img], dW = IMG['door_' + D.img + 'W'];
  let fx_ = 0, fy_ = 0, bx = 0, by = 0, raised = false, cen = 0, flat = 0, sq = 0;
  if (u.chg != null) { const k = Math.min(1, u.chg / .22); fy_ = -24 * k; cen = k; raised = k > .3; if (u.charged) fy_ -= Math.floor(anim * 30) % 2; }
  else if (u.atk) { const t = u.atk.t, m = u.atk.m;
    if (m === 'slam') { if (t < .3) { const k = t / .3; fy_ = -24 - 4 * Math.sin(k * 3.1) + 30 * k * k; cen = 1 - k * .5; raised = k < .75; by = k > .7 ? 1 : 0; }
      else { flat = 1; cen = .5; sq = t < .45 ? 2 : t < .6 ? 1 : 0; by = sq; } }
    else { const L0 = B_MOVES[m].live[0], k = t < L0 ? -.35 * (t / L0) : t < .62 ? 1 : 1 - (t - .62) / .38, dist = m === 'shove' ? 9 : 7;
      fx_ = Math.round(dx * dist * k); fy_ = Math.round(dy * dist * .7 * k); if (m === 'shove' && k > 0) { bx = dx * 2; by = dy; } } }
  const col = u.moving ? Math.floor(u.walk) % 4 : 0, bxp = x - ox + bx, byp = y - oy + by - (u.dodge ? 2 : 0);
  const cxp = x - Math.round(dimg.width / 2) - ox, dxp = Math.round((x - ox + D.x) * (1 - cen) + (cxp + ox) * cen + fx_), dyp = y - oy + D.y + Math.round(fy_);
  const under = D.under && !raised && !u.atk && u.chg == null;
  if (u.alt.on) {                                                                            // Beast mode: a hot red rim round his body, pulsing
    crewG.clearRect(0, 0, 40, 52); crewG.drawImage(wsheet, col * W_, u.dir * H_, W_, H_, 0, 0, W_, H_); crewG.globalCompositeOperation = 'source-in';
    crewG.fillStyle = Math.floor(anim * 8) % 2 ? 'rgb(255,70,50)' : 'rgb(255,140,90)'; crewG.fillRect(0, 0, 40, 52); crewG.globalCompositeOperation = 'source-over';
    for (const [a, c] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) g.drawImage(crewC, bxp + a, byp + c); }
  if (flat) { const fw = Math.max(dimg.width, 14) + 2, fxp = x - (fw >> 1) + dx * 9, fyp = Math.round(u.y) + dy * 6 - 3;
    g.fillStyle = 'rgba(4,6,10,.4)'; g.fillRect(fxp, fyp + 4, fw, 2); g.drawImage(fl ? IMG.door_faceW : IMG.door_face, 0, 0, 14, 13, fxp, fyp, fw, 5); }
  else if (under) g.drawImage(fl ? dW : dimg, dxp, dyp);
  if (sq) { g.drawImage(fl ? wsheet : sheet, col * W_, u.dir * H_, W_, H_, bxp - 1, byp + sq, W_ + 2, H_ - sq); }
  else g.drawImage(fl ? wsheet : sheet, col * W_, u.dir * H_, W_, H_, bxp, byp, W_, H_);
  if (raised && !flat) { const sy = byp + 22, dl = dxp + 1, dr = dxp + dimg.width - 2, dby = dyp + dimg.height - 2;
    for (const [sx, ex] of [[x - 7, dl], [x + 6, dr]]) { pixLine(sx, sy, ex, dby, '#14101a'); pixLine(sx + (sx < x ? 1 : -1), sy, ex + (sx < x ? 1 : -1), dby, '#c8403c'); } }
  if (!under && !flat) g.drawImage(fl ? dW : dimg, dxp, dyp);

  if (u.atk && u.atk.m !== 'slam' && u.atk.t > B_MOVES[u.atk.m].live[0] && u.atk.t < .6) {      // a short speed tick off the door's leading edge
    g.fillStyle = 'rgba(255,240,206,.8)'; const ex = dxp + dimg.width / 2 + dx * 9, ey = dyp + dimg.height / 2 + dy * 7;
    for (const s of [-1, 1]) g.fillRect(Math.round(ex - dy * s * 4), Math.round(ey + dx * s * 4), 2, 1); }
  g.globalAlpha = 1;
}
function drawArrow(o) { const n = hyp(o.vx, o.vy) || 1, ux = o.vx / n, uy = o.vy / n;
  g.fillStyle = '#3a2a1a'; for (let q = 1; q < 7; q++) g.fillRect(Math.round(o.x - ux * q), Math.round(o.y - uy * q), 1, 1);
  g.fillStyle = '#e8e0cc'; g.fillRect(Math.round(o.x), Math.round(o.y), 1, 1); g.fillStyle = o.gold || o.pin ? '#fff0c0' : o.home ? '#ffce78' : '#c8b49a'; g.fillRect(Math.round(o.x - ux * 6), Math.round(o.y - uy * 6) - 1, 1, 1); }
