const {chromium} = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + process.argv[2], {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.keyboard.press('Enter'); await p.waitForTimeout(800); await p.keyboard.press('Enter'); await p.waitForTimeout(4000);
  const E = s => p.evaluate(s => __k27.ev(s), s);
  for (const m of ['day', 'night']) { const d = await E(`(() => { const c = document.createElement('canvas'); c.width = 560; c.height = 384; c.getContext('2d').drawImage(img.circle.bg.${m}, 0, 0); return c.toDataURL(); })()`);
    fs.writeFileSync(`/tmp/qa28/circle-${m}.png`, Buffer.from(d.split(',')[1], 'base64')); }
  console.log(await E('img.circle.paint28')); await b.close(); })();
