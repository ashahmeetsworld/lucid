const {chromium} = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1920, height: 1080}});
  const msgs = []; p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') msgs.push(m.type() + ': ' + m.text()); }); p.on('pageerror', e => msgs.push('PAGEERR ' + e.message));
  await p.goto('file://' + process.argv[2], {waitUntil: 'domcontentloaded', timeout: 120000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 60000}).catch(e => msgs.push("NOT READY"));
  await p.waitForTimeout(1500);
  console.log(msgs.join('\n') || 'no console errors/warnings');
  await b.close();
})();
