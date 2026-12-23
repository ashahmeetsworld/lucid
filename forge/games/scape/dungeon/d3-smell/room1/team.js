// ===== v0.4 · teamwork (his calls, 8 Dec 2026): every body leaves a MARK on a spirit, the others cash it in their own way.
//   Boy:     Shift = dodge THROUGH an attack, it overreaches -> OPEN          (Breaker throws it · Ranger point-blank volley · ...)
//   Breaker: Shift = barge INTO it -> OFF BALANCE                            (Ranger double arrows · boy dash flurry)
//   Ranger:  Shift = hop BACK + a parting shot -> PINNED                     (boy full combo · Breaker slams it)
// When you leave a mark, the friend who answers it pops up over the spirit (face + Tab). Tab = they swap in and finish it
// (pass the swing). Their finisher leaves a new mark, so the chain carries on through the party, each friend once per chain.
const MARK_T = {open: 2.0, off: 2.0, pin: 2.2};
const MARK_COL = {open: '214,196,255', off: '255,112,84', pin: '110,224,206'};
const PAYOFF = {open: ['breaker', 'ranger', 'boy'], off: ['ranger', 'boy', 'breaker'], pin: ['boy', 'breaker', 'ranger']};
const FACE = {boy: ['hero', 0, 3], ranger: ['ranger', 4, 7], breaker: ['breaker_body', 10, 20]};
let pass = null, focusS = null, focusT = 0, passGone = 9;
const chain = {n: 0, t: 0, used: new Set(), pop: 0};
const uid = u => u === BOY ? 'boy' : u.id;
function setMark(s, k, by) {
  if (!s || s.state === 'calm' || s.state === 'rise' || !spirits.includes(s)) return;
  s.mark = {k, t: MARK_T[k], max: MARK_T[k], by: uid(by)};
  if (!isLead(by) || units.length < 2) return;
  const cand = PAYOFF[k].map(id => units.find(u => uid(u) === id)).filter(u => u && u !== by && !u.down && !chain.used.has(uid(u)));
  if (!cand.length) { if (chain.n) chain.t = Math.min(chain.t, .6); return; }
  pass = {s, k, to: cand[0], t: MARK_T[k], max: MARK_T[k], born: 0};
}
function doPass() {
  const P = pass; if (!P) return passGone < .3; pass = null;
  if (!P || P.to.down || !spirits.includes(P.s) || P.s.state === 'calm' || P.s.state === 'rise') return false;
  const u = P.to, s = P.s;
  if (!chain.n) chain.used.clear();
  chain.used.add(uid(u)); chain.n++; chain.t = 3.2; chain.pop = .9;
  swapTo(0, units.indexOf(u)); CAM.glide = .35;
  tagIn(u, s, P.k); stats.passes = (stats.passes || 0) + 1;
  return true;
}
// a melee friend arrives beside the spirit in a streak
function blinkTo(u, s, gap) {
  const ex = u.x - s.x, ey = u.y - s.y, d = hyp(ex, ey) || 1;
  let tx = s.x + ex / d * gap, ty = s.y + ey / d * gap * .8;
  if (!free(tx, ty)) { tx = s.x - ex / d * gap; ty = s.y - ey / d * gap * .8; }
  if (!free(tx, ty)) return;
  for (let k = 0; k < 6; k++) { const q = k / 6; fx.push({k: 'star', x: u.x + (tx - u.x) * q, y: u.y - 12 + (ty - u.y) * q, vx: 0, vy: -6, t: 0, max: .3, col: '214,196,255'}); }
  if (u.trail) for (let k = 0; k < 4; k++) { const q = k / 4; u.trail.push([u.x + (tx - u.x) * q, u.y + (ty - u.y) * q, .18 + q * .1]); }
  u.x = tx; u.y = ty; u.dir = dirOf(s.x - u.x, (s.y - u.y) * 1.2); u.kx = u.ky = 0; u.inv = Math.max(u.inv, .35);
  if (u.dodge) { u.dodge = null; u.z = 0; }
}
function tagIn(u, s, k) {
  hitstop = Math.max(hitstop, .05); shakeT = Math.max(shakeT, .1);
  fx.push({k: 'ring', x: s.x, y: s.y - s.z - 6, r0: 4, r1: 26, t: 0, max: .35, col: MARK_COL[k], w: 2});
  if (u.id === 'breaker') {
    blinkTo(u, s, 14); u.chg = null; u.charged = false; u.bufN = 0; u.buf = 0;
    if (k === 'pin') { startB(u, 'slam'); u.atk.t = .26; later(.06, () => { strike(u, s, 'tagfin'); setMark(s, 'off', u); }); }   // slams the pinned one
    else { startB(u, 'shove'); u.atk.t = .3; u.atk.hit = true; strike(u, s, 'tagfin');                                            // throws the open one into the others
      const ex = s.x - u.x, ey = s.y - u.y, d = hyp(ex, ey) || 1; s.vx = ex / d * 230; s.vy = ey / d * 160; s.thrown = {t: .5, by: u, hit: new Set([s])};
      setMark(s, 'off', u); }
  } else if (u.id === 'ranger') {
    const d = hyp(s.x - u.x, s.y - u.y); if (d > 105) blinkTo(u, s, 80);
    u.chg = null; u.charged = false; u.dir = dirOf(s.x - u.x, (s.y - u.y) * 1.2); u.shotAnim = .35;
    const a0 = Math.atan2(s.y - s.z - 6 - (u.y - 14), s.x - u.x), n = 3;
    for (let i = 0; i < n; i++) later(i * .07, () => { if (!spirits.includes(s)) return; const a = a0 + (i - 1) * .12;
      arrows.push({x: u.x + Math.cos(a) * 8, y: u.y - 14 + Math.sin(a) * 6, vx: Math.cos(a) * 330, vy: Math.sin(a) * 330, life: 1.2, from: u, kind: 'tag', home: s, gold: true}); });
    later(.3, () => setMark(s, 'pin', u));
  } else {                                                                                     // the boy: dash in, flurry
    blinkTo(u, s, 16); hero = BOY; startMove('dash'); hero = BOY;
    later(.08, () => strike(BOY, s, 'tagfin'));
    if (k === 'pin') { later(.3, () => { if (!BOY.down) { hero = BOY; startMove('kick'); } }); later(.42, () => strike(BOY, s, 'tagfin')); }
    later(k === 'pin' ? .5 : .2, () => setMark(s, 'open', BOY));
  }
}
// ---- the crew's own Shift moves ----------------------------------------------------------------------------------------------
function startBarge(u) {                                                                       // Breaker: shoulder first, INTO them
  hero = u; let ix = (keys.right ? 1 : 0) - (keys.left ? 1 : 0), iy = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
  if (!ix && !iy) { const s = nearestSpirit(u.x, u.y, 70); if (s) [ix, iy] = DIRV[dirOf(s.x - u.x, (s.y - u.y) * 1.2)]; }
  if (u.dodge || (u.dodgeCd || 0) > 0) { hero = BOY; return; }
  if (ix || iy) startDodge(ix, iy); else startDodge(); if (!u.dodge) { hero = BOY; return; } u.dodge.dur = .26; u.dodge.barge = true; u.dodgeCd = .5; u.bargeHit = false; hero = BOY;
}
function startHop(u) {                                                                         // Ranger: hop BACK, loose a parting shot that pins
  hero = u; if (u.dodge || (u.dodgeCd || 0) > 0) { hero = BOY; return; }
  const s = nearestSpirit(u.x, u.y, 120); let ax, ay;
  if (s) { ax = u.x - s.x; ay = (u.y - s.y) * 1.2; } else { const ix = (keys.right ? 1 : 0) - (keys.left ? 1 : 0), iy = (keys.down ? 1 : 0) - (keys.up ? 1 : 0); [ax, ay] = ix || iy ? [ix, iy] : DIRV[u.dir].map(v => -v); }
  const [ix, iy] = DIRV[dirOf(ax, ay)]; startDodge(ix, iy); if (!u.dodge) { hero = BOY; return; }
  u.dodge.dur = .3; u.dodgeCd = .55;
  if (s) { u.dir = dirOf(s.x - u.x, (s.y - u.y) * 1.2); const a = Math.atan2(s.y - s.z - 6 - (u.y - 14), s.x - u.x); u.shotAnim = .3;
    arrows.push({x: u.x + Math.cos(a) * 8, y: u.y - 14 + Math.sin(a) * 6, vx: Math.cos(a) * 300, vy: Math.sin(a) * 300, life: 1, from: u, kind: 'arrow', home: s, pin: true}); }
  hero = BOY;
}
function crewShift(u) { if (u.id === 'breaker') startBarge(u); else if (u.id === 'ranger') startHop(u); else { hero = u; startDodge(); hero = BOY; } }
function pinIt(u, s) { if (!spirits.includes(s) || s.state === 'calm') return; daze(s, 1.5); s.vx = s.vy = 0; s.pinned = 1.5; setMark(s, 'pin', u);
  for (let k = 0; k < 6; k++) puff(s.x + rnd(-4, 4), s.y, rnd(-20, 20), rnd(-10, 0), 'rgba(255,214,140,A)', 0, 0, .4, 1); }
// ---- every frame: marks fade, the pass waits, a thrown spirit bowls into the others, the Breaker's barge lands ----------------
function teamStep(rdt, wdt) {
  focusT -= rdt; chain.pop = Math.max(0, chain.pop - rdt);
  if (chain.n && (chain.t -= rdt) <= 0 && !pass) { chain.n = 0; chain.used.clear(); }
  passGone += rdt;
  if (pass && (!spirits.includes(pass.s) || pass.s.state === 'calm') && pass.t > .2) { const L = units[lead], n = nearestSpirit(L.x, L.y, 110);
    if (n) { pass.s = n; n.mark = {k: pass.k, t: pass.t, max: pass.max, by: 'pass'}; fx.push({k: 'ring', x: n.x, y: n.y - n.z - 6, r0: 2, r1: 14, t: 0, max: .3, col: MARK_COL[pass.k], w: 1}); } }
  if (pass) { pass.t -= wdt; pass.born += rdt; if (pass.t <= 0 || pass.to.down || !spirits.includes(pass.s) || pass.s.state === 'calm' || isLead(pass.to)) { pass = null; passGone = 0; } }
  for (const s of spirits) {
    if (s.mark && (s.mark.t -= wdt) <= 0) s.mark = null;
    if (s.state === 'calm') s.mark = null;
    if (s.pinned > 0) { s.pinned -= wdt; s.vx *= .5; s.vy *= .5; }
    if (s.thrown) { const T = s.thrown; T.t -= wdt;
      for (const o of living()) if (!T.hit.has(o) && hyp(o.x - s.x, o.y - s.y) < s.K.r + o.K.r + 4) { T.hit.add(o); strike(T.by, o, 'bowl'); const ex = o.x - s.x, ey = o.y - s.y, d = hyp(ex, ey) || 1; o.vx = ex / d * 140; o.vy = ey / d * 100; daze(o, .8);
        fx.push({k: 'ring', x: o.x, y: o.y - o.z - 6, r0: 3, r1: 16, t: 0, max: .3, col: '255,170,120', w: 1}); }
      if (T.t <= 0) s.thrown = null; }
  }
  for (const u of units) if (u.dodge && u.dodge.barge && !u.bargeHit) {
    const s = living().find(q => hyp(q.x - u.x, (q.y - u.y) * 1.2) < q.K.r + 10);
    if (s) { u.bargeHit = true; hero = u; strike(u, s, 'barge'); hero = BOY; const ex = s.x - u.x, ey = s.y - u.y, d = hyp(ex, ey) || 1;
      s.vx = ex / d * 150; s.vy = ey / d * 110; daze(s, 1.4); setMark(s, 'off', u); u.dodge.t = Math.max(u.dodge.t, u.dodge.dur * .7);
      shakeT = Math.max(shakeT, isLead(u) ? .14 : .05); hitstop = Math.max(hitstop, .05);
      for (let k = 0; k < 8; k++) puff(s.x, s.y - 4, rnd(-40, 40), rnd(-30, 0), 'rgba(255,150,120,A)', 0, 0, .4, 1); } }
}
// what the friends on their own go for: the pass if it's theirs, then the spirit you're working on, then whatever is on you
function focusTarget(u) {
  const L = units[lead];
  if (pass && pass.to === u && spirits.includes(pass.s)) return pass.s;
  const mine = living().find(s => s.mark && s.mark.by !== uid(u) && PAYOFF[s.mark.k][0] === uid(u) && hyp(s.x - L.x, s.y - L.y) < 140);
  if (mine) return mine;
  if (focusS && focusT > 0 && focusS.state !== 'calm' && spirits.includes(focusS)) return focusS;
  const w = living().find(s => (s.state === 'windup' || s.state === 'attack') && s.tgt === L); if (w) return w;
  return nearestSpirit(L.x, L.y, 1e9);
}
// ---- drawing: a ring at its feet in the mark's colour; the pass pop-up (face + Tab) over the spirit -----------------------------
function drawMark(s) { const M = s.mark; if (!M) return; const k = M.t / M.max, col = MARK_COL[M.k], r = s.K.r + 3 + (Math.floor(anim * 8) % 2);
  g.globalAlpha = Math.min(1, k * 2.5); pixEllipse(s.x, s.y + 1, r, Math.max(2, Math.round(r * .38)), `rgb(${col})`); g.globalAlpha = 1; }
function drawPass() {                                                                          // HUD canvas, game pixels
  if (!pass) return; const P = pass, s = P.s, F = FACE[uid(P.to)], col = MARK_COL[P.k];
  let cx = Math.round(s.x - CAM.x), cy = Math.round(s.y - s.z - CAM.y - 34 + Math.sin(P.born * 7) * 1.2);
  cx = clamp(cx, 26, VW - 26); cy = clamp(cy, 26, VH - 40); if (cx < 120 && cy < 76) cy = 76; if (cx > VW - 112 && cy < 34) cy = 34;
  const a = Math.min(1, P.born * 8), w = 42, h = 22, x = cx - w / 2, y = cy - h / 2;
  g.globalAlpha = a; keyPlate(x, y, w, h);
  g.fillStyle = `rgb(${col})`; g.fillRect(x + 2, y + 2, 20, 1); g.fillRect(x + 2, y + h - 3, 20, 1); g.fillRect(x + 2, y + 2, 1, h - 4); g.fillRect(x + 21, y + 2, 1, h - 4);
  g.drawImage(IMG[F[0]], F[1], F[2], 16, 16, x + 4, y + 3, 16, 16);
  keyPlate(x + 24, y + 6, 15, 10); g.fillStyle = `rgba(${col},.9)`; g.fillRect(x + 2, y + h, Math.round((w - 4) * Math.max(0, P.t / P.max)), 1);
  g.fillStyle = `rgba(${col},.8)`; g.fillRect(cx - 1, y + h + 2, 3, 1); g.fillRect(cx, y + h + 3, 1, 1);
  g.globalAlpha = 1; txt('Tab', x + 31.5, y + 11.5, '#fff3dc', 'center', 6, a);
}
function drawChainPop() { if (chain.pop <= 0 || chain.n < 1) return; const a = Math.min(1, chain.pop * 3), L = units[lead];
  txt('x' + (chain.n + 1), VW / 2, VH - 22 - (1 - chain.pop) * 6, '#fff3dc', 'center', 12, a); }
