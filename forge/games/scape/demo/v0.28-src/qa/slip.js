const {chromium} = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}});
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + process.argv[2], {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.evaluate(() => { localStorage.clear(); window.ScapeGrade && (ScapeGrade.apply = () => false); });
  const E = s => p.evaluate(s => __k28.ev(s), s), wait = ms => p.waitForTimeout(ms);
  const hold = async (k, ms) => { await p.keyboard.down(k); await wait(ms); await p.keyboard.up(k); };
  const drain = async () => { for (let i = 0; i < 30 && await E('!!(convo || cut)'); i++) { await p.keyboard.press('Enter'); await wait(350); } };
  await p.keyboard.press('Enter'); await wait(800); await p.keyboard.press('Enter'); await wait(5000);
  const J = JSON.parse(fs.readFileSync('/tmp/v21/jumps.json')); const snap = JSON.parse(J.find(x => x[0] === 'sleep: day 3 begins')[2]);
  await E(`Object.assign(story, ${JSON.stringify(snap.story)}); story.d3am = true; hour = 16.9; 1`);
  const g = await E('[gran.x, gran.y]'); await E(`__scape.setScene('out', ${g[0]}, ${g[1] + 14}, 1); 1`); await wait(300); await p.keyboard.press('Enter'); await wait(400); await drain();
  console.log('d3talk', await E('!!story.d3talk'));
  const d0 = await E('[dogS.x, dogS.y]'); await E(`__scape.setScene('out', ${d0[0] + 14}, ${d0[1] + 4}, 2); 1`); await wait(200); await p.keyboard.press('Enter'); await wait(400); await drain();
  await E(`__scape.setScene('out', 448, 24, 1); 1`); await hold('ArrowUp', 600); await wait(900); console.log('scene', await E('scene'), 'dog', await E('dogC.on'));
  const D = await E('[DAM.x, DAM.y, DAM.edge[0], DAM.edge[1]]'); console.log('DAM', D);
  const st = await E(`(() => { for (let r = 460; r < 700; r += 10) for (let a = 0; a < 6.28; a += .3) { const x = ${D[0]} + Math.cos(a) * r, y = ${D[1]} + Math.sin(a) * r; if (free(x, y) && walk28(x, y, ${D[2]} - 20, ${D[3]} + 10)) return [x | 0, y | 0]; } return null; })()`);
  console.log('start', st); await E(`__scape.setScene('wild', ${st[0]}, ${st[1]}, 0); dogC.x = hero.x - 10; dogC.y = hero.y; 1`); await wait(500);
  const h0 = await E('hour'); let tR = null, tD = null, cap = [];
  for (let i = 0; i < 200; i++) { const [hx, hy] = await E('[hero.x, hero.y]'), tx = D[2] - 20, ty = D[3] + 10;
    const k = Math.abs(tx - hx) > Math.abs(ty - hy) ? (tx > hx ? 'ArrowRight' : 'ArrowLeft') : (ty > hy ? 'ArrowDown' : 'ArrowUp');
    if (Math.hypot(tx - hx, ty - hy) > 14) await hold(k, 200); else await wait(200);
    const s = await E('sayEl && sayEl.classList.contains("on") ? sayEl.textContent : ""').catch(() => ''); if (s && !cap.includes(s)) { cap.push(s); console.log('caption:', s.slice(0, 90)); }
    if (!tR && await E('DAM27.ready')) { tR = Date.now(); console.log('ready at hour', await E('hour.toFixed(2)')); }
    if (tR && !tD && await E('hour >= 18.25')) { tD = Date.now(); console.log('dusk after', ((tD - tR) / 1000).toFixed(1), 's'); }
    if (await E('scene') === 'ambush') { console.log('AMBUSH starts, hour', await E('hour.toFixed(2)')); break; } }
  if (await E('scene') !== 'ambush') { const pt = await E(`(() => { for (let dx = 40; dx < 160; dx += 10) for (let dy = -30; dy <= 30; dy += 10) { const x = ${D[2]} - 20 - dx, y = ${D[3]} + 10 + dy; if (free(x, y) && walk28(x, y, ${D[2]} - 20, ${D[3]} + 10)) return [x, y]; } })()`); console.log('walk-in from', pt); await E(`__scape.setScene('wild', ${pt[0]}, ${pt[1]}, 3); dogC.x = hero.x - 10; dogC.y = hero.y; 1`); for (let i = 0; i < 30 && await E('scene') !== 'ambush'; i++) { const [hx, hy] = await E('[hero.x, hero.y]'); await hold(Math.abs(D[2] - 20 - hx) > Math.abs(D[3] + 10 - hy) ? (D[2] - 20 > hx ? 'ArrowRight' : 'ArrowLeft') : (D[3] + 10 > hy ? 'ArrowDown' : 'ArrowUp'), 200); } console.log('after walk-in scene', await E('scene'), 'hour', await E('hour.toFixed(2)')); }

  await wait(1500); await drain(); console.log('scene', await E('scene'), 'stage', await E('amb.stage'));
  await E('ambWave(1); 1'); await wait(500); await E('ambWave(2); 1'); console.log('stage now', await E('amb.stage'));
  const K = s => p.evaluate(s => __k30.ev(s), s);
  let pr = null; for (let i = 0; i < 40; i++) { await wait(250); await drain(); if (await K('SLIP30.dam') === 1) { pr = i; break; } }
  console.log('prompt dam', await K('SLIP30.dam'), 'keycap', await E('kcEl.classList.contains("on") ? kcEl.textContent : "-"'), 'meter shown?', await K('slip30Seen()'));
  await p.screenshot({path: '/tmp/qa30/dam-prompt.png'});
  await p.keyboard.press('q'); await wait(400);
  console.log('after Q: dam', await K('SLIP30.dam'), 'slip.on', await E('slip.on'), 'meter', await E('slip.meter.toFixed(2)'));
  await wait(800); await p.keyboard.press('q'); await wait(400);
  console.log('Q again (should stay on): slip.on', await E('slip.on'), 'meter', await E('slip.meter.toFixed(2)'));
  await p.screenshot({path: '/tmp/qa30/dam-slip.png'});
  const t0 = Date.now(); for (let i = 0; i < 60 && await K('SLIP30.dam') !== 3; i++) await wait(300);
  console.log('drained after', ((Date.now() - t0) / 1000 + 1.6).toFixed(1), 's; dam', await K('SLIP30.dam'), 'amb.fin', await E('amb.fin'), 'slipSeen', await E('!!story.slipSeen30'));
  await wait(9000); console.log('dog dead', await E('dogC.dead'), 'alone', await E('amb.alone'), 'meter', await E('slip.meter.toFixed(2)'));
  await p.keyboard.press('q'); await wait(200); console.log('Q when empty: slip.on', await E('slip.on'), 'shimmer', await E('slip.shimmer.toFixed(2)'));
  await p.screenshot({path: '/tmp/qa30/dam-empty.png'});
  console.log('errs', errs.slice(0, 5)); await b.close(); })();
