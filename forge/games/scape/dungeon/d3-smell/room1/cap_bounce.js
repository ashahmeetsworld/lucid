const {chromium} = require('playwright'); const {makeBot} = require('./bot.js');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 720}, deviceScaleFactor: 2}); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file:///tmp/d3rooms/OUT-smell.html'); await p.waitForTimeout(700);
  // harness: the moment a blow glances off a spirit in the fumes, hold the frame (for the still only)
  await p.evaluate(() => { window.__held = 0; const w = () => { if (!window.__held && window.__arm && __d3.mode === 'play' && __d3.spirits.some(s => s.dflash > .2 && s.state !== 'calm')) { window.__held = 1; mode = 'paused'; } requestAnimationFrame(w); }; requestAnimationFrame(w); });
  const bot = makeBot(p), t0 = Date.now(); let n = 0;
  while (Date.now() - t0 < 60000 && n < 3) { const now = Date.now() - t0; if (now > 5000) await p.evaluate(() => { window.__arm = 1; });
    if (await p.evaluate(() => window.__held === 1)) { await bot.release(); await p.waitForTimeout(80); await p.screenshot({path: `/tmp/d3rooms/qa/b${n}.png`}); n++; await p.evaluate(() => { mode = 'play'; window.__held = 2; setTimeout(() => { window.__held = 0; }, 2500); }); }
    else await bot.tick(now); await p.waitForTimeout(25); }
  console.log(n, errs); await b.close(); })();
