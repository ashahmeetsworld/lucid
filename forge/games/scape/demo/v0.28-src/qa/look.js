const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file:///tmp/v21/PAGE.html', {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  const E = s => p.evaluate(s => __k31.ev(s), s);
  console.log(await E(`JSON.stringify(INTERACT.wild.map((o,i)=>[i,o.label,typeof o.x==='function'?o.x():o.x,typeof o.y==='function'?o.y():o.y, String(o.act).slice(0,160)]).filter(q=>Math.hypot(q[2]-889,q[3]-3653)<40))`));
  await b.close(); })();
