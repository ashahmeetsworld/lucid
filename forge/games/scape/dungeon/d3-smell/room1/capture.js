// The four stills (deviceScaleFactor 2) and the clip (CDP screencast JPEG frames at true speed), from a fresh load, real keys.
const {chromium} = require('playwright'); const {makeBot, snap} = require('./bot.js'); const fs = require('fs');
const OUT = '/tmp/d3rooms/cap'; fs.mkdirSync(OUT + '/frames', {recursive: true});
(async () => { const b = await chromium.launch(); const errs = [];
  // ---- stills
  { const p = await b.newPage({viewport: {width: 1280, height: 720}, deviceScaleFactor: 2}); p.on('pageerror', e => errs.push(e.message));
    await p.goto('file:///tmp/d3rooms/OUT-smell.html'); await p.waitForTimeout(700);
    const bot = makeBot(p), t0 = Date.now(); let prev = null, got = {}, st;
    while (Date.now() - t0 < 240000) { const now = Date.now() - t0;
      if (!got.start && now > 2600) { await bot.release(); await p.waitForTimeout(150); await p.screenshot({path: OUT + '/01-start.png'}); got.start = 1; }
      st = await bot.tick(now); if (st.mode === 'over') break;
      if (prev && st.D.b > prev.D.b && !got.bounce && st.t > 4) { await p.waitForTimeout(30); await p.screenshot({path: OUT + '/02-fumes-bounce.png'}); got.bounce = 1; }
      if (prev && st.D.cl > prev.D.cl && !got.revert) { await p.waitForTimeout(380); await p.screenshot({path: OUT + '/03-revert-to-blue.png'}); got.revert = 1; }
      if (st.exit && !got.clear && await p.evaluate(() => __d3.D3.exitK > .95)) { await bot.release(); await p.waitForTimeout(200); await p.screenshot({path: OUT + '/04-room-cleared.png'}); got.clear = 1; }
      prev = st; await p.waitForTimeout(40); }
    console.log('stills', JSON.stringify(got), st.mode, JSON.stringify(st.D)); await p.close(); }
  // ---- clip
  { const p = await b.newPage({viewport: {width: 1280, height: 720}, deviceScaleFactor: 1}); p.on('pageerror', e => errs.push(e.message));
    await p.goto('file:///tmp/d3rooms/OUT-smell.html'); await p.waitForTimeout(500);
    const cdp = await p.context().newCDPSession(p); const frames = []; let n = 0;
    cdp.on('Page.screencastFrame', async f => { const fn = `${OUT}/frames/f${String(n++).padStart(5, '0')}.jpg`; fs.writeFileSync(fn, Buffer.from(f.data, 'base64')); frames.push({fn, ts: f.metadata.timestamp}); try { await cdp.send('Page.screencastFrameAck', {sessionId: f.sessionId}); } catch (e) {} });
    await cdp.send('Page.startScreencast', {format: 'jpeg', quality: 88, maxWidth: 1280, maxHeight: 720, everyNthFrame: 1});
    const bot = makeBot(p), t0 = Date.now(); let st, revAt = null, gameAt = [];
    while (Date.now() - t0 < 60000) { st = await bot.tick(Date.now() - t0); gameAt.push([Date.now() / 1000, st.t]);
      if (st.D.cl >= 1 && revAt == null) revAt = Date.now() / 1000; if (revAt && Date.now() / 1000 - revAt > 2.2) break; await p.waitForTimeout(30); }
    await cdp.send('Page.stopScreencast'); await bot.release();
    fs.writeFileSync(OUT + '/frames.json', JSON.stringify({frames, revAt, gameAt}));
    console.log('clip frames', frames.length, 'span', (frames[frames.length - 1].ts - frames[0].ts).toFixed(1), 's'); await p.close(); }
  console.log('errors', errs.length, errs.slice(0, 3)); await b.close(); })();
