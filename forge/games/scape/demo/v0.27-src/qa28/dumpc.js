const {chromium} = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + process.argv[2], {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  const E = s => p.evaluate(s => __k27.ev(s), s);
  console.log(await E('JSON.stringify([WL_HOLES.circle, Object.keys(img.circle.bg), img.circle.bg.day.width, img.circle.bg.day.height])'));
  const d = await E("(() => { const c = document.createElement('canvas'); c.width = img.circle.bg.day.width; c.height = img.circle.bg.day.height; c.getContext('2d').drawImage(img.circle.bg.day, 0, 0); return c.toDataURL(); })()");
  fs.writeFileSync('/tmp/qa28/circle-bg.png', Buffer.from(d.split(',')[1], 'base64')); await b.close(); })();
