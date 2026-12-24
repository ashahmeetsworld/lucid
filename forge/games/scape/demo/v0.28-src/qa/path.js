const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file:///tmp/v21/PAGE.html', {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  const E = s => p.evaluate(s => __k28.ev(s), s);
  console.log(await E(`(() => { scene = 'wild'; const S = 8, x0 = 280, y0 = 3400, W = 90, H = 50; const ok = (i, j) => { const x = x0 + i * S, y = y0 + j * S; let c = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (!free(x + a * 8, y + b * 6)) c++; return c === 0; };
    const st = [Math.round((900 - x0) / S), Math.round((3724 - y0) / S)], en = [Math.round((352 - x0) / S), Math.round((3634 - y0) / S)];
    const prev = new Map(), q = [st], key = (i, j) => i + ',' + j; prev.set(key(...st), null);
    while (q.length) { const [i, j] = q.shift(); if (i === en[0] && j === en[1]) break; for (const [a, b] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]) { const n = [i + a, j + b]; if (n[0] < 0 || n[1] < 0 || n[0] >= W || n[1] >= H || prev.has(key(...n)) || !ok(...n)) continue; prev.set(key(...n), [i, j]); q.push(n); } }
    if (!prev.has(key(...en))) return 'no path';
    const path = []; for (let c = en; c; c = prev.get(key(...c))) path.unshift([x0 + c[0] * S, y0 + c[1] * S]);
    const wp = [path[0]]; let a = 0; while (a < path.length - 1) { let b2 = path.length - 1; while (b2 > a + 1 && !walk28(path[a][0], path[a][1], path[b2][0], path[b2][1])) b2--; wp.push(path[b2]); a = b2; }
    scene = 'out'; return JSON.stringify(wp); })()`));
  await b.close(); })();
