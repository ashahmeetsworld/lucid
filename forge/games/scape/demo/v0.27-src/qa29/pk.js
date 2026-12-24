const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file:///tmp/v21/PAGE.html', {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.keyboard.press('Enter'); await p.waitForTimeout(800); await p.keyboard.press('Enter'); await p.waitForTimeout(5000);
  console.log(await p.evaluate(() => __k28.ev(`(() => { const o = {}; story.dogGone = false; story.day = 2; for (const k of ['pip','moss']) o[k + 'Before'] = pk22Spirit(k, 100, 100, 0).start; story.dogGone = true; story.day = 4; for (const k of ['pip','moss']) o[k + 'After'] = pk22Spirit(k, 100, 100, 0).start; return JSON.stringify(o); })()`)));
  await b.close(); })();
