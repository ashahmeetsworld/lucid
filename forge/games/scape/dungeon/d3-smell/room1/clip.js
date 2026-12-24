// The ~15s clip, true speed, real keys, one fresh load: entrance walk-up (W held) -> fade -> Room 1 -> bot until a bounce in fumes and a revert to blue.
const {chromium} = require('playwright'); const {makeBot} = require('./bot.js'); const fs = require('fs');
const OUT = '/tmp/d3rooms/clip'; fs.rmSync(OUT, {recursive: true, force: true}); fs.mkdirSync(OUT + '/frames', {recursive: true});
(async () => { const b = await chromium.launch(); const errs = []; const p = await b.newPage({viewport: {width: 1280, height: 720}}); p.on('pageerror', e => errs.push(e.message));
  await p.goto('file:///tmp/d3rooms/OUT-smell.html'); await p.waitForTimeout(900);
  const cdp = await p.context().newCDPSession(p); const frames = []; let n = 0;
  cdp.on('Page.screencastFrame', async f => { const fn = `${OUT}/frames/f${String(n++).padStart(5, '0')}.jpg`; fs.writeFileSync(fn, Buffer.from(f.data, 'base64')); frames.push({fn, ts: f.metadata.timestamp}); try { await cdp.send('Page.screencastFrameAck', {sessionId: f.sessionId}); } catch (e) {} });
  await cdp.send('Page.startScreencast', {format: 'jpeg', quality: 90, maxWidth: 1280, maxHeight: 720, everyNthFrame: 1});
  const ev = {start: Date.now() / 1000}; await p.waitForTimeout(600); await p.keyboard.down('KeyW');
  const t0 = Date.now(); while (Date.now() - t0 < 20000) { const s = await p.evaluate(() => ({ent: __ent.ENTS.on})); if (!s.ent) { ev.enter = Date.now() / 1000; break; } await p.waitForTimeout(30); }
  await p.keyboard.up('KeyW');
  const bot = makeBot(p), t1 = Date.now(); let prev = null, st;
  while (Date.now() - t1 < 90000) { st = await bot.tick(Date.now() - t1);
    if (prev && st.D.b > prev.D.b && !ev.bounce && st.t > 3) ev.bounce = Date.now() / 1000;
    if (prev && st.D.cl > prev.D.cl && ev.bounce && !ev.revert) ev.revert = Date.now() / 1000;
    if (ev.revert && Date.now() / 1000 - ev.revert > 2.5) break; prev = st; await p.waitForTimeout(30); }
  await bot.release(); await cdp.send('Page.stopScreencast');
  fs.writeFileSync(OUT + '/frames.json', JSON.stringify({frames, ev})); console.log(JSON.stringify({ev, n: frames.length, errs})); await b.close(); })();
