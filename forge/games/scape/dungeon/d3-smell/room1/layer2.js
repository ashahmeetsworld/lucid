const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 720}}); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file:///tmp/d3rooms/OUT-smell.html'); await p.waitForTimeout(900);
  const r = await p.evaluate(() => { const B = __d3.BOY, Rg = __d3.units[1]; Rg.x = 600; Rg.y = 300; const out = {}; const px = (x, y) => Array.from(gw.getImageData(x, y, 1, 1).data.slice(0, 3)).join(',');
    for (const [name, ox, oy] of [['pillar', EI(279), EJ(648)], ['column', EI(278), EJ(346)], ['tree', EI(240), EJ(432)], ['rail', EI(296), EJ(452)]]) { const pr = [Math.round(ox), Math.round(oy) - 8];
      B.x = ox; B.y = oy - 3; draw(); const behind = px(...pr); B.x = ox; B.y = oy + 6; draw(); const front = px(...pr); B.x = -999; B.y = -999; draw(); const none = px(...pr);
      out[name] = {behindCovered: behind === none, frontCovers: front !== none}; } return out; });
  // Room 1: a mourner's flood telegraph drawn over thick fumes is visible (pixels change where the ring is)
  await p.evaluate(() => { __ent.ENTS.on = false; __ent.ENTS.fade = 0; d3Start(); }); await p.waitForTimeout(400);
  const tel = await p.evaluate(() => { __d3.spirits.length = 0; const m = d3Make('mourner', 530, 372, {now: true, firstFlood: 99}); __d3.BOY.x = 470; __d3.BOY.y = 360; CAM.snap = true; mode = 'paused';
    const sx = x => Math.round((x - CAM.x)), px = () => { draw(); const d = gw.getImageData(0, 0, gw.canvas.width, gw.canvas.height).data; return d; };
    m.mt = 0; const a = px(); m.mt = .65; const b2 = px(); let diff = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b2[i]) + Math.abs(a[i + 1] - b2[i + 1]) > 30) diff++; return {fumeAtTelegraph: +fumeAt(530, 372).toFixed(2), changedPx: diff}; });
  console.log(JSON.stringify({r, tel, errs})); await b.close(); })();
