// Ep 14 "Lantern Night" run: real key presses for every talk/choice/act; travel by short teleports only. node t14.js [PAGE] [JUMPS]
const {chromium} = require('playwright'); const fs = require('fs');
const OUT = '/mnt/project-files/scape/qa/weld-v0.30/t14/', PAGE = process.argv[2] || '/tmp/v21/PAGE.html', JUMPS = process.argv[3] || '/tmp/v21/jumps.json';
(async () => { const b = await chromium.launch(); const ctx = await b.newContext({viewport: {width: 1280, height: 800}, deviceScaleFactor: 2}); const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + PAGE, {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  const E = s => p.evaluate(s => __k41.ev(s), s), wait = ms => p.waitForTimeout(ms);
  const log = []; const L = (...a) => { const s = a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' '); log.push(s); console.log(s); };
  const caps = []; const cap = async () => { const s = await E('(sayEl && sayEl.classList.contains("on") ? sayEl.textContent : "") + "|" + (talkEl.classList.contains("on") ? talkLine.textContent : "") + (cardText ? " [card] " + cardText : "") + (CH17 ? " [choose] " + CH17.q + " :: " + CH17.opts.map(o => o.t).join(" / ") : "")').catch(() => ''); if (s !== '|' && caps[caps.length - 1] !== s) caps.push(s); };
  let sn = 0; const shot = async n => { await p.screenshot({path: OUT + String(++sn).padStart(2, '0') + '-' + n + '.png'}); };
  const busy = () => E('!!(convo || cut || CH17)');
  // picks: one entry per choice box met, in order (how many ArrowDown presses before Enter)
  const picks = []; const caught = {};
  const drain = async (hooks = {}) => { for (let i = 0; i < 400 && await busy(); i++) { await cap();
      const q = await E('CH17 ? CH17.q + "#" + CH17.opts.length : null');
      if (q) { const k = picks.shift() || 0; L('  choose', q, '->', k); if (hooks['ch:' + q.split('#')[0]] && !caught[q]) { caught[q] = 1; await wait(200); await shot(hooks['ch:' + q.split('#')[0]]); }
        for (let j = 0; j < k; j++) { await p.keyboard.press('ArrowDown'); await wait(120); } await wait(300); await p.keyboard.press('Enter'); await wait(400); continue; }
      const line = await E(`convo ? talk.text.slice(0, 30) : ""`); for (const h in hooks) if (h.startsWith('line:') && line.startsWith(h.slice(5)) && !caught[h]) { caught[h] = 1; await wait(900); await shot(hooks[h]); }
      if (await E('!!convo')) await p.keyboard.press('Enter'); await wait(await E('!!convo') ? 360 : 500); } await cap(); };
  const at = async (x, y, d = 0) => { await E(`hero.x = ${x}; hero.y = ${y}; hero.dir = ${d}; 1`); await wait(300); };
  const near = () => E('(() => { const q = interactNear(); return q ? (typeof q.label === "function" ? q.label() : q.label) : null; })()').catch(() => null);
  const st = () => E('JSON.stringify({x: hero.x|0, y: hero.y|0, h: +hour.toFixed(2), e41: S17().e41, q: questText(), party: party.map(q => q.id), lw: LW41.list.map(L => L.st[0]).join("")})');
  const J = JSON.parse(fs.readFileSync(JUMPS));
  await E(`localStorage.setItem(SAVE_KEY, ${JSON.stringify(J[14][2])}); menuGo('cont'); 1`); await wait(3500); await drain();
  // hand-off in: ep 13 done; the boy in town at dusk (k40 will own the way here)
  await E(`S17().e40 = {done: 1}; S17().bells25 = 1; hour = 19.2; __scape.setScene('wild', ${4700}, ${760}, 0); 1`); await wait(1500); await drain();
  const K41 = JSON.parse(await E('JSON.stringify(K41)')); L('start:', await st()); L('gates:', await E('[on41(), done41(), lead41.when(), girl41.when(), wlBlock(K41.sx, K41.sy - 10), wlBlock(K41.sx, K41.sy + 10)]'));
  await p.keyboard.down('ArrowUp'); await wait(500); await p.keyboard.up('ArrowUp'); await wait(400);
  L('walked:', await st());
  await at(K41.pre.lead[0] - 20, K41.pre.lead[1] + 8, 0); await wait(4500); await shot('hero1-troupe-at-the-wagon');
  const N = await near(); L('near lead:', N);
  // first: not tonight
  picks.push(1); await p.keyboard.press('Enter'); await wait(500); await drain(); L('declined:', await st());
  await wait(800);
  // again: take the coat; knock knock / back row / the hills from over the light / say nothing / bow lower
  picks.push(0, 2, 0, 1, 2, 1);
  await at(K41.pre.lead[0] - 20, K41.pre.lead[1] + 8, 0); L('near lead 2:', await near());
  await p.keyboard.press('Enter'); await wait(500);
  await drain({'line:They hop in': 'gather', 'line:Go on. Who': 'hero2-the-play-heckled', 'ch:Your line.': 'fluffed-line', 'line:...Wrong ending': 'wrong-ending', 'line:You bow': 'bow', 'line:Too low': 'bow', 'line:The light': 'hero3-lanterns-walk-east', 'line:Saw you up': 'ranger'});
  L('after:', await st());
  await wait(600); await shot('end-square');
  await at(4950, 800, 0); await wait(1200); await shot('lane-east-candles');
  // after: the troupe's idle lines, real keys
  await wait(9000); await at(K41.pre.lead[0] - 20, K41.pre.lead[1] + 8, 0); L('near lead 3:', await near()); await p.keyboard.press('Enter'); await wait(400); await drain();
  await at(K41.pre.king[0] - 18, K41.pre.king[1] + 6, 0); L('near king:', await near()); await p.keyboard.press('Enter'); await wait(400); await drain();
  L('end:', await st());
  // day check: hooks back, no benches, old lantern game paused near the square
  await E('hour = 11; 1'); await wait(1500); await at(K41.sx, K41.sy + 60, 0); await wait(800); await shot('day-square');
  L('errors', errs.slice(0, 8));
  fs.writeFileSync(OUT + 'ep14-run.txt', log.join('\n') + '\n\ncaptions:\n' + caps.join('\n')); await b.close(); })();
