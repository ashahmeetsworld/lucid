// Ep 12 "The Lighthouse" run: real key presses for every talk/act; travel by short teleports only. node t12.js [PAGE]
const {chromium} = require('playwright'); const fs = require('fs');
const OUT = '/mnt/project-files/scape/qa/m4-ep12/', PAGE = process.argv[2] || '/tmp/ep12/PAGE.html', JUMPS = process.argv[3] || '/tmp/ep12/jumps.json';
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}});
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + PAGE, {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  const E = s => p.evaluate(s => __k38.ev(s), s), wait = ms => p.waitForTimeout(ms);
  const hold = async (k, ms) => { await p.keyboard.down(k); await wait(ms); await p.keyboard.up(k); };
  const log = []; const L = (...a) => { const s = a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' '); log.push(s); console.log(s); };
  const caps = []; const cap = async () => { const s = await E('(sayEl && sayEl.classList.contains("on") ? sayEl.textContent : "") + "|" + (talkEl.classList.contains("on") ? talkLine.textContent : "") + (cardText ? " [card] " + cardText : "")').catch(() => ''); if (s !== '|' && caps[caps.length - 1] !== s) caps.push(s); };
  let sn = 0; const shot = async n => { await p.screenshot({path: OUT + String(++sn).padStart(2, '0') + '-' + n + '.png'}); };
  const busy = () => E('!!(convo || cut || (ch17El && ch17El.classList.contains("on")))');
  const drain = async (mid) => { for (let i = 0; i < 120 && await busy(); i++) { await cap(); if (mid && i === mid.at) await shot(mid.n); if (await E('!!convo')) await p.keyboard.press('Enter'); await wait(await E('!!convo') ? 380 : 500); } await cap(); };
  const act = async (mid) => { await p.keyboard.press('Enter'); await wait(500); await drain(mid); };
  const at = async (x, y, d = 1) => { await E(`hero.x = ${x}; hero.y = ${y}; hero.dir = ${d}; 1`); await wait(300); };
  const near = () => E('(() => { const q = interactNear(); return q ? (typeof q.label === "function" ? q.label() : q.label) : null; })()').catch(() => null);
  const st = () => E('JSON.stringify({sc: scene, x: hero.x|0, y: hero.y|0, h: +hour.toFixed(2), e: E38(), lh: !!R24().lh24, q: questText(), party: party.map(q => q.id)})');
  const doAt = async (x, y, d, want, mid) => { await at(x, y, d); const n = await near(); L('  near:', n); if (want && n !== want) L('  !! expected', want); await act(mid); L('   ->', await st()); };
  const J = JSON.parse(fs.readFileSync(JUMPS));
  await E(`localStorage.setItem(SAVE_KEY, ${JSON.stringify(J[13][2])}); menuGo('cont'); 1`); await wait(3500); await drain();
  // hand-off in: ep 10 and ep 11 done
  await E(`S17().e36 = {done: 1, in: 1, song: 1, dog: 1, name: 1, saw: 1, gone: 1}; S17().e37 = {done: 1}; hour = 15; __scape.setScene('wild', 4740, 2200, 0); 1`); await wait(1200); await drain();
  L('start:', await st()); L('gates:', await E('[on38(), keeper24.when(), done38(), [2124,2128,2132,2136].map(y => wlBlock(4704, y)), [2128,2132,2136].map(y=>wlBlock(4686,y))]'));
  await hold('ArrowUp', 600); await wait(300); await shot('arrive-day');
  // the keeper
  await doAt(4740, 2150, 0, 'to talk', {at: 4, n: 'meet'}); await drain();
  L('met:', await st()); await shot('dusk-foot');
  const LOOP = async (tag, fillMid) => {
    await doAt(4672, 2146, 0, 'to fill the can');
    await doAt(4704, 2136, 0, 'to climb', {at: 4, n: tag + '-climb'}); await drain();
    L('  up top:', await st());
    await doAt(160, 128, 0, null, fillMid); await drain(); await wait(400); await drain();
    L('  after lamp:', await st());
  };
  // night 1: light it (he comes up), then two more fills
  await LOOP('n1a', {at: 3, n: 'n1-light'}); await shot('n1-room-low');
  await doAt(138, 148, 0, 'to go down'); await drain(); L('down:', await st()); await wait(1200); await shot('n1-eyes-low');
  await LOOP('n1b'); await doAt(138, 148, 0, 'to go down'); await drain();
  await at(4740, 2240, 0); await wait(1500); await shot('n1-beam-eyes');
  await LOOP('n1c', {at: 2, n: 'n1-dawn-card'}); await wait(600); await drain(); L('dawn1:', await st()); await shot('n1-dawn-room');
  await doAt(138, 148, 0, 'to go down'); await drain(); await wait(800); await drain({at: 3, n: 'day-talk'}); await wait(500); await drain(); L('day:', await st());
  await doAt(4686, 2136, 0, 'to read the logbook');
  // night 2: alone
  await LOOP('n2a', {at: 2, n: 'n2-light'}); await doAt(138, 148, 0, 'to go down'); await drain(); await wait(1200); await shot('n2-foot');
  await LOOP('n2b', {at: 3, n: 'n2-dawn-card'}); await wait(600); await drain(); L('dawn2:', await st()); await wait(600); await shot('n2-kindlewick');
  await doAt(160, 128, 0, 'to look at the lamp');
  await doAt(138, 148, 0, 'to go down'); await drain(); await wait(800); await drain({at: 5, n: 'measure'}); await wait(500); await drain();
  L('end:', await st()); L('items:', await E('[...items]')); await shot('end');
  await doAt(4686, 2136, 0, 'to read the logbook');
  await doAt(4740, 2150, 0, 'to talk');
  await E('hour = 22; 1'); await wait(1500); await shot('after-night-lit');
  L('errors', errs.slice(0, 8));
  fs.writeFileSync(OUT + 'ep12-run.txt', log.join('\n') + '\n\ncaptions:\n' + caps.join('\n')); await b.close(); })();
