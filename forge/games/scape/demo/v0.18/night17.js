// =====================================================================================================================
// v0.17 · NIGHT IN THE OUTLANDS (night17.js), the owner's call of 7 Dec:
// the outlands at night are sparse, easier encounters with ordinary things gone off (this round: the letterbox pack, 1.31).
// Light keeps them off: the haven's and Kindlewick's walls, the lamps along the roads (WL_LAMPS), a campfire, the carried lantern.
// The point is getting somewhere safe. Knocked back, a night thing is an object again (sometimes with a coin or a letter in it).
// Falling costs a few coins (up to 3) and you wake at the last fire or the shed. The dungeons stay the dense, meaningful fights.
// =====================================================================================================================
const NIGHT17 = {pack: [], cd: 20, said: false, fallT: 0};
const CAMP17 = {on: false, x: 0, y: 0};
function nightActive() { const S = story; return scene === 'wild' && S.dogGone && !CARRY.on && chNight() > .6 && !inHavenW(hero.x, hero.y) && !inCity(hero.x, hero.y); }
function lightAt(x, y) {                                                                  // is (x, y) inside a light that night things won't enter?
  for (const [lx, ly, r] of WL_LAMPS) if (Math.hypot(x - lx, (y - ly - 18) * 1.3) < r + 34) return true;
  if (CAMP17.on && Math.hypot(x - CAMP17.x, y - CAMP17.y) < 78) return true;
  if (lanternOn() && Math.hypot(x - hero.x, y - hero.y) < 50) return true;
  if (inHavenW(x, y) || inCity(x, y)) return true;
  return false;
}
const lanternOn = () => items.has('lantern17') && items.has('oil17');
function nightReset() { NIGHT17.pack.length = 0; NIGHT17.cd = 20; CAMP17.on = false; }
function nightStep(dt) {
  const P = NIGHT17.pack;
  if (CAMP17.on && Math.hypot(hero.x - CAMP17.x, hero.y - CAMP17.y) > 900) CAMP17.on = false;
  if (!nightActive()) { if (P.length && (chNight() < .45 || scene !== 'wild')) { for (const m of P) if (m.st !== 'still') m.st = 'still'; P.length = 0; } return; }
  if (cut || convo) return;
  // spawn: sparse; one small pack at a time, only out in the dark, never in the light
  if (!P.some(m => m.st !== 'still')) { NIGHT17.cd -= dt;
    if (NIGHT17.cd <= 0 && !lightAt(hero.x, hero.y)) { NIGHT17.cd = 40 + Math.random() * 30; const a = Math.random() * 6.28, n = 2 + (Math.random() < .5 ? 1 : 0);
      for (let i = 0; i < n; i++) { const x = hero.x + Math.cos(a) * 170 + (i - 1) * 16, y = hero.y + Math.sin(a) * 110 + (i % 2) * 10; if (wlBlock(x | 0, y | 0) || lightAt(x, y)) continue;
        P.push({x, y, hp: 2, st: 'creep', t: .6 + i * .4, face: 1, flash: 0, vx: 0, vy: 0, snap: 0}); }
      if (P.length && !NIGHT17.said && party.some(p => p.id === 'ranger')) { NIGHT17.said = true; v17Audio('letterbox'); say2([['boy', 'Down the road in the dark: a row of letterboxes. Rattling. Coming.'], ['ranger', 'Light. Find a light. They don\'t like it.']]); } } }
  for (const m of P) { if (m.st === 'still') continue; m.t -= dt; m.flash = Math.max(0, m.flash - dt); m.snap = Math.max(0, m.snap - dt);
    const dx = hero.x - m.x, dy = hero.y - m.y, d = Math.hypot(dx, dy) || 1; m.face = dx > 0 ? 1 : -1;
    const mv = (vx, vy) => { const nx = m.x + vx * dt, ny = m.y + vy * dt; if (!wlBlock(nx | 0, ny | 0) && !lightAt(nx, ny)) { m.x = nx; m.y = ny; } else if (lightAt(nx, ny)) { m.x -= vx * dt * .6; m.y -= vy * dt * .6; } };
    if (m.st === 'creep') { if (d > 22) mv(dx / d * 30, dy / d * 30); if (m.t <= 0 && d < 50) { m.st = 'wind'; m.t = .55; m.snap = .55; v17Audio('letterbox', m.x, m.y); } if (d > 420) m.st = 'still'; }
    else if (m.st === 'wind') { if (m.t <= 0) { m.st = 'lunge'; m.t = .26; m.vx = dx / d * 150; m.vy = dy / d * 110; } }
    else if (m.st === 'lunge') { mv(m.vx, m.vy); if (d < 11 && !hero.dodge) hurtHero(m.x, m.y); if (m.t <= 0) { m.st = 'back'; m.t = .9; } }
    else if (m.st === 'back') { if (m.t <= 0) { m.st = 'creep'; m.t = .8 + Math.random() * .8; } }
    if (hero.punch && !hero.hitDone) { const Pp = punchPose(); if (Pp.live && Math.hypot(Pp.fx - m.x, Pp.fy - (m.y - 8)) < 14) { hero.hitDone = true; nightHit(m, hero.move === 'heavy' || hero.move === 'kick' ? 2 : 1); } }
    for (const p of party) if (p.id === 'ranger' && Math.random() < dt * .35 && Math.hypot(p.x - m.x, p.y - m.y) < 140) { p.shot = .3; nightHit(m, 1); }       // he shoots now and then
  }
  for (let i = P.length - 1; i >= 0; i--) if (P[i].st === 'still' && !P[i].keep) P.splice(i, 1);
  // falling: a few coins, and you wake by the last fire (or in the shed)
  if (hero.down && scene === 'wild') nightFall();
}
function nightHit(m, n) {
  m.hp -= n; m.flash = .15; const a = Math.atan2(m.y - hero.y, m.x - hero.x); m.x += Math.cos(a) * 12; m.y += Math.sin(a) * 6; hitstop = .05;
  for (let i = 0; i < 6; i++) puff(m.x, m.y - 8, (Math.random() - .5) * 50, -Math.random() * 30, 'rgba(120,110,140,A)', 0, 0, .5, 1);
  if (m.hp <= 0) { m.st = 'still'; m.keep = true; m.loot = Math.random() < .3 ? 'coin' : Math.random() < .3 ? 'letter' : null;
    if (!NIGHT17.said2) { NIGHT17.said2 = true; setTimeout(() => say2([['boy', 'That was a letterbox.'], ['ranger', 'Was. Is. Depends what time it is.']]), 300); } }
  else { m.st = 'back'; m.t = .5; }
}
function nightFall() {
  const s = S17(), lose = Math.min(3, inv.coins); hero.down = 0; NIGHT17.pack.length = 0;
  runCut([{at: 0, fn: () => document.body.classList.add('carding')}, {at: 0, dur: 1, during: k => { blackout = k; }},
    {at: 1.2, fn: () => { inv.coins -= lose; s.coinsLost = (s.coinsLost || 0) + lose; coinSync(true); cardText = lose ? 'Down in the dark. Your purse is lighter.' : 'Down in the dark.';
      const R = s.lastRest || {sc: 'shed17', x: 114, y: 126}; hour = 6.1; hearts = HMAX; hero.inv = 1;
      if (R.sc === 'wild') { scene = 'wild'; hero.x = R.x; hero.y = R.y + 10; CAMP17.on = true; CAMP17.x = R.x; CAMP17.y = R.y; } else { scene = R.sc in SCENES ? R.sc : 'shed17'; hero.x = R.x; hero.y = R.y; }
      hero.dir = 0; unstick(); uiSync(); fit(); snapCam(); placeCompanions(true); }},
    {at: 4, fn: () => { cardText = ''; }}, {at: 4.2, dur: 1.3, during: k => { blackout = 1 - k; }},
    {at: 5.6, fn: () => { blackout = 0; document.body.classList.remove('carding'); say('Morning. By the last fire you had.', 3); saveGame('fell'); }}]);
}
// letterboxes knocked still can be looked in (loot)
INTERACT.wild.push({x: () => (nightLoot() || {}).x, y: () => (nightLoot() || {}).y, r: 16, label: 'to look inside', badge: () => { const m = nightLoot(); return m ? [m.x, m.y - 22] : [0, 0]; }, when: () => !!nightLoot(),
  act() { const m = nightLoot(); m.looked = true; if (m.loot === 'coin') { invAdd('coin', 1); say('A coin, in with the dead leaves.', 2.4); } else if (m.loot === 'letter') say2([['boy', 'A letter inside. "Dear whoever. The hens are fine. Come home." No name.']]); else say('Empty. Just a letterbox.', 2); }});
function nightLoot() { let best = null, bd = 30; for (const m of NIGHT17.pack) if (m.st === 'still' && m.keep && !m.looked) { const d = Math.hypot(hero.x - m.x, hero.y - m.y); if (d < bd) { bd = d; best = m; } } return best; }
// ---- camp: talk to the Ranger at night out here (1.32); a fire, one exchange, rest till morning (save) -------------------------------------
INTERACT.wild.push({x: () => hero.x + 30, y: () => hero.y, r: 31, label: 'to make camp', badge: () => [hero.x, hero.y - 36],
  when: () => scene === 'wild' && chNight() > .55 && story.ranger && party.some(p => p.id === 'ranger') && !inHavenW(hero.x, hero.y) && !inCity(hero.x, hero.y) && !CAMP17.on && !NIGHT17.pack.some(m => m.st !== 'still' && Math.hypot(m.x - hero.x, m.y - hero.y) < 200) && !convo && !cut,
  act() { makeCamp(); }});
function makeCamp() { const s = S17(); CAMP17.on = true; CAMP17.x = Math.round(hero.x + 16); CAMP17.y = Math.round(hero.y + 4); v17Audio('fire', CAMP17.x, CAMP17.y);
  s.lastRest = {sc: 'wild', x: CAMP17.x - 16, y: CAMP17.y - 4};
  S17().nightCamped = true; campTalk(() => choose17('', [{t: 'Rest till morning'}, {t: 'Not yet'}], (o, k) => { if (k) return; runCut([{at: 0, fn: () => document.body.classList.add('carding')}, {at: 0, dur: 1.2, during: q => { cardDim = q; }},
    {at: 1.4, fn: () => { cardText = 'He keeps watch. You don\'t hear him move all night.'; }}, {at: 4, fn: () => { cardText = ''; hour = 6.0; hearts = HMAX; }},
    {at: 4.2, dur: 1.3, during: q => { cardDim = 1 - q; if (q > .5) document.body.classList.remove('carding'); }}, {at: 5.6, fn: () => { cardDim = 0; document.body.classList.remove('carding'); saveGame('camp'); questSync(); }}]); }));
}
function nightItems(out, a, b, t, n) {
  if (CAMP17.on) out.push({x: CAMP17.x, y: CAMP17.y, hw: 6, hh: 10, d: () => { wlSprAt('fire17', CAMP17.x, CAMP17.y, a, b, t); glow(CAMP17.x, CAMP17.y - 6, 70, 'rgba(255,170,80,A)', (.22 + .08 * Math.sin(anim * 7)) * Math.max(.3, n)); }});
  for (const m of NIGHT17.pack) { const x = Math.round(m.x), y = Math.round(m.y);
    out.push({x, y, hw: 5, hh: 14, d: () => { const hop = m.st === 'still' ? 0 : Math.abs(Math.round(Math.sin(anim * 9 + x) * 2)), open = m.snap > 0 && Math.floor(anim * 16) % 2;
      g.save(); if (m.flash > 0) g.filter = 'brightness(1.8)'; else if (m.st !== 'still') g.filter = 'saturate(.5) brightness(.85)';
      wlSprAt('lbox17', x, y - hop, a, b, t, m.face < 0); g.restore();
      if (m.st !== 'still') { g.fillStyle = open ? '#1a0e1a' : 'rgba(255,240,200,.85)'; g.fillRect(x - 3, y - 14 - hop, 6, open ? 3 : 1); if (!open) { g.fillStyle = 'rgba(255,230,160,.9)'; g.fillRect(x - 2, y - 11 - hop, 1, 1); g.fillRect(x + 1, y - 11 - hop, 1, 1); } }
      if (m.st === 'wind') drawBang(x, y - 26, 1); }}); }
}
function nightOver(n, cx, cy) {   // the carried lantern: a warm ring at his feet at night
  if (scene !== 'wild' || n < .4 || !lanternOn()) return;
  glow(hero.x, hero.y - 8, 50, 'rgba(255,200,120,A)', .22 * n);
}
function nightHud() { return NIGHT17.pack.some(m => m.st !== 'still' && m.st !== 'creep' || (m.st === 'creep' && Math.hypot(m.x - hero.x, m.y - hero.y) < 120)); }
