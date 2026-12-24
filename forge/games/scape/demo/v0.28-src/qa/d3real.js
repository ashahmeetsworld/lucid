// Day 3 with real keys only (after loading the day-3 save): morning talk -> gate -> wreck (magpie) -> shed -> home -> porch -> N gate -> dam -> slip.
const {chromium} = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}});
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file:///tmp/v21/PAGE.html', {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.evaluate(() => localStorage.clear());
  const E = s => p.evaluate(s => __k31.ev(s), s), wait = ms => p.waitForTimeout(ms);
  const hold = async (k, ms) => { await p.keyboard.down(k); await wait(ms); await p.keyboard.up(k); };
  const log = []; const L = (...a) => { const s = a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' '); log.push(s); console.log(s); };
  const caps = []; const cap = async () => { const s = await E('(sayEl && sayEl.classList.contains("on") ? sayEl.textContent : "") + "|" + (talkEl.classList.contains("on") ? talkLine.textContent : "")').catch(() => ''); if (s !== '|' && !caps.includes(s)) { caps.push(s); } };
  const drain = async () => { for (let i = 0; i < 40 && await E('!!(convo || cut)'); i++) { await cap(); await p.keyboard.press('Enter'); await wait(450); } };
  const path = async (tx, ty) => JSON.parse(await E(`(() => { const S = 4, x0 = Math.min(hero.x, ${tx}) - 160, y0 = Math.min(hero.y, ${ty}) - 160, W = ((Math.abs(hero.x - ${tx}) + 320) / S) | 0, H = ((Math.abs(hero.y - ${ty}) + 320) / S) | 0;
    const ok = (i, j) => { const x = x0 + i * S, y = y0 + j * S; return free(x, y) && free(x + 3, y) && free(x - 3, y) && free(x, y + 2) && free(x, y - 2); };
    const st = [Math.round((hero.x - x0) / S), Math.round((hero.y - y0) / S)], en = [Math.round((${tx} - x0) / S), Math.round((${ty} - y0) / S)];
    const prev = new Map(), q = [st], key = (i, j) => i + ',' + j; prev.set(key(...st), null); let found = st, best = 1e9;
    while (q.length) { const [i, j] = q.shift(); const dd = Math.hypot(i - en[0], j - en[1]); if (dd < best) { best = dd; found = [i, j]; } if (dd < 1) break; for (const [a, b] of [[1,0],[-1,0],[0,1],[0,-1]]) { const n = [i + a, j + b]; if (n[0] < 0 || n[1] < 0 || n[0] >= W || n[1] >= H || prev.has(key(...n)) || !ok(...n)) continue; prev.set(key(...n), [i, j]); q.push(n); } }
    const P = []; for (let c = found; c; c = prev.get(key(...c))) P.unshift([x0 + c[0] * S, y0 + c[1] * S]); return JSON.stringify(P.filter((_, k) => k % 3 === 0 || k === P.length - 1)); })()`));
  const walkTo = async (tx, ty, untilFn, maxSteps = 500) => { const sc0 = await E('scene'); let P = await path(tx, ty); let wi = 0, last = '', still = 0;
    for (let i = 0; i < maxSteps && wi < P.length; i++) { if (untilFn && await untilFn()) return true; if (await E('scene') !== sc0) return true; if (await E('!!(convo || cut)')) { await drain(); continue; }
      const [hx, hy] = await E('[hero.x, hero.y]'); const k = (hx|0) + ',' + (hy|0); if (k === last) { if (++still > 5) { still = 0; P = await path(tx, ty); wi = 0; await hold(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'][i % 4], 200); continue; } } else { still = 0; last = k; } if (wi >= P.length) break; const [x, y] = P[wi]; if (Math.hypot(x - hx, y - hy) < 5) { wi++; continue; }
      await hold(Math.abs(x - hx) > Math.abs(y - hy) ? (x > hx ? 'ArrowRight' : 'ArrowLeft') : (y > hy ? 'ArrowDown' : 'ArrowUp'), 110); }
    return untilFn ? await untilFn() : true; };
  await p.keyboard.press('Enter'); await wait(800); await p.keyboard.press('Enter'); await wait(5000);
  const J = JSON.parse(fs.readFileSync('/tmp/v21/jumps.json')); const snap = JSON.parse(J[4][2]);
  await E(`Object.assign(story, ${JSON.stringify(snap.story)}); hour = 7.5; 1`); await E(`__scape.setScene('out', 240, 200, 1); 1`); await wait(800); L('loaded the day 3 morning save in the yard (the only state set by hand)');
  const near = async () => { for (let i = 0; i < 40 && (await E('hero.y - gran.y')) > 3; i++) await hold('ArrowUp', 80); for (let i = 0; i < 60 && (await E('Math.hypot(hero.x - gran.x, (hero.y - gran.y) * 1.25)')) > 22; i++) await hold((await E('hero.x > gran.x')) ? 'ArrowLeft' : 'ArrowRight', 70); }; await near(); L('  at', await E('[hero.x|0, hero.y|0, gran.x|0, gran.y|0, hero.dir, scene]')); for (let i = 0; i < 12 && (await E('Math.hypot(hero.x - gran.x, (hero.y - gran.y) * 1.25)')) > 22; i++) await hold((await E('hero.y - gran.y')) > 4 ? 'ArrowUp' : 'ArrowRight', 70); L('  close', await E('[hero.x|0, hero.y|0]')); await p.keyboard.press('Enter'); await wait(400); await drain();
  L('1 morning talk:', await E('[story.d3am, story.d3s31, questText()]'));
  await walkTo(14, 268, null); await hold('ArrowLeft', 900); await wait(1500); if (process.env.ONLY1) { await b.close(); return; } L('2 out the low gate:', await E('[scene, hero.x|0, hero.y|0, questText()]'));
  await walkTo(874, 3690, () => E('lead.st === "wait" && lead.stop === 0'), 200); await wait(1500);
  L('3 the dog waits at the wreck:', await E('[lead.st, lead.stop, dogC.x|0, dogC.y|0]')); await wait(3000); L('   still waiting 3 s later:', await E('[lead.st, lead.stop]'));
  await walkTo(889, 3668); await p.keyboard.press('Enter'); await wait(1800); await p.screenshot({path: '/mnt/project-files/scape/story/beats/shots-v0.6/d3-magpie.png'}); await drain();
  L('4 looked at the wreck:', await E('D3C.magpie'), caps.filter(c => /magpie/.test(c)).slice(-1));
  for (let k = 0; k < 4 && await E('story.d3s31') === 1; k++) { await walkTo(338, 3640); await p.keyboard.press('Enter'); await wait(400); await drain(); }
  await wait(1200); await p.screenshot({path: '/mnt/project-files/scape/qa/m1-v0.28/d3-roll-r3.png'}); L('5 the shed:', await E('[story.d3s31, D3C.rollT]'));
  await wait(3500); L('   joke caption:', caps.concat([await E('sayEl.textContent')]).filter(c => /grunt/.test(c)).length > 0);
  await walkTo(900, 3724, () => E('scene === "out"'), 600); await hold('ArrowRight', 600); await wait(1500); L('6 home through the low gate:', await E('[scene, hero.x|0, hero.y|0]'));
  await walkTo(240, 200); await near(); for (let i = 0; i < 12 && (await E('Math.hypot(hero.x - gran.x, (hero.y - gran.y) * 1.25)')) > 22; i++) await hold((await E('hero.y - gran.y')) > 4 ? 'ArrowUp' : 'ArrowRight', 70); await p.keyboard.press('Enter'); await wait(400); await drain(); await wait(8500); await drain();
  L('7 home talk, the porch, the swim:', await E('[story.d3talk, hour.toFixed(2), questText()]'));
  await walkTo(448, 30); await hold('ArrowUp', 900); await wait(1500); L('8 north gate:', await E('[scene, hour.toFixed(2)]'));
  let maxH = 0; await walkTo(1715, 3373, async () => { const h = await E('hour'); if (!(await E('DAM27.ready'))) maxH = Math.max(maxH, h); return await E('DAM27.ready'); }, 900);
  L('9 at the dam: light held at', maxH.toFixed(2), 'ready', await E('DAM27.ready'));
  for (let i = 0; i < 140 && await E('scene') !== 'ambush'; i++) { await wait(400); await drain(); if (i === 20) L('   waiting at', await E('[hero.x|0, hero.y|0, ambArena(hero.x, hero.y), hour.toFixed(2)]')); if (i > 20 && !(await E('ambArena(hero.x, hero.y)'))) await walkTo(1715, 3373, null, 200); }
  L('10 the fight starts at dusk:', await E('[scene, hour.toFixed(2)]'));
  for (let i = 0; i < 480 && await E('SLIP30.dam') !== 1; i++) { await p.keyboard.press('Space'); await wait(300); await drain(); if (i % 40 === 0) L('   fight', await E('[amb.stage, amb.wt.toFixed(1), hearts]')); }
  await wait(400); await p.screenshot({path: '/mnt/project-files/scape/qa/m1-v0.28/dam-prompt-r3.png'}); L('11 the prompt:', await E('[SLIP30.dam, kcEl.textContent, sayEl.textContent]'));
  await p.keyboard.press('q'); await wait(600); L('12 Q:', await E('[SLIP30.dam, slip.on]'));
  for (let i = 0; i < 60 && !(await E('amb.alone && !cut')); i++) { await wait(500); }
  L('13 after:', await E('[amb.fin, dogC.dead, amb.alone, slip.meter.toFixed(2)]'), 'errors', errs);
  fs.writeFileSync('/mnt/project-files/scape/qa/m1-v0.28/d3real-log.txt', log.join('\n') + '\n\ncaptions seen:\n' + caps.join('\n'));
  await b.close(); })();
