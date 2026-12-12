// Ep 17 "Under the Square" run: real key presses for every talk, act, walk and fight (Enter to talk/act, arrows to walk, X to swing,
// Q for the slip). Teleports only to reach the square at the start. node t17.js [PAGE] [jumps.json] [OUTDIR]
const {chromium} = require('playwright'); const fs = require('fs');
const PAGE = process.argv[2] || '/tmp/v21/PAGE.html', JUMPS = process.argv[3] || '/tmp/v21/jumps.json', OUT = process.argv[4] || '/mnt/project-files/scape/qa/weld-v0.31/t17/';
fs.mkdirSync(OUT, {recursive: true});
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}, deviceScaleFactor: 2});
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + PAGE, {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  const E = s => p.evaluate(s => __k44.ev(s), s), wait = ms => p.waitForTimeout(ms);
  const hold = async (k, ms) => { await p.keyboard.down(k); await wait(ms); await p.keyboard.up(k); };
  const log = []; const L = (...a) => { const s = a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' '); log.push(s); console.log(s); };
  const shot = async n => { await p.screenshot({path: OUT + n + '.png'}); L('shot', n); };
  const words = () => E('(sayEl && sayEl.classList.contains("on") ? sayEl.textContent : "") + (talkEl.classList.contains("on") ? talkLine.textContent : "") + (cardText || "")');
  const said = [];
  const drain = async (cap = 80) => { for (let i = 0; i < cap && await E('!!(convo || cut)'); i++) { const w = await words(); if (w && said[said.length - 1] !== w) said.push(w); if (await E('!!convo')) await p.keyboard.press('Enter'); await wait(380); } };
  const near = () => E('(() => { const d = doorAt(); if (d && d.kind === "press") return "door " + d.label; const q = interactNear(); return q ? (typeof q.label === "function" ? q.label() : q.label) : null; })()').catch(() => null);
  const st = () => E('JSON.stringify({sc: scene, x: hero.x|0, y: hero.y|0, h: +hour.toFixed(2), hearts, e44: S17().e44, q: questText(), party: party.map(q => q.id), live: F44.list.filter(c => !c.gone).map(c => c.k + c.hp + ":" + c.st), slip: +slip.meter.toFixed(2)})');
  // walk with real keys toward a point (arrow presses in short bursts)
  const walkTo = async (x, y, tol = 8, cap = 60) => { for (let i = 0; i < cap; i++) { const [hx, hy, sc] = await E('[hero.x, hero.y, scene]'); const dx = x - hx, dy = y - hy;
      if (Math.abs(dx) < tol && Math.abs(dy) < tol) return true; if (await E('!!(convo || cut)')) await drain();
      if (Math.abs(dx) >= tol) await hold(dx > 0 ? 'ArrowRight' : 'ArrowLeft', Math.min(260, Math.abs(dx) * 9)); if (Math.abs(dy) >= tol) await hold(dy > 0 ? 'ArrowDown' : 'ArrowUp', Math.min(260, Math.abs(dy) * 9)); } return false; };
  // fight with real keys: face the nearest hittable ghost and swing; step aside from dashes; slip when it's there
  const fight = async (cap = 260, tag = '') => { let n = 0, slipped = 0;
    for (; n < cap; n++) { if (await E('!!(convo || cut)')) { await drain(); continue; }
      const s = await E('(() => { const L = F44.list.filter(c => !c.gone); if (!L.length) return null; const pick = L.filter(c => hittable44(c)).concat(L).sort((a, b) => (hittable44(b) - hittable44(a)) || (Math.hypot(a.x - hero.x, a.y - hero.y) - Math.hypot(b.x - hero.x, b.y - hero.y)))[0]; return {x: pick.x, y: pick.y, k: pick.k, st: pick.st, h: hittable44(pick), hx: hero.x, hy: hero.y, sl: slip.meter, on: slip.on, sc: scene, hp: hearts}; })()');
      if (!s) break;
      if (s.sl > .5 && !s.on && !slipped && s.sc === 'u44d') { slipped = 1; await p.keyboard.press('q'); L('  Q (slip) at hearts', s.hp); }
      const tx = s.k === 'hearth' ? s.x : s.x, ty = s.k === 'hearth' ? s.y + 26 : s.y + 2, dx = tx - s.hx, dy = ty - s.hy;
      if (Math.abs(dx) > 10) await hold(dx > 0 ? 'ArrowRight' : 'ArrowLeft', Math.min(180, Math.abs(dx) * 6));
      if (Math.abs(dy) > 8) await hold(dy > 0 ? 'ArrowDown' : 'ArrowUp', Math.min(180, Math.abs(dy) * 6));
      if (s.k === 'hearth') { await p.keyboard.down('ArrowUp'); await wait(40); await p.keyboard.up('ArrowUp'); }
      else if (Math.abs(dx) > Math.abs(dy)) { await p.keyboard.down(dx > 0 ? 'ArrowRight' : 'ArrowLeft'); await wait(30); await p.keyboard.up(dx > 0 ? 'ArrowRight' : 'ArrowLeft'); }
      else { await p.keyboard.down(dy > 0 ? 'ArrowDown' : 'ArrowUp'); await wait(30); await p.keyboard.up(dy > 0 ? 'ArrowDown' : 'ArrowUp'); }
      if (s.h) { await p.keyboard.press('Space'); await wait(140); await p.keyboard.press('Space'); }
      await wait(90);
      if (n === 12 && tag) await shot(tag); }
    L('  fight done in', n, 'steps', await st()); };
  const J = JSON.parse(fs.readFileSync(JUMPS));
  await E(`localStorage.setItem(SAVE_KEY, ${JSON.stringify(J[15][2])}); menuGo('cont'); 1`); await wait(4500); await drain();
  // hand-off in: ep 16 done (the old one looked under the square). Night. One teleport into Candle Square.
  await E(`S17().e42 = {done: 1}; S17().e43 = {done: 1}; S17().old26 = true; K25().bells25 = 1; hour = 21.2; if (!party.some(q => q.id === 'ranger')) addParty('ranger', true); __scape.setScene('wild', GRATE44[0] + 10, GRATE44[1] + 60, 1); 1`); await wait(1500); await E('hero.x = GRATE44[0] + 10; hero.y = GRATE44[1] + 60; snapCam(); 1'); await wait(800); await drain();
  L('start:', await st()); L('grate free?', await E('[wlBlock(GRATE44[0], GRATE44[1] + 10), wlBlock(GRATE44[0], GRATE44[1] + 40)]'));
  await walkTo(await E("GRATE44[0]"), (await E('GRATE44[1]')) + 8, 5); L('near grate:', await near()); await shot('00-grille-lifted');
  await p.keyboard.press('Enter'); await wait(1600); L('after Enter:', await st());
  await drain(); await wait(300); await shot('01-wax-cellar-dark');
  await fight(200, '02-moths'); await drain(); await wait(400); await shot('03-cellar-cleared-warm-arch');
  // the warm way: stand still, then walk up into it (it pulls)
  await drain(); const x0 = await E('hero.x'); await wait(1200); L('pull drift towards the warm arch (stood still 1.2 s):', (await E('hero.x')) - x0);
  await walkTo(68, 90, 6); await hold('ArrowUp', 700); await wait(1200); L('warm way ->', await st());
  await shot('04-her-kitchen'); await drain(); await wait(900); await shot('05-kitchen-wrong');
  await fight(500, '06-kitchen-fight'); await drain(); await wait(1200); await shot('07-kitchen-bare'); await drain();
  await walkTo(160, 166, 6); await hold('ArrowDown', 600); await wait(1300); L('out of the kitchen ->', await st());
  // the cold way, against the pull
  await walkTo(252, 90, 6, 90); await hold('ArrowUp', 700); await wait(1300); L('cold way ->', await st()); await drain(); await wait(300);
  await shot('08-cistern-witch-ring'); await fight(700, '09-cistern-fight'); await drain(); await wait(500); L('witch joined:', await st()); await shot('10-witch-joins');
  // the cistern's warm way (east) once more, with her
  await walkTo(252, 90, 6); await hold('ArrowUp', 700); await wait(1200); L('warm again ->', await st()); await drain(); await fight(500, '11-kitchen-2'); await drain(); await wait(1200); await drain();
  await walkTo(160, 166, 6); await hold('ArrowDown', 600); await wait(1300); L('back:', await st());
  await walkTo(68, 90, 6, 90); await hold('ArrowUp', 700); await wait(1300); L('cold ->', await st()); await drain(); await wait(300);
  await shot('12-smugglers-stair'); await fight(700, '13-two-coats'); await drain(); await wait(400);
  await walkTo(160, 84, 6); L('near tunnel:', await near()); await p.keyboard.press('Enter'); await wait(400); await drain(); await shot('14-smugglers-tunnel');
  await walkTo(222, 88, 6); await hold('ArrowRight', 700); await wait(1300); L('stair down ->', await st()); await drain(); await wait(400);
  await shot('15-the-leak'); await fight(900, '16-hearth'); L('slip refilled:', await E('E44().slip'));
  await drain(); await wait(500); await shot('17-shut');
  await walkTo(220, 138, 4); L('near lid:', await near(), await st()); await p.keyboard.press('Enter'); await wait(400); await drain();
  await walkTo(160, 152, 6); L('near up:', await near()); await p.keyboard.press('Enter'); await wait(2500); await shot('18-up-card'); await wait(3500); await drain(); await wait(600);
  L('end:', await st()); await shot('19-square-flooded');
  await walkTo(await E('GRATE44[0] - 70'), await E('GRATE44[1] - 24'), 4); L('near chandler:', await near(), await st(), await E('JSON.stringify([chand44.x, chand44.y, chand44.when(), chNight()])')); await p.keyboard.press('Enter'); await wait(400); await drain(); await shot('20-chandler');
  L('said lines:', said.length); fs.writeFileSync(OUT + 'ep17-lines.txt', said.join('\n') + '\n');
  L('errors', errs.slice(0, 8));
  fs.writeFileSync(OUT + 'ep17-run.txt', log.join('\n') + '\n'); await b.close(); })();
