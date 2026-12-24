// Ep 20 "The Port" run: real key presses for every talk/act and the walking inside the port; one teleport in (ep 19's hand-off).
// node t20.js [PAGE] [jumps.json] [false|cargo]
const {chromium} = require('playwright'); const fs = require('fs');
const PAGE = process.argv[2] || '/tmp/v21/PAGE.html', JUMPS = process.argv[3] || '/tmp/v21/jumps.json', BR = process.argv[4] || 'cargo';
const OUT = '/mnt/project-files/scape/qa/weld-v0.31/t20/' + BR + '-';
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}, deviceScaleFactor: 1});
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + PAGE, {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  const E = s => p.evaluate(s => __k47.ev(s), s), wait = ms => p.waitForTimeout(ms);
  const hold = async (k, ms) => { await p.keyboard.down(k); await wait(ms); await p.keyboard.up(k); };
  const log = []; const L = (...a) => { const s = a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' '); log.push(s); console.log(s); };
  const shot = async n => { await p.screenshot({path: OUT + n + '.png'}); L('shot', n); };
  const busy = () => E('!!(convo || cut)');
  const said = [];
  const drain = async (sh) => { let i = 0; for (; i < 90 && await busy(); i++) { const w = await E('(talkEl.classList.contains("on") ? talkLine.textContent : "") + (cardText || "")'); if (w && said[said.length - 1] !== w) said.push(w);
      if (sh && i === sh[1]) await shot(sh[0]); if (await E('!!convo')) await p.keyboard.press('Enter'); await wait(380); } };
  const near = () => E('(() => { const q = interactNear(); return q ? (typeof q.label === "function" ? q.label() : q.label) : null; })()').catch(() => null);
  const st = () => E('JSON.stringify({sc: scene, x: hero.x|0, y: hero.y|0, h: +hour.toFixed(2), e47: S17().e47, debt: S17().debt24, arrow: items.has("arrow33"), q: questText(), party: party.map(q => q.id)})');
  const walkTo = async (x, y, tol = 4) => { for (let i = 0; i < 90; i++) { if (await busy()) { L('  (a scene starts on the way)'); await drain(); } const [hx, hy] = JSON.parse(await E('JSON.stringify([hero.x, hero.y])')); const dx = x - hx, dy = y - hy;
      if (Math.abs(dx) <= tol && Math.abs(dy) <= tol) return true;
      if (Math.abs(dx) > tol) await hold(dx > 0 ? 'ArrowRight' : 'ArrowLeft', Math.min(220, Math.abs(dx) * 12));
      if (Math.abs(dy) > tol) await hold(dy > 0 ? 'ArrowDown' : 'ArrowUp', Math.min(220, Math.abs(dy) * 12)); }
    L('  walkTo stuck', x, y, await st()); return false; };
  const act = async (want, sh) => { const n = await near(); if (n !== want) L('  near is', n, 'wanted', want); await p.keyboard.press('Enter'); await wait(300); await drain(sh); };
  const J = JSON.parse(fs.readFileSync(JUMPS));
  await E(`localStorage.setItem(SAVE_KEY, ${JSON.stringify(J[16][2])}); menuGo('cont'); 1`); await wait(4500); await drain();
  // hand-off in from ep 19: e46 done, the tunnel comes up in the cellar under the port. Witch + Ranger, the arrow, the chalk.
  await E(`S17().e46 = {done: 1}; ${BR === 'false' ? "S17().papers = 'false'; items.add('papers17');" : "S17().papers = 'cargo';"} S17().debt24 = 1; items.add('arrow33');
    if (!party.some(q => q.id === 'ranger')) addParty('ranger', true); if (!party.some(q => q.id === 'witch')) addParty('witch', true); S17().witch = true; hour = 19.2; port47Arrive(); 1`);
  await wait(2000); L('start:', await st()); await shot('00-cellar'); await drain();
  // up the ladder (real keys) to the press door
  await walkTo(161, 90); await hold('ArrowUp', 300); L('ladder near:', await near()); await p.keyboard.press('Enter'); await wait(2200);
  L('up:', await st()); await drain(['01-goods-shed', 2]); L('after up:', await st());
  // down the yard to the lane, to the favour house door
  await walkTo(5304, 3470); await walkTo(5304, 3506); await walkTo(5280, 3506); await shot('02-lane-favour-house');
  await hold('ArrowLeft', 80); await act('to talk', ['03-doorman-chalk', 3]); L('door:', await st());
  await drain(['04-boss', 3]); L('boss:', await st());
  // the wall of chalk
  await walkTo(5218, 3504); L('wall near:', await near());
  // down to the hard, the coil of rope
  await walkTo(5288, 3506); await walkTo(5286, 3556); await walkTo(5277, 3556); L('coil near:', await near()); await shot('05-coil-eyes');
  await act('to look', ['06-kid-in-rope', 4]); L('kid:', await st()); await act('to sit', ['07-sit-by-rope', 5]); L('out:', await st()); await shot('08-kid-out-night');
  // the booth (the one door that asks)
  await walkTo(5306, 3562); await hold('ArrowRight', 60); L('clerk near:', await near()); await act('to talk', ['09-booth', 3]); L('clerk:', await st());
  if (BR !== 'false') { await walkTo(5300, 3600); await walkTo(5302, 3708, 2); L('hand near:', await near()); await act('to talk', ['10-the-arrow', 6]); L('hand:', await st()); }
  // back to the jetty foot: the boss rubs the chalk off
  await walkTo(5300, 3600); await walkTo(5300, 3566); await walkTo(5295, 3567); await drain(['11-square', 2]); L('square:', await st());
  // aboard
  await walkTo(5300, 3600); await walkTo(5300, 3712); L('plank near:', await near()); await shot('12-jetty-night');
  await p.keyboard.press('Enter'); await wait(3000); await shot('13-card'); await wait(5500); await drain(); await wait(400);
  L('end:', await st()); await shot('14-on-the-ferry-night');
  await hold('ArrowRight', 400); await hold('ArrowLeft', 400); L('deck walk:', await st()); await shot('15-deck');
  // layering: the town in daylight from the lane, and the hard
  await E(`hour = 13; hero.x = 5300; hero.y = 3520; 1`); await wait(800); await shot('16-day-town');
  L('said', said.length); fs.writeFileSync(OUT + 'said.txt', said.join('\n') + '\n');
  L('errors', errs.slice(0, 8));
  fs.writeFileSync(OUT + 'run.txt', log.join('\n') + '\n'); await b.close(); })();
