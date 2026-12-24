const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 720}});
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + process.argv[2], {waitUntil: 'domcontentloaded', timeout: 120000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 120000});
  await p.evaluate(() => { localStorage.clear(); __scape.newGame(); });
  await p.waitForTimeout(800);
  for (let i = 0; i < 10; i++) { if (await p.evaluate(() => !!__scape.convo)) { await p.keyboard.press('Enter'); await p.waitForTimeout(200); } }
  const oi = await p.evaluate(() => __scape.V15_STOPS.filter(s => s.kind === 'oi').map(s => [s.id, s.x, s.y]));
  await p.evaluate(([x, y]) => __scape.setScene('wild', x + 28, y + 120, 0), [oi[0][1], oi[0][2]]); await p.waitForTimeout(800);
  const a = await p.evaluate(() => ({st: __scape.GOAT15.st && __scape.GOAT15.st.id, gx: __scape.GOAT15.x, gy: __scape.GOAT15.y}));
  await p.evaluate(([x, y]) => __scape.setScene('wild', x + 28, y + 60, 0), [oi[0][1], oi[0][2]]); await p.waitForTimeout(400);
  await p.screenshot({path: '/tmp/v16/qa/goat-flee.png'});
  await p.waitForTimeout(1500);
  const c = await p.evaluate(() => ({st: __scape.GOAT15.st && __scape.GOAT15.st.id, seen: [...__scape.GOAT15.seen], oi: __scape.story.mem.oi15}));
  console.log(JSON.stringify(oi.length), JSON.stringify(a), JSON.stringify(c), JSON.stringify(errs)); await b.close(); })();
