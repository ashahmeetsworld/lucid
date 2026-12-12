const {chromium} = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}});
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + process.argv[2], {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.evaluate(() => { localStorage.clear(); window.ScapeGrade && (ScapeGrade.apply = () => false); });
  const E = s => p.evaluate(s => __k28.ev(s), s), wait = ms => p.waitForTimeout(ms), t0 = Date.now(), T = () => ((Date.now() - t0) / 1000).toFixed(1);
  const hold = async (k, ms) => { await p.keyboard.down(k); await wait(ms); await p.keyboard.up(k); };
  const drain = async () => { for (let i = 0; i < 30 && await E('!!(convo || cut)'); i++) { await p.keyboard.press('Enter'); await wait(350); } };
  await p.keyboard.press('Enter'); await wait(800); await p.keyboard.press('Enter'); await wait(5000);
  const J = JSON.parse(fs.readFileSync('/tmp/v21/jumps.json')); const snap = JSON.parse(J.find(x => x[0] === 'sleep: day 3 begins')[2]);
  await E(`Object.assign(story, ${JSON.stringify(snap.story)}); hour = ${snap.hour}; 1`); console.log('day', await E('story.day'), 'hour', await E('hour.toFixed(2)'), 'd3talk', await E('!!story.d3talk'));
  const g = await E('[gran.x, gran.y]'); await E(`__scape.setScene('out', ${g[0]}, ${g[1] + 14}, 1); 1`); await wait(300);
  await p.keyboard.press('Enter'); await wait(400); const first = await E('talkEl ? talkEl.textContent : ""').catch(() => ''); await drain();
  console.log(T(), 'morning talk: d3am', await E('!!story.d3am'), 'd3talk', await E('!!story.d3talk'), 'quest:', await E('questText()'));
  const seen = []; let skipAt = null;
  for (let i = 0; i < 220; i++) { await wait(500); const s = await E('sayEl && sayEl.classList.contains("on") ? sayEl.textContent : ""').catch(() => '');
    if (s && !seen.includes(s)) { seen.push(s); console.log(T(), 'caption:', s.slice(0, 90)); }
    if (await E('hour >= 16.5 && !cut')) { skipAt = T(); break; } }
  console.log('skip done at', skipAt, 'hour', await E('hour.toFixed(2)'), 'quest:', await E('questText()'));
  const g2 = await E('[gran.x, gran.y]'); await E(`__scape.setScene('out', ${g2[0]}, ${g2[1] + 14}, 1); 1`); await wait(300); await p.keyboard.press('Enter'); await wait(400); await drain();
  console.log(T(), 'errand: d3talk', await E('!!story.d3talk'), 'pack bars live?', await E('PK22.cur ? 1 : 0'));
  const d0 = await E('[dogS.x, dogS.y]'); await E(`__scape.setScene('out', ${d0[0] + 14}, ${d0[1] + 4}, 2); 1`); await wait(200); await p.keyboard.press('Enter'); await wait(400); await drain();
  await E(`__scape.setScene('out', 448, 24, 1); 1`); await hold('ArrowUp', 600); await wait(900);
  console.log('scene', await E('scene'), 'dogC.on', await E('dogC.on'));
  const D = await E('[DAM.x, DAM.y, DAM.edge[0], DAM.edge[1]]');
  await E(`__scape.setScene('wild', ${D[2] - 40}, ${D[3] - 460}, 0); dogC.x = hero.x - 10; dogC.y = hero.y; 1`); await wait(400);
  const h0 = await E('hour'); let tR = null, tD = null; const tStart = Date.now();
  for (let i = 0; i < 80; i++) { await hold('ArrowDown', 250); const s = await E('sayEl && sayEl.classList.contains("on") ? sayEl.textContent : ""').catch(() => ''); if (s && !seen.includes(s)) { seen.push(s); console.log(T(), 'caption:', s.slice(0, 90)); }
    if (!tR && await E('DAM27.ready')) tR = Date.now(); if (await E('hour >= 18.25')) { tD = Date.now(); break; } if (await E('hero.y') > D[3] - 10) break; }
  console.log('ready', !!tR, 'hour from', h0.toFixed(2), 'to 18.25 took', tR && tD ? ((tD - tR) / 1000).toFixed(1) : null, 's; hero y', await E('hero.y|0'), 'dam edge y', D[3]);
  for (let i = 0; i < 60 && await E('hour < 18.25'); i++) await wait(500);
  console.log('hour now', await E('hour.toFixed(2)'), 'scene', await E('scene'));
  await E(`__scape.setScene('wild', ${D[2] - 40}, ${D[3] + 2}, 3); dogC.x = hero.x - 10; dogC.y = hero.y; 1`); await hold('ArrowRight', 300);
  for (let i = 0; i < 20 && await E('scene') !== 'ambush'; i++) await wait(500);
  console.log(T(), 'at bank: scene', await E('scene'), 'ambush', await E('!!story.ambush'));
  console.log('errs', errs.slice(0, 5)); await b.close(); })();
