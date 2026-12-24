const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 720}}); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file:///tmp/d3rooms/OUT-smell.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { __ent.ENTS.on = false; __ent.ENTS.fade = 0; __ent.ENTS.fadeDir = 0; d3Start(); }); await p.waitForTimeout(300);
  const r = await p.evaluate(() => { const R = D3ROOM, bad = [];
    const pts = {start: R.start, exitApproach: [400, 140], spawns: [[474, 366], [338, 340], [276, 316], [226, 262], [552, 214], [548, 166], [584, 284]], ranger: [R.start[0] + 22, R.start[1] + 4]};
    for (const [k, v] of Object.entries(pts)) for (const q of (Array.isArray(v[0]) ? v : [v])) if (!walkable(q[0], q[1])) bad.push([k, q]);
    for (const q of R.trail.slice(1, -1)) if (!walkable(q[0], q[1])) bad.push(['trail', q]);
    for (const q of R.pockets) if (!walkable(q[0], q[1])) bad.push(['pocket', q]);
    for (const q of [[530, 372], [552, 372], [540, 380], [560, 380], [520, 372], [300, 300], [400, 400], [400, 410]]) if (!walkable(q[0], q[1])) bad.push(['mechpt', q]);
    // connectivity: flood fill the walk area from start on a 3px grid
    const seen = new Set(), st = [[400, 412]]; let n = 0; seen.add('400,412');
    while (st.length) { const [x, y] = st.pop(); n++; for (const [dx, dy] of [[3, 0], [-3, 0], [0, 3], [0, -3]]) { const k = (x + dx) + ',' + (y + dy); if (!seen.has(k) && walkable(x + dx, y + dy)) { seen.add(k); st.push([x + dx, y + dy]); } } }
    let tot = 0; for (let y = 100; y < 470; y += 3) for (let x = 130; x < 670; x += 3) if (walkable(x, y)) tot++;
    return {bad, reach: n, total: tot}; });
  console.log(JSON.stringify(r), errs); await b.close(); })();
