// quick look: node shot.js out.html outdir
const {chromium} = require('playwright'); const [,, F, O] = process.argv;
(async () => { const b = await chromium.launch(), p = await b.newPage({viewport: {width: 1280, height: 720}}), E = []; p.on('pageerror', e => E.push(e.message)); p.on('console', m => m.type() === 'error' && E.push(m.text()));
  await p.goto('file://' + F, {waitUntil: 'load'}); await p.waitForTimeout(1800); await p.screenshot({path: O + '/e1.png'}); console.log(await p.evaluate(() => [SC, VW, VH, innerHeight / 270]));
  await p.keyboard.down('KeyW'); await p.waitForTimeout(1100); await p.screenshot({path: O + '/e2.png'}); await p.waitForFunction(() => !window.__entOn, null, {timeout: 9000}).catch(() => E.push('did not get in')); await p.waitForTimeout(1200); await p.keyboard.up('KeyW');
  await p.screenshot({path: O + '/r1.png'}); await p.waitForFunction(() => __d2.D2.rings.some(r => r.t > .35), null, {timeout: 9000}).catch(() => {}); await p.screenshot({path: O + '/r2.png'});
  await p.waitForFunction(() => __d2.spirits.some(s => s.state === 'windup' && s.t < .5), null, {timeout: 15000}).catch(() => {}); await p.screenshot({path: O + '/r3.png'});
  console.log(JSON.stringify(await p.evaluate(() => ({m: __d2.mode, st: __d2.D2.stat, sp: __d2.spirits.map(s => [s.kind, s.state, s.x | 0, s.y | 0]), b: [BOY.x | 0, BOY.y | 0]}))), 'errors', E); await b.close(); })();
