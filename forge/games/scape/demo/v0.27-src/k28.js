// =====================================================================================================================
// v0.27.2 (k28.js, after k27). His notes 8 Dec: the crate, the dog across water, the water sound, pack bars after the dam.
// =====================================================================================================================

// ---- 1. the crate: every Space press near the lid is a thump, whatever the tap speed and whatever side you stand.
// (Before: fast taps were swallowed by the combo buffer, and a hen or the lunge could eat a hit.) Three thumps, each within
// 1.4 s of the last, knock it open. The fist itself no longer hits the lid, so nothing counts twice.
const CRATE28 = {q: [], n: 0};
function crate28Near() {
  return scene === 'out' && story.day === 1 && !crate.broken && !(crate.cave > 0) && crate.hp > 0 && !hero.dodge && !cut && !convo && !(talk && talk.on)
    && Math.hypot(hero.x - crate.x, (hero.y - crate.y) * 1.2) < 28; }
function crate28Thump() {
  if (!(scene === 'out' && !crate.broken && !(crate.cave > 0) && crate.hp > 0)) return;
  crate.hp -= 1; crate.shake = .22; shakeT = .08; CRATE28.n++;
  for (let i = 0; i < 5; i++) puff(crate.x + (Math.random() - .5) * 10, crate.y - 6 - Math.random() * 6, (Math.random() - .5) * 60, -Math.random() * 30, 'rgba(200,140,80,A)', 0, 0, .5, 1);
  if (crate.hp <= 0) { crate.cave = .45; shakeT = .2; } }
addEventListener('keydown', e => { if ((e.code === 'Space' || e.code === 'KeyK') && !e.repeat && crate28Near()) CRATE28.q.push(.09); }, true);   // lands as the fist goes out
{ const pp1 = punchPose; punchPose = function () { const P = pp1();
    if (P && P.live && !hero.hitDone && scene === 'out' && story.day === 1 && !crate.broken && crate.hp > 0 && Math.hypot(hero.x - crate.x, (hero.y - crate.y) * 1.2) < 30) hero.hitDone = true;   // the key press did the thump
    return P; }; }
{ const cs1 = choresStep; choresStep = function (dt, rdt) {
    for (let i = CRATE28.q.length - 1; i >= 0; i--) { CRATE28.q[i] -= (rdt || dt); if (CRATE28.q[i] <= 0) { CRATE28.q.splice(i, 1); crate28Thump(); } }
    return cs1(dt, rdt); }; }

// ---- 2. the dog and party never stay stuck across water or a wall: when the straight line to their spot is blocked they follow
// the boy's own footsteps (the trail), and if that still gets them nowhere for 2 s they hop to a free spot on the trail.
const FOL28 = new Map();
function fol28Who(o) { if (scene !== 'wild' && scene !== 'out') return false; if (typeof f14fight === 'function' && f14fight()) return false;
  if (o === dogC) return dogC.on && !dogC.dead && (dogC.st === 'heel' || dogC.st === 'lead' || dogC.st === 'ahead') && !(dogC.wait > 0);
  return party.includes(o) && o.mode14 === 'go' && !(o.wait > 0) && !o.down22; }
function fol28Via(o, tx, ty) {
  for (let i = trail14.length - 1; i >= 0; i--) { const [x, y, s] = trail14[i]; if (s !== scene) break;
    if (Math.hypot(x - o.x, y - o.y) > 5 && f14clear(o.x, o.y, x, y)) return [x, y, i]; }
  return null; }
function fol28Hop(o) {
  const hd = q => Math.hypot(q[0] - hero.x, q[1] - hero.y);
  let best = null;
  for (let i = trail14.length - 1; i >= 0; i--) { const q = trail14[i]; if (q[2] !== scene) break; const d = hd(q);
    if (d > 26 && d < 90 && f14free(q[0], q[1]) && f14clear(q[0], q[1], hero.x, hero.y) && (!best || !f14OnScreen(q[0], q[1]))) { best = q; if (!f14OnScreen(q[0], q[1])) break; } }
  if (!best) for (let r = 26; r <= 70 && !best; r += 11) for (let a = 0; a < 6.28; a += .5) { const x = hero.x + Math.cos(a) * r, y = hero.y + Math.sin(a) * r * .7;   // no good footprint: any free spot near him
    if (f14free(x, y) && f14clear(x, y, hero.x, hero.y)) { best = [x, y]; break; } }
  if (!best) return false;
  if (f14OnScreen(o.x, o.y)) for (let i = 0; i < 6; i++) puff(o.x, o.y - 4, (Math.random() - .5) * 40, -Math.random() * 20, 'rgba(220,200,160,A)', 0, 0, .5, 1);
  o.x = best[0]; o.y = best[1]; o.vx = o.vy = 0;
  for (let i = 0; i < 6; i++) puff(o.x, o.y - 4, (Math.random() - .5) * 40, -Math.random() * 20, 'rgba(220,200,160,A)', 0, 0, .5, 1);
  return true; }
{ const fm0 = f14Move; f14Move = function (o, tx, ty, dt, vmax, stopR) {
    if (fol28Who(o) && !f14free(o.x, o.y)) { const s = (o.in28 || 0) + dt; o.in28 = s; if (s > .5) { o.in28 = 0; fol28Hop(o); } } else o.in28 = 0;   // inside something solid, in any state: out
    if (o === dogC && dogC.on && !dogC.dead && !(dogC.wait > 0) && (scene === 'wild' || scene === 'out') && !(typeof f14fight === 'function' && f14fight()) && /^(rest|sit|sniff|sniffGo)$/.test(dogC.st)) {   // settled down but cut off from the boy
      const r = o.r28 || (o.r28 = {t: 0, cut: false, s: 0}); r.t -= dt; if (r.t <= 0) { r.t = .3; r.cut = !f14clear(o.x, o.y, hero.x, hero.y); }
      if (r.cut && Math.hypot(hero.x - o.x, hero.y - o.y) > 70) { r.s += dt; if (r.s > 2.5) { r.s = 0; if (fol28Hop(o)) { dogC.st = 'heel'; dogC.mode14 = 'go'; } } } else r.s = 0; }
    if (!(vmax > 0) || !fol28Who(o) || (o === dogC && dogC.st !== 'heel') || Math.hypot(tx - o.x, ty - o.y) < 12) { FOL28.delete(o); return fm0(o, tx, ty, dt, vmax, stopR); }
    let m = FOL28.get(o); if (!m) { m = {t: 0, via: null, best: 1e9, stuck: 0}; FOL28.set(o, m); }
    m.t -= dt;
    const leads = false;   // leading the way: keep his own target, only rescue him if water cuts him off from the boy
    if (m.t <= 0) { m.t = .25; m.via = leads || f14clear(o.x, o.y, tx, ty) ? null : fol28Via(o, tx, ty); m.cut = !f14clear(o.x, o.y, hero.x, hero.y); }
    const hd = Math.hypot(hero.x - o.x, hero.y - o.y);
    const td = Math.hypot(tx - o.x, ty - o.y);
    if (m.cut && hd > 60 && (!leads || td > 20)) m.stuck += dt; else m.stuck = 0;     // cut off from the boy (water, a wall) for 2 s: hop over
    if (m.stuck > 2 && hd > 60) { m.stuck = 0; m.best = 1e9; if (fol28Hop(o)) return 0; }
    if (m.via) { const r = fm0(o, m.via[0], m.via[1], dt, vmax, 2); if (Math.hypot(m.via[0] - o.x, m.via[1] - o.y) < 6) m.t = 0; return r + Math.hypot(tx - m.via[0], ty - m.via[1]); }
    return fm0(o, tx, ty, dt, vmax, stopR); }; }

// ---- 3. water you can hear: the sound sits on the new land's water, louder as you near it, panned to where it is.
const WATER28 = {t: 0, d: 1e9, pan: 0};
function water28() {
  const n = performance.now(); if (n - WATER28.t < 250) return [WATER28.d, WATER28.pan]; WATER28.t = n;
  let bd = 1e9, bx = 0;
  if (scene === 'wild' && typeof bits21 === 'function') {
    const R = 140;
    for (let dy = -R; dy <= R; dy += 8) for (let dx = -R; dx <= R; dx += 8) { const d = Math.hypot(dx, dy); if (d >= bd) continue;
      const x = (hero.x + dx) | 0, y = (hero.y + dy) | 0; if (x < 0 || y < 0 || x >= WL.w || y >= WL.h) continue;
      if (bits21(x, y) & 1) { bd = d; bx = dx; } } }
  WATER28.d = bd; WATER28.pan = bd < 1e9 ? Math.max(-.8, Math.min(.8, bx / 120)) : 0; return [WATER28.d, WATER28.pan]; }

// ---- 4. after the dam, outland packs take 3 hits each, like the first wave in the dungeon (his note 8 Dec)
const pk28After = () => !!(story.dogGone || story.day >= 4);
{ const ps0 = pk22Spirit; pk22Spirit = function (...a) { const s = ps0(...a); if (pk28After() && s.start < 3) s.steps = s.start = 3; return s; }; }
{ const pw0 = pk22Wake; pk22Wake = function (p) { const r = pw0(p);
    if (pk28After() && p.list) for (const s of p.list) if (s.start < 3 && s.steps === s.start) s.steps = s.start = 3;
    return r; }; }
window.__k28 = {ev: s => eval(s)};
