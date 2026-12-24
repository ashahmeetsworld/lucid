const {chromium} = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1920, height: 1080}});
  await p.goto('file://' + process.argv[2], {waitUntil: 'domcontentloaded', timeout: 120000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 120000});
  const r = await p.evaluate(() => {
    const filler = /^(rock|boulder|stump|log|reeds|snag|grass|flower)/;
    const P = [];
    const H_ = __scape; const filler2 = /^(rock|boulder|log|reeds|stump|snag|mush|oldpost|gatepost|bpost|banner|torch|apples)/;
    for (const o of H_.WL_OBJ) if (!o.tag && !filler2.test(o.s)) P.push([o.x, o.y, o.s.replace(/_?\d+$/, '')]);
    const INTERACT = H_.INTERACT, FOLK = H_.FOLK, WL_ROADS = H_.WL_ROADS, WL_HOLES = H_.WL_HOLES;
    const WL_FIELDS = [[2050,4380,2262,4560,'veg'],[2640,4300,2880,4560,'wheat'],[920,4780,1110,4990,'veg'],[1240,4440,1440,4640,'wheat'],[2700,1730,2960,1900,'orchard'],[7880,1240,8240,1480,'wheat'],[7700,1560,7980,1780,'veg'],[9660,1760,9900,1900,'veg'],[8660,1560,8980,1700,'orchard'],[8660,1250,8980,1440,'orchard'],[7560,860,7900,1040,'orchard']].map(a=>({x0:a[0],y0:a[1],x1:a[2],y1:a[3],k:a[4]}));
    const WL_PONDS = [{x:1500,y:1490,rx:110},{x:3100,y:4220,rx:84},{x:4110,y:1160,rx:118},{x:9620,y:1720,rx:70},{x:6480,y:1300,rx:90}];
    const CITY = {x0: 8600, y0: 440, x1: 10000, y1: 2000}, HAVEN_W = {x0: 2040, y0: 92, x1: 3270, y1: 800};
    for (const it of (INTERACT.wild || [])) { const x = typeof it.x === 'function' ? it.x() : it.x, y = typeof it.y === 'function' ? it.y() : it.y; P.push([x, y, 'ix:' + (typeof it.label === 'function' ? 'fn' : it.label)]); }
    for (const f of FOLK) if (f.scene === 'wild') P.push([f.x, f.y, 'folk:' + f.id]);
    for (const f of WL_FIELDS) P.push([(f.x0 + f.x1) / 2, (f.y0 + f.y1) / 2, 'field:' + f.k, Math.max(f.x1 - f.x0, f.y1 - f.y0) / 2]);
    for (const o of WL_PONDS) P.push([o.x, o.y, 'pond', o.rx]);
    for (const k in WL_HOLES) { const H = WL_HOLES[k]; P.push([H.x + H.w / 2, H.y + H.h / 2, 'hole:' + k, Math.max(H.w, H.h) / 2]); }
    P.push([(CITY.x0 + CITY.x1) / 2, (CITY.y0 + CITY.y1) / 2, 'city', 800]);
    P.push([(HAVEN_W.x0 + HAVEN_W.x1) / 2, (HAVEN_W.y0 + HAVEN_W.y1) / 2, 'havenward', 620]);
    const R = 120, out = {};
    for (const rd of WL_ROADS) {
      const pts = rd.pts; let s = 0, last = null, lastPt = null, gaps = [], hits = 0, L = 0; const samp = [];
      for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], d = Math.hypot(x1 - x0, y1 - y0);
        for (let u = 0; u < d; u += 8) { const x = x0 + (x1 - x0) * u / d, y = y0 + (y1 - y0) * u / d; samp.push([x, y, L + u]); } L += d; }
      samp.push([...pts[pts.length - 1], L]);
      let prev = null; const names = new Set();
      for (const [x, y, sv] of samp) {
        const near = P.filter(q => Math.hypot(q[0] - x, q[1] - y) < R + (q[3] || 0));
        if (near.length) { near.forEach(q => names.add(q[2])); if (prev && sv - prev[2] > 0) gaps.push([prev, [x, y, sv]]); prev = [x, y, sv]; }
        else if (!prev) prev = [samp[0][0], samp[0][1], 0, 'start'];
      }
      if (prev && L - prev[2] > 0) gaps.push([prev, [...samp[samp.length - 1]], 'end']);
      const runs = []; let cur = null; for (const [x, y, sv] of samp) { const near = P.filter(q => Math.hypot(q[0] - x, q[1] - y) < R + (q[3] || 0)); const c = near.length > 0;
        if (!cur || cur.c !== c) { cur = {c, s0: sv | 0, s1: sv | 0, names: new Set()}; runs.push(cur); } cur.s1 = sv | 0; near.forEach(q => cur.names.add(q[2])); }
      rd.__runs = runs.map(r => (r.c ? 'C ' : '. ') + r.s0 + '-' + r.s1 + ' (' + (r.s1 - r.s0) + ') ' + [...r.names].slice(0, 6).join(','));
      const real = gaps.filter(g => g[1][2] - g[0][2] > 16).map(g => ({from: [g[0][0] | 0, g[0][1] | 0], to: [g[1][0] | 0, g[1][1] | 0], px: (g[1][2] - g[0][2]) | 0, s: +((g[1][2] - g[0][2]) / 44).toFixed(1), s0: g[0][2] | 0, s1: g[1][2] | 0}));
      // POI "encounters": distinct clusters along the road = number of gaps + 1
      out[rd.id] = {runs: rd.__runs, k: rd.k, lenPx: L | 0, walkS: +(L / 44).toFixed(0), encounters: real.length + 1, avgGapS: +(L / 44 / (real.length + 1)).toFixed(1), longGaps: real.filter(g => g.s >= 8), allGaps: real};
    }
    return {nP: P.length, out};
  });
  console.log(JSON.stringify(r, null, 1));
  await b.close();
})();
