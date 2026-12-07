const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + process.argv[2], {waitUntil: 'domcontentloaded', timeout: 120000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 120000});
  console.log(JSON.stringify(await p.evaluate(() => __scape.V15_STOPS.map(s => [s.id, s.kind, s.x, s.y]))));
  await b.close(); })();
