// Ep 10 "Rain" run: real key presses for every talk/act; travel by short teleports + key walks. node t10.js [PAGE]
const {chromium} = require('playwright'); const fs = require('fs');
const OUT = '/mnt/project-files/scape/qa/m4-ep10/', PAGE = process.argv[2] || '/tmp/ep10/PAGE.html';
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}});
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + PAGE, {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  const E = s => p.evaluate(s => __k36.ev(s), s), wait = ms => p.waitForTimeout(ms);
  const hold = async (k, ms) => { await p.keyboard.down(k); await wait(ms); await p.keyboard.up(k); };
  const hold2 = async (k1, k2, ms) => { await p.keyboard.down(k1); await p.keyboard.down(k2); await wait(ms); await p.keyboard.up(k1); await p.keyboard.up(k2); };
  const log = []; const L = (...a) => { const s = a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' '); log.push(s); console.log(s); };
  const caps = []; const cap = async () => { const s = await E('(sayEl && sayEl.classList.contains("on") ? sayEl.textContent : "") + "|" + (talkEl.classList.contains("on") ? talkLine.textContent : "") + (cardText ? " [card] " + cardText : "")').catch(() => ''); if (s !== '|' && caps[caps.length - 1] !== s) caps.push(s); };
  let sn = 0; const shot = async n => { await p.screenshot({path: OUT + String(++sn).padStart(2, '0') + '-' + n + '.png'}); };
  const busy = () => E('!!(convo || cut || (ch17El && ch17El.classList.contains("on")) || R36.next)');
  const drain = async (mid) => { for (let i = 0; i < 90 && await busy(); i++) { await cap(); if (mid && i === mid.at) await shot(mid.n); if (await E('!!convo')) await p.keyboard.press('Enter'); await wait(await E('!!convo') ? 380 : 500); } await cap(); };
  const act = async (mid) => { await p.keyboard.press('Enter'); await wait(500); await drain(mid); };
  const at = async (x, y, d = 1) => { await E(`hero.x = ${x}; hero.y = ${y}; hero.dir = ${d}; 1`); await wait(250); };
  const near = () => E('(() => { const q = interactNear(); return q ? (typeof q.label === "function" ? q.label() : q.label) : null; })()').catch(() => null);
  const st = () => E('JSON.stringify({sc: scene, x: hero.x|0, y: hero.y|0, h: +hour.toFixed(2), e: E36(), q: questText(), party: party.map(q => q.id)})');
  const J = JSON.parse(fs.readFileSync('/tmp/ep10/jumps.json'));
  await E(`localStorage.setItem(SAVE_KEY, ${JSON.stringify(J[13][2])}); menuGo('cont'); 1`); await wait(3500); await drain();
  L('loaded:', await st());
  L('r24 gated before done:', await E('[keeper24.when(), boss24.when(), INTERACT.wild.filter(q => /onRoad24/.test(String(q.when)) || q.label === "to carry the oil up").length, fr24On()]'));
  // the old gate -> down the rise to the water
  await E(`__scape.setScene('wild', 3640, 1770, 0); 1`); await wait(900); await drain();
  await hold2('ArrowDown', 'ArrowRight', 1400); await wait(300); await shot('flood-seen'); await drain(); L('flood seen:', await st());
  await hold2('ArrowDown', 'ArrowRight', 2500); L('  walked into the flood:', await E('[hero.x|0, hero.y|0, wlBlock(3797,1922)]'));
  await shot('flood-wall');
  // the container: up the rise, in the door
  await E(`__scape.setScene('wild', DOOR36[0], DOOR36[1] + 12, 1); 1`); await wait(800); await hold('ArrowUp', 350); await wait(300); await shot('container-rain');
  L('  at the door:', await st());
  await p.keyboard.press('Enter'); await wait(1400); await drain({at: 1, n: 'arrive'}); L('inside:', await st());
  await shot('room');
  const doAt = async (x, y, d, name) => { await at(x, y, d); L('  near:', await near()); await act(name ? {at: 2, n: name} : null); L('   ->', await st()); };
  await doAt(176, 100, 1, 'kettle');                 // kettle
  await doAt(100, 124, 1, 'stranger');               // the stranger
  await doAt(223, 94, 1);                            // the water (a card)
  await wait(500); await drain({at: 6, n: 'song'}); L('song?', await st());
  await doAt(200, 138, 1, 'ranger-baby');            // the Ranger, holding the baby
  await doAt(244, 98, 1, 'door-read'); await wait(500); await drain({at: 5, n: 'dog'}); L('dog?', await st());
  await doAt(176, 100, 1);                           // kettle again
  await doAt(223, 94, 1); await wait(500); await drain();
  await doAt(100, 124, 1);                           // the stranger, after
  await doAt(244, 98, 1, 'scratch');                 // scratch your name
  await wait(800); await drain(); await wait(7000); await drain({at: 2, n: 'water-down'}); L('end:', await st());
  await shot('room-after');
  await at(223, 96, 1); await hold('ArrowUp', 900); await wait(1200); L('out:', await st()); await shot('out-dusk');
  // the bridge is open
  await E(`__scape.setScene('wild', 3760, 1880, 5); 1`); await wait(800); await hold2('ArrowDown', 'ArrowRight', 1500); L('  over the bridge:', await E('[hero.x|0, hero.y|0, wlBlock(3797,1922), keeper24.when()]'));
  await shot('bridge-open');
  // that night, from the overpass
  await E(`__scape.setScene('wild', 4128, 2470, 0); 1`); await wait(800); await hold('ArrowRight', 300); await E('hero.y = 2560; 1'); await hold('ArrowDown', 400); await wait(500); await drain({at: 4, n: 'overpass'}); L('overpass:', await st());
  await shot('after');
  L('errors', errs.slice(0, 8));
  fs.writeFileSync(OUT + 'ep10-run.txt', log.join('\n') + '\n\ncaptions:\n' + caps.join('\n')); await b.close(); })();
