// node mapshot17.js PAGE OUT.png : the page's own overview renderer (__scape.wlMap(3)) -> a raw 1/3-scale map; also prints the roadhouse spot
const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1920, height: 1080}});
  await p.goto('file://' + process.argv[2], {waitUntil: 'domcontentloaded', timeout: 120000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 120000});
  const url = await p.evaluate(() => __scape.wlMap(3)); require('fs').writeFileSync(process.argv[3], Buffer.from(url.split(',')[1], 'base64'));
  console.log(JSON.stringify(await p.evaluate(() => { const h = __scape.V15_STOPS.find(s => s.kind === 'hut'); return h ? [h.x, h.y] : null; }))); await b.close(); })();
