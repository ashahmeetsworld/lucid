const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}});
  await p.goto('file://' + process.argv[2], {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.evaluate(() => { localStorage.clear(); window.ScapeGrade && (ScapeGrade.apply = () => false); });
  await p.keyboard.press('Enter'); await p.waitForTimeout(800); await p.keyboard.press('Enter'); await p.waitForTimeout(4000);
  const E = s => p.evaluate(s => __k27.ev(s), s);
  await E("Object.assign(story, {awake: true, talkedGran: true, day: 2, eggs: true, hasDog: true, hour: 10}); dogC.on = true; dogC.st = 'heel'; __scape.setScene('wild', 2544, 815, 0); 1"); await p.waitForTimeout(500);
  console.log('hero after setScene', await E('[hero.x|0, hero.y|0, scene]'));
  await E("dogC.x = 2594; dogC.y = 815; dogC.mode14 = 'go'; 1");
  for (let i = 0; i < 6; i++) { await p.waitForTimeout(500); console.log(await E("JSON.stringify({d: [dogC.x|0, dogC.y|0], st: dogC.st, ff: f14free(dogC.x, dogC.y), in28: dogC.in28, h: [hero.x|0, hero.y|0], wait: dogC.wait, cut: (FOL28.get(dogC)||{}).cut, stuck: (FOL28.get(dogC)||{}).stuck})")); }
  await b.close(); })();
