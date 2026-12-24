// screenshot of the entrance at the picture's framing (720x720, whole composition = 360 world px at zoom 2), dsf 2
const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 720, height: 720}, deviceScaleFactor: 2}); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => { window.__zoom = 2; });
  await p.goto('file:///tmp/d3rooms/OUT-smell.html'); await p.waitForTimeout(1500);
  await p.evaluate(() => { __d3.BOY.x = 400; __d3.BOY.y = 360; __d3.units[1].x = 382; __d3.units[1].y = 388; });
  await p.waitForTimeout(800);
  await p.locator('#c').screenshot({path: process.argv[2] || '/tmp/d3rooms/ent/shot.png'}); console.log(JSON.stringify({errs, cam: await p.evaluate(() => __d3.cam)})); await b.close(); })();
