// Ep 21 "Across Anyway" run: real key presses for every walk/talk/act aboard; one set-up teleport (ep 20's hand-off on the ferry deck).
// node t21.js [PAGE] [jumps.json] [false|cargo]
const {chromium} = require('playwright'); const fs = require('fs');
const PAGE = process.argv[2] || '/tmp/v21/PAGE.html', JUMPS = process.argv[3] || '/tmp/v21/jumps.json', BR = process.argv[4] || 'cargo';
const OUT = '/mnt/project-files/scape/qa/weld-v0.31/t21/' + BR + '-';
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}, deviceScaleFactor: 1});
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + PAGE, {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  const E = s => p.evaluate(s => __k48.ev(s), s), wait = ms => p.waitForTimeout(ms);
  const hold = async (k, ms) => { await p.keyboard.down(k); await wait(ms); await p.keyboard.up(k); };
  const log = []; const L = (...a) => { const s = a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' '); log.push(s); console.log(s); };
  const shot = async n => { await p.screenshot({path: OUT + n + '.png'}); L('shot', n); };
  const busy = () => E('!!(convo || cut)');
  const said = [], crossShot = {};
  const drain = async (shots = {}) => { let i = 0; for (; i < 200 && await busy(); i++) { const w = await E('(talkEl.classList.contains("on") ? talkLine.textContent : "") + (cardText || "")'); if (w && said[said.length - 1] !== w) said.push(w);
      if (shots[i]) await shot(shots[i]);
      const cr = JSON.parse(await E('JSON.stringify([CROSS48.i, CROSS48.k, cardText])')); if (cr[0] >= 0 && cr[1] > .4 && cr[1] < .7 && !crossShot[cr[0]]) { crossShot[cr[0]] = 1; await shot('18-cross-' + cr[0]); }
      if (cr[2] === 'End of Act 1' && !crossShot.end) { crossShot.end = 1; await wait(900); await shot('24-end-card'); } if (await E('!!convo')) await p.keyboard.press('Enter'); await wait(380); } return i; };
  const near = () => E('(() => { const q = interactNear(); return q ? (typeof q.label === "function" ? q.label() : q.label) : null; })()').catch(() => null);
  const st = () => E('JSON.stringify({sc: scene, x: hero.x|0, y: hero.y|0, h: +hour.toFixed(2), e48: S17().e48, items: [items.has("lamp34"), items.has("measure38")], q: questText(), party: party.map(q => q.id)})');
  const walkTo = async (x, y, tol = 4) => { for (let i = 0; i < 60; i++) { if (await busy()) await drain(); const [hx, hy] = JSON.parse(await E('JSON.stringify([hero.x, hero.y])')); const dx = x - hx, dy = y - hy;
      if (Math.abs(dx) <= tol && Math.abs(dy) <= tol) return true;
      if (Math.abs(dx) > tol) await hold(dx > 0 ? 'ArrowRight' : 'ArrowLeft', Math.min(220, Math.abs(dx) * 12));
      if (Math.abs(dy) > tol) await hold(dy > 0 ? 'ArrowDown' : 'ArrowUp', Math.min(220, Math.abs(dy) * 12)); }
    L('  walkTo stuck', x, y, await st()); return false; };
  const act = async (want, shots) => { const n = await near(); if (n !== want) L('  near is', n, 'wanted', want); await p.keyboard.press('Enter'); await wait(300); return drain(shots); };
  const J = JSON.parse(fs.readFileSync(JUMPS));
  await E(`localStorage.setItem(SAVE_KEY, ${JSON.stringify(J[16][2])}); menuGo('cont'); 1`); await wait(4500); await drain();
  // ep 20's hand-off: on the ferry's deck at the port jetty, night; Ranger + witch; her lamp + the keeper's measure
  await E(`S17().e46 = {done: 1}; S17().papers = ${JSON.stringify(BR)}; S17().debt24 = 2; items.add('lamp34'); items.add('measure38');
    if (!party.some(q => q.id === 'ranger')) addParty('ranger', true); if (!party.some(q => q.id === 'witch')) addParty('witch', true); S17().witch = true;
    __scape.setScene('wild', 5350, 3720, 0); S17().e47 = {done: 1, papers: ${JSON.stringify(BR)}, kidOn: ${JSON.stringify(BR === 'false' ? 'deck' : 'hold')}, board: 1, sq: 1, out: 1, vouch: 1, kidAt: ${JSON.stringify(BR === 'false' ? 'deck' : 'hold')}}; hour = 23.2; 1`);
  await wait(600); L('start:', await st()); await shot('00-port-deck');
  await drain({4: '01-card-out'}); L('out:', await st()); await shot('02-aboard');
  if (BR !== 'false') {
    await walkTo(112, 120); L('sit near:', await near()); await act('to sit', {8: '03-hold-dark', 20: '04-hold-dog', 32: '05-hold-bell', 48: '06-hold-surf', 62: '07-hatch'}); L('hold:', await st()); await shot('08-up-on-deck'); }
  // the hand by the hatch (a light inland)
  await walkTo(196, 116); await walkTo(196, 90); L('hand near:', await near()); await act('to talk', {3: '09-hand-light'}); L('hand:', await st());
  // the passenger on the bench (the city over the water)
  await walkTo(196, 116); await walkTo(124, 116); await walkTo(124, 108); L('pax near:', await near()); await act('to talk', {4: '10-passenger'}); L('pax:', await st());
  // the last look back, from the stern rail (deck: the whole land; cargo: only water). The crossing follows on its own.
  await walkTo(124, 116); await walkTo(60, 116); await walkTo(54, 98); L('stern near:', await near());
  await act('to look back', BR === 'false' ? {6: '13-pan-port', 16: '14-pan-lighthouse', 30: '15-pan-ranch', 42: '16-pan-whole', 56: '17-pan-going'} : {1: '13-only-water'});
  L('look:', await st());
  // her lamp on the bow
  await walkTo(124, 116); await walkTo(200, 116); await walkTo(270, 98); L('bow near:', await near()); const n = await act('to hang the lamp', {5: '11-lamp-lit'}); L('finale iters', n); L('lamp:', await st());

  await wait(500); L('end:', await st()); await shot('25-after');
  await hold('ArrowLeft', 500); await hold('ArrowUp', 300); L('free walk:', await st()); await shot('26-free');
  L('said', said.length); fs.writeFileSync(OUT + 'said.txt', said.join('\n') + '\n');
  L('errors', errs.slice(0, 8));
  fs.writeFileSync(OUT + 'run.txt', log.join('\n') + '\n'); await b.close(); })();
