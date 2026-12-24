// node shot.js page.html outdir spots.json  (spots: [{n, sc, x, y, d, h, pre, post, ms}])
const {chromium} = require('playwright'); const fs = require('fs');
const [PAGE, OUT, SPF] = process.argv.slice(2); fs.mkdirSync(OUT, {recursive: true});
const SPOTS = JSON.parse(fs.readFileSync(SPF, 'utf8'));
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1920, height: 1080}, deviceScaleFactor: 1});
  const errs = []; p.on('pageerror', e => errs.push('PAGEERR ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text()); });
  await p.goto('file://' + PAGE, {waitUntil: 'domcontentloaded', timeout: 120000});
  await p.waitForFunction(() => window.__scape && window.__scape.FOLK && window.__scape.wlReady, null, {timeout: 120000});
  await p.evaluate(() => { localStorage.clear(); __scape.newGame(); });
  await p.waitForTimeout(1500);
  for (let i = 0; i < 20; i++) { const c = await p.evaluate(() => !!__scape.convo); if (!c) break; await p.keyboard.press('Enter'); await p.waitForTimeout(200); }
  for (const s of SPOTS) {
    if (s.pre) await p.evaluate(c => eval(c), s.pre);
    await p.evaluate(([sc, x, y, d, h]) => { __scape.setScene(sc, x, y, d); if (h != null) __scape.setHour(h); }, [s.sc || 'wild', s.x, s.y, s.d ?? 1, s.h ?? 11]);
    await p.waitForTimeout(s.ms || 2200);
    await p.evaluate(h => { if (h != null) __scape.setHour(h); }, s.h ?? 11);
    if (s.post) await p.evaluate(c => eval(c), s.post);
    if (s.keys) for (const [k, ms] of s.keys) { await p.keyboard.down(k); await p.waitForTimeout(ms); await p.keyboard.up(k); await p.waitForTimeout(300); }
    await p.evaluate(() => { const e = document.getElementById('say'); if (e) { e.style.transition = 'none'; e.classList.remove('on'); } });   // the start-of-game toast and any line: dismissed
    await p.waitForTimeout(350);
    const info = await p.evaluate(() => ({scene: __scape.scene, x: Math.round(__scape.hero.x), y: Math.round(__scape.hero.y), hour: +__scape.hour.toFixed(2), dream: +(__scape.dream || 0).toFixed(3)}));
    if (s.n) await p.screenshot({path: OUT + '/' + s.n + '.png'});
    console.log(s.n, JSON.stringify(info));
  }
  console.log('errors', JSON.stringify(errs.slice(0, 10)));
  await b.close();
})();
