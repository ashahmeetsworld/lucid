// v0.15 stop planner: with the planned stops switched off, measure each road's coverage (the checker's method: POIs within 120 px
// of road samples every 8 px) and greedily place stops so that each one is its own encounter (>= 24 px clear road either side)
const {chromium} = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 800, height: 600}});
  await p.addInitScript(() => { window.V15_NOPLAN = true; });
  await p.goto('file://' + process.argv[2], {waitUntil: 'domcontentloaded', timeout: 120000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 120000});
  const r = await p.evaluate((A) => {
    const H_ = __scape, P = []; const filler2 = /^(rock|boulder|log|reeds|stump|snag|mush|oldpost|gatepost|bpost|banner|torch|apples)/;
    for (const o of H_.WL_OBJ) if (!o.tag && !filler2.test(o.s)) P.push([o.x, o.y]);
    const WL_FIELDS = [[2050,4380,2262,4560],[2640,4300,2880,4560],[920,4780,1110,4990],[1240,4440,1440,4640],[2700,1730,2960,1900],[7880,1240,8240,1480],[7700,1560,7980,1780],[9660,1760,9900,1900],[8660,1560,8980,1700],[8660,1250,8980,1440],[7560,860,7900,1040]];
    const WL_PONDS = [{x:1500,y:1490,rx:110},{x:3100,y:4220,rx:84},{x:4110,y:1160,rx:118},{x:9620,y:1720,rx:70},{x:6480,y:1300,rx:90}];
    for (const it of (H_.INTERACT.wild || [])) { const x = typeof it.x === 'function' ? it.x() : it.x, y = typeof it.y === 'function' ? it.y() : it.y; P.push([x, y]); }
    for (const f of H_.FOLK) if (f.scene === 'wild') P.push([f.x, f.y]);
    for (const f of WL_FIELDS) P.push([(f[0] + f[2]) / 2, (f[1] + f[3]) / 2, Math.max(f[2] - f[0], f[3] - f[1]) / 2]);
    for (const o of WL_PONDS) P.push([o.x, o.y, o.rx]);
    for (const k in H_.WL_HOLES) { const Q = H_.WL_HOLES[k]; P.push([Q.x + Q.w / 2, Q.y + Q.h / 2, Math.max(Q.w, Q.h) / 2]); }
    P.push([9300, 1220, 800]); P.push([2655, 446, 620]);
    const R = 120, K = H_.K15, plan = [], report = {};
    const SEQ = {
      main: ['haywagon', 'deadtree', 'boot', 'flowers', 'cart', 'pegs', 'shrine', 'oi', 'trough', 'restspot', 'mailboxes', 'lantern', 'stall', 'sign', 'flowers', 'swing', 'deadtree', 'boot', 'trough', 'lantern', 'flowers', 'shrine'],
      east: ['flowers', 'pegs', 'ute', 'drywell', 'hut', 'lptree', 'oi', 'deadtree', 'lantern', 'restspot', 'flowers', 'shrine', 'sign', 'trough', 'boot', 'hives', 'marketcart', 'washing', 'stall', 'flowers', 'lantern', 'mailboxes', 'restspot', 'deadtree', 'shrine', 'flowers', 'boot', 'trough'],
      other: ['flowers', 'milkshed', 'fencemend', 'trough', 'oi', 'sign', 'lantern', 'mailboxes', 'shrine', 'restspot', 'stall', 'boot', 'deadtree', 'flowers', 'trough', 'lantern', 'oi', 'shrine', 'flowers', 'sign', 'restspot', 'mailboxes', 'boot', 'deadtree', 'flowers', 'trough', 'lantern', 'shrine', 'flowers', 'restspot', 'boot', 'sign']};
    const ONCE = new Set(['haywagon', 'cart', 'ute', 'drywell', 'hut', 'lptree', 'hives', 'marketcart', 'washing', 'milkshed', 'fencemend', 'swing', 'pegs']);
    const used = new Set(); let oth = 0;
    const MILES = {main: [[.3, 'mile3'], [.55, 'mile2'], [.8, 'mile1']], east: [[.2, 'milek']]};
    for (const rd of H_.WL_ROADS) {
      const pts = rd.pts, samp = []; let L = 0;
      for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], d = Math.hypot(x1 - x0, y1 - y0); for (let u = 0; u < d; u += 8) samp.push([x0 + (x1 - x0) * u / d, y0 + (y1 - y0) * u / d, L + u]); L += d; }
      samp.push([...pts[pts.length - 1], L]);
      const covOf = Q => samp.map(([x, y]) => Q.some(q => Math.hypot(q[0] - x, q[1] - y) < R + (q[2] || 0)));
      const cov = covOf(P), N = samp.length; const baseRuns = []; { let st = -1; for (let i = 0; i <= N; i++) { const c = i < N && cov[i]; if (c && st < 0) st = i; if (!c && st >= 0) { if (samp[i - 1][2] - samp[st][2] > 280) baseRuns.push([samp[st][2] | 0, samp[i - 1][2] | 0]); st = -1; } } }
      const stopPts = (x, y, def) => { const Q = []; for (const [spr, dx, dy] of def.props || []) if (!filler2.test(spr)) Q.push([x + dx, y + dy]);
        if (def.lines || def.act) Q.push([x + (def.ix || 0), y + (def.iy || 4)]); for (const f of def.folk || []) Q.push([x + f[2], y + f[3]]); return Q; };
      const seq = SEQ[rd.id] || SEQ.other; let si = rd.id === 'main' || rd.id === 'east' ? 0 : -1; const miles = (MILES[rd.id] || []).slice();
      const own = rd.id === 'main' || rd.id === 'east';
      const nextKind = sv => { if (miles.length && sv > miles[0][0] * L) return miles[0][1];
        for (let t = 0; t < 40; t++) { const k = own ? seq[(si + t) % seq.length] : SEQ.other[(oth + t) % SEQ.other.length]; if (!(ONCE.has(k) && used.has(k))) { if (own) si += t; else oth += t; return k; } } return 'flowers'; };
      let cur = 0; while (cur < N && cov[cur]) cur++;   // first clear sample
      let lastS = -1e9, placed = 0;
      while (cur < N) {
        // cur: first uncovered sample after a covered run (or start). next base coverage:
        let nb = cur; while (nb < N && !cov[nb]) nb++;
        let best = null; const kind = nextKind(samp[cur][2]); const def = K[kind];
        for (let sv = samp[Math.min(cur, N - 1)][2] + 40; sv < samp[Math.min(cur, N - 1)][2] + 300 && sv < (nb < N ? samp[nb][2] : L); sv += 8) { if (sv > L - 30 || sv - lastS < A.sp) continue;
          for (const side of [1, -1]) for (const off of [64, 76, 88, 100, 56, 112, 118]) { const f = H_.v15Fit(rd.id, sv, side, def, [off]); if (!f) continue;
            const c = covOf(stopPts(f[0], f[1], def)); let i0 = c.indexOf(true), i1 = c.lastIndexOf(true); if (i0 < 0) continue;
            let ok = i0 >= cur + 3 && (i1 + 3 < nb || nb >= N && i1 < N); for (let k = i0; k <= i1 && ok; k++) if (!c[k] && !cov[k]) ok = false;   // contiguous
            if (!ok) continue; const sc = i1 + (Math.abs(f[2]) - 60) / A.pen; if (!best || sc < best.sc) best = {i0, i1, sc, sv, off: f[2], kind, c}; }
          }
        if (best) { for (let k = best.i0; k <= best.i1; k++) cov[k] = true; plan.push([rd.id, Math.round(best.sv), Math.sign(best.off), best.kind, Math.round(best.off)]); lastS = best.sv; placed++; used.add(best.kind);
          if (miles.length && best.kind === miles[0][1]) miles.shift(); else if (rd.id === 'main' || rd.id === 'east') si++; else oth++;
          cur = best.i1 + 1; while (cur < N && cov[cur]) cur++; }
        else { cur = nb; while (cur < N && cov[cur]) cur++; }
      }
      let enc = 1; for (let i = 1; i < N; i++) {} // count encounters like the checker
      let prev = null, gaps = 0, mx = 0, lastC = 0; for (let i = 0; i < N; i++) if (cov[i]) { if (prev !== null && samp[i][2] - samp[prev][2] > 16) gaps++; mx = Math.max(mx, samp[i][2] - (prev === null ? 0 : samp[prev][2])); prev = i; }
      mx = Math.max(mx, L - (prev === null ? 0 : samp[prev][2]));
      report[rd.id] = {baseRuns, L: L | 0, walk: +(L / 44).toFixed(0), placed, enc: gaps + 1, avg: +(L / 44 / (gaps + 1)).toFixed(1), maxGapS: +(mx / 44).toFixed(1)};
    }
    return {plan, report};
  }, {sp: +(process.env.SP || 200), pen: +(process.env.PEN || 12)});
  console.log(JSON.stringify(r.report, null, 0)); console.log(JSON.stringify(r.plan));
  await b.close();
})();
