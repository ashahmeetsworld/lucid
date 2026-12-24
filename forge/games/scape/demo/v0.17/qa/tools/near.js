const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + process.argv[2], {waitUntil: 'domcontentloaded', timeout: 120000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 120000});
  console.log(JSON.stringify(await p.evaluate(([x, y, r]) => __scape.WL_OBJ.filter(o => Math.hypot(o.x - x, o.y - y) < r).map(o => [o.s, o.x, o.y, o.tag || '']), [+process.argv[3], +process.argv[4], +process.argv[5]])));
  await b.close(); })();
