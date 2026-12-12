// real keys: walk up to each new breakable from 4 sides, Space, check it broke
const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 720}});
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + process.argv[2], {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.evaluate(() => { localStorage.clear(); window.ScapeGrade && (ScapeGrade.apply = () => false); });
  const E = s => p.evaluate(s => __k27.ev(s), s), wait = ms => p.waitForTimeout(ms);
  const hold = async (k, ms) => { await p.keyboard.down(k); await wait(ms); await p.keyboard.up(k); };
  await p.keyboard.press('Enter'); await wait(800); await p.keyboard.press('Enter'); await wait(4000);
  await E("Object.assign(story, {awake: true, talkedGran: true, day: 2, hour: 10}); __scape.setScene('wild', 1050, 3010, 0); 1"); await wait(400);
  const L = await E(`JSON.stringify((() => { const n = WL_PLACES.length, mine = []; const want = new Set(${JSON.stringify(['286,3938','349,4014','893,3672','1104,3010','866,1574','4730,2118','4154,2670','1481,2192','376,1234','1248,3356','1929,3054'])});
    for (let i = 0; i < WL_OBJ.length; i++) { const o = WL_OBJ[i]; if (want.has(o.x + ',' + o.y)) mine.push([i, o.s, o.x, o.y]); }
    const m = WL_OBJ.findIndex(o => /^mush_/.test(o.s) && o.x > 600 && o.x < 3000 && o.y > 2000); const r = WL_OBJ.findIndex(o => /^reeds_/.test(o.s)); const f = WL_OBJ.findIndex(o => /^fern15_/.test(o.s));
    for (const j of [m, r, f]) if (j >= 0) mine.push([j, WL_OBJ[j].s, WL_OBJ[j].x, WL_OBJ[j].y]); return mine; })())`);
  const list = JSON.parse(L); console.log('found', list.length, 'of 14');
  const sides = [['below', 0, 14, 'ArrowUp'], ['left', -15, 2, 'ArrowRight'], ['right', 15, 2, 'ArrowLeft'], ['above', 0, -11, 'ArrowDown']];
  let ok = 0, n = 0;
  for (const [i, s, x, y] of list) { let got = null;
    for (const [nm, dx, dy, k] of sides) { await E(`(o => { if (o.gone) { o.gone = false; const kk = (o.x >> 8) + ',' + (o.y >> 8); const b = WL_BUCK.get(kk); if (b && !b.includes(o)) b.push(o); } })(WL_OBJ[${i}]); __scape.setScene('wild', ${x + dx}, ${y + dy}, 0); 1`); await wait(250);
      if (!(await E(`free(hero.x, hero.y)`))) continue; await hold(k, 60); await wait(120); await p.keyboard.press('Space'); await wait(500);
      got = [nm, await E(`!!WL_OBJ[${i}].gone`)]; break; }
    n++; if (got && got[1]) ok++; console.log(s, x, y, got ? got.join(' ') : 'no free side'); }
  console.log('broke', ok, '/', n, 'errs', errs.slice(0, 3)); await b.close(); })();
