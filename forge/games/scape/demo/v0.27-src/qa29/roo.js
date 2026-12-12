const {chromium} = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 720}}); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file:///tmp/v21/PAGE.html', {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  const E = s => p.evaluate(s => __k28.ev(s), s), wait = ms => p.waitForTimeout(ms);
  await p.keyboard.press('Enter'); await wait(800); await p.keyboard.press('Enter'); await wait(5000);
  const J = JSON.parse(fs.readFileSync('/tmp/v21/jumps.json')); const snap = JSON.parse(J.find(x => x[0].startsWith('day 1'))[2]);
  for (const [sx, sy, near] of [[225, 170, 'by the crate'], [330, 205, 'away from the crate']]) {
    await E(`Object.assign(story, ${JSON.stringify(snap.story)}); story.talkedGran = true; story.rooster = false; story.hens = false; items.add('feed'); roo.st = 'idle'; roo.t = 1; hour = 9.5; __scape.setScene('out', ${sx}, ${sy}, 3); 1`); await wait(1200);
    const dir = sx < 272 ? 'ArrowRight' : 'ArrowLeft'; await p.keyboard.down(dir); const seen = new Set();
    for (let i = 0; i < 250 && !(await E('QTE27.on')); i++) { await wait(40); const x = await E('hero.x'); if (Math.abs(x - 272) < 40) await p.keyboard.up(dir); }
    await p.keyboard.up(dir);
    for (let i = 0; i < 12; i++) { const t = await p.evaluate(() => { const k = document.getElementById('kc'); return k && k.classList.contains('on') ? k.querySelector('b').textContent : '-'; }); seen.add(t); await wait(60); }
    await p.screenshot({path: `/tmp/clips/roo-${sx}.png`}); await p.keyboard.press('Shift'); await wait(1500);
    console.log(near, 'keycap during the moment:', [...seen].join(','), 'dodged', await E('!!story.rooster || roo.dodged'));
    await E('story.rooster = false; roo.dodged = false; 1'); }
  console.log('errs', errs.slice(0, 3)); await b.close(); })();
