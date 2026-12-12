// Ep 11 "Outlander Law" run: real key presses for every talk/act/punch; travel by short teleports + key walks. node t11.js [PAGE] [leave|keep]
const {chromium} = require('playwright'); const fs = require('fs');
const OUT = '/mnt/project-files/scape/qa/m4-ep11/', PAGE = process.argv[2] || '/tmp/ep11/PAGE.html', PICK = process.argv[3] || 'leave';
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}});
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + PAGE, {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  const E = s => p.evaluate(s => __k37.ev(s), s), wait = ms => p.waitForTimeout(ms);
  const hold = async (k, ms) => { await p.keyboard.down(k); await wait(ms); await p.keyboard.up(k); };
  const log = []; const L = (...a) => { const s = a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' '); log.push(s); console.log(s); };
  const caps = []; const cap = async () => { const s = await E('(sayEl && sayEl.classList.contains("on") ? sayEl.textContent : "") + "|" + (talkEl.classList.contains("on") ? talkLine.textContent : "") + (cardText ? " [card] " + cardText : "") + (CH17 ? " [choice] " + CH17.opts.map(o => o.t).join(" / ") : "")').catch(() => ''); if (s !== '|' && caps[caps.length - 1] !== s) caps.push(s); };
  let sn = 0; const shot = async n => { await p.screenshot({path: OUT + String(++sn).padStart(2, '0') + '-' + n + '.png'}); };
  const busy = () => E('!!(convo || cut || CH17 || R37.deal)');
  const drain = async (mid, choice) => { for (let i = 0; i < 120 && await busy(); i++) { await cap(); if (mid && i === mid.at) await shot(mid.n);
      if (await E('!!CH17')) { if (mid && mid.choiceShot) await shot('choice'); if (choice === 'keep') await p.keyboard.press('ArrowDown'); await wait(200); await p.keyboard.press('Enter'); await wait(400); continue; }
      if (await E('!!convo')) await p.keyboard.press('Enter'); await wait(await E('!!convo') ? 380 : 500); } await cap(); };
  const act = async (mid, choice) => { await p.keyboard.press('Enter'); await wait(500); await drain(mid, choice); };
  const at = async (x, y) => { await E(`hero.x = ${x}; hero.y = ${y}; 1`); await wait(250); };
  const near = () => E('(() => { const q = interactNear(); return q ? (typeof q.label === "function" ? q.label() : q.label) : null; })()').catch(() => null);
  const st = () => E('JSON.stringify({sc: scene, x: hero.x|0, y: hero.y|0, h: +hour.toFixed(2), e: E37(), debt: S17().debt24, oil: S17().oil24, fr: !!S17().fridge24, q: questText(), party: party.map(q => q.id), hearts})');
  const J = JSON.parse(fs.readFileSync('/tmp/ep11/jumps.json'));
  await E(`localStorage.setItem(SAVE_KEY, ${JSON.stringify(J[13][2])}); menuGo('cont'); 1`); await wait(3500); await drain();
  // ep 10's hand-off (its own test t10.js plays it): the water's down, and they've seen the dark lighthouse off the overpass
  L('gated before ep 10 done:', await E('[on37(), fr24On(), questText()]'));
  await E(`S17().e36 = {in: 1, song: 1, dog: 1, name: 1, done: 1, saw: 1, gone: 1}; hour = 20.5; __scape.setScene('wild', 4062, 2560, 0); 1`); await wait(1200); await drain();
  L('start:', await st()); await shot('track-north');
  // walk down the track into camp (real keys): the bottle tops rattle, the crew look up
  await hold('ArrowDown', 3000); await wait(300); await drain({at: 1, n: 'arrive'}); L('arrived:', await st());
  // crew idle talk, before the law
  await at(4096, 2800); await hold('ArrowUp', 120); L('  near:', await near()); await act({at: 0, n: 'hubcap'});
  await at(4000, 2786); await hold('ArrowUp', 120); L('  near:', await near()); await act();
  // the law on the pillar post
  await at(4090, 2714); await hold('ArrowUp', 120); L('  near:', await near()); await act({at: 2, n: 'law'}); L('rules:', await st());
  await shot('law-close');
  // the fire: the offer
  await at(4030, 2764); await hold('ArrowUp', 100); L('  near:', await near()); await act({at: 8, n: 'offer', choiceShot: 1}, PICK); L('offer/deal:', await st());
  await shot('after-deal');
  // the stash: the fridge wakes (approach with real keys), then punches (Space/K) when its door is open
  await at(4128, 2790); await hold('ArrowUp', 900); await wait(300); await drain({at: 0, n: 'fridge-seen'}); L('fridge seen:', await st());
  let t0 = Date.now(), shots = 0;
  while (Date.now() - t0 < 40000 && !(await E('!!S17().fridge24'))) { const s = JSON.parse(await E('JSON.stringify({x: hero.x, y: hero.y, st: FR24.st, fx: FR24.x, fy: FR24.y})'));
    if (Math.hypot(s.x - s.fx, s.y - s.fy) > 30) { await at(s.fx, s.fy + 22); await hold('ArrowUp', 60); }
    if (s.st === 'creak' && shots < 1) { await shot('fridge-creak'); shots++; }
    if (s.st === 'open' && shots < 2) { await shot('fridge-open'); shots++; }
    await p.keyboard.press('KeyK'); await wait(260); if (await E('!!convo')) await drain(); }
  await drain(); L('fridge:', await st()); await shot('fridge-done');
  await at(4072, 2734); await hold('ArrowUp', 100); L('  near boss:', await near()); await act(); // boss on the fridge
  // the drum
  await at(4152, 2712); await hold('ArrowUp', 150); L('  near:', await near()); await act({at: 1, n: 'drum'}); L('drum:', await st());
  await at(4000, 2786); await hold('ArrowUp', 120); await act();     // the hook after
  // sleep outside their fire
  await at(3968, 2812); await hold('ArrowUp', 150); L('  near:', await near()); await act({at: 3, n: 'sleep-card'}); L('end:', await st());
  await shot('morning');
  await at(4030, 2800); await wait(600); await shot('camp-morning');
  L('marks:', await E('window.__marks24 && __marks24.textContent'), 'items:', await E('[...items]'));
  L('errors', errs.slice(0, 8));
  fs.writeFileSync(OUT + 'ep11-run-' + PICK + '.txt', log.join('\n') + '\n\ncaptions:\n' + caps.join('\n')); await b.close(); })();
