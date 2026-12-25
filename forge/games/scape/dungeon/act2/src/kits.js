// =====================================================================================================================
// Scape · the Act 2 crew's moves, first draft v0.1 (25 Dec 2026). LOCKED by Ashah: hustler tap = as fast as you tap, Q = Rush (enemy to
// enemy); Mender tap = a touch that stores life, hold = give it to a friend, Q = Bond; witch tap = 3 bolts, the third shoves, hold = a
// ring that pushes, Q = her own forcefield. OPEN: the hustler's hold, so holding does nothing. Every number and look here is DRAFT.
// Boy and Ranger keep their full Act 1 kits.
// =====================================================================================================================
Object.assign(CREW, {hustler: {name: 'The hustler', hearts: 7, spd: 50, run: 80, dodgeK: 1.08, state: 'Rush', col: '255,196,92'},
  mender: {name: 'The Mender', hearts: 7, spd: 44, run: 70, dodgeK: 1, state: 'Bond', col: '255,150,96'}, witch: {name: 'The witch', hearts: 6, spd: 46, run: 72, dodgeK: 1, state: 'Forcefield', col: '120,180,255'}});
function kitInit(u) { if (u === BOY) return; Object.assign(u, {jab: null, side: 1, rush: null, rushCd: 0, store: 0, touch: 0, give: 0, giveCd: 0, bond: 0, bolt: 0, boltT: 0, cast: 0, field: 0}); }
const STORE = 6, sameSide = (s, u) => s.grp == null || u.grp == null || s.grp === u.grp;                             // nobody's aim reaches through a wall
// hits meant for the others go to the Mender's store first while the Bond holds. It never takes her own hearts
function hurtHero(fx_, fy) { const M = units.find(u => u.id === 'mender' && u.alt.on && !u.down); if (hero.field > 0) { ring(hero.x, hero.y - 14, 20, '150,200,255', 1); hero.inv = .5; return; }
  if (M && hero !== M && hero.inv <= 0 && !hero.down && M.store > 0) { M.store = Math.max(0, M.store - 1); hero.inv = .8; stats.bonded = (stats.bonded || 0) + 1; ring(hero.x, hero.y - 14, 16, CREW.mender.col, 1); ring(M.x, M.y - 14, 12, CREW.mender.col, 1); snd('heal', hero.x, hero.y); return; }
  a2_hurtHero(fx_, fy); }
function kitStep(u, dt, rdt, ix, iy) {
  if (u.id === 'ranger') { rangerStep(u, dt); altStep(u, rdt); return; }
  const [press, down_] = readBtn(u, dt), me = isLead(u), q = me && keys.slip && mode === 'play' && !u.down; if (!keys.slip) u.alt.lock = false; u.cast = Math.max(0, u.cast - dt);
  if (u.id === 'hustler') hustlerStep(u, dt, press, q, ix, iy); else if (u.id === 'mender') menderStep(u, dt, press, down_, q); else if (u.id === 'witch') witchStep(u, dt, press, down_, q);
}
// ---- the hustler: no wind-up, no cooldown. Every press is a jab -----------------------------------------------------------------
function hustlerStep(u, dt, press, q, ix, iy) {
  const A_ = u.alt; u.rushCd = Math.max(0, u.rushCd - dt); if (!u.rush) A_.meter = Math.min(1, A_.meter + dt * .1);
  if (u.rush) { const r = u.rush; r.t += dt / r.dur; const k = Math.min(1, r.t); u.trail.push([u.x, u.y, .28]); u.x = r.x0 + (r.x1 - r.x0) * k; u.y = r.y0 + (r.y1 - r.y0) * k; u.inv = Math.max(u.inv, .2); u.walk += dt * 30; u.moving = true;
    if (k >= 1) { u.rush = null; u.rushCd = .05; if (r.s && r.s.state !== 'calm') { eHit(r.s, u, 1, 'rush'); u.last = r.s; } if (!A2.R.walk(u.x, u.y, u) && !(A2.R.over_ && A2.R.over_(u))) { u.x = r.x0; u.y = r.y0; } } return; }
  if (u.down) return; if (u.jab) { u.jab.t += dt; if (u.jab.t > .13) u.jab = null; }
  if (q && u.rushCd <= 0 && A_.meter >= .16 && !A_.lock) { const dx = ix || iy ? ix : DIRV[u.dir][0], dy = ix || iy ? iy : DIRV[u.dir][1]; let b = null, bs = 1e9;
    for (const s of living()) { if (s.D.touch === false || !sameSide(s, u) || s === u.last && living().length > 1) continue; const ex = s.x - u.x, ey = s.y - u.y, d = hyp(ex, ey) || 1; if (d > 150) continue; const c = (ex * dx + ey * dy) / d / (hyp(dx, dy) || 1), v = d * (1.7 - c); if (v < bs) { bs = v; b = s; } }
    let x1, y1; if (b) { const ex = b.x - u.x, ey = b.y - u.y, d = hyp(ex, ey) || 1; x1 = b.x - ex / d * (b.K.r + 7); y1 = b.y - ey / d * (b.K.r + 4); u.dir = dirOf(ex, ey * 1.2); } else { const n = hyp(dx, dy) || 1; let L = 58; while (L > 4 && !A2.R.walk(u.x + dx / n * L, u.y + dy / n * L, u)) L -= 4; x1 = u.x + dx / n * L; y1 = u.y + dy / n * L; A_.lock = true; }
    A_.meter -= .16; u.rush = {s: b, x0: u.x, y0: u.y, x1, y1, t: 0, dur: Math.max(.05, hyp(x1 - u.x, y1 - u.y) / 900)}; u.jab = null; u.dodge = null; u.kx = u.ky = 0; snd('rush', u.x, u.y); stats.rush = (stats.rush || 0) + 1; for (let i = 0; i < 8; i++) puff(u.x, u.y - rnd(2, 24), rnd(-20, 20), rnd(-10, 10), 'rgba(255,196,92,A)', 0, 0, .35, 1); return; }
  if (press && !u.dodge) { const s = nearestSpirit(u.x, u.y, 34, z => z.D.touch !== false && sameSide(z, u)); if (s) { u.dir = dirOf(s.x - u.x, (s.y - u.y) * 1.2); } else if (ix || iy) u.dir = DIRS[ix + ',' + iy]; const [dx, dy] = DIRV[u.dir]; u.side = -u.side; u.jab = {t: 0}; hero = u; moveBy2(u, dx * 3, dy * 2.4);
    if (s && hyp(s.x - u.x, (s.y - u.y) * 1.2) < s.K.r + 19) eHit(s, u, 1, 'jab'); else noiseSwish(u); }
}
function noiseSwish(u) { fx.push({k: 'arc', x: u.x, y: u.y - 14, ex: u.x + DIRV[u.dir][0] * 14, ey: u.y - 14 + DIRV[u.dir][1] * 10, s: u.side, t: 0, max: .14}); }
// ---- the Mender: she takes life from what she touches and gives it to whoever needs it ----------------------------------------------
function menderStep(u, dt, press, down_, q) {
  const A_ = u.alt; A_.meter = u.store / STORE; u.touch = Math.max(0, u.touch - dt); u.giveCd = Math.max(0, u.giveCd - dt); u.give = 0; if (u.down) { A_.on = false; return; }
  if (A_.on) { u.store = Math.max(0, u.store - dt * .22); if (u.store <= 0 || !q && isLead(u)) { A_.on = false; if (u.store <= 0) { A_.lock = true; snd('no', u.x, u.y); for (const f of units) if (f !== u) ring(f.x, f.y - 12, 10, '255,150,96', 1); } } } else if (q && !A_.lock && u.store >= 1) { A_.on = true; snd('open', u.x, u.y, .5); }
  if (press && !u.dodge && u.touch <= 0) { const s = nearestSpirit(u.x, u.y, 40, z => z.D.touch !== false && sameSide(z, u)); if (s) u.dir = dirOf(s.x - u.x, (s.y - u.y) * 1.2); u.touch = .22; u.cast = .22; hero = u; moveBy2(u, DIRV[u.dir][0] * 3, DIRV[u.dir][1] * 2);
    if (s && hyp(s.x - u.x, (s.y - u.y) * 1.2) < s.K.r + 19) { if (eHit(s, u, 1, 'touch')) { u.store = Math.min(STORE, u.store + 1); for (let i = 0; i < 6; i++) { const k = i / 6; puff(s.x + (u.x - s.x) * k, s.y - 12 + (u.y - s.y) * k, (u.x - s.x) * 1.2, (u.y - s.y) * 1.2 - 8, 'rgba(255,170,110,A)', 0, 0, .4, 1); } } } else if (A2.R.press) A2.R.press(u); else noiseSwish(u); }
  else if (down_ && u.held > .28) { const f = units.filter(o => o !== u && o.hearts < o.hmax && hyp(o.x - u.x, o.y - u.y) < 80).sort((a, b) => a.hearts / a.hmax - b.hearts / b.hmax)[0]; u.give = f ? 1 : 0; u.giveTo = f; if (f) { u.dir = dirOf(f.x - u.x, f.y - u.y); u.cast = .1; }
    if (f && u.store >= 1 && u.giveCd <= 0) { u.store -= 1; f.hearts = Math.min(f.hmax, f.hearts + 1); u.giveCd = .4; if (f.down) { f.down = 0; f.inv = 1.5; } snd('heal', f.x, f.y); ring(f.x, f.y - 14, 14, CREW.mender.col, 1); stats.healed = (stats.healed || 0) + 1; } }
}
// ---- the witch: blue fire, always at arm's length ---------------------------------------------------------------------------------------
function witchStep(u, dt, press, down_, q) {
  const A_ = u.alt; u.boltT = Math.max(0, u.boltT - dt); if (u.boltT <= 0) u.bolt = 0; u.cd = Math.max(0, u.cd - dt); if (u.down) { A_.on = false; u.field = 0; return; }
  if (A_.on) { A_.meter = Math.max(0, A_.meter - dt * .3); if (!q || A_.meter <= 0) { A_.on = false; if (A_.meter <= 0) A_.lock = true; } } else { A_.meter = Math.min(1, A_.meter + dt * .08); if (q && !A_.lock && A_.meter > .2) A_.on = true; } u.field += ((A_.on ? 1 : 0) - u.field) * Math.min(1, dt * 12); if (u.field < .02) u.field = 0;
  if (u.chg != null) { u.chg += dt; u.cast = .1; if (!down_) { const go = u.chg > .55; u.chg = null; if (go) { snd('shove', u.x, u.y); shakeT = .12; fx.push({k: 'ring', x: u.x, y: u.y - 4, r0: 6, r1: 52, t: 0, max: .35, col: '150,200,255', w: 2, gnd: true}); for (const s of living()) { const ex = s.x - u.x, ey = s.y - u.y, d = hyp(ex, ey) || 1; if (d < 56 && sameSide(s, u)) { s.kx = ex / d * 260; s.ky = ey / d * 190; if (s.D.shoved) s.D.shoved(s); } } } } return; }
  if (press && u.cd <= 0 && !u.dodge) { const s = nearestSpirit(u.x, u.y, 170, z => z.D.touch !== false && sameSide(z, u)), third = u.bolt === 2; if (s) u.dir = dirOf(s.x - u.x, (s.y - u.y) * 1.2); const [dx, dy] = DIRV[u.dir], a = s ? Math.atan2(s.y - 8 - (u.y - 16), s.x - u.x) : Math.atan2(dy, dx);
    arrows.push({x: u.x + Math.cos(a) * 10, y: u.y - 16 + Math.sin(a) * 6, vx: Math.cos(a) * 190, vy: Math.sin(a) * 190, life: 1, from: u, kind: third ? 'big' : 'bolt', home: s || null, blue: third ? 2 : 1}); u.bolt = (u.bolt + 1) % 3; u.boltT = .9; u.cd = third ? .34 : .16; u.cast = .2; snd('bolt', u.x, u.y); }
  else if (down_ && u.held > .22) u.chg = 0;
}
// ---- drawing them ------------------------------------------------------------------------------------------------------------------------
function drawCrew(u) {
  if (u.id === 'ranger') return a2_drawCrew(u); const W_ = u.id === 'witch' ? 36 : 40, H_ = u.id === 'witch' ? 48 : 52, sh = u.id === 'witch' ? IMG['m:witch'] : IMG[u.id === 'hustler' ? 'striker' : 'mender'], x = Math.round(u.x), y = Math.round(u.y - (u.z || 0)), oy = u.id === 'witch' ? 46 : 50;
  pixDisc(x, Math.round(u.y) + 1, 6, 2, 'rgba(4,6,10,.45)'); if (u.down) { g.save(); g.globalAlpha = .7; g.translate(x, y - 3); g.rotate(-Math.PI / 2); g.drawImage(sh, 0, 0, W_, H_, -oy + 2, -W_ / 2, W_, H_); g.restore(); g.globalAlpha = 1; return; }
  const hot = u.id === 'hustler', col = u.id === 'witch' ? (u.moving ? 2 + Math.floor(u.walk) % 4 : Math.floor(anim * 1.4) % 2) : u.moving ? Math.floor(u.walk) % 4 : 0, bob = !u.moving && u.id !== 'witch' && Math.sin(anim * 2.4 + x) > .55 ? 1 : 0, [dx, dy] = DIRV[u.dir];
  if (hot) for (const t of u.trail) { t[2] -= 1 / 60; if (t[2] > 0) { g.globalAlpha = t[2] * 1.6; g.drawImage(rushTint(), col * W_, u.dir * H_, W_, H_, Math.round(t[0]) - 20, Math.round(t[1]) - oy, W_, H_); } } else for (const t of u.trail) t[2] -= 1 / 60; g.globalAlpha = 1; u.trail = u.trail.filter(t => t[2] > 0);
  let ax = 0, ay = 0; if (u.jab) { const k = u.jab.t < .05 ? 1 : 1 - (u.jab.t - .05) / .08; ax = Math.round(dx * 3 * k); ay = Math.round(dy * 2 * k); } else if (u.touch > 0) { ax = Math.round(dx * 2); ay = Math.round(dy * 2); }
  if (u.inv > 0 && !u.dodge && !u.rush && u.flash <= 0 && Math.floor(anim * 14) % 2 === 0) g.globalAlpha = .45;
  g.drawImage(u.flash > 0 && IMG[(hot ? 'striker' : 'mender') + 'W'] && u.id !== 'witch' ? IMG[(hot ? 'striker' : 'mender') + 'W'] : sh, col * W_, u.dir * H_, W_, H_ - bob, x - W_ / 2 + ax, y - oy + ay + bob, W_, H_ - bob); g.globalAlpha = 1;
  if (u.jab) { const px = x + ax + dx * 13 - dy * u.side * 4, py = y - 15 + ay + dy * 9 + dx * u.side * 3, k = u.jab.t < .06; for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(255,${200 - i * 18},110,${.8 - i * .13})`; g.fillRect(Math.round(px - dx * i * 1.6), Math.round(py - dy * i * 1.4), 2, 2); } g.fillStyle = k ? '#ffffff' : '#ffe0a0'; g.fillRect(Math.round(px) - 1, Math.round(py) - 1, 4, 4); }
  if (u.id === 'mender') { if (u.cast > 0) { const px = Math.round(x + dx * 11), py = Math.round(y - 15 + dy * 8); stepGlow(px, py, 6, 5, '255,150,90', .5); g.fillStyle = '#ffe2bc'; g.fillRect(px - 1, py - 1, 3, 3); }
    for (let i = 0; i < Math.floor(u.store + .001); i++) { const a = anim * 1.6 + i / STORE * 6.283, px = Math.round(x + Math.cos(a) * 12), py = Math.round(y - 16 + Math.sin(a) * 5); g.fillStyle = '#ff9a5c'; g.fillRect(px, py, 2, 2); g.fillStyle = '#ffe6c4'; g.fillRect(px, py, 1, 1); } }   // what she's holding, going round her
  if (u.id === 'witch' && u.cast > 0) { const px = Math.round(x + dx * 11), py = Math.round(y - 17 + dy * 8); stepGlow(px, py, 7, 6, '120,180,255', .4); g.fillStyle = '#ffffff'; g.fillRect(px, py, 2, 2); }
  if (u.field > 0) { g.globalAlpha = .75 * u.field; pixEllipse(x, y - 14, 17, 20, '#a8d0ff'); g.globalAlpha = .4 * u.field; pixEllipse(x, y - 14, 18, 21, '#5a9aff'); g.globalAlpha = 1; stepGlow(x, y - 14, 16, 18, '90,150,255', .12 * u.field); }
}
let RT = null; function rushTint() { if (RT) return RT; const c = RT = cvs(IMG.striker.width, IMG.striker.height), x = c.getContext('2d'); x.drawImage(IMG.striker, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#ffb84a'; x.fillRect(0, 0, c.width, c.height); return c; }
function drawArrow(o) { if (!o.blue) return a2_drawArrow(o); const x = Math.round(o.x), y = Math.round(o.y), r = o.blue === 2 ? 3 : 2, n = hyp(o.vx, o.vy) || 1; for (let i = 1; i < 7; i++) { g.fillStyle = `rgba(90,150,255,${.6 - i * .08})`; g.fillRect(Math.round(x - o.vx / n * i * 2), Math.round(y - o.vy / n * i * 2 + Math.sin(anim * 30 + i)), 2, 2); } stepGlow(x, y, r * 3, r * 3, '90,150,255', .3); g.fillStyle = '#6aa8ff'; g.fillRect(x - r, y - r + 1, r * 2 + 1, r * 2 - 1); g.fillStyle = '#eaf5ff'; g.fillRect(x - 1, y - 1, 3, 3); }
// the Bond: a warm line from her to each of the others, through anything in the way
function kitOver() { const M = units.find(u => u.id === 'mender'); if (!M || M.down) return; const L = (u, a, n) => { for (let i = 0; i <= 26; i++) { const k = i / 26, sag = Math.sin(k * 3.14) * 5, w = Math.sin(anim * 5 - i * .7) * 1.2; g.fillStyle = (i + Math.floor(anim * 12)) % 5 ? `rgba(255,150,90,${a})` : `rgba(255,236,205,${Math.min(1, a * 1.4)})`; g.fillRect(Math.round(M.x + (u.x - M.x) * k), Math.round(M.y - 15 + (u.y - M.y) * k + sag + w), n, n); } };
  if (M.alt.on) for (const u of units) { if (u !== M && !u.down) L(u, .65, 1); } else if (M.give && M.giveTo) L(M.giveTo, .8, 2); }
function kitMeter(x, y, u) { const pw = 88, w = pw - 15, col = CREW[u.id].col, bx = x + 11, by = y + 3; keyPlate(x, y, pw, 9); g.fillStyle = `rgb(${col})`; g.fillRect(x + 4, y + 2, 3, 5); g.fillRect(x + 3, y + 3, 5, 3); g.fillStyle = '#080a14'; g.fillRect(bx - 1, by - 1, w + 2, 5); g.fillStyle = '#2c2a3a'; g.fillRect(bx, by, w, 3);
  if (u.id === 'mender') { const c = Math.floor(w / STORE); for (let i = 0; i < STORE; i++) { const f = clamp(u.store - i, 0, 1); g.fillStyle = `rgb(${col})`; g.fillRect(bx + i * c, by, Math.round((c - 1) * f), 3); } } else { g.fillStyle = `rgb(${col})`; g.fillRect(bx, by, Math.round(w * u.alt.meter), 3); g.fillStyle = '#fff3e0'; g.fillRect(bx, by, Math.round(w * u.alt.meter), 1); } }
