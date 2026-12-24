const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file:///tmp/v21/PAGE.html', {waitUntil:'domcontentloaded', timeout:180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout:180000});
  await p.keyboard.press('Enter'); await p.waitForTimeout(800); await p.keyboard.press('Enter'); await p.waitForTimeout(5000);
  const E = s => p.evaluate(s => __k31.ev(s), s);
  await E(`__scape.setScene('out', 240, 200, 1); 1`); await p.waitForTimeout(500);
  // ascii map of the yard, 8px cells
  console.log(await E(`(() => { let o=''; for (let y=100;y<300;y+=8){ let r=''; for(let x=0;x<480;x+=8) r+= free(x,y)?'.':'#'; o+=y+' '+r+'\\n'; } return o; })()`));
  await b.close(); })();
