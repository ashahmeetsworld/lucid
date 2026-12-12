const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + process.argv[2], {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  const E = s => p.evaluate(s => { try { return __k28.ev(s); } catch (e) { return 'ERR ' + e.message; } }, s);
  await p.keyboard.press('Enter'); await p.waitForTimeout(800); await p.keyboard.press('Enter'); await p.waitForTimeout(5000);
  console.log(await E('typeof free + typeof inCity + typeof inHavenW + typeof lightAt + typeof walk28'), await E('free(1460,3670)'), await E('scene'));
  await b.close(); })();
