const {chromium} = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + process.argv[2], {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  const E = s => p.evaluate(s => { try { return __k28.ev(s); } catch (e) { return 'ERR ' + e.message; } }, s);
  await p.keyboard.press('Enter'); await p.waitForTimeout(800); await p.keyboard.press('Enter'); await p.waitForTimeout(5000);
  const J = JSON.parse(fs.readFileSync('/tmp/v21/jumps.json')); const snap = JSON.parse(J.find(x => x[0].startsWith('1.34'))[2]);
  await E(`Object.assign(story, ${JSON.stringify(snap.story)}); story.dogGone = true; __scape.setScene('wild', 1460, 3670, 0); 1`); await p.waitForTimeout(400);
  console.log(await E(`(() => { const o = {tries: 0, spawned: 0, members: 0, unreach: 0, nearWater: 0}; hour = 23.5; cut = null; convo = null;
    for (let n = 0; n < 4000 && o.tries < 300; n++) { const x = 600 + Math.random() * 5000, y = 300 + Math.random() * 3600; hero.x = x; hero.y = y;
      if (!free(x, y) || !nightActive() || lightAt(x, y)) continue; o.tries++;
      let w = false; for (let a = 0; a < 6.28 && !w; a += .4) if (wlBlock((x + Math.cos(a) * 170) | 0, (y + Math.sin(a) * 110) | 0)) w = true; if (w) o.nearWater++;
      nightReset(); NIGHT17.cd = 0; nightStep(.016); const P = NIGHT17.pack.filter(m => m.st !== 'still'); if (P.length) o.spawned++; o.members += P.length; o.unreach += P.filter(m => !walk28(x, y, m.x, m.y)).length; }
    nightReset(); return JSON.stringify(o); })()`));
  await b.close(); })();
