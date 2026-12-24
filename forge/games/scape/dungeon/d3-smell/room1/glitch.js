// glitch checks: a resting bloom's drawn position over 2s (no swim), draw order by y, nothing on the HUD canvas but the HUD
const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 720}}); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file:///tmp/d3rooms/OUT-smell.html'); await p.waitForTimeout(600);
  await p.evaluate(() => { __d3.D3.s.step = 9; __d3.spirits.length = 0; window.__bl = d3Make('bloom', 300, 300, {now: true}); window.__mo = d3Make('mourner', 520, 372, {now: true, firstFlood: 99}); __d3.BOY.x = 400; __d3.BOY.y = 400; });
  const xs = new Set(), ys = new Set(), mx = new Set();
  for (let i = 0; i < 40; i++) { const r = await p.evaluate(() => { const [S, F] = d3FrameOf(__bl), [x, y] = d3SprPos(__bl, F, false); const [, F2] = d3FrameOf(__mo), [x2] = d3SprPos(__mo, F2, false); return [x, y, x2 - Math.round(__mo.x)]; }); xs.add(r[0]); ys.add(r[1]); mx.add(r[2]); await p.waitForTimeout(50); }
  // the HUD canvas holds only the HUD: count its painted pixels outside the top-left plates
  const hud = await p.evaluate(() => { const c = document.createElement('canvas'); const d = gh.getImageData(0, 0, VW, VH).data; let out = 0; for (let y = 0; y < VH; y++) for (let x = 0; x < VW; x++) if (d[(y * VW + x) * 4 + 3] && (x > 90 || y > 60)) out++; return out; });
  console.log(JSON.stringify({bloomDrawX: [...xs], bloomDrawY: [...ys], mournerAnchorOffsets: [...mx], hudStrayPixels: hud, errs})); await b.close(); })();
