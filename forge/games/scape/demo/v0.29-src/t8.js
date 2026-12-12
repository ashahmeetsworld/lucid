// t8 · EP 8 "The Humming Dark": from the Ranger joining (jumps[9]) to the lamp and out, with real key presses for every move,
// talk, dodge and punch. Teleports only for travel between rooms (and onto the mound's doorstep).
const {chromium} = require('playwright'); const fs = require('fs');
const OUT = process.env.OUT || '/mnt/project-files/scape/qa/m3-ep8/', PAGE = process.env.PAGE || 'file:///tmp/ep8/PAGE.html';
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}});
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(PAGE, {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  const E = s => p.evaluate(s => __k34.ev(s), s), wait = ms => p.waitForTimeout(ms);
  const hold = async (k, ms) => { await p.keyboard.down(k); await wait(ms); await p.keyboard.up(k); };
  const log = []; const L = (...a) => { const s = a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' '); log.push(s); console.log(s); };
  const caps = []; const cap = async () => { const s = await E('(sayEl && sayEl.classList.contains("on") ? sayEl.textContent : "") + "|" + (talkEl.classList.contains("on") ? talkLine.textContent : "")').catch(() => ''); if (s !== '|' && caps[caps.length - 1] !== s) caps.push(s); };
  const busy = () => E('!!(convo || cut)');
  const drain = async (...ats) => { for (let i = 0; i < 80 && await busy(); i++) { await cap(); const line = ats.length ? await E('talkEl.classList.contains("on") ? talkLine.textContent : ""') : '';
      for (const a of ats) if (!a.done && line.includes(a.t)) { await wait(250); await shot(a.n); a.done = 1; }
      if (await E('!!convo')) await p.keyboard.press('Enter'); await wait(380); } };
  const shot = async n => { await p.screenshot({path: OUT + n + '.png'}); L('  shot', n); };
  const tp = async (sc, x, y, d = 0) => { await E(`__scape.setScene('${sc}', ${x}, ${y}, ${d}); 1`); await wait(700); };
  const act = async () => { await p.keyboard.press('Enter'); await wait(500); await drain(); };
  const q = () => E('questText()');
  const KEYS = {l: 'ArrowLeft', r: 'ArrowRight', u: 'ArrowUp', d: 'ArrowDown'};
  const down = new Set(); const setKeys = async want => { for (const k of [...down]) if (!want.has(k)) { await p.keyboard.up(k); down.delete(k); } for (const k of want) if (!down.has(k)) { await p.keyboard.down(k); down.add(k); } };
  const steer = async (dx, dy, dead = 3) => { const w = new Set(); if (dx < -dead) w.add(KEYS.l); if (dx > dead) w.add(KEYS.r); if (dy < -dead) w.add(KEYS.u); if (dy > dead) w.add(KEYS.d); await setKeys(w); };
  // ---- load the snapshot: the Ranger has just joined outside the gate --------------------------------------------------------------
  const J = JSON.parse(fs.readFileSync('/tmp/ep8/jumps.json')); const snap = J[9][2];
  await p.evaluate(s => { localStorage.clear(); localStorage.setItem('scape.save.v013', s); }, snap);
  await E('menuGo("cont"); 1'); await wait(2500); await drain();
  L('loaded:', await E('[scene, hero.x|0, hero.y|0, story.ranger, party.map(q => q.id), story.h2done, questText()]'));
  // ---- to the mound: the quest points there straight away; walk the last stretch and in through the door ------------------------
  await tp('wild', 2640, 1530, 0); L('at the mound:', await E('[questText(), S17().humGo, !!SCENES.wild.doors.find(d => d.to === "hear").gate()]'));
  for (let i = 0; i < 40 && await E('scene') === 'wild'; i++) { const [x] = await E('[hero.x, hero.y]'); await steer(2640 - x, -20); await wait(120); if (await busy()) { await setKeys(new Set()); await drain(); } }
  await setKeys(new Set()); await wait(900);
  L('inside:', await E('[scene, hero.x|0, hero.y|0, story.slipSeen30, questText()]'));
  // ---- the fight loop: listen (read the hums' state), step off a hunting line with a dodge, hit what's spent, keep still for the scared
  const FIGHT = async (label, until, maxS = 90, onTick) => { const t0 = Date.now(); let n = 0, dodges = 0, hits = 0, hurt0 = await E('stats.hurt');
    while (Date.now() - t0 < maxS * 1000 && !(await E(until))) {
      if (await busy()) { await setKeys(new Set()); await cap(); if (await E('!!convo')) await p.keyboard.press('Enter'); await wait(300); continue; }
      const st = await E('JSON.stringify({h: [hero.x, hero.y, hero.dir, !!hero.punch], c: R34.list.filter(c => !c.gone).map(c => [c.kind, c.st, +c.t.toFixed(2), c.x | 0, c.y | 0, c.hp])})').then(JSON.parse);
      if (onTick) await onTick(st);
      const hunters = st.c.filter(c => c[0] !== 'shy'), threat = hunters.find(c => (c[1] === 'charge' && c[2] < .28) || c[1] === 'lunge');
      if (threat) { const lx = st.h[0] - threat[3], ly = st.h[1] - threat[4], n = Math.hypot(lx, ly) || 1, px = -ly / n, py = lx / n;   // step off the line: sideways
        await steer(px * 10, py * 10, 4); await wait(threat[1] === 'lunge' ? 120 : 330); await setKeys(new Set()); if (threat[1] === 'lunge') { await p.keyboard.press('Shift'); } dodges++; continue; }
      const spent = hunters.find(c => c[1] === 'spent' && c[2] > .15);
      if (spent) { const dx = spent[3] - st.h[0], dy = (spent[4] - 4) - st.h[1], d = Math.hypot(dx, dy);
        if (d > 11) { await steer(dx, dy, 2); await wait(70); continue; }
        await setKeys(new Set()); await hold(Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'ArrowLeft' : 'ArrowRight') : (dy < 0 ? 'ArrowUp' : 'ArrowDown'), 30); await p.keyboard.press('Space'); hits++; await wait(260); continue; }
      await setKeys(new Set()); await wait(90); n++; }
    await setKeys(new Set()); L(label, {secs: ((Date.now() - t0) / 1000).toFixed(1), dodges, swings: hits, hurt: (await E('stats.hurt')) - hurt0, hearts: await E('hearts')}); };
  // first room: the Ranger's lesson
  await wait(800); await drain(); L('r1 intro done; quest:', await q(), await E('R34.list.map(c => c.kind + ":" + c.st)'));
  for (let i = 0; i < 30 && !(await E('!!R34.said.shy')); i++) await wait(200); await wait(300); await shot('01-darkness-scared-hum'); await drain();
  // a scared one: walk at it first (it panics, louder), then keep still until it goes
  L('  before walk:', await E('[hero.x|0, hero.y|0, !!convo, !!cut, R34.list.map(c => [c.x|0, c.y|0])]')); await hold('ArrowLeft', 700); L('  after walk:', await E('[hero.x|0, hero.y|0, R34.list.map(c => c.panic.toFixed(2))]')); await shot('02-scared-hum-panics'); L('  shy panic:', await E('R34.list.map(c => c.panic.toFixed(2))'));
  for (let i = 0; i < 40 && await E('R34.list.some(c => !c.gone && c.kind === "shy")'); i++) await wait(250);
  L('  shy gone by keeping still:', await E('[R34.list.every(c => c.gone || c.kind !== "shy"), R34.ph]'));
  await drain(); await wait(600); await drain();
  let huntShot = false;
  await FIGHT('r1 hunter:', 'story.d2room1 || (R34.ph >= 6)', 90, async st => { const h = st.c.find(c => c[0] === 'hunt' && c[1] === 'charge' && c[2] < 1.1 && c[2] > .5); if (h && !huntShot) { huntShot = true; await shot('03-hunting-hum-tightens'); } });
  await drain(); L('room 1 clear:', await E('[story.d2room1, questText()]'));
  // ---- the deeper rooms (teleports between rooms only) -------------------------------------------------------------------------
  await tp('hear', 234, 66, 1); await hold('ArrowUp', 700); await wait(1200); await drain(); L('down:', await E('[scene, hero.x|0, hero.y|0]'));
  await tp('hear2', 33 * 8 - 10, 54 * 8 + 6, 2); await act(); L('drip found:', await E('story.h2roots'));
  await tp('hear2', 46 * 8, 54 * 8, 2); for (let i = 0; i < 30 && !(await E('!!H2.fight')); i++) await hold('ArrowRight', 120); await drain();
  await wait(1500); await shot('04-fight-a'); L('  party:', await E('party.map(q => [q.id, q.x|0, q.y|0])'), 'hero', await E('[hero.x|0, hero.y|0]')); await FIGHT('fight a:', 'story.h2a'); await wait(1300); await drain();
  await tp('hear2', 79 * 8, 7 * 8 + 14, 0); await act(); L('key:', await E('items.has("h2key")'));
  await tp('hear2', 20 * 8, 46 * 8 + 10, 0); await act(); L('door:', await E('story.h2door'));
  await tp('hear2', 20 * 8, 36 * 8, 0); for (let i = 0; i < 30 && !(await E('!!H2.fight')); i++) await hold('ArrowUp', 120); await drain();
  await FIGHT('fight b:', 'story.h2b'); await wait(1300); await drain();
  // ---- the bottom ----------------------------------------------------------------------------------------------------------------
  await tp('hear2', 36 * 8, 14 * 8, 3); for (let i = 0; i < 40 && !(await E('R34.big >= 1')); i++) { const [x, y] = await E('[hero.x, hero.y]'); await steer(340 - x, 112 - y, 2); await wait(100); } await setKeys(new Set());
  await drain(); L('the big one:', await E('[R34.big, hearts]'));
  let refillShot = false, slipOn = false, hurtShot = false;
  await FIGHT('the big one:', 'R34.big >= 5', 120, async st => {
    if (!refillShot && await E('!!story.slip30 && SLIP30.fillT > 0')) { refillShot = true; await shot('05-slip-refills'); L('  slip refilled at hearts', await E('hearts'), 'meter', await E('slip.meter.toFixed(2)')); }
    if (refillShot && !slipOn && await E('SLIP30.fillT <= 0 && slip.meter > .5')) { slipOn = true; await p.keyboard.press('q'); await wait(500); await shot('06-dream-sight'); L('  slip on:', await E('[slip.on, slip.k.toFixed(2)]')); } });
  for (let i = 0; i < 20 && await E('!!cut'); i++) await wait(200); await wait(600); await shot('07-ranger-in-front'); await drain();
  await FIGHT('finish it:', 'R34.big >= 6', 30);
  await drain({t: 'You right?', n: '08-ranger-hurt'}); L('after:', await E('[R34.big, E34().bottom, questText()]'));
  if (await E('slip.on')) await p.keyboard.press('q');
  await wait(4000); const [lx, ly] = await E('LAMP34'); for (let i = 0; i < 60; i++) { const [x, y] = await E('[hero.x, hero.y]'); if (Math.hypot(lx - x, ly + 6 - y) < 6) break; await steer(lx - x, ly + 6 - y, 2); await wait(80); }
  await setKeys(new Set()); await shot('09-the-lamp'); L('at the lamp:', await E('[hero.x|0, hero.y|0, questText()]'));
  await p.keyboard.press('Enter'); await wait(500); await drain({t: 'trimmed short', n: '10-lamp-cold'}, {t: 'papers', n: '11-outside-papers'});
  await wait(500);
  L('END:', await E('JSON.stringify({scene, x: hero.x|0, y: hero.y|0, h2done: !!story.h2done, rangerHurt: S17().rangerHurt, lamp: items.has("lamp34"), limp: PK22.limp, quest: questText()})'));
  const ok = await E('!!story.h2done && S17().rangerHurt === 1 && items.has("lamp34")');
  L('errors', errs.slice(0, 8)); L(ok && !errs.length ? 'PASS' : 'FAIL');
  fs.writeFileSync(OUT + 't8-run.txt', log.join('\n') + '\n\ncaptions:\n' + caps.join('\n')); await b.close(); process.exit(ok && !errs.length ? 0 : 1); })();
