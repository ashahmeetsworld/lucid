// dog cut off by water: boy on one side, dog across; real keys walk the boy; dog must rejoin (< 70 px) and never stand in water
const {chromium} = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}});
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + process.argv[2], {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.evaluate(() => { localStorage.clear(); window.ScapeGrade && (ScapeGrade.apply = () => false); });
  const E = s => p.evaluate(s => __k27.ev(s), s), wait = ms => p.waitForTimeout(ms);
  const hold = async (k, ms) => { await p.keyboard.down(k); await wait(ms); await p.keyboard.up(k); };
  await p.keyboard.press('Enter'); await wait(800); await p.keyboard.press('Enter'); await wait(5000);
  await E("Object.assign(story, {awake: true, talkedGran: true, day: 1, hasDog: true, hour: 10}); dogC.on = true; dogC.st = 'heel'; __scape.setScene('wild', 1050, 3010, 0); 1"); await wait(500);
  // pairs: free A, free B ~50-70 px apart across water (straight line wet), A has 60 px free run west/east for the walk
  const pairs = await E(`(() => { const o = []; for (let y = 100; y < 4000 && o.length < 6; y += 13) for (let x = 100; x < 6100 && o.length < 6; x += 13) { if (!(bits21(x + 20, y) & 1) && !(bits21(x, y + 20) & 1) && !(bits21(x - 20, y) & 1) && !(bits21(x, y - 20) & 1)) continue;
      if (!free(x, y) || (bits21(x, y) & 1)) continue; for (const [dx, dy] of [[0, 50], [50, 0], [0, -50], [-50, 0], [0, 80], [80, 0], [0, -80], [-80, 0]]) { const bx = x + dx, by = y + dy;
        if (!free(bx, by) || (bits21(bx, by) & 1)) continue; let wet = 0; for (let k = 1; k < 10; k++) if (bits21((x + dx * k / 10) | 0, (y + dy * k / 10) | 0) & 1) wet++;
        if (wet >= 3 && !f14clear(x, y, bx, by) && !o.some(q => Math.hypot(q[0] - x, q[1] - y) < 400)) { o.push([x, y, bx, by, dx > 0 ? 'ArrowLeft' : dx < 0 ? 'ArrowRight' : dy > 0 ? 'ArrowUp' : 'ArrowDown']); break; } } } return o; })()`);
  console.log('pairs', JSON.stringify(pairs));
  const res = [];
  for (const [ax, ay, bx, by, away] of pairs) {
    await E(`__scape.setScene('wild', ${ax}, ${ay}, 0); trail14.length = 0; 1`); await wait(300);
    await hold(away, 700); await hold('ArrowRight', 400);           // lay a trail on his own side
    await E(`dogC.on = true; dogC.st = 'heel'; dogC.mode14 = 'go'; dogC.x = ${bx}; dogC.y = ${by}; dogC.vx = dogC.vy = 0; window.__dw = {wet: 0, n: 0, close: -1, t0: performance.now()};
      (function f() { if (__dw.stop) return; __dw.n++;  if (bits21(dogC.x | 0, dogC.y | 0) & 1 && !c21Road(dogC.x | 0, dogC.y | 0)) __dw.wet++; if (__dw.close < 0 && Math.hypot(dogC.x - hero.x, dogC.y - hero.y) < 70 && f14clear(dogC.x, dogC.y, hero.x, hero.y)) __dw.close = (performance.now() - __dw.t0) / 1000; requestAnimationFrame(f); })(); 1`);
    await hold(away, 1000); await wait(8000);
    const dbg = await E('(m => JSON.stringify({who: fol28Who(dogC), in28: dogC.in28, st: dogC.st, mode: dogC.mode14, m: m && {via: m.via, stuck: m.stuck, best: m.best}, dog: [dogC.x|0, dogC.y|0], hero: [hero.x|0, hero.y|0], tr: trail14.length, sc: scene, ff: f14free(dogC.x, dogC.y)}))(FOL28.get(dogC))'); console.log(dbg);
    const r = await E('__dw.stop = 1, [__dw.close, __dw.wet, __dw.n, Math.round(Math.hypot(dogC.x - hero.x, dogC.y - hero.y))]'); res.push(r); console.log('pair', ax, ay, '-> rejoin s', r[0], 'wet frames', r[1], '/', r[2], 'end dist', r[3]); }
  await p.screenshot({path: '/tmp/qa28/dogw.png'}); console.log('errs', errs.slice(0, 3)); await b.close(); })();
