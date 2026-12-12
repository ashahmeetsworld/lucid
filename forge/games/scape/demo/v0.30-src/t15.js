// Ep 15 "The Grey Orchard" run: real key presses for every talk/act and for the whole carry (arrow keys, standing still, Shift).
// Travel to the orchard by one short teleport. node t15.js [PAGE] [JUMPS]
const {chromium} = require('playwright'); const fs = require('fs');
const OUT = process.env.OUT || '/mnt/project-files/scape/qa/weld-v0.30/t15/', PAGE = process.argv[2] || '/tmp/v21/PAGE.html', JUMPS = process.argv[3] || '/tmp/v21/jumps.json';
(async () => { fs.mkdirSync(OUT, {recursive: true});
  const b = await chromium.launch(); const ctx = await b.newContext({viewport: {width: 1280, height: 800}, deviceScaleFactor: 2}); const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + PAGE, {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  const E = s => p.evaluate(s => __k42.ev(s), s), wait = ms => p.waitForTimeout(ms);
  const log = []; const L = (...a) => { const s = a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' '); log.push(s); console.log(s); };
  const caps = []; const cap = async () => { const s = await E('(sayEl && sayEl.classList.contains("on") ? sayEl.textContent : "") + "|" + (talkEl.classList.contains("on") ? talkLine.textContent : "") + (cardText ? " [card] " + cardText : "")').catch(() => ''); if (s !== '|' && caps[caps.length - 1] !== s) caps.push(s); };
  let sn = 0; const shot = async n => { await p.screenshot({path: OUT + String(++sn).padStart(2, '0') + '-' + n + '.png'}); };
  const busy = () => E('!!(convo || cut)');
  const drain = async (mid) => { for (let i = 0; i < 160 && await busy(); i++) { await cap(); if (mid && i === mid.at) await shot(mid.n); if (await E('!!convo')) await p.keyboard.press('Enter'); await wait(await E('!!convo') ? 380 : 450); } await cap(); };
  const act = async (mid) => { await p.keyboard.press('Enter'); await wait(500); await drain(mid); };
  const at = async (x, y, d = 1) => { await E(`hero.x = ${x}; hero.y = ${y}; hero.dir = ${d}; 1`); await wait(300); };
  const near = () => E('(() => { const q = interactNear(); return q ? (typeof q.label === "function" ? q.label() : q.label) : null; })()').catch(() => null);
  const st = () => E('JSON.stringify({x: hero.x|0, y: hero.y|0, h: +hour.toFixed(2), e: E42(), p: +C42.p.toFixed(2), carry: C42.carry, nts: C42.nts.map(c => c.st), hearts, q: questText()})');
  const doAt = async (x, y, d, want, mid) => { await at(x, y, d); const n = await near(); L('  near:', n); if (want && n !== want) L('  !! expected', want); await act(mid); L('   ->', await st()); };
  const J = JSON.parse(fs.readFileSync(JUMPS));
  await E(`localStorage.setItem(SAVE_KEY, ${JSON.stringify(J[15][2])}); menuGo('cont'); 1`); await wait(3500); await drain();
  // hand-off in: ep 14 done (k41 isn't built yet: set directly), morning, just south of the orchard
  await E(`S17().e41 = {done: 1}; delete S17().e42; PK22.limp = false; hour = 10; __scape.setScene('wild', 5470, 1090, 1); 1`); await wait(1500); await drain();
  L('start:', await st()); L('blocks:', await E('JSON.stringify({hives: HIVES42.map(([x,y]) => wlBlock(x, y + 6)), crate: wlBlock(5452, 1030), shelterFront: wlBlock(5292, 712), path: [[5613,1035],[5450,1035],[5300,1035],[5300,900],[5300,760],[5296,718]].map(([x,y]) => wlBlock(x,y))})'));
  await p.keyboard.down('ArrowUp'); await wait(900); await p.keyboard.up('ArrowUp'); await wait(300); await drain({at: 1, n: 'arrive'});
  L('arrived:', await st());
  await doAt(5381, 1000, 1, 'to listen'); await doAt(5555, 1000, 1, 'to listen');
  await doAt(5470, 1026, 1, 'to talk'); await at(5500, 1040, 6); await wait(800); await shot('hero-day-orchard');
  await doAt(5452, 1030, 1, 'to sit', {at: 4, n: 'card-sit'}); await drain(); L('night:', await st());
  await doAt(5497, 1000, 1, 'to listen');
  await at(5560, 1034, 7); await wait(2500); await shot('hero-night-lanterns');
  await doAt(5613, 1002, 1, 'to lift'); L('lifted p', await E('C42.p'));
  // the carry, all on keys. Still first: he hums, it settles
  const P = async () => +(await E('C42.p')).toFixed(2);
  const before = await P(); await wait(2600); L('still 2.6 s: p', before, '->', await P(), 'hum', await E('C42.hum.toFixed(2)')); await shot('carry-hum');
  // a dodge frightens it
  await p.keyboard.down('ArrowLeft'); await p.keyboard.press('ShiftLeft'); await wait(350); await p.keyboard.up('ArrowLeft'); L('dodge: p', await P());
  const walk = async (tx, ty, run, maxMs = 40000) => { const t0 = Date.now(); let down = []; let pmax = 0;
    while (Date.now() - t0 < maxMs) { const [x, y] = JSON.parse(await E('JSON.stringify([hero.x, hero.y])')); const dx = tx - x, dy = ty - y; if (Math.hypot(dx, dy) < 5) break;
      const want = []; if (dx > 3) want.push('ArrowRight'); if (dx < -3) want.push('ArrowLeft'); if (dy > 3) want.push('ArrowDown'); if (dy < -3) want.push('ArrowUp'); if (run) want.push('ShiftLeft');
      for (const k of down) if (!want.includes(k)) await p.keyboard.up(k); for (const k of want) if (!down.includes(k)) await p.keyboard.down(k); down = want;
      await wait(120); pmax = Math.max(pmax, await P()); if (await E('!!convo')) await p.keyboard.press('Enter'); }
    for (const k of down) await p.keyboard.up(k); return pmax; };
  let t0 = Date.now(); L('walk out, steady: pmax', await walk(5613, 1036), 'p', await P(), (Date.now() - t0) + 'ms');
  t0 = Date.now(); L('walk west, steady: pmax', await walk(5470, 1036), 'p', await P(), (Date.now() - t0) + 'ms', await st());
  await wait(500); await shot('hero-carry-dark');
  t0 = Date.now(); L('run west: pmax', await walk(5330, 1036, true), 'p', await P(), (Date.now() - t0) + 'ms', await st());
  await shot('carry-loud'); await wait(1800); L('after run, standing:', await st());
  await wait(2500); L('stood more:', await st());
  t0 = Date.now(); L('walk to wall: pmax', await walk(5300, 1036), await walk(5300, 760), await walk(5294, 718), 'p', await P(), (Date.now() - t0) + 'ms');
  L('near shelter:', await near(), await st()); await wait(2400); L('after humming:', await near(), await st());
  await p.keyboard.press('Enter'); await wait(500);
  { let shotPan = false, shotM = false; for (let i = 0; i < 200; i++) { await cap(); const s_ = JSON.parse(await E('JSON.stringify({c: !!convo, pan: !!C42.pan, t: cut ? cut.t : 0, ph: E42().ph, d: !!E42().done})'));
      if (s_.ph === 5 && !s_.pan && !shotM && !s_.t) { shotM = true; await wait(200); await shot('morning-say'); }
      if (s_.pan && s_.t > 5.4 && !shotPan) { shotPan = true; await shot('hero-pan-fells'); }
      if (s_.d && !s_.c) break; if (s_.c) await p.keyboard.press('Enter'); await wait(s_.c ? 380 : 250); } }
  L('end:', await st());
  // walk back to look at the morning, and the keeper and shelter after
  await at(5420, 1040, 7); await wait(1500); await shot('morning-lines');
  await doAt(5292, 712, 1, 'to look'); await doAt(5470, 1026, 1, 'to talk');
  await E('hour = 22; 1'); await at(5560, 1034, 7); await wait(1500); await shot('after-night');
  L('quest:', await E('questText()')); L('errors', errs.slice(0, 8));
  fs.writeFileSync(OUT + 'ep15-run.txt', log.join('\n') + '\n\ncaptions:\n' + caps.join('\n')); await b.close(); })();
