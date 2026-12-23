const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 720}}); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file:///tmp/d3rooms/OUT-smell.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { __ent.ENTS.on = false; __ent.ENTS.fade = 0; d3Start(); __d3.D3.s.step = 9; __d3.spirits.length = 0; }); await p.waitForTimeout(200);
  const r = await p.evaluate(() => { const B = __d3.BOY, Rg = __d3.units[1]; Rg.x = 260; Rg.y = 380; mode = 'paused'; const out = {}; const px = (x, y) => Array.from(gw.getImageData(x, y, 1, 1).data.slice(0, 3)).join(',');
    for (const o of D3ROOM.obs.filter(o => o[3] === 'isle')) { const [ox, oy] = o, pb = [Math.round(ox), Math.round(oy) - 24], pf = [Math.round(ox), Math.round(oy) - 4];
      B.x = ox; B.y = oy - 16; const wb = walkable(B.x, B.y); CAM.snap = true; draw(); const behind = px(...pb); B.x = ox; B.y = oy + 16; const wf = walkable(B.x, B.y); CAM.snap = true; draw(); const front = px(...pf); B.x = 400; B.y = 300; CAM.x = 0; draw(); B.x = ox; B.y = oy + 400; CAM.snap = true; draw(); const noneB = px(...pb), noneF = px(...pf);
      out[ox + ',' + oy] = {standBehindOk: wb, standFrontOk: wf, behindCovered: behind === noneB, frontCovers: front !== noneF, insideBlocked: !walkable(ox, oy)}; }
    return out; });
  console.log(JSON.stringify(r), errs); await b.close(); })();
