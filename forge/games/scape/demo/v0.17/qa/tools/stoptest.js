const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 720}});
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + process.argv[2], {waitUntil: 'domcontentloaded', timeout: 120000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 120000});
  await p.evaluate(() => { localStorage.clear(); __scape.newGame(); });
  await p.waitForTimeout(800);
  for (let i = 0; i < 10; i++) { if (await p.evaluate(() => !!__scape.convo)) { await p.keyboard.press('Enter'); await p.waitForTimeout(200); } }
  const st = await p.evaluate(() => __scape.V15_STOPS.map(s => [s.id, s.kind, s.x, s.y]));
  const oi = st.find(s => s[1] === 'oi');
  await p.evaluate(([x, y]) => __scape.setScene('wild', x, y + 160, 0), [oi[2], oi[3]]); await p.waitForTimeout(800);
  const g1 = await p.evaluate(() => ({st: __scape.GOAT15.st && __scape.GOAT15.st.id, al: __scape.GOAT15.al}));
  await p.keyboard.down('ArrowUp'); await p.waitForTimeout(2600); await p.keyboard.up('ArrowUp'); await p.waitForTimeout(1500);
  const g2 = await p.evaluate(() => ({hx: __scape.hero.x, hy: __scape.hero.y, gx: __scape.GOAT15.x, gy: __scape.GOAT15.y, st: __scape.GOAT15.st && __scape.GOAT15.st.id, seen: [...__scape.GOAT15.seen], oi: __scape.story.mem.oi15}));
  console.log('goat', JSON.stringify(g1), JSON.stringify(g2));
  // look at each kind once: walk up to its interact and press Enter
  const res = {};
  for (const [id, kind, x, y] of st) { if (res[kind]) continue;
    await p.evaluate(([x, y]) => __scape.setScene('wild', x, y + 14, 0), [x, y]); await p.waitForTimeout(300);
    const lab = await p.evaluate(() => { const q = __scape.interactNear(); return q ? (typeof q.label === 'function' ? q.label() : q.label) : null; });
    if (lab) { await p.keyboard.press('Enter'); await p.waitForTimeout(400); }
    const line = await p.evaluate(() => { const c = __scape.convo; return c && c.lines[c.i] ? c.lines[c.i][1] : null; });
    for (let i = 0; i < 6; i++) { if (await p.evaluate(() => !!__scape.convo)) { await p.keyboard.press('Enter'); await p.waitForTimeout(150); } }
    res[kind] = [lab, line && line.slice(0, 60)]; }
  console.log(JSON.stringify(res, null, 0)); console.log('errs', JSON.stringify(errs));
  await b.close(); })();
