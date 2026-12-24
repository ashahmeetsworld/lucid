const {chromium} = require('playwright');
const PAGE = process.argv[2];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}});
  await p.goto('file://' + PAGE, {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.evaluate(() => localStorage.clear());
  await p.keyboard.press('Enter'); await p.waitForTimeout(800); await p.keyboard.press('Enter'); await p.waitForTimeout(4500);
  await p.evaluate(() => { window.ScapeGrade && (ScapeGrade.apply = () => false); const H = __scape; Object.assign(H.story, {day: 3, talkedGran: true, eggs: true, haven1: true, chased: true, dungeon1Done: true, home2: true, d3talk: true, ambush: true, dogGone: true, granGone: true, sawEmpty: true, called: true, jamDone: true, ranger: true});
    Object.assign(H.S17(), {keep: 'shawl17', held: true, stones: true, atGate: true, vouched: true, chair: true, shedOK: true, hd: 2, boards: 2}); });
  const out = [];
  for (const h of [12, 22]) for (let y = 150; y < 4080; y += 330) for (let x = 150; x < 6240; x += 400) {
    const ok = await p.evaluate(([x, y, h]) => { __scape.setScene('wild', x, y, 0); __scape.setHour(h); return true; }, [x, y, h]); await p.waitForTimeout(250);
    const r = await p.evaluate(() => new Promise(res => { const ts = []; let last = performance.now(); const f = t => { ts.push(t - last); last = t; if (ts.length < 20) requestAnimationFrame(f); else res(ts); }; requestAnimationFrame(f); }));
    r.sort((a, b) => a - b); const med = r[10]; out.push([h, x, y, med]); if (med > 20) console.log('SLOW', h, x, y, med.toFixed(1)); }
  const meds = out.map(o => o[3]).sort((a, b) => a - b); console.log('spots', out.length, 'median', meds[meds.length >> 1].toFixed(1), 'p95', meds[Math.floor(meds.length * .95)].toFixed(1), 'max', meds[meds.length - 1].toFixed(1));
  require('fs').writeFileSync('/tmp/qa27/sweep.json', JSON.stringify(out)); await b.close(); })();
