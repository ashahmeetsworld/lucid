const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + process.argv[2], {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.keyboard.press('Enter'); await p.waitForTimeout(800); await p.keyboard.press('Enter'); await p.waitForTimeout(3000);
  const E = s => p.evaluate(s => __k27.ev(s), s);
  await E("__scape.setScene('wild', 1050, 3010, 0); 1"); await p.waitForTimeout(300);
  console.log(await E(`(() => { const L = WL_OBJ.filter(o => /^(car17|bus17|mall17|overpass17|tins17|tyres17|leanto17|shedx17|cabin_broken|fire15|swag15|tyrestack17|carup17|chaingate17|lighthouse17|woodpile|sawhorse|cartwheel|wheelbarrow)/.test(o.s));
    const ok = (x, y) => free(x, y) && free(x + 8, y) && free(x - 8, y) && free(x, y + 6) && !(bits21(x|0, y|0) & 1) && !c21Road(x|0, y|0) && !WL_OBJ.some(q => !q.gone && q.tag !== 'grass' && q.tag !== 'flower' && Math.hypot(q.x - x, (q.y - y) * 1.5) < 16);
    const out = []; for (const o of L) { const got = []; for (let r = 26; r < 80 && got.length < 3; r += 9) for (let a = 0; a < 6.28 && got.length < 3; a += .7) { const x = Math.round(o.x + Math.cos(a) * r), y = Math.round(o.y + Math.sin(a) * r * .6 + 6); if (ok(x, y) && !got.some(g => Math.hypot(g[0] - x, g[1] - y) < 22)) got.push([x, y]); }
      out.push([o.s, o.x, o.y, got]); } return JSON.stringify(out); })()`));
  await b.close(); })();
