const {chromium} = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}});
  await p.goto('file:///tmp/v21/FINAL.html', {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.evaluate(() => localStorage.clear());
  const E = s => p.evaluate(s => { try { return __k27.ev(s); } catch (e) { return 'ERR ' + e.message; } }, s);
  await p.keyboard.press('Enter'); await p.waitForTimeout(800); await p.keyboard.press('Enter'); await p.waitForTimeout(5000);
  for (const s of process.argv.slice(2)) { if (s.startsWith('W')) { await p.waitForTimeout(+s.slice(1)); continue; } console.log('>', s.slice(0, 80), '\n ', JSON.stringify(await E(s)).slice(0, +(process.env.LIM || 600))); }
  await b.close(); })();
