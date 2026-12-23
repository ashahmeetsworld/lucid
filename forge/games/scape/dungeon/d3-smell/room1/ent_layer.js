const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 720}}); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file:///tmp/d3rooms/OUT-smell.html'); await p.waitForTimeout(900);
  const r = await p.evaluate(() => { const B = __d3.BOY, out = {}, Rg = __d3.units[1]; Rg.x = 600; Rg.y = 300; B.inv = 0;
    const cnt = (x0, y0) => { const d = gw.getImageData(x0 - 4, y0 - 30, 9, 30).data; return Array.from(d); };
    for (const [name, ox, oy] of [['pillar', EI(279), EJ(648)], ['column', EI(278), EJ(346)], ['tree', EI(240), EJ(432)]]) {
      const X = Math.round(ox), Y = Math.round(oy); B.x = -999; B.y = -999; draw(); const none = cnt(X, Y);
      B.x = X; B.y = Y - 3; draw(); const behind = cnt(X, Y); B.x = X; B.y = Y + 8; draw(); const front = cnt(X, Y);
      const diff = (a, c) => { let n = 0; for (let i = 0; i < a.length; i += 4) if (a[i] !== c[i] || a[i + 1] !== c[i + 1] || a[i + 2] !== c[i + 2]) n++; return n; };
      out[name] = {changedPxWhenBehind: diff(behind, none), changedPxWhenInFront: diff(front, none)}; }
    return out; });
  console.log(JSON.stringify(r), errs); await b.close(); })();
