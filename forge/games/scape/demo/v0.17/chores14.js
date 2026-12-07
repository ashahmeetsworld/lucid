// =====================================================================================================================
// v0.14 · day 1's chores quietly teach the hands: a stuck crate (punch), the feed (Enter, the satchel), a bossy rooster
// (dodge), a knotty round that only gives to a heavy hit (hold the punch). No sentences: a small keycap appears at the moment a
// key is needed, over the thing that needs it, and stops appearing once he has used that key twice.
// =====================================================================================================================
const CU_KEYS = ['punch', 'heavy', 'dodge', 'bag'];
function cuInit() { if (!story.cu || typeof story.cu !== 'object') story.cu = {}; for (const k of CU_KEYS) story.cu[k] = story.cu[k] || 0; }
function cuUse(k) { cuInit(); story.cu[k]++; }
const cuNew = k => { cuInit(); return story.cu[k] < 2; };

// ---- the keycap badge (DOM, the same keycap as the Enter prompt) -------------------------------------------------------------
const kcEl = (() => { const st = document.createElement('style');
  st.textContent = '#kc{position:fixed;z-index:5;transform:translate(-50%,-100%);pointer-events:none;display:flex;flex-direction:column;align-items:center;gap:5px;opacity:0;transition:opacity .35s}' +
    '#kc.on{opacity:1}#kc b{font:600 clamp(14px,1.7vw,22px)/1 "Pixelify Sans",sans-serif;background:#f4ecdc;color:#3a2618;padding:6px 12px 5px;border:2px solid #1a0f0a;border-radius:6px;box-shadow:inset 0 -4px 0 #c8b490,0 3px 0 #1a0f0a}' +
    '#kc i{display:none;width:100%;height:6px;border:2px solid #1a0f0a;border-radius:3px;background:#3a2618;box-sizing:border-box;overflow:hidden}#kc.hold i{display:block}#kc i s{display:block;height:100%;background:#f2b45a;width:0}' +
    'body.titling #kc,body.carding #kc{display:none!important}' +
    '#hint{animation:none!important;opacity:0}body.tabshow #hint{opacity:1}';   // v0.14: no key strip on screen by default (Tab shows it)
  document.head.appendChild(st);
  const e = document.createElement('div'); e.id = 'kc'; e.innerHTML = '<b></b><i><s></s></i>'; document.body.appendChild(e); return e; })();
let kcWant = null, kcKey = '';
function kcShow(key, x, y, hold) { kcWant = {key, x, y, hold}; }
function kcPlace() {
  const w = kcWant; kcWant = null;
  if (!w || TITLE || cut || convo || talk.on || pending || bub.style.display === 'flex') { kcEl.classList.remove('on'); return; }
  if (w.key !== kcKey) { kcEl.querySelector('b').textContent = w.key; kcKey = w.key; }
  kcEl.classList.toggle('hold', !!w.hold); kcEl.classList.add('on');
  if (w.hold) { const k = hero.charge != null ? Math.min(1, hero.held / CHARGE_T) : (anim * .9) % 1.25 > 1 ? 0 : (anim * .9) % 1.25; kcEl.querySelector('s').style.width = Math.round(k * 100) + '%'; }
  const r = cv.getBoundingClientRect(), k = cv.clientWidth / W, bob = Math.round(Math.sin(anim * 4) * 1.5);
  kcEl.style.left = (r.left + (w.x - cam.x) * k) + 'px'; kcEl.style.top = (r.top + (w.y - cam.y + bob) * k) + 'px';
}

// ---- night tint for the little procedural sprites (so they sit in the yard's light like the painted ones) -------------------
const CH_TMP = document.createElement('canvas'); CH_TMP.width = 48; CH_TMP.height = 40; const chg = CH_TMP.getContext('2d');
function chNight() { const [a, b, t] = mixAt(hour); return NIGHTNESS[a] * (1 - t) + NIGHTNESS[b] * t; }
function pixBlit(rows, pal, x, y, flip, sc = 1) {          // rows of chars -> pixels, bottom-centre at (x, y), tinted by the hour
  const w = rows[0].length, h = rows.length; chg.clearRect(0, 0, 48, 40);
  rows.forEach((r, j) => { for (let i = 0; i < w; i++) { const c = r[i]; if (c === '.' || !pal[c]) continue; chg.fillStyle = pal[c]; chg.fillRect(flip ? w - 1 - i : i, j, 1, 1); } });
  const n = chNight(); if (n > .02) { chg.globalCompositeOperation = 'source-atop'; chg.fillStyle = `rgba(26,30,72,${(n * .58).toFixed(3)})`; chg.fillRect(0, 0, w, h); chg.globalCompositeOperation = 'source-over'; }
  const dw = Math.round(w * sc), dh = Math.round(h * sc);
  g.drawImage(CH_TMP, 0, 0, w, h, Math.round(x - dw / 2), Math.round(y - dh + 1), dw, dh);
}
function groundShadow(x, y, rx, ry, a = .34) { g.fillStyle = `rgba(44,26,36,${a})`; g.beginPath(); g.ellipse(Math.round(x), Math.round(y), rx, ry, 0, 0, 7); g.fill(); }

// ---- the feed: in the crate by the steps (the lid is swollen shut) ---------------------------------------------------------
ITEMS.feed = {name: 'Scoop of hen feed', key: true, d: 'Wheat, cracked corn and a few sunflower seeds. The hens can hear it from across the yard.'};
const FEED_SACK = ['..kk..', '.kSSk.', 'kSsSSk', 'kSSSsk', 'kSsSSk', '.kkkk.'];
const FEED_PAL = {k: '#3a2416', S: '#e6d2a0', s: '#c8ac74'};
const feedDrop = {on: false, x: 0, y: 0, t: 0};
INTERACT.out.push({x: () => feedDrop.x, y: () => feedDrop.y, r: 18, label: 'to pick up the feed', badge: () => [feedDrop.x, feedDrop.y - 16], when: () => feedDrop.on,
  act() { feedDrop.on = false; story.feedGot = true; items.add('feed'); hudPulse = .5; puff(feedDrop.x, feedDrop.y - 4, 0, -18, 'rgba(240,226,180,A)', 0, 0, .5, 1);
    bagNudge = 6; say('A scoop of feed. The hens have already noticed.', 2.6); saveGame('feed'); }});
let bagNudge = 0;

// ---- the rooster: guards the hens' corner; he has to be side-stepped once ---------------------------------------------------
const ROO_ROWS = ['.........RR..', '........RRR..', '..k.....kGGk.', '.kTk...kGGGeY', 'kTTk..kGGGGkY', 'kTkT.kCCGGRk.', '.kTTkCCCCCk..', '.kTCCCCCCCk..', '..kccCCCcck..', '...kccccck...', '....y..y.....', '...yy.yy.....'];
const ROO_PAL = {k: '#24140c', R: '#d83a2a', G: '#e8a840', e: '#1a0f0a', Y: '#f0c040', T: '#1f4040', C: '#b0582c', c: '#7e3a1a', y: '#d8a030'};
const roo = {x: 304, y: 180, hx: 304, hy: 180, face: -1, st: 'idle', t: 2, tx: 300, ty: 172, vx: 0, vy: 0, dodged: false, knocks: 0, bob: 0, peck: 0};
function rooWants() { return scene === 'out' && story.day === 1 && story.talkedGran && items.has('feed') && !story.rooster && !story.hens; }
function rooStep(dt) {
  if (scene !== 'out') return;
  roo.bob += dt * 10; roo.peck = Math.max(0, roo.peck - dt);
  const hd = Math.hypot(hero.x - roo.x, hero.y - roo.y);
  if (rooWants() && bagNudge < 3.5 && Math.hypot(hero.x - CHORE.hens[0], hero.y - CHORE.hens[1]) < 62 && roo.st !== 'puff' && roo.st !== 'dash' && roo.st !== 'back' && !convo && !cut) { roo.st = 'puff'; roo.t = .75; roo.face = hero.x > roo.x ? 1 : -1; }
  if (roo.st === 'puff') { roo.t -= dt; if (hero.dodge && roo.t < .35) roo.early = true; if (roo.t <= 0) { const a = Math.atan2(hero.y - roo.y, hero.x - roo.x); roo.st = 'dash'; roo.t = .55; roo.vx = Math.cos(a) * 150; roo.vy = Math.sin(a) * 110; roo.dodged = !!roo.early; roo.early = false;
      for (let i = 0; i < 4; i++) puff(roo.x, roo.y, -roo.vx * .2 + (Math.random() - .5) * 20, -6, 'rgba(206,190,150,A)', 0, 0, .4, 1); } }
  else if (roo.st === 'dash') {
    roo.t -= dt; if (hero.dodge) roo.dodged = true;
    const nx = roo.x + roo.vx * dt, ny = roo.y + roo.vy * dt; if (cfree(nx, ny)) { roo.x = nx; roo.y = ny; } else roo.t = 0;
    roo.face = roo.vx > 0 ? 1 : -1;
    const d = Math.hypot(hero.x - roo.x, (hero.y - roo.y) * 1.3);
    if (d < 9 && !roo.dodged && !hero.dodge && !(hero.inv > 0)) {                       // a peck on the shin: knocked back a step
      const m = Math.hypot(roo.vx, roo.vy) || 1, bx = hero.x + roo.vx / m * 9, by = hero.y + roo.vy / m * 6; if (free(bx, by)) { hero.x = bx; hero.y = by; }
      hero.inv = .5; shakeT = .08; roo.knocks++; for (let i = 0; i < 6; i++) puff(hero.x, hero.y - 6, (Math.random() - .5) * 40, -10 - Math.random() * 20, 'rgba(240,220,170,A)', 0, 0, .5, 1);
      if (roo.knocks === 1) say('The rooster has opinions about that feed.', 2.4); else if (roo.knocks === 3) say('He\'s not going to let you just walk through.', 2.4);
      roo.st = 'back'; roo.t = 1.4; }
    else if (roo.t <= 0) { if (roo.dodged) { rooDone(); } else { roo.st = 'back'; roo.t = 1.1; } } }
  else if (roo.st === 'back') { roo.t -= dt; rooWalk(roo.hx, roo.hy, 40, dt); if (roo.t <= 0) roo.st = 'idle'; }
  else if (roo.st === 'strut') { if (rooWalk(roo.tx, roo.ty, 22, dt) < 1.5) { roo.st = 'idle'; roo.t = 2; } }
  else { roo.t -= dt; if (Math.random() < dt * .6) roo.peck = .35;
    if (roo.t <= 0) { roo.st = 'strut'; roo.tx = roo.hx + (Math.random() - .5) * 40; roo.ty = roo.hy + (Math.random() - .5) * 16; } }
  // the badge: over the boy while the rooster winds up and comes at him
  if ((roo.st === 'puff' || roo.st === 'dash') && cuNew('dodge')) kcShow('Shift', hero.x, hero.y - 34);
}
function rooWalk(tx, ty, sp, dt) { const dx = tx - roo.x, dy = ty - roo.y, d = Math.hypot(dx, dy); if (d > 1) { const nx = roo.x + dx / d * Math.min(d, sp * dt), ny = roo.y + dy / d * Math.min(d, sp * dt); if (cfree(nx, ny)) { roo.x = nx; roo.y = ny; } else roo.tx = roo.x, roo.ty = roo.y; if (Math.abs(dx) > .4) roo.face = dx > 0 ? 1 : -1; } return d; }
function rooDone() { story.rooster = true; roo.st = 'strut'; roo.hx = 336; roo.hy = 178; roo.tx = 336; roo.ty = 178; say('He skids past in a cloud of feathers, then struts off like that was the plan.', 3); saveGame('rooster'); }
function rooItem() { return {y: roo.y, d: () => {
  const walking = roo.st === 'strut' || roo.st === 'back' || roo.st === 'dash';
  groundShadow(roo.x, roo.y + 1, 5, 2);
  const sc = roo.st === 'puff' ? 1 + .08 * Math.abs(Math.sin(anim * 30)) : 1, jx = roo.st === 'puff' ? Math.round(Math.sin(anim * 40)) : 0;
  const by = walking ? -Math.abs(Math.round(Math.sin(roo.bob))) : roo.peck > 0 ? 1 : 0;
  pixBlit(ROO_ROWS, ROO_PAL, roo.x + jx, roo.y + by, roo.face < 0, sc); }}; }

// ---- the knotty round: the last of the wood, on the ground by the block. A plain punch only rings off it ------------------
const ROUND = {x: 188, y: 171};
const ROUND_ROWS = ['...kkkkkkkk...', '.kkLLLLLLLLkk.', 'kLLlllrrlllLLk', 'kLlrrrooorrlLk', 'kLlroo..oorlLk', 'kLlrro..orrlLk', 'kbLlrrrrrrlLbk', 'kbbLLllllLLbbk', 'kBbbbbbbbbbbBk', 'kBbBbbBbbBbbBk', 'kBBbBbbBbBbBBk', '.kBBBBBBBBBBk.', '..kkkkkkkkkk..'];
const ROUND_PAL = {k: '#2a160c', L: '#f0cc90', l: '#d8ae74', r: '#b88a58', o: '#8a6038', '.': null, b: '#7a5030', B: '#5a3a22'};
const KINDLING_ROWS = ['..........kk..', '...kk....kLbk.', '..kLbk..kLbbk.', '.kLbbkkkLbbk..', 'kLbbkLLkbbk...', 'kbbkLbbbkk....', '.kkkbbbbk.....', '....kkkk......'];
const round_ = {shake: 0, rings: 0};
function roundLive() { return story.day === 1 && !story.wood; }
function roundBlock(px, py) { return scene === 'out' && roundLive() && px > ROUND.x - 8 && px < ROUND.x + 8 && py > ROUND.y - 5 && py < ROUND.y + 2; }
function choreHit(P) {                                                                     // from the yard's punch check (crate, dog)
  if (scene !== 'out' || !roundLive() || hero.hitDone) return;
  if (Math.hypot(ROUND.x - P.fx, (ROUND.y - 6 - P.fy) * 1.2) > 14) return;
  hero.hitDone = true; round_.shake = .2;
  if (hero.move === 'heavy') {
    story.wood = true; shakeT = .2;
    for (let i = 0; i < 16; i++) puff(ROUND.x + (Math.random() - .5) * 12, ROUND.y - 6, (Math.random() - .5) * 110, -20 - Math.random() * 50, i % 3 ? 'rgba(220,180,120,A)' : 'rgba(120,80,48,A)', 2, 30 + Math.random() * 50, .9, 2);
    say2([['boy', 'Crack. It splits clean down the knot, and falls into a week of kindling.']], () => { if (choresLeft() === 0) { beat('chores'); say('That\'s the chores. Grandma will want to know.', 3); } else { questSync(); saveGame('chore'); } });
    return; }
  round_.rings++; shakeT = .06;
  for (let i = 0; i < 4; i++) puff(ROUND.x + (Math.random() - .5) * 8, ROUND.y - 8, (Math.random() - .5) * 40, -10 - Math.random() * 20, 'rgba(200,160,110,A)', 0, 0, .4, 1);
  if (round_.rings === 2) say('Thock. It doesn\'t even notice. That knot needs real weight behind it.', 2.6);
}
function roundItem() { return {y: ROUND.y, d: () => {
  if (roundLive()) { groundShadow(ROUND.x + 1, ROUND.y + 1, 8, 3); const jx = round_.shake > 0 ? Math.round(Math.sin(round_.shake * 90)) : 0; pixBlit(ROUND_ROWS, ROUND_PAL, ROUND.x + jx, ROUND.y + 1, false); }
  else if (story.day === 1) { groundShadow(ROUND.x, ROUND.y + 1, 7, 2, .26); pixBlit(KINDLING_ROWS, ROUND_PAL, ROUND.x, ROUND.y + 1, false); } }}; }

// ---- per frame -----------------------------------------------------------------------------------------------------------------
function choresStep(dt, rdt) {
  round_.shake = Math.max(0, round_.shake - dt);
  if (story.day === 1 && crate.broken && !story.feedGot && !feedDrop.on) { feedDrop.on = true; feedDrop.x = crate.x + 10; feedDrop.y = crate.y + 8; feedDrop.t = 0; }
  if (feedDrop.on) feedDrop.t += dt;
  rooStep(dt);
  bagNudge = Math.max(0, bagNudge - rdt);
  // the badges, only where the yard asks for them (the rooster's own is set in rooStep)
  if (scene === 'out' && story.day === 1 && story.talkedGran && !convo && !cut) {
    const near = (x, y, r) => Math.hypot(hero.x - x, (hero.y - y) * 1.2) < r;
    if (!crate.broken && !story.feedGot && near(crate.x, crate.y, 40) && cuNew('punch')) kcShow('Space', crate.x, crate.y - 24);
    else if (roundLive() && near(ROUND.x, ROUND.y, 40) && cuNew('heavy') && (round_.rings > 0 || !cuNew('punch'))) kcShow('Space', ROUND.x, ROUND.y - 20, true);
    else if (roundLive() && near(ROUND.x, ROUND.y, 40) && cuNew('punch')) kcShow('Space', ROUND.x, ROUND.y - 20);
  }
  if (bagNudge > 0 && cuNew('bag') && !kcWant) kcShow('I', hero.x, hero.y - 34);
  kcPlace();
}
function choreItems() { const o = []; if (scene !== 'out') return o; o.push(rooItem(), roundItem());
  if (feedDrop.on) o.push({y: feedDrop.y, d: () => { groundShadow(feedDrop.x, feedDrop.y + 1, 4, 1.5); pixBlit(FEED_SACK, FEED_PAL, feedDrop.x, feedDrop.y + 1 - Math.max(0, 6 - feedDrop.t * 30), false); }});
  return o; }
function chores14New() { cuInit(); for (const k of CU_KEYS) story.cu[k] = 0; feedDrop.on = false; crate.broken = false; crate.hp = 3; crate.cave = 0; round_.rings = 0;
  Object.assign(roo, {x: 304, y: 180, hx: 304, hy: 180, st: 'idle', t: 2, knocks: 0}); }
function chores14Load() { cuInit(); feedDrop.on = false; if (story.rooster) { roo.hx = roo.x = 336; roo.hy = roo.y = 178; } }
function chores14Hooks() { return {roo, ROUND, feedDrop, round_, get cu() { cuInit(); return story.cu; }, get kc() { return kcEl.classList.contains('on') ? kcKey + (kcEl.classList.contains('hold') ? '+hold' : '') : null; }}; }
// the dodge works out in the open too (the rooster, the road); before, it was only for fights
SCENES.out.dodge = true; SCENES.wild.dodge = true;
