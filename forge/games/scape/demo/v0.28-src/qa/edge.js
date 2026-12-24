const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file:///tmp/v21/PAGE.html', {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  const E = s => p.evaluate(s => __k31.ev(s), s);
  console.log(await E(`(() => { scene = 'wild'; const o = []; for (let y = 3990; y <= 4080; y += 6) { let r = (y + '').padEnd(5); for (let x = 300; x <= 900; x += 12) r += free(x, y) ? '.' : '#'; o.push(r); } return o.join('\\n') + '\\nWL.h ' + WL.h; })()`));
  await b.close(); })();
