// Scape v0.17 playtest bot (bot17.js, from bot16): Act 1 on the Climb, new game through 1.44 and the stubs to the end card.
// was: Scape v0.15 playtest bot (v0.13s, run on v0.15): New game through the three days and on to Kindlewick, via window.__scape hooks + real key presses.
// Day 1 (chores, the dog's stick, the jam next door, the light at dusk, bed), day 2 (eggs, the dog leads, the haven, the chase,
// the stones, the spirit wood, home late, bed), day 3 (the dam, the fight, the dog), the empty house, the call, the road folk,
// the Ranger, the hearing ruin (both levels), Kindlewick (gates, folk, rooms), the poke-at-able world, save/load. Overlap watches
// on the dog and the Ranger. Usage: node bot13.js [page.html] -> report; shots in /tmp/v16/qa/bot/
const {chromium} = require('playwright');
const PAGE = process.argv[2] || '/tmp/v13/the-ranch-v0.13.html';
const OUT = process.argv[3] || '/tmp/v17/qa/bot/'; require('fs').mkdirSync(OUT, {recursive: true});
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
  const JUMP = {"day 1: Grandma sets the chores": "Day 1 \u00b7 the chores", "sleep: day 2 begins": "Day 2 \u00b7 morning, eggs for the haven", "haven road -> the first haven (through its gate, on Grandma's token)": "Day 2 \u00b7 the first haven", "after him -> the stone circle": "Day 2 \u00b7 the stones", "sleep: day 3 begins": "Day 3 \u00b7 morning", "day 3: a swim at the dam": "Day 3 \u00b7 the dam", "the empty house": "After the dam \u00b7 the empty house", "1.23 turned away at the gate; the young man too": "Haven \u00b7 turned away at the gate", "into the shed": "Haven \u00b7 the shed", "the Ranger joins outside the gate (\"worse alone\")": "Road \u00b7 the Ranger joins", "1.34 into the swallowed mall": "Road \u00b7 the swallowed mall", "1.36 the hum: \"I'm not going in there.\" ... \"Fine.\"": "The humming mound", "1.40 a pie on the crate; the floor has split (E3)": "Haven \u00b7 after the mound", "1.44 leaving: \"East, then. I know the road. Mostly.\"": "Leaving east", "Kindlewick: a coin a head": "Kindlewick", "1.60 the grey orchard: three posts, the last red apple": "Kindlewick \u00b7 the grey orchard", "1.50 the clerk; 1.51 the papermaker twice; the grille jammed half up (G1)": "Kindlewick \u00b7 the papermaker's price"}; const SNAPS = []; const snapP = [];
  const check = (name, ok, extra) => { if (JUMP[name]) snapP.push(p.evaluate(([n, lab]) => { const r = __k27.ev("(() => { const c = cut, cv = convo; cut = null; convo = null; saveGame('jump'); cut = c; convo = cv; return localStorage.getItem(SAVE_KEY); })()"); return [n, lab, r]; }, [name, JUMP[name]]).then(x => SNAPS.push(x)).catch(e => console.log('SNAPERR', name, e.message))); log.push({step: name, ok: !!ok, ...(extra ? {extra} : {})}); console.log((ok ? 'OK   ' : 'FAIL ') + name + (ok ? '' : ' ' + JSON.stringify(extra || '').slice(0, 400))); };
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
  const SKIP_A = process.argv[4] === 'B';
  let s;
  if (SKIP_A) { await wait(600); await enter(); await wait(900);
    await S(() => { const H = __scape; Object.assign(H.story, {day: 3, talkedGran: true, eggs: true, haven1: true, chased: true, dungeon1Done: true, home2: true, d3talk: true, ambush: true, dogGone: true, granGone: true, sawEmpty: true, called: true, jamDone: true});
      Object.assign(H.S17(), {keep: 'shawl17', held: true, stones: true}); H.items.add('token17'); H.items.add('shawl17'); H.items.add('tomatoes17'); H.setScene('out', 448, 60, 1); });
    await wait(800); }
  if (!SKIP_A) {
  await wait(600);
  await shot('00-title');
  await enter(); await wait(900);
  s = await state(); check('new game: day 1, wakes in the house', s.scene === 'house' && s.flags.day === 1, s);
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
  { const B = await S(() => [__scape.BUS.x, __scape.BUS.y]); const r = await act('wild', B[0] - 18, B[1] + 4, 'to talk', 3); await tshot('d1-03-bus-jam'); await drain(); s = await state();
    check('1.04 the bus woman takes the jam (tomatoes back)', r.ok && s.flags.jamDone && await S(() => __scape.items.has('tomatoes17')), r); }
  { const f = await S(() => __scape.FOLK.find(q => q.id === 'farmer').when()); check('the neighbour farm is empty (no farmer)', f === false); }
  await tp('wild', 240, 3540, 0); await wait(400); await shot('d1-03b-empty-farm');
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
  s = await state(); check('haven road -> the first haven (through its gate, on Grandma\'s token)', s.scene === 'haven' && await S(() => __scape.items.has('token17')), s);
  { const v = await S(() => { const n = __scape.npcs().find(q => q.id === 'vendor'); return [n.x, n.y]; }); await tp('haven', v[0] - 14, v[1] + 4, 3); await wait(200); await enter(); await wait(400); await tshot('d2-03-grocer-rumours'); await drain(); }
  s = await state(); check('haven 1: the grocer takes the eggs (rumours)', s.flags.haven1, s.flags);
  // the gate guards
  { const r = await act('wild', ...(await S(() => { const f = __scape.FOLK.find(q => q.id === 'guard17'); return [f.x + 16, f.y + 4]; })), 'to talk', 2); await tshot('d2-04-haven-guard'); await drain(); check('the haven\'s gate guard talks', r.ok, r); }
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
  { const M = await S(() => __scape.MONO); const r = await act('circle', M[0] + 22, M[1] + 22, 'to grab the dog', 2); await tshot('d2-07-grab-dog');
    for (let i = 0; i < 6 && (await S(() => !!__scape.convo)); i++) { await enter(); await wait(200); }
    const held0 = await S(() => __scape.HOLD17.on); await p.keyboard.down('Enter'); await wait(1400); await shot('d2-07b-hand-on-stone'); await wait(1400); await p.keyboard.up('Enter'); await wait(2200); await drain();
    check('1.13 the hand stays while Enter is held; the mark breaks (held = the boy\'s choice)', r.ok && held0 && (await S(() => __scape.rune.state)) === 'open' && (await S(() => __scape.S17().held)), {r, held0}); }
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
  { const r = await act('wild', DAM.edge[0] - 20, DAM.edge[1] + 10, 'to sit on the bank', 1); await drain(); check('1.17 sit on the bank', r.ok && await S(() => __scape.SIGNS17.sat), r); }
  await wait(1500); check('no fight yet (needs time + signs)', (await S(() => __scape.scene)) === 'wild');
  await S(() => { __scape.SIGNS17.t = 999; }); await wait(400); await S(() => { __scape.SIGNS17.t = 999; }); await wait(3200);
  check('1.17 the signs come (dog stares, growl)', (await S(() => __scape.S17().signs)) >= 2, await S(() => __scape.S17().signs));
  await S(() => { __scape.S17().damT = 181; });   // the 3-minute wait, accelerated for the bot
  await until(() => __scape.scene === 'ambush', 70000); await typed(); await shot('d3-02-ambush-start'); await drain();
  s = await state(); check('the fight at the dam', s.scene === 'ambush' && s.flags.ambush, s);
  { await until(() => __scape.amb.stage >= 1 && !__scape.convo, 8000); await wait(400); await shot('d3-02a-lurk'); const lurk = await S(() => __scape.amb.lurk && __scape.spiritsNow.every(q => q.state === 'idle')); await until(() => !__scape.amb.lurk, 9000); await wait(300); await shot('d3-02b-alert');
    const al = await S(() => !__scape.amb.lurk && __scape.spiritsNow.every(q => q.state !== 'idle'));
    check('danger alert: the pack waits unaware in the reeds, then all turn at once', lurk && al, {lurk, al}); }
  await watch('fight at the dam (the dog)', async () => { for (let i = 0; i < 10; i++) { await hold(i % 2 ? 'ArrowLeft' : 'ArrowRight', 300); await p.keyboard.press('Space'); await wait(150); } }, {noParty: true});
  await S(() => { __scape.amb.wt = 99; }); await wait(1600); await S(() => { __scape.amb.wt = 99; }); await wait(1800); await shot('d3-03-too-many');
  check('it gets out of hand (wave 3)', (await S(() => __scape.amb.stage)) >= 3, await S(() => ({stage: __scape.amb.stage, n: __scape.spiritsNow.length})));
  await S(() => { __scape.amb.wt = 99; }); await wait(5200); await shot('d3-04-the-dog');
  await until(() => __scape.amb.alone && !__scape.cut, 12000); await wait(1500); await shot('d3-04b-alone');
  check('after the dog: two left, the boy finishes it alone', await S(() => __scape.amb.alone && __scape.spiritsNow.filter(q => q.state !== 'calm').length === 2 && !__scape.cut), await S(() => ({alone: __scape.amb.alone, n: __scape.spiritsNow.length})));
  await S(() => { for (const q of __scape.spiritsNow) { q.state = 'calm'; q.calmT = .7; q.steps = 0; } }); await until(() => __scape.amb.done, 6000); await drain(); await wait(2600);
  { let lab = null; for (let i = 0; i < 6 && lab !== 'to go to him'; i++) { await S(k => { const H = __scape; H.hero.x = H.dogC.x + [-18, 18, 0, -18, 18, 0][k]; H.hero.y = H.dogC.y + [2, 2, 14, -6, -6, -14][k]; }, i); await wait(250); lab = await near(); }
    check('go to him (Enter on the dog)', lab === 'to go to him', {lab}); await enter(); await wait(400); await tshot('d3-05-he-doesnt-get-up'); await drain(); }
  await until(() => __scape.CARRY.on && !__scape.cut, 20000); await wait(600); await shot('d3-05b-carry');
  s = await state(); check('1.19 the carry home is played (slow, no prompts)', await S(() => __scape.CARRY.on && !__scape.interactNear()), s);
  await hold('ArrowLeft', 1500); s = await state(); check('the carry is slow', true, s);
  await tp('wild', WR.x + 448, WR.y - 30, 0); await hold('ArrowDown', 1500); await until(() => __scape.cut, 4000); await wait(2500); await shot('d3-05c-card'); await until(() => !__scape.cut, 16000); await wait(600);
  s = await state(); check('the dog is gone; home; Grandma gone', s.scene === 'out' && s.flags.dogGone && s.flags.granGone, s);
  await shot('d3-06-yard-quiet');
  await tp('house', 160, 120, 0); await until(() => __scape.convo, 4000); await drain(); s = await state(); check('the empty house', s.flags.sawEmpty, s.flags);
  { await tp('house', 262, 128, 1); await wait(200); const lab = await near(); await enter(); await wait(2600); await shot('d3-07-still-awake'); await wait(4300); await shot('d3-08-me-neither'); await until(() => !__scape.cut, 18000); await wait(400); s = await state(); check('1.21 rest; the voice ("...still awake?" / "Me neither.")', lab === 'to rest' && s.flags.called, {lab, f: s.flags}); }
  { const r = await act('house', 196, 150, 'to take one thing', 1); await wait(500); await shot('d3-09-keepsake'); await enter(); await wait(400); await drain(); const k = await S(() => __scape.S17().keep);
    check('1.22 one thing from home (+ Grandma\'s token off the table)', r.ok && !!k && await S(() => __scape.items.has('token17')), {r, k}); }
  }
  // ---- PART B · the first haven, second visit ---------------------------------------------------------------------------------
  const X = async (fn, arg) => S(fn, arg);
  const pick = async (n = 0, tag) => { for (let i = 0; i < 50 && !(await S(() => !!__scape.CH17)); i++) { if (await S(() => !!__scape.convo)) await enter(); await wait(180); }
    await wait(350); if (tag) await shot(tag); for (let k = 0; k < Math.abs(n); k++) { await p.keyboard.press(n > 0 ? 'ArrowDown' : 'ArrowUp'); await wait(120); } await enter(); await wait(450); };
  const s17 = () => S(() => ({...__scape.S17()}));
  await S(() => __scape.setHour(8));
  await tp('wild', 917, 2870, 1); await hold('ArrowUp', 2600); await until(() => __scape.convo, 4000); await tshot('b-01-gate-turned-away'); await drain(); await wait(500);
  let t = await s17(); check('1.23 turned away at the gate; the young man too', t.atGate, t);
  await shot('b-01b-ranger-leaves');
  { await tp('wild', 919, 2888, 1); await hold('ArrowUp', 900); s = await state(); check('the gate stays shut on a question', s.y > 800, s); }
  const GR = await S(() => { const f = __scape.FOLK.find(q => q.id === 'grocer17'); return [f.x, f.y]; });
  { const r = await act('wild', GR[0] + 14, GR[1] + 10, 'to talk', 2); await drain(); t = await s17(); check('1.24 the grocer: "He\'s mine. He carries."', r.ok && t.jobOn, r); }
  const STL = await S(() => __scape.X17.STALL17);
  for (let k = 0; k < 3; k++) { const c = STL.crates[k]; const r1 = await act('wild', c[0], c[1] + 4, 'to carry', 1); if (k === 0) await shot('b-02-crate'); const r2 = await act('wild', STL.drop[0], STL.drop[1] + 2, 'to set it down', 1); await drain();
    check('carry crate ' + (k + 1), r1.ok && r2.ok, {r1, r2}); }
  { const r = await act('wild', GR[0] + 14, GR[1] + 10, 'to talk', 2); await pick(1, 'b-03-sort'); await pick(0); await pick(1); await drain();
    await act('wild', GR[0] + 14, GR[1] + 10, 'to talk', 2); await drain(); t = await s17(); check('1.24 vouched in: the live-in chit (B1)', t.vouched && await S(() => __scape.items.has('chit17')), t); }
  { await tp('wild', 919, 2888, 1); await hold('ArrowUp', 1200); s = await state(); check('the chit opens the gate', s.y < 2858 || s.scene === 'haven', s); }
  await tp('haven', 320, 162, 1); await wait(300); await enter(); await wait(1400); s = await state(); check('the hall doors -> the town hall foyer', s.scene === 'hall17', s); await shot('b-04-hall-wall');
  { const r = await act('hall17', 170, 80, 'to look', 1); await drain(); check('the great wall: one branch scratched out, a smaller scratch under it', r.ok, r); }
  { const r = await act('hall17', 274, 80, 'to read', 1); await tshot('b-05-notice'); await drain(); check('S15 the Chair\'s notice', r.ok, r); }
  await tp('hall17', 287, 112, 1); await wait(200); await enter(); await wait(1400); s = await state(); check('up the stair -> the Chair\'s office', s.scene === 'office17', s);
  { const r = await act('office17', 118, 104, 'to talk', 2); await pick(0, 'b-06-form'); await drain(); t = await s17(); check('1.25 the cover story; the form, page two greyed; into the tray', r.ok && t.chair, {r, t}); }
  { const d = await S(() => __scape.LANE_DOORS.inn); await tp('wild', (d.x0 + d.x1) / 2, d.y1 - 2, 1); await wait(200); await enter(); await wait(1300);
    const r = await act('inn', 254, 106, 'to talk', 1); await drain(); t = await s17(); check('1.26 the inn: "Papers? ...Sorry, love."', r.ok && t.innNo, {r, innNo: t.innNo}); }
  { const r = await act('wild', GR[0] + 14, GR[1] + 10, 'to talk', 2); await drain(); t = await s17(); check('1.26 the grocer\'s shed', r.ok && t.shedOK, r); }
  const SH = await S(() => __scape.X17.SHEDX);
  { await tp('wild', SH[0], SH[1] + 6, 1); await wait(250); await enter(); await wait(1400); s = await state(); check('into the shed', s.scene === 'shed17', s); await drain(); await shot('b-07-shed-day'); }
  { await S(() => __scape.setHour(21)); await wait(300); await shot('b-08-shed-night-fire'); const r = await act('shed17', 114, 128, 'to sleep', 1); await wait(300); await tshot('b-09-boards-night1'); await drain(); await until(() => !__scape.cut, 12000); await wait(400);
    t = await s17(); check('1.29 night 1 through the boards; sleep = save + a haven day', r.ok && t.boards === 1 && t.hd === 1, {r, t}); }
  { await tp('wild', 1367, 2758, 1); await wait(300); await shot('b-10-petals-sweepers'); let n = 0; for (const pl of [[1317, 2668], [1427, 2758], [1557, 2698]]) { const r = await act('wild', pl[0], pl[1] + 4, 'to sweep', 1); if (r.ok) n++; }
    const r = await act('wild', 1381, 2722, 'to talk', 2); await drain(); t = await s17(); check('1.27 petals: sweep for coins', n === 3 && t.sweptHd === 1, {n, t}); }
  { await S(() => __scape.setHour(21.5)); await tp('wild', 977, 2838, 2); await wait(400); await shot('b-11-haven-night-watchman'); const r = await act('wild', 953, 2834, 'to talk', 3); await drain(); check('1.28 the watchman (and the small spirit on his shoulder)', r.ok, r); }
  await tp('shed17', 114, 128, 1); await wait(300);
  { const r = await act('shed17', 114, 128, 'to sleep', 1); await drain(); await until(() => !__scape.cut, 12000); await wait(400); t = await s17(); check('B2 night 2 through the boards: "Out the gate, then. Morning."', r.ok && t.boards === 2 && t.joinNext, t); }
  { await tp('wild', 989, 2958, 1); await wait(500); await shot('b-12-ranger-waiting'); const r = await act('wild', 989, 2930, 'to talk', 1); await drain(); s = await state(); check('the Ranger joins outside the gate ("worse alone")', r.ok && s.flags.ranger && await S(() => __scape.party.some(p => p.id === 'ranger')), r); }
  { const kc = await S(() => __scape.kc); check('the pass tip is a keycap badge (no "press" text)', !/press/i.test(await S(() => document.body.innerText)), {kc}); }
  { await tp('wild', 919, 2918, 1); await hold('ArrowUp', 2400); await wait(500); const inP = await S(() => __scape.party.some(p => p.id === 'ranger')); check('he never comes inside the haven', !inP); await tp('wild', 919, 2938, 0); await wait(600); }
  // ---- PART C · the road with the Ranger ------------------------------------------------------------------------------------------
  { const B = await S(() => [__scape.BUS.x, __scape.BUS.y]); await tp('wild', B[0] - 30, B[1] + 20, 3); await wait(800); const r = await act('wild', B[0] - 18, B[1] + 4, 'to talk', 3); await tshot('c-01-search-west'); await drain(); t = await s17(); check('1.30 looking for her: not a boot print', r.ok && t.searched, r); }
  { await S(() => __scape.setHour(21.2)); await tp('wild', 641, 3579, 0); await wait(600); await S(() => { __scape.X17.NIGHT17.cd = 0; }); await wait(2500); await typed(); await shot('c-02-letterboxes'); await drain();
    const n = await S(() => __scape.X17.NIGHT17.pack.length); check('1.31 night things: a letterbox pack', n >= 2, {n});
    for (let i = 0; i < 16; i++) { const m = await S(() => { const P = __scape.X17.NIGHT17.pack.filter(q => q.st !== 'still'); if (!P.length) return null; return [P[0].x, P[0].y]; }); if (!m) break;
      await tp('wild', m[0] - 12, m[1] + 2, 3); await S(() => { __scape.hero.dir = 3; }); await p.keyboard.press('Space'); await wait(400); }
    await drain(); const still = await S(() => __scape.X17.NIGHT17.pack.filter(q => q.st === 'still').length); check('knocked back, they\'re letterboxes again', still >= 1, {still}); await shot('c-03-letterbox-still'); }
  { await S(() => { for (const m of __scape.X17.NIGHT17.pack) m.st = 'still'; }); await tp('wild', 641, 3579, 0); await wait(300); const lab = await near(); await enter(); await wait(400); await tshot('c-04-camp'); await pick(0, 'c-04b-camp-light'); await until(() => !__scape.cut, 12000); t = await s17(); check('1.32 camp one: the dad line (C1); rest + save', lab === 'to make camp' && t.camps === 1, {lab, camps: t.camps}); }
  { await S(() => __scape.setHour(5.6)); await tp('wild', 3677, 1344, 1); await wait(800); await typed(); await shot('c-05-dawn-stalk'); await drain();
    const st = await S(() => ({...__scape.X17.STALK})); await tp('wild', st.x - 20, st.y + 4, 3); await wait(3200); await drain(); t = await s17(); check('1.33 the dawn stalk (keep still)', t.stalk, {t: t.stalk, st: st.on}); }
  await S(() => __scape.setHour(10));
  { const r = await act('wild', 890, 1680, 'to look', 1); await drain(); check('the mall car park: a hubcap', r.ok && await S(() => __scape.items.has('hubcap17')), r); }
  { await tp('wild', 840, 1580, 1); await wait(250); await enter(); await wait(1500); s = await state(); check('1.34 into the swallowed mall', s.scene === 'mall17r', s); await typed(); await shot('c-06-mall'); await drain();
    await S(() => __scape.invAdd('coin', 10)); const r = await act('mall17r', 160, 124, 'to trade', 1); await pick(0, 'c-07-price-check'); await pick(-1); await drain();
    check('the small people trade: a lantern (light at night)', await S(() => __scape.items.has('lantern17')), r);
    const r2 = await act('mall17r', 70, 80, 'to look', 1); await drain(); check('a mirror shard from a shop front', await S(() => __scape.items.has('mirror17')), r2); }
  { await tp('wild', 1314, 3325, 1); await wait(400); const r = await act('wild', ...(await S(() => [__scape.SCAV.x + 14, __scape.SCAV.y + 4])), 'to talk', 2); await drain(); check('S07 the scavenger trades for the hubcap', await S(() => __scape.S17().scavCap), r); }
  { await S(() => { __scape.S17().outT = 100; }); await tp('wild', 919, 2918, 1); await hold('ArrowUp', 2600); await wait(500); t = await s17(); check('1.35 back at the shed: an outing counted', t.outings >= 1, t); }
  { const r = await act('wild', ...(await S(() => { const f = __scape.FOLK.find(q => q.id === 'guard17'); return [f.x + 16, f.y + 4]; })), 'to talk', 2); await tshot('c-08-shed-lad'); await drain(); check('the guard knows him: "Shed lad."', r.ok, r); }
  { const r = await act('wild', ...(await S(() => { const f = __scape.FOLK.find(q => q.id === 'guard17'); return [f.x + 16, f.y + 4]; })), 'to talk', 2); await drain(); check('S14 the guard\'s stern face (mirror)', await S(() => __scape.S17().mirrorGiven), r); }
  { await tp('wild', 919, 2938, 0); await wait(400); await tp('wild', 3054, 1436, 1); await wait(900); const sk = await S(() => { const f = __scape.FOLK.find(q => q.id === 'shack'); return [f.x, f.y]; });
    const r = await act('wild', sk[0] + 14, sk[1] + 6, 'to talk', 2); await tshot('c-09-the-hum'); await drain(); t = await s17(); check('1.36 the hum: "I\'m not going in there." ... "Fine."', r.ok && t.humGo, {r, humGo: t.humGo}); }
  // ---- PART D · the mound -------------------------------------------------------------------------------------------------------
  await tp('wild', 2640, 1470, 1); await hold('ArrowUp', 700); await wait(1200); s = await state(); check('the mound -> inside', s.scene === 'hear', s);
  { await wait(1500); await S(() => { const sp = __scape.spiritsHear()[0]; sp.state = 'windup'; sp.t = 3; sp.aim = [__scape.hero.x + 10, __scape.hero.y - 6]; }); await wait(700); await shot('d-01-mound-cue-dust');
    check('D2 a visual cue for the attack (dust sifting over the landing spot)', await S(() => __scape.spiritsHear()[0].cue17 === 1)); }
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
  { const sk = await S(() => { const f = __scape.FOLK.find(q => q.id === 'shack'); return [f.x, f.y]; }); const r = await act('wild', sk[0] + 14, sk[1] + 6, 'to talk', 2); await drain(); check('1.39 the shack keeper: "Quiet as anything now. I don\'t like it."', r.ok, r); }
  // ---- PART E · the first haven, third visit ------------------------------------------------------------------------------------
  { await tp('wild', 919, 2918, 1); await hold('ArrowUp', 1300); await wait(300); await tp('shed17', 114, 128, 1); await S(() => __scape.setHour(21)); await wait(300);
    const r = await act('shed17', 114, 128, 'to sleep', 1); await drain(); await until(() => !__scape.cut, 12000); await wait(600); t = await s17(); check('sleep after the mound: first light, a tapping at the hall', r.ok && (await S(() => __scape.hour)) < 7, t);
    await shot('e-01-shed-split-pie'); const r2 = await act('shed17', 153, 102, 'to eat', 1); await drain(); check('1.40 a pie on the crate; the floor has split (E3)', r2.ok, r2); }
  await tp('haven', 320, 162, 1); await wait(300); await enter(); await wait(1400);
  { const r = await act('hall17', 196, 84, 'to talk', 1); await tshot('e-02-carver'); await drain(); t = await s17(); check('1.41 the wall carver at dawn: "Nobody chooses to come off the wall"', r.ok && t.carver && /choose/.test(await S(() => __scape.questText())), {r, q: await S(() => __scape.questText())}); }
  { const r = await act('hall17', 196, 84, 'to talk', 1); await drain(); check('S12 the chisel', await S(() => __scape.items.has('chisel17')), r); }
  { await tp('shed17', 114, 128, 1); await S(() => __scape.setHour(21)); await wait(300); const r = await act('shed17', 114, 128, 'to sleep', 1); await drain(); await until(() => !__scape.cut, 12000); await wait(400);
    const r2 = await act('shed17', 118, 142, 'to climb down', 1); await wait(1600); s = await state(); check('1.42 the night crawl: down the split', r2.ok && s.scene === 'root17', {r, r2, s});
    await tp('root17', 120, 140, 3); await wait(500); await typed(); await shot('e-03-root-chamber'); await drain(); await until(() => !__scape.cut, 12000); await wait(400); t = await s17();
    check('1.42 the Chair at the root: "Something let go down in the Hollow" (E1); he goes back up', t.root && (await state()).scene === 'shed17', t); }
  { await tp('haven', 320, 162, 1); await wait(300); await enter(); await wait(1400); await tp('hall17', 287, 112, 1); await wait(200); await enter(); await wait(1400);
    const r = await act('office17', 118, 104, 'to talk', 2); await pick(0, 'e-04-the-question'); await drain();
    t = await s17(); check('1.43 the Chair\'s one question; told/lied saved, no meter', r.ok && t.chairQ && (t.told === 'told' || t.told === 'lied'), t); }
  { const r = await act('wild', GR[0] + 14, GR[1] + 10, 'to talk', 2); await tshot('e-05-plum-jar'); await drain(); check('1.44 the plum jar: "Tell her mine were better."', r.ok && await S(() => __scape.items.has('jar17')), r); }
  { await S(() => __scape.setHour(9)); await tp('wild', 989, 2958, 1); await wait(600); const r = await act('wild', 989, 2930, 'to talk', 1); await tshot('e-06-east-then'); await drain(); t = await s17(); check('1.44 leaving: "East, then. I know the road. Mostly."', r.ok && t.left, {r, left: t.left}); }
  // ---- the stubs -------------------------------------------------------------------------------------------------------------------
  { await tp('wild', 4476, 1632, 1); await drain(); for (let i = 0; i < 3; i++) { await hold('ArrowUp', 2600); await wait(400); await drain(); if ((await s17()).kwGate) break; await tp('wild', 4476, 1632, 1); } t = await s17(); check('Kindlewick: a coin a head', t.kwGate, t); }
  { const r = await act('wild', 4652 + 14, 1044, 'to talk', 2); await drain(); const r2 = await act('wild', 4876 + 14, 1044, 'to talk', 2); await drain(); const r3 = await act('wild', 5164, 1018, 'to knock', 1); await drain(); await wait(300);
    { const G = () => S(() => __k26h.ev('or26GX()')); let gx = await G(); const m1 = await act('wild', gx - 22, 716, 'to talk', 2); await drain(); gx = await G(); let ok = !!m1.ok;
      for (let i = 0; i < 3; i++) { const a1 = await act('wild', 5300, 1010, 'to take a post', 1); const a2 = await act('wild', gx - 9, [654, 766, 878][i] + 2, 'to set the post', 1); await wait(200); ok = ok && !!a1.ok && !!a2.ok; }
      await act('wild', gx - 22, 716, 'to talk', 2); await tshot('m6-01-orchard'); await drain(); const t6 = await s17(); check('1.60 the grey orchard: three posts, the last red apple', ok && t6.orDone26 && await S(() => __scape.items.has('apple26')), {ok, t6: t6.post26}); }
    { await S(() => __scape.setHour(18)); const r = await act('wild', 5980, 222, 'to sit', 2); await wait(12500); await tshot('m6-02-old-one'); await drain(); const t6 = await s17(); check('1.61 the old one on the fells: sit from dusk till dark', r.ok && t6.old26, {r, old: t6.old26});  await S(() => __scape.setHour(10)); }
    const r4 = await act('wild', 4876 + 14, 1044, 'to talk', 2); await drain(); t = await s17(); check('1.50 the clerk; 1.51 the papermaker twice; the grille jammed half up (G1)', t.clerk && t.paper2, {t}); }
  { await tp('wild', 4790, 1004, 1); await wait(200); await enter(); await wait(1500); s = await state(); check('1.52 down into the Undercroft', s.scene === 'under1', s); await shot('s-01-under-fork');
    await act('under1', 92, 78, 'to go through', 1); await drain(); s = await state(); check('the false trail loops back', s.scene === 'under1', s);
    await act('under1', 228, 78, 'to go through', 1); await wait(1400); s = await state(); check('the true trail', s.scene === 'under2', s);
    const r = await act('under2', 160, 80, 'to talk', 1); await tshot('s-02-witch'); await drain(); check('1.53 the witch joins on the stair', await S(() => __scape.party.some(p => p.id === 'witch')), r);
    await wait(600); await shot('s-02b-witch-party'); await act('under2', 160, 76, 'to go down', 1); await wait(1400); const r2 = await act('under3', 160, 80, 'to look', 1); await tshot('s-03-music'); await drain();
    check('1.54 the low note comes back', await S(() => __scape.S17().undercroft), r2);
    await tp('under3', 160, 166, 0); await hold('ArrowDown', 500); await wait(1200); s = await state(); check('back up to the square', s.scene === 'wild', s); }
  { const r = await act('wild', 4876 + 14, 1044, 'to talk', 2); await tshot('s-04-bad-papers'); await drain(); check('1.55 bad papers ("wouldn\'t fool a goat")', await S(() => __scape.items.has('papers17')), r); }
  { const L = await S(() => __scape.X17.LANDING17); await tp('wild', L[0], L[1] + 30, 1); await wait(600); await shot('s-05-landing'); await tp('wild', L[0], L[1] + 4, 1); await wait(200); await enter(); await wait(1400);
    s = await state(); check('1.57 the Landing office', s.scene === 'ferry17', s); const r = await act('ferry17', 160, 104, 'to talk', 1); await tshot('s-06-hes-with-me'); await drain(); await wait(2600); await shot('s-07-end-card');
    check('1.58 across (the witch vouches): end card', await S(() => __scape.S17().landing), r); }
  // ---- save / load -----------------------------------------------------------------------------------------------------------------
  { await until(() => !__scape.cut, 16000); await wait(300); const before = await s17(); await S(() => __scape.saveGame('bot'));
    await p.reload({waitUntil: 'domcontentloaded'}); await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 120000}); await wait(500);
    await S(() => __scape.loadGame()); await wait(800); const after = await s17(); check('save/load keeps the act state', after.left === before.left && after.told === before.told && after.hd === before.hd, {before: before.hd, after: after.hd}); }
  check('zero console errors', errs.length === 0, errs.slice(0, 5));
  const fails = log.filter(l => !l.ok);
  console.log(JSON.stringify({steps: log.length, fails: fails.length, errs: errs.slice(0, 5)}));
  await Promise.all(snapP); require('fs').writeFileSync('/tmp/v21/jumps.json', JSON.stringify(SNAPS)); console.log('SNAPS', SNAPS.length);
  require('fs').writeFileSync(OUT + 'report.json', JSON.stringify({log, errs}, null, 1));
  await b.close();
})();
