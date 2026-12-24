const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file:///tmp/v21/PAGE.html', {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  const E = s => p.evaluate(s => __k28.ev(s), s);
  console.log(await E(`JSON.stringify(WL_PLACES.map((q,i)=>[i,q[0],q[1]|0,q[2]|0]).filter(q=>q[2]>150&&q[2]<1500&&q[3]>3250&&q[3]<4050&&!/tree|bush|grass|rock|flower|fern|mush|reed/.test(String(q[1])))) `));
  console.log(await E(`JSON.stringify(Object.keys(WL_PLACES[0]))`));
  console.log(await E(`JSON.stringify(INTERACT.wild.filter(o=>{const x=typeof o.x==='function'?o.x():o.x,y=typeof o.y==='function'?o.y():o.y;return x>150&&x<2200&&y>3000&&y<4100}).map(o=>[o.label,typeof o.x==='function'?o.x():o.x,typeof o.y==='function'?o.y():o.y]))`));
  await b.close(); })();
