// =====================================================================================================================
// v0.19 · glitch fixes, round 1 (g19.js, spliced in last). See qa/glitch-checker-r1.md.
//  1 followers hidden by tall props: the dog and the party sort behind a prop when their feet are inside its block footprint
//  3 the dog settles when the boy stands still (no heel/rest toggling, no flips; a slow look-round every 6-9 s at most)
//  4 the dog keeps clear of the Ranger (and any follower)
//  5 the v0.15 guards and the old shack entry are retired; only the v0.17 ones draw
//  6 the café tables and the creek lip at the cherry stair block
//  7 supper on the table (day 1, back before 19:30); after 19:30 one covered plate; the quest strip follows the hour
// =====================================================================================================================
const G19 = {still: 0, hx: 0, hy: 0, hold: null, turnT: 7, sepK: 0, lastScene: '', blocked: false};
// ---- 1 · followers behind tall props --------------------------------------------------------------------------------------
function g19Behind(x, y) {   // the sort key for a follower whose feet are inside a prop's block footprint: just behind the prop
  if (scene !== 'wild' || typeof WL_BUCK === 'undefined') return null;
  for (let j = (y >> 8) - 1; j <= (y >> 8) + 1; j++) for (let i = (x >> 8) - 1; i <= (x >> 8) + 1; i++) { const b = WL_BUCK.get(i + ',' + j); if (!b) continue;
    for (const o of b) { const P = o.I.b; if (!P || !P.length || o.gone || /^grass|^bloom|^reeds/.test(o.s)) continue; const h = o.I.r[3]; if (h < 20 || y > o.y + 1) continue;
      for (const poly of P) { let x0 = 1e9, x1 = -1e9, y0 = 1e9; for (const [px, py] of poly) { const ax = o.x + (o.f ? -px : px); x0 = Math.min(x0, ax); x1 = Math.max(x1, ax); y0 = Math.min(y0, o.y + py); }
        if (x >= x0 - 4 && x <= x1 + 4 && y >= y0 - 6) return o.y - .6; } } }
  return null;
}
{ const _ai = actorItems;
  actorItems = function (a, b, t) { const out = _ai(a, b, t);
    for (const it of out) { const isDog = dogC && Math.abs(it.x - dogC.x) < .01 && Math.abs(it.y - dogC.y) < .01, isP = party.some(p => Math.abs(it.x - p.x) < .01 && Math.abs(it.y - p.y) < 1.01);
      if (!isDog && !isP) continue; const k = g19Behind(Math.round(it.x), Math.round(it.y)); if (k != null && k < it.y) it.y = k; }
    return out; }; }
// ---- 3 + 4 · the dog settles, and keeps off the Ranger --------------------------------------------------------------------
function g19Sep(dt) {
  for (const p of party) { if (p.wait > 0) continue; const dx = dogC.x - p.x, dy = dogC.y - p.y;
    if (Math.abs(dx) < 18 && Math.abs(dy) < 11) { const sx = dx >= 0 ? 1 : -1, v = 70 * dt;
      if (f14free(dogC.x + sx * (v + 2), dogC.y)) dogC.x += sx * v; else if (f14free(dogC.x, dogC.y + (dy >= 0 ? 1 : -1) * (v + 2))) dogC.y += (dy >= 0 ? 1 : -1) * v;
      else if (f14free(dogC.x - sx * (v + 2), dogC.y)) dogC.x -= sx * v; G19.sepK++; } }
}
{ const _dm = fol14DogMove;
  fol14DogMove = function (dt) {
    const moved = Math.hypot(hero.x - G19.hx, hero.y - G19.hy) > .3; G19.hx = hero.x; G19.hy = hero.y;
    G19.still = hero.moving || moved ? 0 : G19.still + dt;
    const st = dogC.st, settleable = st === 'heel' || st === 'rest' || st === 'sit' || st === 'sniff' || st === 'sniffGo';
    if (G19.still > .9 && settleable && !dogLegs(dogC.x, dogC.y) && (G19.hold || (dogC.spd14 || 0) < 30)) {
      if (!G19.hold) { G19.hold = {x: dogC.x, y: dogC.y, face: dogC.face, st: st === 'sniffGo' || st === 'heel' ? 'rest' : st}; G19.turnT = 6 + Math.random() * 3; }
      const H_ = G19.hold, r = _dm(dt);
      G19.turnT -= dt; if (G19.turnT <= 0) { H_.face = -H_.face; G19.turnT = 6 + Math.random() * 3; }   // a slow look round, now and then
      dogC.x = H_.x; dogC.y = H_.y; dogC.face = H_.face; dogC.st = H_.st; dogC.mode14 = 'rest'; dogC.vx = 0; dogC.vy = 0; dogC.spd14 = 0; dogC.moving = false; dogC.run = false; dogC.tx = dogC.x; dogC.ty = dogC.y; dogC.lookF = null;
      g19Sep(dt); H_.x = dogC.x; H_.y = dogC.y; return r; }
    if (G19.hold && (hero.moving || moved)) { dogC.st = 'heel'; dogC.mode14 = 'go'; }
    G19.hold = null; const r = _dm(dt); g19Sep(dt); return r; }; }
// ---- 5 · duplicate folk: the v0.17 guards and the newer shack draw; the old ones are retired -----------------------------
{ const no = () => false, shacks = FOLK.filter(f => f.id === 'shack');
  for (const f of FOLK) if (f.id === 'guard' || f.id === 'guard2') { f.when = no; f.retired19 = true; }
  if (shacks.length > 1) for (const f of shacks.slice(0, -1)) { f.when = no; f.retired19 = true; } }
// ---- 6 · blocks: the café tables (all of them) and the creek lip at the foot of the cherry stair ------------------------
const G19_TABLE_B = [[[-10, 2], [10, 2], [10, -11], [-10, -11]]], G19_LIP = [[[-14, -3], [14, -3], [14, 6], [-14, 6]]];
if (typeof WL_IDX !== 'undefined' && WL_IDX.cafetable && !(WL_IDX.cafetable.b && WL_IDX.cafetable.b.length)) WL_IDX.cafetable.b = G19_TABLE_B;
function g19Blocks() { if (G19.blocked || typeof WL_READY === 'undefined' || !WL_READY) return; G19.blocked = true;
  for (const o of WL_OBJ) if (o.s === 'cafetable') cgPoly(G19_TABLE_B[0], o.x, o.y, false);
  cgPoly(G19_LIP[0], 2476, 3562, false); }
setInterval(g19Blocks, 250);
// ---- 7 · supper ------------------------------------------------------------------------------------------------------------
const G19_TBL = [48, 108, 121];   // table top centre x, y; its front foot line (room px)
function g19SupperState() { const S = story; if (S.dogGone || S.granGone || S.day !== 1 || !S.jamDone) return null; return S.supper19 || null; }
function g19SupperLatch() {   // decided as he walks in: before 19:30 supper's on; later, the table's cleared and one plate's kept under a cover
  const now = performance.now(), fresh = now - (G19.lastT || 0) > 400; G19.lastT = now;
  if (scene === 'house' && fresh) { const S = story; if (!S.dogGone && !S.granGone && S.day === 1 && S.jamDone) S.supper19 = hour < 19.5 ? 'on' : 'cold'; }
}
function g19Plate(x, y, food) {
  g.fillStyle = '#4a2e26'; g.fillRect(x - 4, y - 1, 9, 3); g.fillRect(x - 3, y - 2, 7, 5);           // outline
  g.fillStyle = '#e8dcc4'; g.fillRect(x - 3, y - 1, 7, 3); g.fillStyle = '#fff4dc'; g.fillRect(x - 2, y - 1, 5, 1);   // lit lip
  if (food) { g.fillStyle = '#9a5a2e'; g.fillRect(x - 1, y, 2, 1); g.fillStyle = '#6aa24a'; g.fillRect(x + 1, y, 1, 1); g.fillStyle = '#e8b048'; g.fillRect(x - 2, y, 1, 1); }
}
function g19Supper(pass) {
  const st = g19SupperState(); if (!st) return; const front = hero.y >= G19_TBL[2]; if ((pass === 'pre') !== front) return;
  const [x, y] = G19_TBL;
  if (st === 'on') {
    glow(x, y - 4, 30, 'rgba(255,176,92,A)', .28 + .04 * Math.sin(anim * 3));                       // lamp-warm on the table
    g19Plate(x - 11, y + 1, true); g19Plate(x + 11, y + 1, true);
    // the roast in its dish: outlined in deep brown, a lit top edge, three quarters
    g.fillStyle = '#3e2016'; g.fillRect(x - 6, y - 4, 13, 7); g.fillRect(x - 5, y - 5, 11, 1);
    g.fillStyle = '#6e7480'; g.fillRect(x - 5, y + 0, 11, 2); g.fillStyle = '#a8b0bc'; g.fillRect(x - 5, y, 11, 1);   // the dish
    g.fillStyle = '#9a4a24'; g.fillRect(x - 4, y - 4, 9, 4); g.fillStyle = '#c46a34'; g.fillRect(x - 3, y - 4, 7, 2); g.fillStyle = '#f0b070'; g.fillRect(x - 2, y - 4, 4, 1);   // the roast, lit
    g.fillStyle = '#e8c060'; g.fillRect(x + 4, y - 1, 1, 1); g.fillStyle = '#7ab04a'; g.fillRect(x - 4, y - 1, 1, 1);
    for (let i = 0; i < 3; i++) { const ph = (anim * .6 + i / 3) % 1; g.fillStyle = `rgba(255,240,220,${(.45 * (1 - ph)).toFixed(2)})`; g.fillRect(x - 2 + i * 2 + Math.round(Math.sin(anim * 2 + i) * 1), Math.round(y - 7 - ph * 8), 1, 2); }
  } else {
    g19Plate(x - 2, y + 1, false);                                                                     // one plate, kept for him under a cover
    g.fillStyle = '#4a3e3a'; g.fillRect(x - 6, y - 4, 9, 5); g.fillRect(x - 5, y - 5, 7, 1);
    g.fillStyle = '#a8a098'; g.fillRect(x - 5, y - 4, 7, 4); g.fillStyle = '#d8d2c8'; g.fillRect(x - 4, y - 4, 4, 1); g.fillStyle = '#6a625c'; g.fillRect(x - 2, y - 6, 1, 1);
  }
}
// ---- 7b · the quest strip follows the hour ----------------------------------------------------------------------------------
{ const _qt = questText;
  questText = function () { const r = _qt(); if (r === 'Bed. Long day.' && story.day === 1 && hour < 19.5) return 'Supper. Wash up first.'; return r; }; }
