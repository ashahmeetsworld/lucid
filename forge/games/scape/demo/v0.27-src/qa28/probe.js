const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + process.argv[2], {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.keyboard.press('Enter'); await p.waitForTimeout(800); await p.keyboard.press('Enter'); await p.waitForTimeout(4000);
  const E = s => p.evaluate(s => __k27.ev(s), s);
  await E("__scape.setScene('wild', 1050, 3010, 0); 1"); await p.waitForTimeout(300);
  console.log(await E(`(() => { let w = 0, wf = 0, f = 0; for (let y = 2300; y < 4000; y += 20) for (let x = 200; x < 3200; x += 20) { if (bits21(x, y) & 1) { w++; if (free(x, y)) wf++; } else if (free(x, y)) f++; } return {w, wf, f, scene, WLw: WL.w}; })()`));
  await b.close(); })();
