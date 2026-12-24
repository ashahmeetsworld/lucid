const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 960, height: 720}, deviceScaleFactor: 2}); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => { window.__zoom = 2; });
  await p.goto('file:///tmp/d3rooms/OUT-smell.html'); await p.waitForTimeout(900);
  await p.evaluate(() => { __ent.ENTS.on = false; __ent.ENTS.fade = 0; __ent.ENTS.fadeDir = 0; d3Start(); }); await p.waitForTimeout(4000);
  await p.evaluate(() => { __d3.BOY.x = 400; __d3.BOY.y = 300; __d3.units[1].x = 380; __d3.units[1].y = 312; CAM.snap = true; }); await p.waitForTimeout(400);
  await p.locator('#c').screenshot({path: '/tmp/d3rooms/qa/r1_over.png'}); console.log(JSON.stringify({errs})); await b.close(); })();
