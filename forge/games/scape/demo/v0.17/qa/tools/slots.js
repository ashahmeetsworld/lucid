// gaps (from plan.js) -> evenly spaced stop slots along each road
const r = require(process.argv[2]); const fs = require('fs');
const src = fs.readFileSync('/tmp/v16/world.js', 'utf8');
const out = [];
for (const k in r.out) { const o = r.out[k];
  for (const g of o.allGaps) { const L = g.s1 - g.s0; const n = Math.floor((L - 16) / 205); if (n < 1) continue;
    for (let i = 1; i <= n; i++) out.push([k, Math.round(g.s0 + L * i / (n + 1))]); } }
console.log(JSON.stringify(out)); console.error(out.length);
