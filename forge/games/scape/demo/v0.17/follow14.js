// =====================================================================================================================
// v0.14 · FOLLOWERS (the dog and the Ranger), rewritten. His notes on v0.13: they "glitch out... slide... keep turning...
// run into things... super sensitive to tiny movements... should feel autonomous". So:
//   · a slot beside / behind the boy, from his SETTLED heading (a tap doesn't swing it), with hysteresis: a follower at
//     rest doesn't move until he is > 28 px from his slot, and a moving one stops once within 10 px
//   · a real velocity with acceleration and braking (no snapping), speed eases with distance
//   · facing changes only after he has moved that way for 0.2 s; the walk cycle runs on distance actually covered
//   · steering on the boy's own collision: straight if the way is clear, else angled detours (keeping the side he chose),
//     else the breadcrumb trail of where the boy has walked
//   · a soft no-overlap push (each other, the boy) instead of the old teleport-aside; catch-up teleports only off-screen
//   · idle life: the dog sniffs about, wanders a little, sits and looks round; the Ranger looks about and shifts his weight
// =====================================================================================================================
const F14 = {start: 28, stop: 10, acc: 300, brake: 420, walk: 52, run: 84, face: .2, trailStep: 8, trailMax: 90};
const trail14 = [];
const head14 = {x: 0, y: 1, cx: 0, cy: 1, t: 0};
const f14log = [];   // QA: per-frame positions (the jitter metric reads it); kept short
function f14Heading(dt) {
  // the settled heading: a direction he has walked for 0.25 s
  if (hero.moving) { const [dx, dy] = DIRV[hero.dir], d = Math.hypot(dx, dy) || 1, nx = dx / d, ny = dy / d;
    if (Math.abs(nx - head14.cx) > .01 || Math.abs(ny - head14.cy) > .01) { head14.cx = nx; head14.cy = ny; head14.t = 0; }
    head14.t += dt; if (head14.t > .25) { head14.x = nx; head14.y = ny; } }
  const L = trail14[trail14.length - 1];
  if (!L || L[2] !== scene || Math.hypot(hero.x - L[0], hero.y - L[1]) >= F14.trailStep) { if (L && L[2] !== scene) trail14.length = 0; trail14.push([hero.x, hero.y, scene]); if (trail14.length > F14.trailMax) trail14.shift(); }
}
const f14fight = () => !!(SCENES[scene] && SCENES[scene].fight);
// v0.15: small props the boy may brush past (sacks, buckets, the chopping block, grass tufts, reeds, crops, rocks) are not a
// place for a follower to stand: a soft keep-off round each, used when picking a slot or a sniffing spot, and to move off one
function f14prop(x, y) {
  if (scene !== 'wild' || typeof WL_BUCK === 'undefined') return false;
  for (let j = (y >> 8) - 1; j <= (y >> 8); j++) for (let i = (x >> 8) - 1; i <= (x >> 8) + 1; i++) { const b = WL_BUCK.get(i + ',' + j); if (!b) continue;
    for (const o of b) { if (o.gone || o.tag === 'tree' || o.tag === 'wall' || o.tag === 'arch') continue; const w = o.I.r[2]; if (w > 40) continue;
      if (Math.abs(x - o.x) < Math.max(6, w * .5 + 3) && y > o.y - 7 && y < o.y + 5) return true; } }
  return false;
}
const f14free = (x, y) => f14fight() ? fightFree(x, y) : free(x, y);
function f14clear(x0, y0, x1, y1) { const d = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.ceil(d / 4)); for (let i = 1; i <= n; i++) if (!f14free(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n)) return false; return true; }
// the slot: k = 0 the dog (beside, a little back), 1 the Ranger (behind, the other side)
function f14Slot(o, k) {
  if (o.mode14 === 'rest' && !hero.moving && f14roomHero(o.x, o.y) && o.ax != null && Math.hypot(hero.x - o.ax, hero.y - o.ay) < 20 && !f14prop(o.x, o.y)) return [o.x, o.y];
  const ux = head14.x, uy = head14.y, sd = o.side14 || (k ? -1 : 1);
  const back = k ? 26 : 10, side = k ? 20 : 25;
  const cands = [];
  for (const s of [sd, -sd]) cands.push([hero.x - ux * back - uy * side * s, hero.y - uy * back * .8 + ux * side * s * .55, s]);
  cands.push([hero.x - ux * (back + 22), hero.y - uy * (back + 22) * .8, sd]);
  for (const c of cands.slice()) for (const [ex, ey] of [[0, 6], [0, -6], [8, 0], [-8, 0]]) cands.push([c[0] + ex, c[1] + ey, c[2]]);   // v0.15: nudged spots, if the slot itself has a prop on it
  for (const [x, y, s] of cands) if (f14free(x, y) && f14room(o, x, y) && !f14prop(x, y)) { if (s !== o.side14 && o.side14) o.sideT = (o.sideT || 0) + 1; o.side14 = s; return [x, y]; }
  // nowhere beside him: a breadcrumb a little way back
  for (let i = trail14.length - 1; i >= 0; i--) { const [x, y] = trail14[i]; if (Math.hypot(x - hero.x, y - hero.y) > 22 + k * 14 && f14room(o, x, y) && !f14prop(x, y)) return [x, y]; }
  return [o.x, o.y];
}
// room for o at (x, y): clear of the boy's feet and the other companion (ellipse footprints)
function f14others(o) { const out = [[hero.x, hero.y + 2, 17, 15]]; if (o !== dogC && dogC.on && !(dogC.wait > 0)) out.push([dogC.x, dogC.y, 20, 10]);
  for (const q of party) if (q !== o && !(q.wait > 0)) out.push([q.x, q.y, 19, 11]); return out; }
function f14roomHero(x, y) { return ((x - hero.x) / 17) ** 2 + ((y - hero.y - 2) / 15) ** 2 >= 1; }
// at rest he stays put until the boy has walked off (> 20 px from where he was when this one settled), or crowds him
function f14Wake(o, d, hd) { if (d > F14.start + 30 || hd > 50 || !f14roomHero(o.x, o.y) || f14prop(o.x, o.y)) return true; return o.ax != null && Math.hypot(hero.x - o.ax, hero.y - o.ay) > 20 && d > F14.start; }
function f14Settle(o) { o.ax = hero.x; o.ay = hero.y; }
function f14room(o, x, y) { for (const [ox, oy, rx, ry] of f14others(o)) if (((x - ox) / rx) ** 2 + ((y - oy) / ry) ** 2 < 1) return false; return true; }
// steering: where to head for (tx, ty) from o
function f14Steer(o, tx, ty, dt) {
  const dx = tx - o.x, dy = ty - o.y, d = Math.hypot(dx, dy) || 1;
  o.losT = (o.losT || 0) - dt;
  if (o.losT <= 0) { o.los = f14clear(o.x, o.y, tx, ty); o.losT = .15; }
  if (o.los) { o.crumb = -1;
    // never through the boy: if the straight line passes his feet, go round him on the side we are already on
    const ex = hero.x - o.x, ey = (hero.y - o.y) * 1.5, tl = Math.max(0, Math.min(1, (ex * dx + ey * dy * 1.5) / (dx * dx + dy * dy * 2.25 || 1)));
    const qx = o.x + dx * tl - hero.x, qy = (o.y + dy * tl - hero.y) * 1.5;
    if (Math.hypot(qx, qy) < 20 && Math.hypot(ex, ey) > 6) { const px = -dy / d, py = dx / d, s = (px * (o.x - hero.x) + py * (o.y - hero.y)) >= 0 ? 1 : -1;
      const wx = hero.x + px * s * 26 - dx / d * 4, wy = hero.y + py * s * 18; const fx = wx - o.x, fy = wy - o.y, fd = Math.hypot(fx, fy) || 1; if (f14free(wx, wy)) return [fx / fd, fy / fd]; }
    return [dx / d, dy / d]; }
  // a short angled detour round what's in the way (keep the side once chosen, for a while)
  const base = Math.atan2(dy, dx), pr = 14;
  const sides = o.detSide ? [o.detSide, -o.detSide] : [1, -1];
  for (const ang of [.45, .9, 1.35]) for (const s of sides) { const a = base + ang * s, px = o.x + Math.cos(a) * pr, py = o.y + Math.sin(a) * pr;
    if (f14clear(o.x, o.y, px, py)) { o.detSide = s; o.detT = .6; return [Math.cos(a), Math.sin(a)]; } }
  // the breadcrumbs: the newest crumb he can see from here, then on toward the boy
  for (let i = trail14.length - 1; i >= 0; i--) { const [cx, cy] = trail14[i]; if (Math.hypot(cx - o.x, cy - o.y) < 160 && f14clear(o.x, o.y, cx, cy)) {
    const ex = cx - o.x, ey = cy - o.y, e = Math.hypot(ex, ey) || 1; o.crumb = i; return [ex / e, ey / e]; } }
  return [dx / d, dy / d];
}
// move o toward (tx, ty) with velocity, acceleration and braking; returns distance left
function f14Move(o, tx, ty, dt, vmax, stopR) {
  o.vx = o.vx || 0; o.vy = o.vy || 0; if (o.detT > 0) o.detT -= dt; else o.detSide = 0;
  const d = Math.hypot(tx - o.x, ty - o.y);
  let wx = 0, wy = 0;
  if (d > stopR) { const [ux, uy] = f14Steer(o, tx, ty, dt), sp = Math.min(vmax, 18 + (d - stopR) * 3.2); wx = ux * sp; wy = uy * sp; }
  // the soft no-overlap push (the boy, the other companion)
  for (const [ox, oy, rx, ry] of f14others(o)) { const ex = (o.x - ox) / (rx * 1.5), ey = (o.y - oy) / (ry * 1.5), e = Math.hypot(ex, ey);
    if (e < 1) { const k = (1 - e) * 140, nx = e > .01 ? ex / e : (o.x >= ox ? 1 : -1), ny = e > .01 ? ey / e : 0; wx += nx * k; wy += ny * k * .7; } }
  let dodge = false;
  if (hero.moving) { const hx = head14.cx, hy = head14.cy, rx = o.x - hero.x, ry = (o.y - hero.y) * 1.6, fw = rx * hx + ry * hy, lat = -rx * hy + ry * hx;
    if (fw > -8 && fw < 64 && Math.abs(lat) < 24) { const s = lat >= 0 ? 1 : -1, k = (24 - Math.abs(lat)) / 24 * 150 + 40; wx += -hy * s * k; wy += hx * s * k * .7; dodge = fw < 40;
      if (!f14free(o.x - hy * s * 4, o.y + hx * s * 3)) { wx -= hx * 70; wy -= hy * 70; } } }   // v0.15: no room to the side: step back and let him by
  const dogk = o === dogC, ax = wx - o.vx, ay = wy - o.vy, a = Math.hypot(ax, ay), lim = (dodge ? 520 : Math.hypot(wx, wy) < Math.hypot(o.vx, o.vy) ? (dogk ? 200 : 300) : (dogk ? 130 : 200)) * dt;   // stepping out of the boy's way is quick   // v0.15: gentler (the dog's at most ~130 px/s2)
  if (a > lim) { o.vx += ax / a * lim; o.vy += ay / a * lim; } else { o.vx = wx; o.vy = wy; }
  const sp = Math.hypot(o.vx, o.vy);
  if (sp < 2 && d <= stopR) { o.vx = o.vy = 0; }
  if (sp > 0) { let nx = o.x + o.vx * dt, ny = o.y + o.vy * dt;
    // hard rule: never step deeper into the other companion's footprint
    const oth = f14others(o).slice(1); oth.push([hero.x, hero.y, 17, 12]);   // v0.15: the boy too
    for (const [ox, oy, rx, ry] of oth) { const e1 = ((nx - ox) / rx) ** 2 + ((ny - oy) / ry) ** 2, e0 = ((o.x - ox) / rx) ** 2 + ((o.y - oy) / ry) ** 2;
      if (e1 < 1 && e1 < e0) { const sx = ((o.x - ox) / rx) ** 2 + ((ny - oy) / ry) ** 2 >= Math.min(1, e0), sy = ((nx - ox) / rx) ** 2 + ((o.y - oy) / ry) ** 2 >= Math.min(1, e0);
        if (sy) { ny = o.y; o.vy *= .3; } else if (sx) { nx = o.x; o.vx *= .3; } else { nx = o.x; ny = o.y; o.vx *= .3; o.vy *= .3; } } }
    if (o === dogC && typeof dogLegs === 'function' && dogLegs(nx, ny) && !dogLegs(o.x, o.y)) {   // v0.15: the dog never steps into the boy's legs (the same box the overlap check uses)
      if (!dogLegs(nx, o.y)) { ny = o.y; o.vy *= .3; } else if (!dogLegs(o.x, ny)) { nx = o.x; o.vx *= .3; } else { nx = o.x; ny = o.y; o.vx *= .3; o.vy *= .3; } }
    if (f14free(nx, ny)) { o.x = nx; o.y = ny; }
    else if (f14free(nx, o.y)) { o.x = nx; o.vy *= .5; }
    else if (f14free(o.x, ny)) { o.y = ny; o.vx *= .5; }
    else { o.vx *= .2; o.vy *= .2; o.stuck14 = (o.stuck14 || 0) + dt; } }
  if (sp > 4) o.stuck14 = Math.max(0, (o.stuck14 || 0) - dt * .5);
  o.spd14 = Math.hypot(o.vx, o.vy);
  return d;
}
// facing: only after he has been moving one way for a while (v0.15: 0.3 s, and never sooner than 0.35 s after the last turn)
function f14Face(o, cand, dt, key, hold) {
  key = key || 'face'; o.fHold = (o.fHold || 0) + dt;
  if (cand == null || cand === o[key]) { o.fc = null; o.fcT = 0; return; }
  if (o.fc !== cand) { o.fc = cand; o.fcT = 0; }
  o.fcT += dt; if (o.fcT >= (hold || F14.face) && o.fHold >= .35) { o[key] = cand; o.fc = null; o.fcT = 0; o.fHold = 0; }
}
// v0.15: the eight-way facing with hysteresis: keep the facing he has unless the way he moves is well outside it (> 34 deg off)
const F14_ANG = DIRV.map(([x, y]) => Math.atan2(y, x));
function dir8h(dx, dy, cur) { if (Math.hypot(dx, dy) < 1e-3) return cur; const a = Math.atan2(dy, dx);
  if (cur != null) { let df = Math.abs(a - F14_ANG[cur]); if (df > Math.PI) df = 2 * Math.PI - df; if (df < .6) return cur; }
  return dir8(dx, dy); }
const f14OnScreen = (x, y) => x > cam.x - 12 && x < cam.x + W + 12 && y > cam.y - 4 && y < cam.y + H + 36;
// far behind and off-screen: put him on the trail just out of view behind the boy, he runs in from there
function f14Catch(o) {
  const d = Math.hypot(hero.x - o.x, hero.y - o.y);
  if (d < 190 || f14OnScreen(o.x, o.y)) return false;
  for (let i = trail14.length - 1; i >= 0; i--) { const [x, y] = trail14[i]; if (!f14OnScreen(x, y) && f14free(x, y)) { o.x = x; o.y = y; o.vx = o.vy = 0; return true; } }
  const [sx, sy] = f14Slot(o, o === dogC ? 0 : 1); o.x = sx; o.y = sy; o.vx = o.vy = 0; return true;
}
// ---- the Ranger (and any party member) outside a fight -----------------------------------------------------------------------
function fol14Member(p, i, dt) {
  f14Catch(p);
  const [sx, sy] = f14Slot(p, 1 + i);
  const d = Math.hypot(sx - p.x, sy - p.y), hd = Math.hypot(hero.x - p.x, hero.y - p.y);
  if (p.mode14 !== 'go' && f14Wake(p, d, hd)) { p.mode14 = 'go'; }
  let left = 0;
  if (p.mode14 === 'go') { left = f14Move(p, sx, sy, dt, keys.run && hero.moving ? F14.run : F14.walk + (d > 60 ? 26 : 0), 2); if (left < F14.stop && p.spd14 < 30) { p.mode14 = 'rest'; f14Settle(p); p.idleT = 0; p.lookT = 8 + Math.random() * 3; } }
  else f14Move(p, p.x, p.y, dt, 0, 99);
  const moving = p.spd14 > 8;
  p.moving = moving;
  const k_ = Math.min(1, dt * 5); p.fvx = (p.fvx || 0) + (p.vx - (p.fvx || 0)) * k_; p.fvy = (p.fvy || 0) + (p.vy - (p.fvy || 0)) * k_;   // v0.15: facing reads a smoothed heading
  if (moving) { p.walk += p.spd14 * dt / 7; p.look14 = null; f14Face(p, dir8h(p.fvx, p.fvy, p.dir), dt, 'dir', .3); }
  else {
    // idle (v0.15): no random turning. He settles facing the way he walked; after a few seconds he may look at something real
    // (the boy if he has walked off to one side, a person or a creature close by), and not again for 10 to 14 s.
    p.idleT = (p.idleT || 0) + dt; p.lookT = (p.lookT == null ? 4 : p.lookT) - dt;
    if (p.lookT <= 0 && p.idleT > 3) { const tg = f14Interest(p); if (tg != null) p.look14 = tg; p.lookT = 10 + Math.random() * 4; }
    f14Face(p, p.look14 != null ? p.look14 : p.dir, dt, 'dir', .3);
  }
  f14Log(p.id, p.x, p.y, p.dir, p.moving);
}
function f14Interest(p) {
  const tgts = [];
  if (Math.hypot(hero.x - p.x, hero.y - p.y) > 14) tgts.push([hero.x, hero.y, 0]);
  for (const f of folkHere()) { const d = Math.hypot(f.x - p.x, f.y - p.y); if (d < 110) tgts.push([f.x, f.y, d]); }
  if (scene === 'wild') for (const c of WL_CRIT) { const d = Math.hypot(c.x - p.x, c.y - p.y); if (d < 90) tgts.push([c.x, c.y, d + 20]); }
  if (dogC.on) { const d = Math.hypot(dogC.x - p.x, dogC.y - p.y); if (d > 20 && d < 80 && dogC.st === 'sniff') tgts.push([dogC.x, dogC.y, d + 10]); }
  // the nearest thing worth a look that is not already in front of him; else keep facing as he is
  tgts.sort((a, b) => a[2] - b[2]);
  for (const [x, y] of tgts) { const d8 = dir8h(x - p.x, y - p.y, p.dir); if (d8 !== p.dir) return d8; }
  return null;
}
// ---- the dog outside a fight (heel; idle life) -------------------------------------------------------------------------------
function fol14DogHeel(dt, hd) {
  if (f14Catch(dogC)) { dogC.mode14 = 'go'; }
  const [sx, sy] = f14Slot(dogC, 0), d = Math.hypot(sx - dogC.x, sy - dogC.y);
  if (hero.moving || hd > 56) { if (dogC.st === 'sniff' || dogC.st === 'sniffGo' || dogC.st === 'sit') { if (hd > 34 || d > F14.start) dogC.st = 'heel'; } }
  if (dogC.st === 'sniffGo') { dogC.tx = dogC.sx; dogC.ty = dogC.sy; dogC.stopR = 2; if (Math.hypot(dogC.sx - dogC.x, dogC.sy - dogC.y) < 3) { dogC.st = 'sniff'; dogC.t = 0; dogC.dur = 1.4 + Math.random() * 2; } return true; }
  if (dogC.st === 'sniff' || dogC.st === 'sit') { dogC.tx = dogC.x; dogC.ty = dogC.y; dogC.stopR = 99; if (dogC.t > dogC.dur) { dogC.st = 'rest'; dogC.t = 0; } return true; }
  if (dogC.mode14 !== 'go' && f14Wake(dogC, d, hd)) dogC.mode14 = 'go';
  if (dogC.mode14 === 'go') { dogC.st = 'heel'; dogC.tx = sx; dogC.ty = sy; dogC.stopR = 2; if (d < F14.stop && (dogC.spd14 || 0) < 30) { dogC.mode14 = 'rest'; f14Settle(dogC); dogC.st = 'rest'; dogC.t = 0; } return true; }
  // at rest beside him: after a while, wander off a little to sniff, sit, or look about
  dogC.tx = dogC.x; dogC.ty = dogC.y; dogC.stopR = 99;
  if (!hero.moving && dogC.t > 2.5 && Math.random() < dt * .45) {
    const r = Math.random();
    if (r < .6) { for (let k = 0; k < 8; k++) { const a = Math.random() * Math.PI * 2, rr = 22 + Math.random() * 26, x = hero.x + Math.cos(a) * rr, y = hero.y + Math.sin(a) * rr * .6;
        if (f14free(x, y) && f14room(dogC, x, y) && !f14prop(x, y) && party.every(q => Math.hypot(q.x - x, (q.y - y) * 1.8) > 30) && f14clear(dogC.x, dogC.y, x, y)) { dogC.st = 'sniffGo'; dogC.sx = x; dogC.sy = y; dogC.t = 0; break; } } }
    else if (r < .8) { dogC.st = 'sit'; dogC.t = 0; dogC.dur = 2.5 + Math.random() * 3; }
    else { dogC.lookF = -dogC.face; dogC.t = 0; } }
  return true;
}
// the dog's movement outside a fight (heel, lead, sniffing about): the shared mover, debounced facing
function fol14DogMove(dt) {
  const st = dogC.st, fast = st === 'lead' || st === 'ahead';
  const d = Math.hypot(dogC.tx - dogC.x, dogC.ty - dogC.y);
  const vmax = (keys.run && hero.moving) || d > 60 ? 100 : fast ? 70 : F14.walk + 6;
  f14Move(dogC, dogC.tx, dogC.ty, dt, vmax, dogC.stopR != null ? dogC.stopR : 2); dogC.stopR = null;
  const legsAhead = () => { if (dogLegs(dogC.x, dogC.y)) return true; if (!hero.moving) return false;   // where his feet will be in a few frames
    return boxHit(dogC.x + (dogC.face > 0 ? 2 : -2), dogC.y + 1, 18, 15, hero.x + head14.cx * 10, hero.y + head14.cy * 7, 10, 11); };
  const inLegs = typeof dogLegs === 'function' && legsAhead();
  dogC.gw = inLegs ? Math.min(90, (dogC.gw || 0) + 300 * dt) : Math.max(0, (dogC.gw || 0) - 300 * dt);   // v0.15: the give-way speed ramps gently
  if (inLegs || dogC.gw > 0) {           // he walked into the dog: the dog gives way (sideways, then up/down), eased through his velocity
    const inNow = inLegs && dogLegs(dogC.x, dogC.y), sx = dogC.x >= hero.x ? 1 : -1, sy = dogC.y >= hero.y ? 1 : -1, k_ = inNow ? 1 : Math.min(1, dt * 12), v = Math.max(dogC.gw, inNow ? 80 : inLegs ? 60 : 0);   // really in his legs: out at once
    if (hero.moving && (head14.cx || head14.cy)) {   // v0.15: step out across his path (not along it, where he'd walk into him again)
      const L = Math.hypot(head14.cx, head14.cy), px = -head14.cy / L, py = head14.cx / L, sd = ((dogC.x - hero.x) * px + (dogC.y - hero.y) * py) >= 0 ? 1 : -1;
      const fwd = ((dogC.x - hero.x) * head14.cx + (dogC.y - hero.y) * 1.4 * head14.cy) / L, latd = Math.abs((dogC.x - hero.x) * px + (dogC.y - hero.y) * 1.4 * py), ahead = fwd > latd && f14free(dogC.x + head14.cx / L * 4, dogC.y + head14.cy / L * 4);   // mostly in front of him: trot on ahead
      const ex = ahead ? head14.cx / L : px * sd, ey = ahead ? head14.cy / L : py * sd, ok = ahead || f14free(dogC.x + ex * 3, dogC.y + ey * 3), bk = f14free(dogC.x - head14.cx / L * 3, dogC.y - head14.cy / L * 3), fx = ok ? ex : (bk ? -1 : 1) * head14.cx / L, fy = ok ? ey : (bk ? -1 : 1) * head14.cy / L;   // blocked to the side: back past him (he walks by), else on ahead
      dogC.vx += (fx * v - dogC.vx) * k_; dogC.vy += (fy * v * .8 - dogC.vy) * k_; }
    else if (f14free(dogC.x + sx * 3, dogC.y)) { dogC.vx += (sx * v - dogC.vx) * k_; } else if (f14free(dogC.x, dogC.y + sy * 3)) { dogC.vy += (sy * v * .7 - dogC.vy) * k_; }
    const nx = dogC.x + dogC.vx * dt, ny = dogC.y + dogC.vy * dt; if (inNow && f14free(nx, ny)) { dogC.x = nx; dogC.y = ny; } dogC.spd14 = Math.hypot(dogC.vx, dogC.vy); }
  dogC.moving = dogC.spd14 > 8; dogC.run = dogC.spd14 > 66;
  if (dogC.moving) { dogC.ft += dogC.spd14 * dt / (dogC.run ? 7 : 6); if (Math.abs(dogC.vx) > 12) f14Face(dogC, dogC.vx > 0 ? 1 : -1, dt, 'face', .3); }
  else if (dogC.lookF) { f14Face(dogC, dogC.lookF, dt); if (dogC.face === dogC.lookF) dogC.lookF = 0; }
  else if (st === 'lead' || st === 'wait') { /* dogLead set his facing already */ }
  else if (st !== 'sniff' && Math.abs(hero.x - dogC.x) > 14 && dogC.t > .8) f14Face(dogC, hero.x > dogC.x ? 1 : -1, dt * .5);
  f14Log('dog', dogC.x, dogC.y, dogC.face, dogC.moving);
}
function f14Log(id, x, y, f, m) { if (!window.__f14rec) return; f14log.push([performance.now() | 0, id, +x.toFixed(2), +y.toFixed(2), f, m ? 1 : 0, +hero.x.toFixed(1), +hero.y.toFixed(1), hero.moving ? 1 : 0]); if (f14log.length > 20000) f14log.splice(0, 5000); }
