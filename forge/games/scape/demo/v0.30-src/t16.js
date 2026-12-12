// Ep 16 "The Old One" run: real key presses (walk up, Enter to sit); one teleport to the fells. node t16.js [PAGE] [jumps.json]
const {chromium} = require('playwright'); const fs = require('fs');
const OUT = '/mnt/project-files/scape/qa/weld-v0.30/t16/', PAGE = process.argv[2] || '/tmp/v21/PAGE.html', JUMPS = process.argv[3] || '/tmp/v21/jumps.json';
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}, deviceScaleFactor: 2});
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + PAGE, {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  const E = s => p.evaluate(s => __k43.ev(s), s), wait = ms => p.waitForTimeout(ms);
  const hold = async (k, ms) => { await p.keyboard.down(k); await wait(ms); await p.keyboard.up(k); };
  const log = []; const L = (...a) => { const s = a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' '); log.push(s); console.log(s); };
  const shot = async n => { await p.screenshot({path: OUT + n + '.png'}); L('shot', n); };
  const words = () => E('(sayEl && sayEl.classList.contains("on") ? sayEl.textContent : "") + (talkEl.classList.contains("on") ? talkLine.textContent : "") + (cardText || "")');
  const busy = () => E('!!(convo || cut)');
  const drain = async () => { for (let i = 0; i < 60 && await busy(); i++) { if (await E('!!convo')) await p.keyboard.press('Enter'); await wait(400); } };
  const near = () => E('(() => { const q = interactNear(); return q ? (typeof q.label === "function" ? q.label() : q.label) : null; })()').catch(() => null);
  const st = () => E('JSON.stringify({sc: scene, x: hero.x|0, y: hero.y|0, h: +hour.toFixed(2), e43: S17().e43, old26: !!S17().old26, q: questText(), party: party.map(q => q.id), sit: SIT43.on})');
  const upTo = async want => { for (let i = 0; i < 30 && (await near()) !== want; i++) await hold('ArrowUp', 120); await wait(200); };
  const J = JSON.parse(fs.readFileSync(JUMPS));
  await E(`localStorage.setItem(SAVE_KEY, ${JSON.stringify(J[15][2])}); menuGo('cont'); 1`); await wait(4500); await drain();
  // hand-off in: ep 15 (e42) done; afternoon, at the foot of the fells below it
  await E(`S17().e42 = {done: 1}; hour = 15.5; __scape.setScene('wild', OLD26.x - 6, OLD26.y + 120, 1); 1`); await wait(1500); await drain();
  L('start:', await st()); L('gates:', await E('[on43(), done43(), wlBlock(OLD26.x, OLD26.y + 10), wlBlock(OLD26.x - 6, OLD26.y + 56), wlBlock(OLD26.x, OLD26.y - 60)]'));
  await upTo('to look'); L('day near:', await near(), await st());
  await p.keyboard.press('Enter'); await wait(500); L('day look:', await words()); await drain();
  await shot('00-afternoon-halfthere');
  // north of it: is he hidden? (walk round the east end, real keys)
  await E(`hero.x = OLD26.x + 175; hero.y = OLD26.y + 20; 1`); await hold('ArrowUp', 900); await hold('ArrowLeft', 1400); await wait(300);
  L('north side:', await st()); await shot('00b-north-side');
  await E(`hero.x = OLD26.x - 6; hero.y = OLD26.y + 100; hour = 17.2; 1`); await wait(800);
  await upTo('to sit'); L('dusk near:', await near(), await st());
  await shot('01-dusk-arrive');
  await p.keyboard.press('Enter'); await wait(400);
  const said = []; const t0 = Date.now(); const marks = {14: '02-under', 24: '03-eye-shore', 33: '04-hands', 38.5: '05-grass', 46.5: '06-head-down-town'}; const done = new Set();
  while (await E('SIT43.on')) { const w = await words(); if (w) said.push(w); const T = await E('SIT43.t');
    for (const k of Object.keys(marks)) if (T >= +k && !done.has(k)) { done.add(k); await shot(marks[k]); L('  t', T.toFixed(1), 'h', await E('hour.toFixed(2)')); }
    await wait(250); if (Date.now() - t0 > 90000) break; }
  L('words during the sit:', said.length, said.slice(0, 3));
  await wait(800); L('end:', await st()); await shot('07-after');
  L('near after:', await near()); await hold('ArrowDown', 1200); await wait(300); L('free to walk:', await st());
  await upTo('to look'); L('near again:', await near()); await p.keyboard.press('Enter'); await wait(500); L('look after:', await words()); await drain();
  L('errors', errs.slice(0, 8));
  fs.writeFileSync(OUT + 'ep16-run.txt', log.join('\n') + '\n'); await b.close(); })();
