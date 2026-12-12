// Ep 18 "Bad Papers" run: real key presses for every talk / choice / walk; short teleports only for travel across town.
// node t18.js [PAGE] [jumps.json] [false|cargo]   (both choices: run twice)
const {chromium} = require('playwright'); const fs = require('fs');
const PAGE = process.argv[2] || '/tmp/v21/PAGE.html', JUMPS = process.argv[3] || '/tmp/v21/jumps.json', PICK = process.argv[4] || 'false';
const OUT = '/mnt/project-files/scape/qa/weld-v0.31/t18/'; fs.mkdirSync(OUT, {recursive: true});
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}, deviceScaleFactor: 2});
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + PAGE, {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  const E = s => p.evaluate(s => __k45.ev(s), s), wait = ms => p.waitForTimeout(ms);
  const hold = async (k, ms) => { await p.keyboard.down(k); await wait(ms); await p.keyboard.up(k); };
  const log = []; const L = (...a) => { const s = a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' '); log.push(s); console.log(s); };
  const tag = PICK === 'false' ? 'f' : 'c';
  const shot = async n => { await p.screenshot({path: OUT + tag + '-' + n + '.png'}); L('shot', tag + '-' + n); };
  const words = () => E('(sayEl && sayEl.classList.contains("on") ? sayEl.textContent : "") + "|" + (talkEl.classList.contains("on") ? talkLine.textContent : "")');
  const choice = () => E('!!(CH17 && ch17El.classList.contains("on"))');
  const said = [];
  const drain = async (stopAt) => { for (let i = 0; i < 120; i++) { if (await choice()) return 'choice'; const busy = await E('!!(convo || cut)'); if (!busy) return 'free';
      const w = await words(); if (w !== '|' && said[said.length - 1] !== w) said.push(w); if (stopAt && w.includes(stopAt)) return 'stop';
      if (await E('!!convo')) await p.keyboard.press('Enter'); await wait(380); } return 'timeout'; };
  const near = () => E('(() => { const q = interactNear(); return q ? (typeof q.label === "function" ? q.label() : q.label) : null; })()').catch(() => null);
  const st = () => E('JSON.stringify({sc: scene, x: hero.x|0, y: hero.y|0, h: +hour.toFixed(2), e45: S17().e45, papers: S17().papers, q: questText(), party: party.map(q => q.id), shut: PAPER45.shut})');
  const walkTo = async (key, want, n = 30) => { for (let i = 0; i < n && (await near()) !== want; i++) await hold(key, 110); await wait(200); return near(); };
  const J = JSON.parse(fs.readFileSync(JUMPS));
  await E(`localStorage.setItem(SAVE_KEY, ${JSON.stringify(J[16][2])}); menuGo('cont'); 1`); await wait(4500); await drain();
  // hand-off in: ep 17 done (set directly; k44 not in this sandbox), the witch in the party if the game has her
  const w = await E(`(() => { const s = S17(); for (const k of [36, 37, 38, 40, 41, 42, 43]) s['e' + k] = s['e' + k] || {done: 1}; s.old26 = true; s.e44 = {done: 1, witch: 1};
    let ok = false; try { if (typeof addParty === 'function' && typeof WITCH17 === 'object') { if (!party.some(q => q.id === 'witch')) addParty('witch', true); ok = party.some(q => q.id === 'witch'); } } catch (e) {}
    hour = 10; __scape.setScene('wild', 4480, 760, 1); questSync(); return ok; })()`); await wait(1500); await drain();
  L('witch in party:', w); L('start:', await st()); await shot('00-square-start');
  // the yard: teleport down the street, walk to her with real keys
  await E(`hero.x = ${4896}; hero.y = 1128; for (const q of party) { q.x = hero.x - 16; q.y = hero.y + 10; } 1`); await wait(800);
  L('yard near:', await walkTo('ArrowUp', 'to talk'), await st()); await shot('01-yard');
  await p.keyboard.press('Enter'); await wait(500);
  let r = await drain('isn\'t yours'); L('to the image:', r); await wait(1200); await shot('02-wet-papers'); await wait(2500); await shot('02b-ink-running');
  r = await drain(); L('drain ->', r, 'pic', await E('PAPER45.pic.toFixed(2)'));
  if (r === 'choice') { await shot('03-choice'); if (PICK === 'cargo') { await p.keyboard.press('ArrowDown'); await wait(300); } await p.keyboard.press('Enter'); await wait(500); }
  r = await drain(); L('after choice:', r, await st(), 'items', await E('[items.has("papers45"), items.has("tag45")]'));
  await shot('04-after-choice');
  // layering: walk behind the drying line and the vat
  await E(`hero.x = 4880; hero.y = 1046; 1`); await hold('ArrowRight', 500); await wait(200); await shot('05-behind-line');
  // talk again (lines)
  await E(`hero.x = 4896; hero.y = 1120; 1`); await walkTo('ArrowUp', 'to talk'); await p.keyboard.press('Enter'); await wait(500); await drain();
  // the south gate: teleport to the street above it, walk down with real keys
  await E(`hero.x = 4462; hero.y = 1500; for (const q of party) { q.x = hero.x - 16; q.y = hero.y - 10; } 1`); await wait(800); await shot('06-gate-approach');
  for (let i = 0; i < 30 && !(await E('!!(convo || cut)')); i++) await hold('ArrowDown', 120);
  L('gate trigger:', await st());
  r = await drain('note in his fist'); await wait(1200); await shot('07-runner');
  r = await drain('leaves come together'); await wait(300); await shot('08-leaves-shut');
  r = await drain('badge unpicked'); await shot('09-crate'); r = await drain(); L('end:', r, await st());
  await shot('10-after');
  // is it really shut? walk into it
  await hold('ArrowDown', 1500); L('push at the gate:', await st()); L('near:', await near());
  await p.keyboard.press('Enter'); await wait(400); L('look:', await words()); await drain(); await shot('11-shut-up-close');
  // the postern: boarded
  await E(`hero.x = POST26.x - 40; hero.y = (POST26.y0 + POST26.y1) / 2 + 6; 1`); await wait(600);
  await hold('ArrowRight', 1400); L('postern push:', await st(), 'near', await near()); await shot('12-postern');
  if ((await near()) === 'to look') { await p.keyboard.press('Enter'); await wait(400); L('postern look:', await words()); await drain(); }
  await E(`hero.x = 4480; hero.y = 760; 1`); await wait(800); L('quest after:', await E('questText()')); await shot('13-square-after');
  L('said:', said.length); for (const s of said) L('  >', s);
  L('errors', errs.slice(0, 8));
  fs.writeFileSync(OUT + 'ep18-run-' + PICK + '.txt', log.join('\n') + '\n'); await b.close(); })();
