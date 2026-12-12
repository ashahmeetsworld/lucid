const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + process.argv[2], {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.keyboard.press('Enter'); await p.waitForTimeout(800); await p.keyboard.press('Enter'); await p.waitForTimeout(4000);
  const E = s => p.evaluate(s => __k27.ev(s), s);
  await E("__scape.setScene('wild', 2664, 2560, 0); 1"); await p.waitForTimeout(300);
  console.log(await E("JSON.stringify(WL_SEGS.map((s,i)=>[i,s.k,s.hw,s.ax|0,s.ay|0,s.bx|0,s.by|0,s.src||s.id||'']).filter(s=>Math.min(Math.hypot(s[3]-2664,s[4]-2472),Math.hypot(s[5]-2664,s[6]-2472))<500))"));
  await b.close(); })();
