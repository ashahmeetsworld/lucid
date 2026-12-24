const {chromium} = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file:///tmp/v21/PAGE.html', {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.evaluate(() => localStorage.clear());
  const E = s => p.evaluate(s => __k31.ev(s), s), wait = ms => p.waitForTimeout(ms);
  await p.keyboard.press('Enter'); await wait(800); await p.keyboard.press('Enter'); await wait(5000);
  const J = JSON.parse(fs.readFileSync('/tmp/v21/jumps.json'));
  for (const mode of ['plain', 'd3']) {
    const snap = JSON.parse(J[4][2]); await E(`Object.assign(story, ${JSON.stringify(snap.story)}); hour = 8; dogC.on = true; ${mode === 'd3' ? 'story.d3am = true; story.d3s31 = 1;' : ''} 1`);
    await E(`__scape.setScene('out', 14, 262, 3); 1`); await wait(800);
    await p.keyboard.down('ArrowLeft'); await wait(1500); await p.keyboard.up('ArrowLeft'); await wait(1200);
    console.log(mode, await E('[scene, hero.x|0, hero.y|0, !!pending, dogC.x|0, dogC.y|0]'));
  }
  await b.close(); })();
