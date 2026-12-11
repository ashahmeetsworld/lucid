const {chromium} = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}});
  await p.goto('file:///tmp/v21/FINAL.html', {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.evaluate(() => localStorage.clear());
  const E = s => p.evaluate(s => { try { return __k27.ev(s); } catch (e) { return 'ERR ' + e.message; } }, s);
  await p.keyboard.press('Enter'); await p.waitForTimeout(800); await p.keyboard.press('Enter'); await p.waitForTimeout(5000);
  const st = async t => console.log(t, JSON.stringify(await E('[scene, Math.round(hero.x), Math.round(hero.y), !!cut, !!convo, uiOpen(), v17Frozen ? v17Frozen(0) : null, keys.up, document.body.className, sayEl.className]')));
  await st('start'); console.log('fps', await p.evaluate(() => new Promise(r => { let n = 0; const t0 = performance.now(); const f = () => { n++; if (performance.now() - t0 < 2000) requestAnimationFrame(f); else r(n / 2); }; requestAnimationFrame(f); }))); await p.keyboard.down('ArrowRight'); await p.waitForTimeout(600); await p.keyboard.up('ArrowRight'); await st('after right');
  await E("Object.assign(story, {day: 3, dogGone: true, ambush: true, dungeon1Done: true}); Object.assign(S17(), {keep: 'x', atGate: true, vouched: true, chair: true, shedOK: true, shedSeen: true, hd: 1, boards: 1, boardHd: 0}); __scape.setScene('shed17', 114, 130, 1); hour = 9.5; 1");
  await p.waitForTimeout(800); await st('in shed'); await p.keyboard.down('ArrowUp'); await p.waitForTimeout(600); await p.keyboard.up('ArrowUp'); await st('after up');
  await b.close(); })();
