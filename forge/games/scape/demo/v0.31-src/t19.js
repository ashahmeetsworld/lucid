// Ep 19 "Daylight" run: real key presses for every walk, talk, choice and door; one teleport (into the Undercroft fork). node t19.js [PAGE] [jumps.json]
const {chromium} = require('playwright'); const fs = require('fs');
const OUT = '/mnt/project-files/scape/qa/weld-v0.31/t19/', PAGE = process.argv[2] || '/tmp/v21/PAGE.html', JUMPS = process.argv[3] || '/tmp/v21/jumps.json';
fs.mkdirSync(OUT, {recursive: true});
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}, deviceScaleFactor: 2});
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + PAGE, {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  const E = s => p.evaluate(s => __k46.ev(s), s), wait = ms => p.waitForTimeout(ms);
  const hold = async (k, ms) => { await p.keyboard.down(k); await wait(ms); await p.keyboard.up(k); };
  const log = []; const L = (...a) => { const s = a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' '); log.push(s); console.log(s); };
  const shot = async n => { await p.screenshot({path: OUT + n + '.png'}); L('shot', n); };
  const said = new Set();
  const words = () => E('(sayEl && sayEl.classList.contains("on") ? sayEl.textContent : "") + "|" + (talkEl.classList.contains("on") ? talkLine.textContent : "") + "|" + (cardText || "") + "|" + (CH17 ? ch17El.textContent : "")');
  const grab = async () => { const w = await words(); for (const s of w.split('|')) if (s) said.add(s); return w; };
  const near = () => E('(() => { const q = interactNear(); return q ? (typeof q.label === "function" ? q.label() : q.label) : null; })()').catch(() => null);
  const st = () => E('JSON.stringify({sc: scene, x: hero.x|0, y: hero.y|0, e46: S17().e46, q: questText(), party: party.map(q => q.id + "@" + (q.x|0) + "," + (q.y|0))})');
  // play a conversation through: Enter on lines; on a choice, arrow down to the wanted option (by text) and Enter; shots at marked lines
  const play = async (picks = [], marks = {}) => { const done = new Set();
    for (let i = 0; i < 400; i++) { const busy = await E('!!(convo || cut || CH17 || T46.wait > 0)'); if (!busy) break; await grab();
      const line = await E('talkEl.classList.contains("on") ? talkLine.textContent : ""');
      for (const k of Object.keys(marks)) if (!done.has(k) && line.includes(k)) { done.add(k); await wait(350); await shot(marks[k]); }
      if (await E('!!CH17')) { await wait(400); const want = picks.shift(); const opts = await E('CH17.opts.map(o => o.t)'); L('  choice:', opts, '->', want);
        const idx = Math.max(0, opts.findIndex(t => t.startsWith(want))); if (marks['@choice' + want]) await shot(marks['@choice' + want]);
        for (let k = 0; k < idx; k++) { await p.keyboard.press('ArrowDown'); await wait(120); } await p.keyboard.press('Enter'); await wait(400); continue; }
      if (await E('!!convo')) { await p.keyboard.press('Enter'); await wait(260); } else await wait(300); } };
  const walkTo = async (x, y, label, tries = 80) => { for (let i = 0; i < tries; i++) { if (label && (await near()) === label) break; const h = JSON.parse(await E('JSON.stringify([hero.x, hero.y])'));
      const dx = x - h[0], dy = y - h[1]; if (!label && Math.hypot(dx, dy) < 4) break;
      if (Math.abs(dx) > Math.abs(dy)) await hold(dx > 0 ? 'ArrowRight' : 'ArrowLeft', Math.min(160, 20 + Math.abs(dx) * 3)); else await hold(dy > 0 ? 'ArrowDown' : 'ArrowUp', Math.min(160, 20 + Math.abs(dy) * 3)); }
    await wait(150); return near(); };
  const J = JSON.parse(fs.readFileSync(JUMPS));
  await E(`localStorage.setItem(SAVE_KEY, ${JSON.stringify(J[16][2])}); menuGo('cont'); 1`); await wait(4500); await play();
  // hand-off in: ep 18 done; Ranger and witch with him; into the Undercroft fork
  await E(`S17().e45 = {done: 1}; if (!party.some(q => q.id === 'ranger')) addParty('ranger', true); if (!party.some(q => q.id === 'witch')) addParty('witch', true); S17().witch = true;
    __scape.setScene('under1', 92, 110, 1); party.forEach((q, i) => { q.x = 80 + i * 24; q.y = 124; }); 1`); await wait(1200); await play();
  L('start:', await st(), 'on46', await E('on46()'));
  L('arch:', await walkTo(92, 78, 'to go through')); await p.keyboard.press('Enter'); await wait(1600); L('in:', await st());
  await shot('00-tunnel-arrive');
  for (let i = 0; i < 12 && !(await E('!!convo')); i++) await hold('ArrowUp', 140);
  await wait(400); await shot('01-four-lights');
  await play(['The clouds'], {'Halt. Toll.': '02-halt-toll', 'came from up': '02b-from-up', 'like sheep': '03-clouds-sheep', 'come down for a sit': '04-clouds-bicker', '...A boat.': '05-a-boat'});
  await wait(2600); L('toll paid:', await st()); await shot('06-slab-up');
  // optional extra sky: talk to the nan, tell rain, then try another and say that's all
  L('talk:', await walkTo(240, 92, 'to talk')); await p.keyboard.press('Enter'); await wait(300);
  await play(['Rain'], {'mouth wide open': '07-rain-drip'});
  L('slab:', await walkTo(252, 82, 'to go through')); await p.keyboard.press('Enter'); await wait(600);
  await play(['The moon'], {'Home. Wipe your feet': '08-parlour-arrive', 'somebody\'s painted the sky': '09-painted-sky', 'It hasn\'t got a handle': '10-handle', 'The handle stays.': '11-handle-stays'});
  await wait(1200); await shot('12-sky-painted');
  L('look sky:', await walkTo(150, 78, 'to look')); await p.keyboard.press('Enter'); await wait(300); await play();
  L('talk2:', await walkTo(262, 92, 'to talk')); await p.keyboard.press('Enter'); await wait(300); await play(['The stars'], {'still coming': '13-stars'});
  await wait(600); await shot('13b-sky-stars');
  L('talk3:', await walkTo(262, 92, 'to talk')); await p.keyboard.press('Enter'); await wait(300); await play(['That\'s all'], {});
  L('barrel:', await walkTo(278, 80, 'to go through')); await p.keyboard.press('Enter'); await wait(600);
  await play(['Come up'], {'A cellar. Barrels': '14-cellar-daylight', 'Is that it?': '15-is-that-it', 'puts one hand in it': '16-hand', '...It\'s warm.': '17-warm', 'They might.': '18-they-might', 'swings shut': '19-barrel-shut'});
  await wait(800); L('end:', await st());
  // free to walk in the cellar; the steps up; layering round the crates and the false barrel
  L('stair:', await walkTo(222, 78, 'to go up')); await shot('20-stair-foot'); await p.keyboard.press('Enter'); await wait(400); await play();
  await walkTo(240, 152, null); await shot('21-behind-crates');
  await walkTo(46, 150, null); await shot('22-by-barrels');
  L('end2:', await st());
  // ep 20 hand-off branch: stand in for k47's cellar door (in the welded build k47 supplies port47Arrive + SCENES.cellar47), then the stair with a real Enter
  await E(`window.port47Arrive = window.port47Arrive || function () {}; SCENES.cellar47 = SCENES.cellar47 || {w: 320, h: 180, room: true, doors: [{to: 'wild', at: [5304, 3450], dir: 2}]}; 1`);
  L('stair2:', await walkTo(222, 78, 'to go up')); await p.keyboard.press('Enter'); await wait(500); await shot('23-sit-the-day-out');
  for (let i = 0; i < 40 && (await E('!!(cut || convo)')); i++) { await p.keyboard.press('Enter'); await wait(300); }
  await wait(1500); L('handoff:', await st(), 'hour', await E('hour'), 'e47', await E('JSON.stringify(S17().e47)')); await shot('24-port-up');
  // check every line shown for banned words
  const bad = [...said].filter(s => /\b(sight|sights|smell|smells|taste|touch|hearing|hear|heard|root|chakra|sense)\b/i.test(s));
  L('lines shown:', said.size, 'banned-word hits:', bad);
  L('errors', errs.slice(0, 8));
  fs.writeFileSync(OUT + 'ep19-run.txt', log.join('\n') + '\n' + [...said].join('\n') + '\n'); await b.close(); })();
