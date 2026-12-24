// t9 · EP 9 "The Cut Root": from the Ranger hurt outside the mound (ep 8's hand-off) to the road east, with real key presses for
// every move, talk and act. Teleports only for travel (to the gate road, to the fig).
const {chromium} = require('playwright'); const fs = require('fs');
const OUT = process.env.OUT || '/mnt/project-files/scape/qa/m3-ep9/', PAGE = process.env.PAGE || 'file:///tmp/ep9/PAGE.html', JUMPS = process.env.JUMPS || '/tmp/ep9/jumps.json';
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}});
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(PAGE, {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  const E = s => p.evaluate(s => __k35.ev(s), s), wait = ms => p.waitForTimeout(ms);
  const log = []; const L = (...a) => { const s = a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' '); log.push(s); console.log(s); };
  const caps = []; const cap = async () => { const s = await E('(sayEl && sayEl.classList.contains("on") ? sayEl.textContent : "") + "|" + (talkEl.classList.contains("on") ? talkLine.textContent : "") + "|" + (cardText || "")').catch(() => ''); if (s !== '||' && caps[caps.length - 1] !== s) caps.push(s); };
  const busy = () => E('!!(convo || cut)');
  const shot = async n => { await p.screenshot({path: OUT + n + '.png'}); L('  shot', n); };
  const drain = async (...ats) => { for (let i = 0; i < 120 && await busy(); i++) { await cap(); const line = await E('(talkEl.classList.contains("on") ? talkLine.textContent : "") + (cardText || "")');
      for (const a of ats) if (!a.done && line.includes(a.t)) { await wait(700); await shot(a.n); a.done = 1; }
      if (await E('!!convo')) await p.keyboard.press('Enter'); await wait(380); } };
  const tp = async (sc, x, y, d = 0) => { await E(`__scape.setScene('${sc}', ${x}, ${y}, ${d}); 1`); await wait(700); };
  const KEYS = {l: 'ArrowLeft', r: 'ArrowRight', u: 'ArrowUp', d: 'ArrowDown'};
  const down = new Set(); const setKeys = async want => { for (const k of [...down]) if (!want.has(k)) { await p.keyboard.up(k); down.delete(k); } for (const k of want) if (!down.has(k)) { await p.keyboard.down(k); down.add(k); } };
  const steer = async (dx, dy, dead = 2) => { const w = new Set(); if (dx < -dead) w.add(KEYS.l); if (dx > dead) w.add(KEYS.r); if (dy < -dead) w.add(KEYS.u); if (dy > dead) w.add(KEYS.d); await setKeys(w); };
  const walkTo = async (x, y, tol = 4) => { for (let i = 0; i < 150; i++) { const [hx, hy] = await E('[hero.x, hero.y]'); if (Math.hypot(x - hx, y - hy) < tol) break; await steer(x - hx, y - hy); await wait(60); } await setKeys(new Set()); await wait(200); return E('[hero.x|0, hero.y|0]'); };
  const enter = async (...ats) => { await p.keyboard.press('Enter'); await wait(500); await drain(...ats); };
  const st = () => E('JSON.stringify({scene, x: hero.x|0, y: hero.y|0, hour: +hour.toFixed(2), e35: S17().e35, mended: S17().mended, hurt: S17().rangerHurt, limp: PK22.limp, root: S17().root, chairQ: S17().chairQ, left: S17().left, party: party.map(q => q.id), quest: questText()})');
  // ---- start state: ep 8's hand-off (Ranger joined snapshot + what k34's exit sets) -----------------------------------------------
  const J = JSON.parse(fs.readFileSync(JUMPS)); await p.evaluate(s => { localStorage.clear(); localStorage.setItem('scape.save.v013', s); }, J[9][2]);
  await E('menuGo("cont"); 1'); await wait(2500); await drain();
  await E('beat("h2done"); S17().rangerHurt = 1; items.add("lamp34"); const s = S17(); HURT23.was = true; s.hurt23 = 3; PK22.limp = true; PK22.limpRest = JSON.stringify(s.lastRest || null); hour = 15.5; 1');
  await tp('wild', 900, 3010, 3); L('start:', await st());
  // ---- the bench: wait for dusk ----------------------------------------------------------------------------------------------------
  L('walk bench', await walkTo(1004, 2902)); await shot('01-bench-afternoon'); await enter({t: 'shadows go long', n: '02-card-wait'}); L('after wait:', await st());
  // ---- the button woman at dusk -----------------------------------------------------------------------------------------------------
  L('walk stall', await walkTo(852, 2958)); await wait(300); await shot('03-dusk-button-woman');
  await enter({t: 'bleeding on my good tray', n: '04-bleeding-on-my-tray'}, {t: 'nobody keeps', n: '05-a-way-under'}); L('met:', await st());
  // ---- the fig, east wall --------------------------------------------------------------------------------------------------------
  await tp('wild', 1830, 2530, 0); L('walk fig', await walkTo(1818, 2500)); await shot('06-fig-dusk'); await enter({t: 'stars come out', n: '07-card-dark'}); L('dark:', await st());
  await shot('08-fig-night-her'); L('walk to her', await walkTo(1806, 2506)); await enter({t: 'sack pegged', n: '09-sack'}, {t: 'Then a light', n: '10-card-down'});
  await wait(1500); await drain({t: 'thick as horses', n: '11-under-the-tree'}, {t: 'curved needle', n: '12-mending'}, {t: 'cut clean through', n: '13-mended'}); L('mended:', await st());
  // ---- to look at the cut -----------------------------------------------------------------------------------------------------------
  await walkTo(120, 166); await walkTo(180, 166); L('walk cut', await walkTo(248, 152)); await shot('14-at-the-cut'); await enter({t: 'a shoot. Green', n: '15-the-shoot'}, {t: 'windmill', n: '16-windmill'}); L('looked:', await st());
  // ---- the lamp, and out -----------------------------------------------------------------------------------------------------------
  await walkTo(180, 166); await walkTo(110, 166); L('walk btn', await walkTo(72, 162)); await enter({t: 'flame in a ring', n: '17-maker-mark'}, {t: 'never be papers', n: '18-never-papers'}, {t: 'sacks between the arms', n: '19-card-sleep'}, {t: 'East, then', n: '20-morning-east'});
  await wait(800); L('END:', await st()); await shot('21-end');
  // walk a little with the Ranger: no limp
  await setKeys(new Set(['ArrowRight'])); await wait(800); await setKeys(new Set()); L('walked:', await E('[hero.x|0, hero.y|0, PK22.limp, party.map(q => [q.id, q.x|0, q.y|0])]'));
  const ok = await E('!!(S17().e35.done && S17().mended === 1 && !S17().rangerHurt && !PK22.limp && S17().root && S17().chairQ && S17().left && scene === "wild" && party.some(q => q.id === "ranger") && questText() === "The road east.")');
  const bad = caps.filter(c => /\broots?\b|chakra|hearing|smell|taste|touch|sight/i.test(c)); L('forbidden words in captions:', bad);
  L('errors', errs.slice(0, 8)); L(ok && !errs.length && !bad.length ? 'PASS' : 'FAIL');
  fs.writeFileSync(OUT + 't9-run.txt', log.join('\n') + '\n\ncaptions:\n' + caps.join('\n')); await b.close(); process.exit(ok && !errs.length ? 0 : 1); })();
