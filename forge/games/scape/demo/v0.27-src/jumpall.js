const {chromium} = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}});
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + process.argv[2], {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  const E = s => p.evaluate(s => __k27.ev(s), s), wait = ms => p.waitForTimeout(ms);
  await p.keyboard.press('Enter'); await wait(1000);
  const n = await E('JUMP27.length');
  for (let k = 0; k < n; k++) {
    if (k) { await p.keyboard.press('Escape'); await wait(700); }
    await E('jump27Open(); 1'); await wait(200); await E(`menuGo('j${k}'); 1`); await wait(6000);
    await p.keyboard.down('ArrowLeft'); await wait(400); await p.keyboard.up('ArrowLeft'); await wait(300);
    const r = await E("[JUMP27[" + k + "][1], scene, hero.x|0, hero.y|0, TITLE, free(hero.x, hero.y), questText()]");
    console.log(r[4] || !r[5] ? 'FAIL' : 'OK  ', JSON.stringify(r)); await p.screenshot({path: `/tmp/qa27/shots/jb-${String(k).padStart(2, '0')}.png`});
  }
  console.log('errs', errs.slice(0, 4)); await b.close(); })();
