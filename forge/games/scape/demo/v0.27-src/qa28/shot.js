const {chromium} = require('playwright');
(async () => { const [,, page, out, ...pts] = process.argv; const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 720}});
  await p.goto('file://' + page, {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.evaluate(() => { localStorage.clear(); window.ScapeGrade && (ScapeGrade.apply = () => false); });
  await p.keyboard.press('Enter'); await p.waitForTimeout(800); await p.keyboard.press('Enter'); await p.waitForTimeout(4000);
  const E = s => p.evaluate(s => __k27.ev(s), s);
  for (let i = 0; i < pts.length; i++) { const [x, y, h] = pts[i].split(',').map(Number);
    await E(`Object.assign(story, {awake: true, talkedGran: true, hour: ${h || 11}}); __scape.setScene('wild', ${x}, ${y}, 0); 1`); await p.waitForTimeout(1500);
    await p.screenshot({path: `${out}-${i}.png`}); }
  await b.close(); })();
