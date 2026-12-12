const {chromium} = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}});
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + process.argv[2], {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.evaluate(() => { localStorage.clear(); });
  const E = s => p.evaluate(s => __k28.ev(s), s), K = s => p.evaluate(s => __k30.ev(s), s), wait = ms => p.waitForTimeout(ms);
  const drain = async () => { for (let i = 0; i < 30 && await E('!!(convo || cut)'); i++) { await p.keyboard.press('Enter'); await wait(350); } };
  await p.keyboard.press('Enter'); await wait(800); await p.keyboard.press('Enter'); await wait(5000);
  const J = JSON.parse(fs.readFileSync('/tmp/v21/jumps.json'));
  // D1: spirit wood, before the dam
  let s = JSON.parse(J[3][2]); await E(`Object.assign(story, ${JSON.stringify(s.story)}); 1`);
  await E(`__scape.setScene('dungeon', A.dungeon.stair[0], A.dungeon.stair[1] - 12, 1); 1`); await wait(1500); await drain();
  console.log('D1 scene', await E('scene'), 'seen', await K('slip30Seen()'), 'meter', await E('slip.meter.toFixed(2)'));
  await p.keyboard.press('q'); await wait(500);
  console.log('D1 after Q slip.on', await E('slip.on'), 'shimmer', await K('SLIP30.fizzCd'), 'keycap', await E('kcEl.classList.contains("on") ? kcEl.textContent : "-"'));
  await p.screenshot({path: '/tmp/qa30/d1-noslip.png'});
  // D2: the humming mound, after the dam
  s = JSON.parse(J[11][2]); await E(`Object.assign(story, ${JSON.stringify(s.story)}); story.slipSeen30 = true; story.slip30 = false; 1`);
  await E(`__scape.setScene('hear', HEAR.stair[0], HEAR.stair[1] - 10, 1); 1`); await wait(1500); await drain();
  console.log('D2 scene', await E('scene'), 'seen', await K('slip30Seen()'), 'meter', await E('slip.meter.toFixed(2)'), 'slip30', await E('!!story.slip30'));
  await p.keyboard.press('q'); await wait(500); console.log('D2 Q before peril slip.on', await E('slip.on'));
  await p.screenshot({path: '/tmp/qa30/d2-empty.png'});
  await E('hearts = 1; 1'); await wait(2500);
  console.log('D2 after hurt slip30', await E('!!story.slip30'), 'meter', await E('slip.meter.toFixed(2)'), 'keycap', await E('kcEl.classList.contains("on") ? kcEl.textContent : "-"'));
  await p.screenshot({path: '/tmp/qa30/d2-refill.png'});
  await p.keyboard.press('q'); await wait(600); console.log('D2 Q on', await E('slip.on'));
  await p.keyboard.press('q'); await wait(600); console.log('D2 Q off', await E('slip.on'));
  console.log('errs', errs); await b.close(); })();
