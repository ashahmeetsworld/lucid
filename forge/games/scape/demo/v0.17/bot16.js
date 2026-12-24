// Scape v0.15 playtest bot (v0.13s, run on v0.15): New game through the three days and on to Kindlewick, via window.__scape hooks + real key presses.
// Day 1 (chores, the dog's stick, the jam next door, the light at dusk, bed), day 2 (eggs, the dog leads, the haven, the chase,
// the stones, the spirit wood, home late, bed), day 3 (the dam, the fight, the dog), the empty house, the call, the road folk,
// the Ranger, the hearing ruin (both levels), Kindlewick (gates, folk, rooms), the poke-at-able world, save/load. Overlap watches
// on the dog and the Ranger. Usage: node bot13.js [page.html] -> report; shots in /tmp/v16/qa/bot/
const {chromium} = require('playwright');
const PAGE = process.argv[2] || '/tmp/v13/the-ranch-v0.13.html';
const OUT = '/tmp/v16/qa/bot/'; require('fs').mkdirSync(OUT, {recursive: true});
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1920, height: 1080}, deviceScaleFactor: 1});
  const errs = []; p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', e => errs.push('PAGEERR ' + e.message));
  await p.goto('file://' + PAGE, {waitUntil: 'domcontentloaded', timeout: 120000});
  await p.waitForFunction(() => window.__scape && window.__scape.FOLK && window.__scape.wlReady, null, {timeout: 120000});
  await p.evaluate(() => localStorage.clear());
  const log = []; const S = (fn, arg) => p.evaluate(fn, arg);
  const wait = ms => p.waitForTimeout(ms);
  const state = () => S(() => ({scene: __scape.scene, x: Math.round(__scape.hero.x), y: Math.round(__scape.hero.y), q: __scape.questText(), convo: !!__scape.convo, cut: !!__scape.cut, flags: __scape.flags()}));
  const shot = async name => { await p.screenshot({path: OUT + name + '.png'}); };
  const tp = (sc, x, y, dir = 0) => S(([sc, x, y, dir]) => __scape.setScene(sc, x, y, dir), [sc, x, y, dir]);
  const hold = async (key, ms) => { await p.keyboard.down(key); await wait(ms); await p.keyboard.up(key); };
  const enter = async () => { await p.keyboard.press('Enter'); await wait(120); };
  const drain = async (max = 30) => { for (let i = 0; i < max; i++) { const s = await state(); if (!s.convo) return i; await enter(); await wait(160); } return -1; };
  const until = async (fn, ms = 20000, arg) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await S(fn, arg)) return true; await wait(120); } return false; };
  const check = (name, ok, extra) => { log.push({step: name, ok: !!ok, ...(extra ? {extra} : {})}); console.log((ok ? 'OK   ' : 'FAIL ') + name + (ok ? '' : ' ' + JSON.stringify(extra || '').slice(0, 400))); };
  const typed = async () => { const ok = await until(() => { const c = __scape.convo, el = document.querySelector('#talk .line'); return !!(c && c.lines[c.i] && el && el.textContent === c.lines[c.i][1]); }, 6000); if (!ok) await wait(900); await wait(250); };
  const tshot = async name => { await typed(); await shot(name); };
  const near = async () => S(() => { const q = __scape.interactNear(); return q ? (typeof q.label === 'function' ? q.label() : q.label) : null; });
  const act = async (sc, x, y, want, dir = 1) => { await tp(sc, x, y, dir); await wait(250); const lab = await near(); if (want && lab !== want) return {lab}; await enter(); await wait(300); return {lab, ok: true}; };
  // the overlap watch: every frame while an action plays, the Ranger's and the dog's boxes against the boy
  const watch = async (name, fn, opt = {}) => {
    await S(() => { const H = __scape; const ov = window.__ov = {on: true, frames: 0, bad: [], seen: 0};
      const f = () => { if (!ov.on) return; ov.frames++; const h = H.hero;
        if (!H.pending && !H.cut) {
          for (const p of H.party) { if (p.wait > 0) continue; ov.seen++; if (H.boxHit(p.x, p.y, 14, 31, h.x, h.y, 16, 28)) ov.bad.push(['ranger/boy', H.scene, Math.round(p.x - h.x), Math.round(p.y - h.y)]); }
          if (H.dogC.on && !(H.dogC.wait > 0) && H.dogC.st !== 'cut' && H.dogLegs(H.dogC.x, H.dogC.y)) ov.bad.push(['dog/legs', H.scene, Math.round(H.dogC.x - h.x), Math.round(H.dogC.y - h.y)]); }
        requestAnimationFrame(f); };
      requestAnimationFrame(f); });
    await fn();
    const r = await S(() => { window.__ov.on = false; return window.__ov; });
    check('no overlap: ' + name, r.bad.length === 0 && r.frames > 5 && (opt.noParty || r.seen > 0), {frames: r.frames, seen: r.seen, n: r.bad.length, bad: r.bad.slice(0, 4)});
  };
  const walkEdge = async (sc, x, y, key, ms = 600) => { await tp(sc, x, y, {ArrowUp: 1, ArrowDown: 0, ArrowLeft: 2, ArrowRight: 3}[key]); await hold(key, ms); await wait(900); };
  const sleepNow = async (tag) => { await tp('house', 262, 128, 1); await wait(250); const lab = await near(); check(tag + ': the bed offers sleep', lab === 'to sleep', {lab});
    await enter(); await wait(400); await until(() => !__scape.cut, 16000); await wait(400); };
  await wait(600);
  await shot('00-title');
  await enter(); await wait(900);
  let s = await state(); check('new game: day 1, wakes in the house', s.scene === 'house' && s.flags.day === 1, s);
  await tp('house', 160, 150, 0); await hold('ArrowDown', 700); await wait(700);
  s = await state(); check('walks out to the yard', s.scene === 'out', s);
  await walkEdge('out', 448, 26, 'ArrowUp', 500); s = await state(); check('cannot leave before Grandma', s.scene === 'out', s);
  // ---- DAY 1 ------------------------------------------------------------------------------------------------------------------
  const g0 = await S(() => [__scape.gran.x, __scape.gran.y]);
  await tp('out', g0[0], g0[1] + 14, 1); await wait(200); await enter(); await wait(300); await tshot('d1-01-gran-chores'); await drain();
  s = await state(); check('day 1: Grandma sets the chores', s.flags.talkedGran && !s.flags.eggs && /Chores/.test(s.q), s);
  await walkEdge('out', 448, 26, 'ArrowUp', 500); s = await state(); check('day 1: chores before leaving', s.scene === 'out', s);
  const d0 = await S(() => [__scape.dogS.x, __scape.dogS.y]);
  await tp('out', d0[0] + 14, d0[1] + 4, 2); await wait(200); check('Enter prompt on the dog', (await near()) === 'to call the dog'); await enter(); await wait(500);
  s = await state(); check('the dog joins (day 1)', s.flags.hasDog && await S(() => __scape.dogC.on), s.flags);
  // the stick: he fetches
  { await tp('out', 150, 180, 3); await wait(600); const lab = await near(); await enter(); await wait(300); const on = await S(() => __scape.stick.on);
    await shot('d1-02-stick'); const back = await until(() => !__scape.stick.on, 9000); check('the dog fetches the stick and brings it back', lab === 'to throw a stick' && on && back, {lab, on, back}); }
  await watch('the dog at heel in the yard', async () => { await hold('ArrowRight', 800); await hold('ArrowDown', 400); await hold('ArrowLeft', 700); await wait(1200); }, {noParty: true});
  // v0.14: the chores need the hands. The stuck crate (punch), the feed (Enter + the satchel), the rooster (dodge), the knotty round (heavy)
  { const cr = await S(() => [__scape.crate.x, __scape.crate.y]); await until(() => Math.hypot(__scape.gran.x - 238, __scape.gran.y - 152) > 44, 20000); await tp('out', cr[0], cr[1] + 14, 1); await wait(400);
    const kc0 = await S(() => __scape.kc); await shot('d1-02b-badge-punch');
    for (let i = 0; i < 4 && !(await S(() => __scape.crate.broken)); i++) { await hold('Space', 60); await wait(450); }
    await wait(700); const br = await S(() => __scape.crate.broken); check('chore: the stuck crate breaks under punches (Space badge shown)', br && kc0 === 'Space', {kc0, br});
    const fd = await S(() => [__scape.feedDrop.x, __scape.feedDrop.y]); const r = await act('out', fd[0], fd[1] + 6, 'to pick up the feed'); await wait(300);
    const kcI = await S(() => __scape.kc); await shot('d1-02c-badge-satchel');
    check('chore: picks up the feed; the satchel badge (I)', r.ok && await S(() => __scape.items.has('feed')) && kcI === 'I', {r, kcI});
    await p.keyboard.press('KeyI'); await wait(500); await shot('d1-02d-satchel'); await p.keyboard.press('KeyI'); await wait(300);
    await S(() => { __scape.feedDrop.on = false; }); }
  { await S(() => { /* let the satchel nudge pass */ }); await wait(3200);
    await tp('out', 252, 178, 3); let kcR = null, ok = false;
    for (let i = 0; i < 40 && !ok; i++) { const st = await S(() => __scape.roo.st);
      if (st === 'puff' && !kcR) { kcR = await S(() => __scape.kc); await shot('d1-02e-badge-rooster'); }
      if (st === 'puff') { await until(() => __scape.roo.st === 'dash' || (__scape.roo.st === 'puff' && __scape.roo.t < .3), 2000); }
      if (st === 'puff' || st === 'dash') { await p.keyboard.down('ArrowDown'); await p.keyboard.press('ShiftLeft'); await wait(250); await p.keyboard.up('ArrowDown'); await wait(500); }
      else await wait(150);
      ok = await S(() => !!__scape.story.rooster); if (!ok && i % 8 === 7) await tp('out', 252, 178, 3); }
    check('chore: the rooster is dodged (Shift badge shown)', ok && kcR === 'Shift', {ok, kcR}); await drain();
    const c = await S(() => __scape.CHORE.hens); const r = await act('out', c[0], c[1] + 6, 'to feed the hens'); await drain(); s = await state(); check('chore: hens', r.ok && s.flags.hens, r); }
  { const R = await S(() => [__scape.ROUND.x, __scape.ROUND.y]); await tp('out', R[0] - 12, R[1] + 1, 3); await wait(300);
    await hold('Space', 60); await wait(600); const kcH = await S(() => __scape.kc); await shot('d1-02f-badge-heavy');
    await hold('Space', 900); await wait(900); await drain(); s = await state();
    check('chore: wood (the knotty round needs a heavy; hold badge shown)', s.flags.wood && kcH === 'Space+hold', {kcH, wood: s.flags.wood}); }
  { const c = await S(() => __scape.CHORE.water); const r = await act('out', c[0], c[1] + 6, 'to work the pump'); await drain(); s = await state(); check('chore: water', r.ok && s.flags.water, r); }
  { const cu = await S(() => ({...__scape.cu})); check('has punched and broken things before the stones', cu.punch >= 2 && cu.heavy >= 1, cu); }
  s = await state(); check('all chores done', s.flags.chores, s.q);
  await tp('out', g0[0], g0[1] + 14, 1); { const g1 = await S(() => [__scape.gran.x, __scape.gran.y]); await tp('out', g1[0], g1[1] + 14, 1); } await wait(200); await enter(); await wait(300); await drain();
  s = await state(); check('Grandma gives the jam', s.flags.jam && await S(() => __scape.items.has('jam')), s.q);
  await walkEdge('out', 12, 272, 'ArrowLeft', 600); s = await state(); check('the side gate (west) -> the back paddocks', s.scene === 'wild', s);
  const F = await S(() => { const f = __scape.FOLK.find(q => q.id === 'farmer'); return [f.x, f.y]; });
  { const r = await act('wild', F[0] - 18, F[1] + 4, 'to give the jam', 3); await tshot('d1-03-neighbour-jam'); await drain(); s = await state(); check('the neighbour takes the jam', r.ok && s.flags.jamDone, r); }
  // poke the world: break the neighbour's fence (he remembers), tall grass, a look at things
  { const fo = await S(() => { const H = __scape; let best = null, bd = 1e9; H.WL_OBJ.forEach((o, i) => { if (!H.brkOk(o) || o.gone || !/old|rail|picket|fencefrag/.test(o.s)) return; const d = Math.hypot(o.x - H.hero.x, o.y - H.hero.y); if (d < bd) { bd = d; best = {i, x: o.x, y: o.y, s: o.s}; } }); return best; });
    if (fo) { await tp('wild', fo.x - 12, fo.y + 2, 3); await wait(200); for (let k = 0; k < 4 && !(await S(i => __scape.WL_OBJ[i].gone, fo.i)); k++) { await S(() => { __scape.hero.dir = 3; }); await p.keyboard.press('Space'); await wait(450); } }
    const m = await S(() => ({...(__scape.story.mem || {})})); check('breaks a rail of the neighbour\'s fence', fo && m.fence === 1, {fo, m}); await shot('d1-04-fence');
    const r = await act('wild', F[0] - 18, F[1] + 4, 'to talk', 3); await tshot('d1-05-neighbour-remembers'); await drain(); check('the neighbour remembers his fence', r.ok && (await S(() => __scape.story.mem.fence)) === 2, r); }
  { let n0 = await S(() => __scape.inv.coins), got = 0; const gs = await S(() => { const H = __scape, out = []; H.WL_OBJ.forEach((o, i) => { if (o.tag === 'grass' && !o.gone && Math.hypot(o.x - H.hero.x, o.y - H.hero.y) < 500) out.push({i, x: o.x, y: o.y}); }); return out.slice(0, 6); });
    for (const gg of gs) { await tp('wild', gg.x - 12, gg.y + 2, 3); await S(() => { __scape.hero.dir = 3; }); await p.keyboard.press('Space'); await wait(450); if (await S(i => __scape.WL_OBJ[i].gone, gg.i)) got++; }
    check('tall grass breaks under a punch', got >= 3, {tried: gs.length, got, coins: [n0, await S(() => __scape.inv.coins)]}); }
  { const w = await S(() => { const o = __scape.WL_OBJ.find(o => o.s === 'well'); return [o.x, o.y]; }); await tp('wild', w[0], w[1] + 6, 1); await wait(300); const lab = await near(); await enter(); await wait(300); await tshot('d1-06-look-well'); await drain();
    check('Enter on a well: a look line', lab === 'to look', {lab}); }
  // home at dusk: the light past the windmill, the dog to the fire
  const WR = await S(() => __scape.WL_HOLES.ranch);
  await walkEdge('wild', WR.x - 10, WR.y + 272, 'ArrowRight', 500); s = await state(); check('back through the side gate', s.scene === 'out', s);
  await until(() => __scape.convo || __scape.story.glimmer, 9000); await wait(300); await shot('d1-07-dusk-light');
  await drain(); await wait(500); s = await state(); check('dusk: the light past the windmill; the dog goes to the fire', s.flags.glimmer && s.flags.dogFire, s.flags);
  await tp('out', 206, 192, 2); await wait(400); await shot('d1-08-dog-by-fire'); { const lab = await near(); check('the dog asleep by the fire (to pat him)', lab === 'to pat him', {lab}); }
  await walkEdge('out', 448, 26, 'ArrowUp', 500); s = await state(); check('no going out after dark', s.scene === 'out', s);
  await sleepNow('day 1'); s = await state(); check('sleep: day 2 begins', s.flags.day === 2 && s.scene === 'house', s); await shot('d2-00-morning');
  // ---- DAY 2 ------------------------------------------------------------------------------------------------------------------
  { const g1 = await S(() => [__scape.gran.x, __scape.gran.y]); await tp('out', g1[0], g1[1] + 14, 1); await wait(200); await enter(); await wait(300); await tshot('d2-01-gran-eggs'); await drain(); }
  s = await state(); check('day 2: Grandma gives the eggs', s.flags.eggs, s.q);
  await tp('out', d0[0] + 14, d0[1] + 4, 2); await wait(200); await enter(); await wait(400); s = await state(); check('day 2: the dog comes', s.flags.hasDog, s.flags);
  await walkEdge('out', 448, 24, 'ArrowUp', 500); s = await state(); check('ranch N gate -> the outlands', s.scene === 'wild', s);
  check('the dog leads (day 2)', await S(() => __scape.dogLeading()));
  { const hd = await S(() => __scape.SCENES.wild.doors.find(d => d.to === 'haven' && d.side === 'n')); await tp('wild', (hd.x0 + hd.x1) / 2, hd.y1 + 30, 1); await wait(500); await shot('d2-02-haven-gate'); await hold('ArrowUp', 900); await wait(900); }
  s = await state(); check('haven road -> the first haven (through its new gate)', s.scene === 'haven', s);
  { const v = await S(() => { const n = __scape.npcs().find(q => q.id === 'vendor'); return [n.x, n.y]; }); await tp('haven', v[0] - 14, v[1] + 4, 3); await wait(200); await enter(); await wait(400); await tshot('d2-03-grocer-rumours'); await drain(); }
  s = await state(); check('haven 1: the grocer takes the eggs (rumours)', s.flags.haven1, s.flags);
  // the gate guards
  { const r = await act('wild', 2378 + 16, 826, 'to talk', 2); await tshot('d2-04-haven-guard'); await drain(); check('the haven\'s gate guard talks', r.ok, r); }
  // the way home: the crossroads, the light, the dog bolts
  const J2 = await S(() => __scape.J2);
  await tp('wild', J2[0], J2[1] - 120, 0); await wait(300); await hold('ArrowDown', 1600); await until(() => __scape.story.chasing, 5000);
  await typed(); await shot('d2-05-chase-light'); await drain(); s = await state(); check('the crossroads: the dog sees the light and bolts', s.flags.chasing, s.flags);
  { const L = await S(() => __scape.CH_P.L); let sPos = 0;
    await watch('the chase (dog ahead, never under him)', async () => {
      for (let k = 0; k < 170; k++) { const st = await S(() => __scape.chase.s); if (st >= L - 3) break; const hp = await S(sv => __scape.polyPt(__scape.CH_P, sv), Math.max(0, st - 60)); await tp('wild', hp[0], hp[1] + 2, 3); await wait(1200); if (k === 6) await shot('d2-06-chase'); sPos = st; } }, {noParty: true});
    s = await state(); check('the dog reaches the stones', (await S(() => __scape.chase.s)) >= L - 3, {s: sPos, L}); }
  { const cd = await S(() => __scape.SCENES.wild.doors.find(d => d.to === 'circle')); await tp('wild', (cd.x0 + cd.x1) / 2, cd.y1 + 8, 1); await hold('ArrowUp', 600); await wait(1200); }
  s = await state(); check('after him -> the stone circle', s.scene === 'circle', s);
  { const M = await S(() => __scape.MONO); const r = await act('circle', M[0] + 22, M[1] + 22, 'to grab the dog', 2); await tshot('d2-07-grab-dog'); await drain(); await wait(2800);
    check('grabbing the dog breaks the rune', r.ok && (await S(() => __scape.rune.state)) === 'open', r); }
  const hole = await S(() => __scape.SCENES.circle.doors[0]); await tp('circle', (hole.x0 + hole.x1) / 2, hole.y1 + 3, 1); await hold('ArrowUp', 500); await wait(1200);
  s = await state(); check('down into the spirit wood (as before)', s.scene === 'dungeon', s);
  await watch('fight D1 (the dog)', async () => { for (let i = 0; i < 8; i++) { await hold(i % 2 ? 'ArrowLeft' : 'ArrowRight', 350); await p.keyboard.press('Space'); await wait(150); } }, {noParty: true});
  await shot('d2-08-spirit-wood');
  await S(() => { for (const s of __scape.spirits()) { s.state = 'calm'; s.calmT = .7; s.steps = 0; } }); await until(() => __scape.story.dungeon1Done, 8000); await wait(1200); await drain();
  s = await state(); check('the spirit wood is quiet', s.flags.dungeon1Done, s.flags);
  await tp('wild', WR.x + 448, WR.y - 30, 0); await hold('ArrowDown', 700); await wait(1500);
  s = await state(); check('home late (the yard)', s.scene === 'out', s);
  await until(() => __scape.convo, 4000); await tshot('d2-09-home-late'); await drain(); s = await state(); check('Grandma on the porch; the dog to the fire', s.flags.home2 && s.flags.dogFire, s.flags);
  await sleepNow('day 2'); s = await state(); check('sleep: day 3 begins', s.flags.day === 3, s);
  // ---- DAY 3 ------------------------------------------------------------------------------------------------------------------
  { const g1 = await S(() => [__scape.gran.x, __scape.gran.y]); await tp('out', g1[0], g1[1] + 14, 1); await wait(200); await enter(); await wait(300); await drain(); }
  s = await state(); check('day 3: a swim at the dam', s.flags.d3talk, s.q);
  await tp('out', d0[0] + 14, d0[1] + 4, 2); await wait(200); await enter(); await wait(400);
  await walkEdge('out', 448, 24, 'ArrowUp', 500);
  const DAM = await S(() => __scape.DAM);
  await tp('wild', DAM.edge[0] - 40, DAM.edge[1] + 2, 3); await wait(800);
  for (let k = 0; k < 2; k++) { const r = await act('wild', DAM.edge[0] - 22, DAM.edge[1] + 2, null, 3); await wait(1500); if (k === 0) await shot('d3-01-dam-swim'); await until(() => !__scape.dam.swim, 9000); await wait(300); check('the dog swims (' + (k + 1) + ')', r.ok && (await S(() => __scape.dam.n)) === k + 1, r); }
  await until(() => __scape.scene === 'ambush', 6000); await typed(); await shot('d3-02-ambush-start'); await drain();
  s = await state(); check('the fight at the dam', s.scene === 'ambush' && s.flags.ambush, s);
  await watch('fight at the dam (the dog)', async () => { for (let i = 0; i < 10; i++) { await hold(i % 2 ? 'ArrowLeft' : 'ArrowRight', 300); await p.keyboard.press('Space'); await wait(150); } }, {noParty: true});
  await S(() => { __scape.amb.wt = 99; }); await wait(1600); await S(() => { __scape.amb.wt = 99; }); await wait(1800); await shot('d3-03-too-many');
  check('it gets out of hand (wave 3)', (await S(() => __scape.amb.stage)) >= 3, await S(() => ({stage: __scape.amb.stage, n: __scape.spiritsNow.length})));
  await S(() => { __scape.amb.wt = 99; }); await wait(5200); await shot('d3-04-the-dog');
  await until(() => __scape.convo, 6000); await tshot('d3-05-he-doesnt-get-up'); await drain(); await until(() => !__scape.cut, 16000); await wait(400);
  s = await state(); check('the dog is gone; home; Grandma gone', s.scene === 'out' && s.flags.dogGone && s.flags.granGone, s);
  await shot('d3-06-yard-quiet');
  await tp('house', 160, 120, 0); await until(() => __scape.convo, 4000); await drain(); s = await state(); check('the empty house', s.flags.sawEmpty, s.flags);
  { await tp('house', 262, 128, 1); await wait(200); const lab = await near(); await enter(); await until(() => !__scape.cut, 18000); await wait(400); s = await state(); check('rest; the call', lab === 'to rest' && s.flags.called, {lab, f: s.flags}); }
  // ---- the road, the Ranger -------------------------------------------------------------------------------------------------------
  for (const [id, nm] of [['traveller2', 'travellers'], ['wary', 'wary farmer'], ['kid', 'kid']]) {
    const f = await S(id => { const f = __scape.FOLK.find(q => q.id === id); return [f.x, f.y]; }, id); const r = await act('wild', f[0] - 18, f[1] + 4, 'to talk', 3); await tshot('r-' + id); await drain(); check('road folk: ' + nm, r.ok, r); }
  const RS = await S(() => __scape.RANGER_SPOT);
  { const r = await act('wild', RS[0] - 6, RS[1] + 16, 'to talk', 1); await drain(); s = await state(); check('the Ranger joins', r.ok && s.flags.ranger, r); }
  // ---- the hearing ruin, both levels ------------------------------------------------------------------------------------------------
  await tp('wild', 4300, 1030, 1); await hold('ArrowUp', 700); await wait(1200); s = await state(); check('the mound -> the hearing ruin', s.scene === 'hear', s);
  await S(() => { for (const s of __scape.spiritsHear()) { s.state = 'calm'; s.calmT = .7; s.steps = 0; } }); await until(() => __scape.story.d2room1, 6000); await wait(1500); await drain();
  await tp('hear', 234, 60, 1); await hold('ArrowUp', 700); await wait(1300); s = await state(); check('the back door -> deeper (hear2)', s.scene === 'hear2', s); await drain(); await shot('h-01-landing');
  const H2P = await S(() => __scape.H2P);
  { const r = await act('hear2', H2P.drip[0] - 14, H2P.drip[1] + 6, 'to listen', 3); await tshot('h-02-drips'); await drain(); check('follow the drip: the hidden way', r.ok && (await S(() => __scape.story.h2roots)), r); }
  { const f0 = await S(() => __scape.flinchN); await tp('hear2', 40 * 8, 54 * 8, 3); await hold('ArrowRight', 1500); await until(() => __scape.H2.fight === 'a', 4000); await wait(1500);
    await watch('fight A (hear2, the Ranger)', async () => { for (let i = 0; i < 8; i++) { await hold(i % 2 ? 'ArrowLeft' : 'ArrowRight', 300); await p.keyboard.press('Space'); await wait(150); } });
    await shot('h-03-fight-a'); check('fight A starts; the Ranger flinches at sounds', (await S(() => __scape.H2.fight)) === 'a' && (await S(() => __scape.flinchN)) > f0, {fl: await S(() => __scape.flinchN)});
    await S(() => { for (const s of __scape.spiritsNow) { s.state = 'calm'; s.calmT = .7; s.steps = 0; } }); await until(() => __scape.story.h2a, 6000); await wait(1400); await drain(); check('fight A done', await S(() => __scape.story.h2a)); }
  { const r = await act('hear2', H2P.key[0], H2P.key[1] + 14, 'to take the key', 1); await tshot('h-04-bell-key'); await drain(); check('follow the bell: the key', r.ok && (await S(() => __scape.items.has('h2key'))), r); }
  { const r = await act('hear2', 20 * 8, 47 * 8 + 4, 'to unlock', 1); await drain(); check('the iron door opens', r.ok && (await S(() => __scape.story.h2door)), r); }
  { await tp('hear2', 20 * 8, 35 * 8, 1); await hold('ArrowUp', 1300); await until(() => __scape.H2.fight === 'b', 4000); await wait(1200); await shot('h-05-fight-b'); check('fight B starts', (await S(() => __scape.H2.fight)) === 'b');
    await S(() => { for (const s of __scape.spiritsNow) { s.state = 'calm'; s.calmT = .7; s.steps = 0; } }); await until(() => __scape.story.h2b, 6000); await wait(1400); await drain(); check('fight B done', await S(() => __scape.story.h2b)); }
  { await tp('hear2', 11 * 8 + 2, 24 * 8 + 4, 2); await wait(300); await p.keyboard.down('KeyQ'); await wait(500); await shot('h-06-dream-crack'); await S(() => { __scape.hero.dir = 2; }); await p.keyboard.press('Space'); await wait(500); await p.keyboard.press('Space'); await wait(400); await p.keyboard.up('KeyQ'); await wait(300);
    check('the dream crack (slip + punch) opens a side room', await S(() => __scape.story.h2secret)); await drain();
    const r = await act('hear2', H2P.whistle[0] + 4, H2P.whistle[1] + 8, 'to pick up', 2); await drain(); check('the carved whistle (a seed)', r.ok && (await S(() => __scape.items.has('whistle'))), r); }
  { await tp('hear2', 36 * 8, 14 * 8, 3); await hold('ArrowRight', 600); await wait(800); await typed(); await shot('h-07-still-pool-freeze'); await drain();
    check('the Ranger stops dead at the pool', (await S(() => (__scape.party[0] || {}).flinch || 0)) > 0);
    await tp('hear2', 52 * 8, 15 * 8, 1); await wait(600); await typed(); await shot('h-08-toward-the-sound'); await drain(); check('walk toward the sound: the pool is quiet', await S(() => __scape.story.h2done)); }
  { const ex = await S(() => __scape.SCENES.hear2.doors[1]); await tp('hear2', (ex.x0 + ex.x1) / 2, ex.y1 - 2, 1); await wait(200); await enter(); await wait(1200); s = await state(); check('climb out into the day', s.scene === 'wild', s); }
  // ---- Kindlewick ----------------------------------------------------------------------------------------------------------------
  await S(() => __scape.setHour(19.5));
  await tp('wild', 9200, 2100, 1); await wait(500); await shot('k-01-south-gate'); await hold('ArrowUp', 3600); await wait(500); s = await state(); check('through Kindlewick\'s south gate', s.flags.city && s.y < 2000, s);
  { const r = await act('wild', 9158 + 16, 2026, 'to talk', 2); await tshot('k-02-gate-sergeant'); await drain(); check('the gate sergeant (since Tuesday)', r.ok, r); }
  await tp('wild', 9200, 1080, 1); await wait(600); await shot('k-03-lantern-square');
  { const n = await S(() => __scape.FOLK.filter(f => f.sheet2 && f.scene === 'wild' && f.x > 8600).length); check('Kindlewick folk with role tags (outdoors)', n >= 12, {n}); }
  for (const room of ['pub', 'records', 'bakery', 'cottage', 'guard']) {
    const d = await S(r => __scape.CITY_DOORS[r], room); await tp('wild', (d.x0 + d.x1) / 2, d.y1 - 2, 1); await wait(250); await enter(); await wait(1200);
    s = await state(); const inn = s.scene === room; if (inn) await shot('k-room-' + room);
    await tp(room, 160, 166, 0); await hold('ArrowDown', 500); await wait(1000); const out = (await state()).scene === 'wild';
    check('Kindlewick room: ' + room + ' (in and out)', inn && out, {s: s.scene}); }
  { const r = await act('pub', 214, 100, 'to talk', 1); await tshot('k-04-publican'); await drain(); check('the publican talks', r.ok, r); }
  { await tp('wild', 9132, 724, 1); await wait(300); await hold('ArrowUp', 1300); await wait(1200); s = await state(); check('the little gate -> the Old Square', s.scene === 'sacral', s); await shot('k-05-old-square'); }
  await S(() => __scape.setHour(13)); await tp('wild', 9200, 1300, 0); await wait(600); await shot('k-06-high-street-day');
  // ---- save / load ------------------------------------------------------------------------------------------------------------------
  { await S(() => __scape.saveGame('bot')); const before = await S(() => ({b: Object.keys(__scape.story.broken || {}).length, mem: {...__scape.story.mem}, day: __scape.story.day}));
    await p.reload({waitUntil: 'domcontentloaded'}); await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 120000}); await wait(500);
    await S(() => __scape.loadGame()); await wait(800);
    const after = await S(() => ({b: Object.keys(__scape.story.broken || {}).length, mem: {...__scape.story.mem}, day: __scape.story.day, gone: __scape.WL_OBJ.filter(o => o.gone).length, h2done: __scape.story.h2done}));
    check('save/load keeps the broken things and the memories', after.b === before.b && after.gone >= after.b && after.mem.fence === 2 && after.h2done, {before, after}); }
  check('zero console errors', errs.length === 0, errs.slice(0, 5));
  const fails = log.filter(l => !l.ok);
  console.log(JSON.stringify({steps: log.length, fails: fails.length, errs: errs.slice(0, 5)}));
  require('fs').writeFileSync(OUT + 'report.json', JSON.stringify({log, errs}, null, 1));
  await b.close();
})();
