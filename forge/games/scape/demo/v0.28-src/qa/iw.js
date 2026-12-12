const {chromium} = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file:///tmp/v21/PAGE.html', {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  const E = s => p.evaluate(s => __k31.ev(s), s);
  const r = await E(`(() => { scene = 'wild';
    const trees = new Set(); for (const o of WL_OBJ) if (o.tag === 'tree' || o.tag === 'bush') trees.add(((o.y / 24) | 0) * 1000 + ((o.x / 24) | 0));
    const nearTree = (x, y) => { const i = (x / 24) | 0, j = (y / 24) | 0; for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) if (trees.has((j + c) * 1000 + i + a)) return true; return false; };
    const wetNew = (x, y) => { for (let a = -8; a <= 8; a += 4) for (let c = -8; c <= 8; c += 4) { const X = x + a, Y = y + c; if (X >= 0 && Y >= 0 && X < WL.w && Y < WL.h && (bits21(X | 0, Y | 0) & 1)) return true; } return false; };
    const out = {wet: [], forest: [], other: []};
    for (let y = 8; y < WL.h - 8; y += 8) for (let x = 8; x < WL.w - 8; x += 8) {
      if (!WL_CG[(y >> 2) * CGW + (x >> 2)]) continue;
      if (inHole(x, y)) continue;
      const ss = WL_SEGS_NEAR_CELL(x, y);
      if (ss && wlWet(x, y, ss)) { if (!wetNew(x, y)) out.wet.push([x, y]); continue; }
      if (!(koAt(x, y) || pgAt(x, y)) && wlForest(x, y, wlBiome(x, y)) > .07) { if (!nearTree(x, y)) out.forest.push([x, y]); continue; }
    }
    // cluster: 64px bins
    const cl = a => { const m = new Map(); for (const [x, y] of a) { const k = ((y / 96) | 0) * 1000 + ((x / 96) | 0); m.set(k, (m.get(k) || 0) + 1); } return [...m].filter(([, n]) => n >= 6).map(([k, n]) => [(k % 1000) * 96 + 48, ((k / 1000) | 0) * 96 + 48, n]).sort((a, b) => b[2] - a[2]); };
    return JSON.stringify({wet: out.wet.length, forest: out.forest.length, wetC: cl(out.wet), forestC: cl(out.forest)}); })()`);
  fs.writeFileSync('/tmp/qa30/iw.json', r); const j = JSON.parse(r);
  console.log('wet-without-water cells', j.wet, 'clusters', j.wetC.length, JSON.stringify(j.wetC.slice(0, 25)));
  console.log('forest-without-trees cells', j.forest, 'clusters', j.forestC.length, JSON.stringify(j.forestC.slice(0, 25)));
  await b.close(); })();
