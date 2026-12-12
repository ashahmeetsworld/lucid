const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file:///tmp/v21/PAGE.html', {waitUntil:'domcontentloaded', timeout:180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout:180000});
  await p.keyboard.press('Enter'); await p.waitForTimeout(800); await p.keyboard.press('Enter'); await p.waitForTimeout(5000);
  const E = s => p.evaluate(s => __k31.ev(s), s);
  await E(`__scape.setScene('out', 240, 200, 1); 1`); await p.waitForTimeout(500);
  console.log(await E(`(() => { const r = []; for (let dy = 10; dy <= 26; dy += 2) r.push(dy + ':' + (free(gran.x, gran.y + dy) ? 'o' : 'X')); for (let dx = 10; dx <= 26; dx += 4) r.push('side' + dx + ':' + (free(gran.x + dx, gran.y) ? 'o' : 'X') + (free(gran.x - dx, gran.y) ? 'o' : 'X')); return r.join(' ') + ' gran ' + [gran.x|0, gran.y|0, scene]; })()`));
  await b.close(); })();
