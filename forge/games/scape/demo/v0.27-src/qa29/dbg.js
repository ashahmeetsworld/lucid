const {chromium} = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}});
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + process.argv[2], {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.evaluate(() => { localStorage.clear(); window.ScapeGrade && (ScapeGrade.apply = () => false); });
  const E = s => p.evaluate(s => __k28.ev(s), s), wait = ms => p.waitForTimeout(ms);
  const drain = async () => { for (let i = 0; i < 30 && await E('!!(convo || cut)'); i++) { await p.keyboard.press('Enter'); await wait(350); } };
  await p.keyboard.press('Enter'); await wait(800); await p.keyboard.press('Enter'); await wait(5000);
  const J = JSON.parse(fs.readFileSync('/tmp/v21/jumps.json')); const snap = JSON.parse(J.find(x => x[0] === 'sleep: day 3 begins')[2]);
  await E(`Object.assign(story, ${JSON.stringify(snap.story)}); story.d3am = true; hour = 16.9; 1`);
  for (let k = 0; k < 3; k++) { const g = await E('[gran.x, gran.y, scene]'); console.log('gran', g);
    await E(`__scape.setScene('out', ${g[0]}, ${g[1] + 14}, 1); 1`); await wait(300);
    console.log('near', await E('JSON.stringify(typeof interactNear==="function" && interactNear() ? interactNear().label : null)'), 'granNear', await E('granNear()'));
    await p.keyboard.press('Enter'); await wait(400); console.log('convo', await E('!!convo')); await drain(); console.log('d3talk', await E('!!story.d3talk')); if (await E('!!story.d3talk')) break; }
  console.log('errs', errs.slice(0, 5)); await b.close(); })();
