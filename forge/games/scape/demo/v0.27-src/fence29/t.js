const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 720}});
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file:///tmp/v21/PAGE.html', {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.evaluate(() => { localStorage.clear(); });
  const E = s => p.evaluate(s => __k28.ev(s), s), wait = ms => p.waitForTimeout(ms);
  const hold = async (k, ms) => { await p.keyboard.down(k); await wait(ms); await p.keyboard.up(k); };
  await p.keyboard.press('Enter'); await wait(800); await p.keyboard.press('Enter'); await wait(6000);
  const J = JSON.parse(require('fs').readFileSync('/tmp/v21/jumps.json')); const snap = JSON.parse(J.find(x => x[0] === process.argv[2])[2]); await E(`Object.assign(story, ${JSON.stringify(snap.story)}); hour = 10; 1`);
  const tries = [['north behind the house', 200, 40, 'ArrowUp'], ['north behind the house 2', 300, 40, 'ArrowUp'], ['west fence', 40, 80, 'ArrowLeft'], ['west top', 30, 75, 'ArrowLeft'], ['west fence low', 40, 240, 'ArrowLeft'],
    ['east fence', 440, 60, 'ArrowRight'], ['east woods', 420, 200, 'ArrowRight'], ['south field fence', 300, 260, 'ArrowDown'], ['south woods', 130, 250, 'ArrowDown'], ['south woods E', 420, 250, 'ArrowDown'],
    ['N gate still works', 448, 40, 'ArrowUp'], ['W gate still works', 14, 262, 'ArrowLeft'], ['W gate low', 40, 286, 'ArrowLeft'], ['W gate track', 45, 266, 'ArrowLeft']];
  for (const [n, x, y, k] of tries) { await E(`__scape.setScene('out', ${x}, ${y}, 1); 1`); await wait(400); await hold(k, 2200); await wait(700);
    const s = await E('[scene, Math.round(hero.x), Math.round(hero.y)]'); console.log(n.padEnd(26), JSON.stringify(s));
    if (s[0] === 'out' && /fence/.test(n)) await p.screenshot({path: `/tmp/fence/shot-${n.replace(/ /g, '-')}.png`}); }
  await E(`__scape.setScene('out', 240, 200, 1); hour = 21.5; 1`); await wait(1500); await p.screenshot({path: '/tmp/fence/shot-night.png'});
  console.log('errs', errs.slice(0, 3)); await b.close(); })();
