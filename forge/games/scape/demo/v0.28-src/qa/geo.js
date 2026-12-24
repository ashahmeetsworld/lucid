const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file:///tmp/v21/PAGE.html', {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  const E = s => p.evaluate(s => __k28.ev(s), s);
  console.log(await E(`JSON.stringify({WR: WL_HOLES.ranch, DAM: [DAM.x, DAM.y, DAM.edge], GRAVE, gran: [gran.x, gran.y], J2})`));
  console.log(await E(`JSON.stringify(WL_GATES ? WL_GATES.map(g => [g.to, g.x0, g.y0, g.x1, g.y1, g.side]).slice(0, 12) : 0)`));
  // what lies around the ranch: regions on a 120px grid in a box
  console.log(await E(`(() => { const W = WL_HOLES.ranch, out = []; for (let y = W.y - 900; y < W.y + 900; y += 150) { let r = ''; for (let x = W.x - 1100; x < W.x + 1500; x += 150) { const n = wlRegion(x, y) || '?'; r += (free(x,y)?' ':'#') + n.replace(/^The |^A /,'').slice(0, 7).padEnd(8); } out.push((y|0) + ' ' + r); } return out.join('\\n'); })()`));
  await b.close(); })();
