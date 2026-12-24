// M3 ep 7 "The Arrow Tree": real key presses for every talk/act; travel by short teleports + key walks
const {chromium} = require('playwright'); const fs = require('fs');
const OUT = '/mnt/project-files/scape/qa/m3-ep7/'; fs.mkdirSync(OUT, {recursive: true});
const PAGE = process.env.PAGE || 'file:///tmp/ep7/PAGE.html';
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}});
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(PAGE, {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.evaluate(() => localStorage.clear());
  const E = s => p.evaluate(s => __k33.ev(s), s), wait = ms => p.waitForTimeout(ms);
  const hold = async (k, ms) => { await p.keyboard.down(k); await wait(ms); await p.keyboard.up(k); };
  const log = []; const L = (...a) => { const s = a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' '); log.push(s); console.log(s); };
  const caps = []; const cap = async () => { const s = await E('(sayEl && sayEl.classList.contains("on") ? sayEl.textContent : "") + "|" + (talkEl.classList.contains("on") ? talkLine.textContent : "")').catch(() => ''); if (s !== '|' && caps[caps.length - 1] !== s) caps.push(s); };
  const busy = () => E('!!(convo || cut || (typeof ch17El !== "undefined" && ch17El && ch17El.classList.contains("on")))');
  const drain = async (shotAt) => { for (let i = 0; i < 80 && await busy(); i++) { await cap(); if (shotAt && shotAt[i]) await shot(shotAt[i]); await p.keyboard.press('Enter'); await wait(420); } };
  const shot = async n => { await p.screenshot({path: OUT + n + '.png'}); };
  const tp = async (sc, x, y, d = 0) => { await E(`__scape.setScene('${sc}', ${x}, ${y}, ${d}); 1`); await wait(500); };
  const act = async (shotAt) => { await p.keyboard.press('Enter'); await wait(500); await drain(shotAt); };
  const prompt = () => E('(q => q ? q.label : "")(interactPrompt())');
  await p.keyboard.press('Enter'); await wait(800); await p.keyboard.press('Enter'); await wait(5000);
  const J = JSON.parse(fs.readFileSync('/tmp/ep7/jumps.json')); const st = JSON.parse(J[7][2]).story;
  st.s17.e32 = {told: 1, hands: 1, met: 'mm', bed: 1, sent: {mm: 3, nm: 2}, sick: 1, eat: 1, salt: 1, paid: 1, trade: 1, bus: 2, flowers: 1, arrows: 1};
  st.s17.atGate = true; st.s17.chair = true; st.s17.shedOK = true;
  await E(`Object.assign(story, ${JSON.stringify(st)}); hour = 7; 1`); await wait(300);
  const [TX, TY, SX, SY, PX, PY] = await E('[TREE33.x, TREE33.y, SLEEP33.x, SLEEP33.y, POST33.x, POST33.y]');
  L('start contract:', await E('[E32().arrows === 1, !story.ranger]'));
  // the stop, morning: the arrows lead off east
  await tp('wild', 2020, 3640, 2); await wait(600); L('at the stop:', await E('[questText(), RNG17.st, rangerNpc.x|0, rangerNpc.y|0, MARKS32.length]'));
  await shot('e7-1-stop-arrows');
  // follow them: walk the last stretch with real keys
  await tp('wild', 2290, 3735, 2); await shot('e7-2-marks'); await hold('ArrowRight', 1100); await hold('ArrowDown', 300); await wait(400);
  for (let i = 0; i < 20 && !(await E('!!E32().saw33')); i++) { await hold('ArrowRight', 200); }
  await wait(800); await cap(); L('arrive:', await E('[E32().saw33, hero.x|0, hero.y|0, questText()]'));
  await shot('e7-3-tree');
  // never at CAMP_BACK
  L('ranger not at CAMP_BACK:', await E('[RNG17.st, Math.hypot(rangerNpc.x - CAMP_BACK.x, rangerNpc.y - CAMP_BACK.y) > 500]'));
  // the tree: look before waking him
  await tp('wild', TX, TY + 16, 3); await wait(300); L('prompt at tree:', await prompt()); await act(); await act();
  // wake him
  await tp('wild', SX - 70, SY + 40, 2); await wait(1200); await shot('e7-4-asleep');
  { const [hx, hy] = await E('[hero.x, hero.y]'); const cx = 640 + (SX - 20 - hx) * 2, cy = 400 + (SY - 60 - hy) * 2; await p.screenshot({path: OUT + 'e7-4b-asleep-close.png', clip: {x: cx - 160, y: cy - 60, width: 320, height: 200}}); }
  await tp('wild', SX - 14, SY + 16, 3); await wait(400); L('prompt at bedroll:', await prompt());
  await act({3: 'e7-5-meeting', 20: 'e7-6-the-post-line', 28: 'e7-7-the-lamp'}); L('woke:', await E('[E32().woke33, RNG17.st, questText()]'));
  await wait(300); await shot('e7-8-awake');
  // pull one arrow out
  await tp('wild', TX, TY + 16, 3); await wait(300); L('prompt at tree:', await prompt());
  await act({1: 'e7-9-pull'}); L('pulled:', await E('[E32().pull33, items.has("arrow33"), story.ranger, RNG17.st]'));
  await wait(1200); L('joined:', await E('[party.map(q => q.id).join(","), questText()]')); await shot('e7-10-joined');
  // the food post, after
  await tp('wild', PX - 16, PY + 8, 2); await wait(600); L('prompt at post:', await prompt()); await shot('e7-11-foodpost');
  await p.keyboard.press('Enter'); await wait(1800); await shot('e7-12-foodpost-look'); await drain(); await act();
  L('end:', await E('[story.ranger === true, questText(), /hum/i.test(questText())]'));
  L('errors', errs.length, errs.slice(0, 8));
  fs.writeFileSync(OUT + 'ep7-run.txt', log.join('\n') + '\n\ncaptions:\n' + caps.join('\n')); await b.close(); })();
