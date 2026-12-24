// perf probe: frame times + array sizes at places/times. node perf.js PAGE
const {chromium} = require('playwright');
const PAGE = process.argv[2];
(async () => {
  const b = await chromium.launch({args: ['--enable-gpu-rasterization','--ignore-gpu-blocklist']}); const p = await b.newPage({viewport: {width: 1280, height: 800}});
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + PAGE, {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.evaluate(() => localStorage.clear());
  await p.keyboard.press('Enter'); await p.waitForTimeout(800); await p.keyboard.press('Enter'); await p.waitForTimeout(4500);
  await p.evaluate(() => { const H = __scape; Object.assign(H.story, {day: 3, talkedGran: true, eggs: true, haven1: true, chased: true, dungeon1Done: true, home2: true, d3talk: true, ambush: true, dogGone: true, granGone: true, sawEmpty: true, called: true, jamDone: true});
    Object.assign(H.S17(), {keep: 'shawl17', held: true, stones: true, atGate: true, vouched: true, chair: true, shedOK: true, hd: 2, boards: 1}); H.items.add('token17'); });
  const spots = (process.argv[3] || '').split(';').filter(Boolean).map(s => s.split(',')).map(([n, sc, x, y, h]) => ({n, sc, x: +x, y: +y, h: +h}));
  for (const s of spots) {
    await p.evaluate(s => { __scape.setScene(s.sc, s.x, s.y, 0); __scape.setHour(s.h); }, s); await p.waitForTimeout(1500);
    const r = await p.evaluate(() => new Promise(res => { const ts = []; let last = performance.now(); const f = t => { ts.push(t - last); last = t; if (ts.length < 120) requestAnimationFrame(f); else res(ts); }; requestAnimationFrame(f); }));
    r.sort((a, b) => a - b); const avg = r.reduce((a, b) => a + b, 0) / r.length;
    const sz = await p.evaluate(() => { try { return __k27.ev('({fx: fx.length, parts: parts.length, spirits: spirits.length, folk: FOLK.length})'); } catch (e) { return String(e); } });
    console.log(s.n.padEnd(22), 'avg', avg.toFixed(1), 'p50', r[60].toFixed(1), 'p95', r[114].toFixed(1), 'max', r[119].toFixed(1), JSON.stringify(sz));
  }
  console.log('errs', errs.slice(0, 5)); await b.close(); })();
