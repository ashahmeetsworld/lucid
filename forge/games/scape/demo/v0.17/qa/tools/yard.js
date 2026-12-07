const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1920, height: 1080}});
  await p.goto('file://' + process.argv[2], {waitUntil: 'domcontentloaded', timeout: 120000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 120000});
  await p.evaluate(() => { const H = __scape; localStorage.clear(); H.newGame(); Object.assign(H.story, {talkedGran: true, hasDog: true}); H.dogC.on = true; H.setHour(11); H.setScene('out', 150, 180, 3); H.dogC.x = 170; H.dogC.y = 184; });
  await p.waitForTimeout(3000);
  for (let i = 0; i < 8; i++) { if (await p.evaluate(() => !!__scape.convo)) { await p.keyboard.press('Enter'); await p.waitForTimeout(200); } }
  await p.evaluate(() => __scape.setScene('out', 150, 180, 3)); await p.waitForTimeout(600); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
  await p.waitForFunction(() => !__scape.stick.on, null, {timeout: 9000}).catch(() => 0);
  await p.evaluate(() => { window.__L = []; const H = __scape; const f = () => { const h = H.hero, d = H.dogC; __L.push([Math.round(performance.now()), +(d.x - h.x).toFixed(1), +(d.y - h.y).toFixed(1), d.face, d.st, d.mode14, H.dogLegs(d.x, d.y) ? 1 : 0, +(d.vx || 0).toFixed(1), +(d.vy || 0).toFixed(1), h.moving ? 1 : 0, +(d.gw || 0).toFixed(0), Math.round(h.x), Math.round(h.y), +(d.spd14||0).toFixed(0)]); requestAnimationFrame(f); }; requestAnimationFrame(f); });
  for (const [k, ms] of [['ArrowRight', 800], ['ArrowDown', 400], ['ArrowLeft', 700]]) { await p.keyboard.down(k); await p.waitForTimeout(ms); await p.keyboard.up(k); }
  await p.waitForTimeout(1200);
  const L = await p.evaluate(() => __L); const bad = L.map((r, i) => [i, r]).filter(([, r]) => r[6]);
  console.log('bad', bad.length); for (const [i] of bad.slice(0, 3)) console.log(JSON.stringify(L.slice(Math.max(0, i - 6), i + 2)));
  await b.close(); })();
