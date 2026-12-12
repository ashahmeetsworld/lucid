const {chromium} = require('playwright'); const fs = require('fs');
async function run(name, fn) {
  const b = await chromium.launch(); const ctx = await b.newContext({viewport: {width: 1280, height: 720}, recordVideo: {dir: '/tmp/clips/' + name, size: {width: 1280, height: 720}}});
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); const T0 = Date.now();
  await p.goto('file:///tmp/v21/PAGE.html', {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.evaluate(() => { localStorage.clear(); });
  const E = s => p.evaluate(s => __k28.ev(s), s), wait = ms => p.waitForTimeout(ms);
  await p.keyboard.press('Enter'); await wait(800); await p.keyboard.press('Enter'); await wait(5000);
  const J = JSON.parse(fs.readFileSync('/tmp/v21/jumps.json'));
  const marks = await fn(p, E, wait, J, () => (Date.now() - T0) / 1000);
  console.log(name, JSON.stringify(marks), 'errs', errs.slice(0, 3)); await ctx.close(); await b.close();
}
(async () => {
  await run('rooster', async (p, E, wait, J, now) => {
    const snap = JSON.parse(J.find(x => x[0].startsWith('day 1'))[2]);
    await E(`Object.assign(story, ${JSON.stringify(snap.story)}); story.talkedGran = true; items.add('feed'); hour = 9.5; __scape.setScene('out', 225, 170, 3); 1`); await wait(1500);
    const m = {start: now()}; await p.keyboard.down('ArrowRight');
    for (let i = 0; i < 200 && !(await E('QTE27.on')); i++) { await wait(40); if (await E('hero.x') > 262) await p.keyboard.up('ArrowRight'); }
    await p.keyboard.up('ArrowRight'); m.qte = now(); await wait(700); await p.keyboard.press('Shift'); m.shift = now(); await wait(3500); m.end = now();
    m.dodged = await E('!!story.rooster || roo.dodged'); return m; });
  await run('slip', async (p, E, wait, J, now) => {
    const snap = JSON.parse(J.find(x => x[0].startsWith('after him'))[2]);
    await E(`Object.assign(story, ${JSON.stringify(snap.story)}); rune.state = 'open'; hour = 20; 1`);
    const hole = await E('(() => { const d = SCENES.circle.doors[0]; return [(d.x0 + d.x1) / 2, d.y1 + 3]; })()');
    await E(`__scape.setScene('circle', ${hole[0]}, ${hole[1]}, 1); 1`); await wait(300); await p.keyboard.down('ArrowUp'); await wait(500); await p.keyboard.up('ArrowUp'); await wait(1500);
    for (let i = 0; i < 20 && await E('!!(convo || cut)'); i++) { await p.keyboard.press('Enter'); await wait(400); }
    const m = {scene: await E('scene'), start: now()};
    for (let i = 0; i < 400 && !(await E('!!story.slip27')); i++) { await p.keyboard.down(i % 40 < 20 ? 'ArrowRight' : 'ArrowLeft'); await wait(60); await p.keyboard.up(i % 40 < 20 ? 'ArrowRight' : 'ArrowLeft'); }
    m.slip = now(); await wait(3000); await p.keyboard.down('KeyQ'); await wait(1800); await p.keyboard.up('KeyQ'); await wait(1500); m.end = now(); m.got = await E('!!story.slip27'); return m; });
})();
