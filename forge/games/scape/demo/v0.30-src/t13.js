// Ep 13 "The Wax Carts" run: real key presses for every talk/act; travel by short teleports + key walks. node t13.js [PAGE] [jumps.json]
const {chromium} = require('playwright'); const fs = require('fs');
const OUT = '/mnt/project-files/scape/qa/weld-v0.30/t13/', PAGE = process.argv[2] || '/tmp/v21/PAGE.html', JUMPS = process.argv[3] || '/tmp/v21/jumps.json';
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}, deviceScaleFactor: 2});
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + PAGE, {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  const E = s => p.evaluate(s => __k40.ev(s), s), wait = ms => p.waitForTimeout(ms);
  const hold = async (k, ms) => { await p.keyboard.down(k); await wait(ms); await p.keyboard.up(k); };
  const log = []; const L = (...a) => { const s = a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' '); log.push(s); console.log(s); };
  const caps = []; const cap = async () => { const s = await E('(sayEl && sayEl.classList.contains("on") ? sayEl.textContent : "") + "|" + (talkEl.classList.contains("on") ? talkLine.textContent : "") + (cardText ? " [card] " + cardText : "")').catch(() => ''); if (s !== '|' && caps[caps.length - 1] !== s) caps.push(s); };
  let sn = 0; const shot = async n => { await p.screenshot({path: OUT + String(++sn).padStart(2, '0') + '-' + n + '.png'}); };
  const busy = () => E('!!(convo || cut || (ch17El && ch17El.classList.contains("on")))');
  const drain = async (mid) => { for (let i = 0; i < 140 && await busy(); i++) { await cap(); if (mid && i === mid.at) await shot(mid.n); if (await E('!!convo')) await p.keyboard.press('Enter'); await wait(await E('!!convo') ? 380 : 500); } await cap(); };
  const act = async (mid) => { await p.keyboard.press('Enter'); await wait(500); await drain(mid); };
  const at = async (x, y, d = 1) => { await E(`hero.x = ${x}; hero.y = ${y}; hero.dir = ${d}; 1`); await wait(300); };
  const near = () => E('(() => { const q = interactNear(); return q ? (typeof q.label === "function" ? q.label() : q.label) : null; })()').catch(() => null);
  const st = () => E('JSON.stringify({sc: scene, x: hero.x|0, y: hero.y|0, h: +hour.toFixed(2), e: E40(), q: questText(), party: party.map(q => q.id)})');
  const doAt = async (x, y, d, want, mid) => { await at(x, y, d); const n = await near(); L('  near:', n); if (want && n !== want) L('  !! expected', want); await act(mid); L('   ->', await st()); };
  const J = JSON.parse(fs.readFileSync(JUMPS));
  await E(`localStorage.setItem(SAVE_KEY, ${JSON.stringify(J[13][2])}); menuGo('cont'); 1`); await wait(3500); await drain();
  await E(`S17().e36 = {done: 1}; S17().e37 = {done: 1}; S17().e38 = {done: 1}; hour = 10; __scape.setScene('wild', 4600, 1655, 2); 1`); await wait(1200); await drain();
  L('start:', await st());
  // the south gate: walk up to it (real keys); the captain turns them back
  await hold('ArrowLeft', 1300); await hold('ArrowUp', 500); await wait(400); await drain({at: 2, n: 'south-gate'}); L('turned:', await st());
  await hold('ArrowUp', 1500); L('  pushing at the boom:', await E('[hero.x|0, hero.y|0, inCity(hero.x, hero.y)]')); await shot('south-boom');
  // round the east wall: the cart gate and the waiting cart
  await E(`__scape.setScene('wild', 5470, 770, 2); 1`); await wait(1000); await hold('ArrowLeft', 900); await wait(300); await shot('cart-gate-day');
  L('  walk at the cart gate:', await (async () => { await at(5300, 742, 2); await hold('ArrowLeft', 1200); return E('[hero.x|0, hero.y|0]'); })());
  await doAt(KW(0), KW(1), 1, 'to look');
  function KW(i) { return [5352, 760][i]; }
  await doAt(5352, 760, 1, 'to climb under', {at: 3, n: 'ride-card'}); await wait(600); await drain();
  L('in:', await st()); await shot('render-row-smoke');
  await doAt(5058, 1110, 1, 'to talk');                     // the crew boss
  await hold('ArrowUp', 900); await wait(400); await shot('yard-day');
  await doAt(5170 + 18, 850, 1, 'to talk');                 // the weigher
  await doAt(5076, 790, 1, 'to talk');                      // the wick sisters
  await doAt(5012, 778, 1, 'to talk');                      // the dipper
  await doAt(4944, 696, 1, 'to talk');                      // the lampwright, before the sign
  await doAt(4978, 688, 1, 'to look', {at: 1, n: 'sign'});  // the sign: the same star
  await at(4944, 700, 1); await shot('lampwright-shop');
  await doAt(4944, 696, 1, 'to talk', {at: 8, n: 'lampwright'}); await wait(500); await drain({at: 6, n: 'dusk'});
  L('end:', await st()); L('items:', await E('[...items].filter(k => /40/.test(k))'));
  await at(4480, 760, 1); await wait(1200); await shot('square-dusk');
  await E('hour = 21.5; 1'); await wait(1500); await shot('square-night');
  await at(4250, 720, 3); await wait(1200); await shot('low-lanes-night');
  await at(4700, 420, 1); await wait(1200); await shot('hanging-field-night');
  await at(5080, 1000, 1); await wait(1000); await shot('render-row-night');
  await E('hour = 11; 1'); await at(4480, 760, 1); await wait(1500); await shot('square-day');
  await at(4250, 720, 3); await wait(1000); await shot('low-lanes-day');
  await at(4700, 420, 1); await wait(1000); await shot('hanging-field-day');
  await at(4880, 730, 1); await wait(1000); await shot('chandlers-lane-day');
  L('errors', errs.slice(0, 8));
  fs.writeFileSync(OUT + 'ep13-run.txt', log.join('\n') + '\n\ncaptions:\n' + caps.join('\n')); await b.close(); })();
