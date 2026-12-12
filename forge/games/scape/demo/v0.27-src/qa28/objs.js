const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + process.argv[2], {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  const E = s => p.evaluate(s => __k27.ev(s), s);
  console.log(await E(`(() => { const c = {}; for (const o of WL_OBJ) { if (o.gone) continue; const k = o.s + (o.tag ? '/' + o.tag : '') + (brkOk(o) ? '*' : ''); c[k] = (c[k] || 0) + 1; } return JSON.stringify(Object.entries(c).sort((a, b) => b[1] - a[1])); })()`));
  await b.close(); })();
