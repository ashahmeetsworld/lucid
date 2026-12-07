const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1920, height: 1080}});
  await p.goto('file:///tmp/v15w/out/the-ranch-v0.15.html', {waitUntil: 'domcontentloaded', timeout: 120000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 120000});
  const url = await p.evaluate(() => __scape.wlMap(3)); require('fs').writeFileSync('/tmp/v15w/out/map-raw.png', Buffer.from(url.split(',')[1], 'base64')); await b.close(); })();
