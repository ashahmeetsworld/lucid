const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file:///tmp/v21/PAGE.html', {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  const E = s => p.evaluate(s => __k28.ev(s), s);
  console.log(await E(`(() => { scene = 'wild'; const o = []; for (let y = 3420; y <= 3760; y += 20) { let r = (y + '').padEnd(5); for (let x = 300; x <= 960; x += 15) r += free(x, y) ? '.' : '#'; o.push(r); } scene = 'out'; return o.join('\\n'); })()`));
  console.log(await E(`JSON.stringify(WL_GATES.filter(g=>g.to==='out'))`));
  await b.close(); })();
