const {chromium} = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}});
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file:///tmp/v21/PAGE.html', {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.evaluate(() => localStorage.clear());
  const E = s => p.evaluate(s => __k31.ev(s), s), wait = ms => p.waitForTimeout(ms);
  const hold = async (k, ms) => { await p.keyboard.down(k); await wait(ms); await p.keyboard.up(k); };
  const caps = []; const cap = async () => { const s = await E('(sayEl && sayEl.classList.contains("on") ? sayEl.textContent : "") + "|" + (talkEl.classList.contains("on") ? talkLine.textContent : "")').catch(() => ''); if (s !== '|' && !caps.includes(s)) { caps.push(s); console.log('  >', s.slice(0, 110)); } };
  const drain = async () => { for (let i = 0; i < 40 && await E('!!(convo || cut)'); i++) { await cap(); await p.keyboard.press('Enter'); await wait(450); } };
  await p.keyboard.press('Enter'); await wait(800); await p.keyboard.press('Enter'); await wait(5000);
  const J = JSON.parse(fs.readFileSync('/tmp/v21/jumps.json')); const snap = JSON.parse(J[4][2]);
  await E(`Object.assign(story, ${JSON.stringify(snap.story)}); hour = 7.5; dogC.on = true; 1`);
  console.log('route walkable:', await E(`(() => { const P = [[904, 3728], [760, 3712], [640, 3684], [540, 3668], [452, 3654], [360, 3640], [352, 3632]]; const bad = []; scene = 'wild'; for (let i = 0; i < P.length - 1; i++) if (!walk28(P[i][0], P[i][1], P[i+1][0], P[i+1][1])) bad.push(i); for (const q of P) if (!free(q[0], q[1])) bad.push('pt' + q); scene = 'out'; return JSON.stringify(bad); })()`));
  const g = await E('[gran.x, gran.y]'); await E(`__scape.setScene('out', ${g[0]}, ${g[1] + 14}, 1); 1`); await wait(400); await p.keyboard.press('Enter'); await wait(400); await drain();
  await p.screenshot({path: '/mnt/project-files/scape/story/beats/shots-v0.6/d3-morning.png'}); console.log('d3am', await E('story.d3am'), 'd3s', await E('story.d3s31'), 'quest', await E('questText()'));
  console.log('state', await E('JSON.stringify({talk: talk.on, convo: !!convo, cut: !!cut, hold: typeof holdOn!=="undefined"?holdOn:0, pend: !!pending, title: TITLE, dogon: dogC.on, st: dogC.st, frozen: typeof frozen!=="undefined"?frozen:0})')); for (const k of ['ArrowDown','ArrowLeft','ArrowRight','ArrowUp']) { await hold(k, 500); console.log(k, await E('[hero.x|0, hero.y|0, free(hero.x, hero.y+6), hero.moving, keys.down, scene]')); } await wait(5000); console.log('dog at gate?', await E('[dogC.x|0, dogC.y|0]'));
  await E(`__scape.setScene('out', 90, 250, 3); 1`); await wait(2500); await p.screenshot({path: '/mnt/project-files/scape/story/beats/shots-v0.6/d3-gate.png'});
  // walk to the W gate with real keys (from the yard below the porch)
  await E(`__scape.setScene('out', 70, 262, 3); 1`); await wait(1500); console.log('dog at gate now?', await E('[dogC.x|0, dogC.y|0]'));
  for (let i = 0; i < 60 && await E('scene') === 'out'; i++) { const [hx, hy] = await E('[hero.x, hero.y]'); await hold('ArrowLeft', 250); }
  await wait(1200); console.log('scene', await E('scene'), 'hero', await E('[hero.x|0, hero.y|0]'), 'quest', await E('questText()'));
  // follow the dog west with real keys
  let t0 = Date.now();
  for (let i = 0; i < 260 && await E('story.d3s31') === 1; i++) {
    const [hx, hy, dx, dy] = await E('[hero.x, hero.y, dogC.x, dogC.y]'); const near = await E(`Math.hypot(hero.x - ${336}, hero.y - ${3626}) < 22`);
    if (!globalThis.__mag && hx < 900 && hx > 860) { globalThis.__mag = 1; await E(`__scape.setScene('wild', 889, 3672, 1); 1`); await wait(400); await p.keyboard.press('Enter'); await wait(1500); await p.screenshot({path: '/mnt/project-files/scape/story/beats/shots-v0.6/d3-magpie.png'}); await drain(); }
    if (near) { await p.keyboard.press('Enter'); await wait(400); await drain(); break; }
    const RT = [[760, 3712], [640, 3684], [540, 3668], [452, 3654], [360, 3640], [336, 3628]]; let wi = 0; while (wi < RT.length - 1 && hx < RT[wi][0] + 6) wi++; const tx = RT[wi][0], ty = RT[wi][1];
    let k = Math.abs(tx - hx) > Math.abs(ty - hy) ? (tx > hx ? 'ArrowRight' : 'ArrowLeft') : (ty > hy ? 'ArrowDown' : 'ArrowUp'); if (i % 4 === 3) k = Math.abs(tx - hx) > Math.abs(ty - hy) ? (ty > hy ? 'ArrowDown' : 'ArrowUp') : (tx > hx ? 'ArrowRight' : 'ArrowLeft'); await hold(k, 220);
    if (i % 25 === 0) console.log('  walk', [hx | 0, hy | 0], 'dog', [dx | 0, dy | 0], await E('lead.st'), await E('wlRegion(hero.x, hero.y)'));
  }
  for (let i = 0; i < 12 && await E('story.d3s31') === 1; i++) { const [hx, hy] = await E('[hero.x, hero.y]'); if (Math.hypot(hx - 336, hy - 3628) < 18) { await p.keyboard.press('Enter'); await wait(400); await drain(); } else await hold(Math.abs(336 - hx) > Math.abs(3628 - hy) ? (336 > hx ? 'ArrowRight' : 'ArrowLeft') : (3628 > hy ? 'ArrowDown' : 'ArrowUp'), 200); }
  console.log('walk took', ((Date.now() - t0) / 1000) | 0, 's; d3s', await E('story.d3s31'), 'hour', await E('hour.toFixed(2)'));
  await wait(1200); await p.screenshot({path: '/mnt/project-files/scape/story/beats/shots-v0.6/d3-roll.png'});
  // home: teleport back to the ranch gate and walk to her (the way home is tested in the bot)
  await E(`__scape.setScene('out', 120, 200, 1); 1`); await wait(800); const g2 = await E('[gran.x, gran.y]'); console.log('gran now', g2); await E(`__scape.setScene('out', ${g2[0]}, ${g2[1] + 14}, 1); 1`); await wait(600);  await p.keyboard.press('Enter'); await wait(400); await drain();
  await wait(2600); await p.screenshot({path: '/mnt/project-files/scape/story/beats/shots-v0.6/d3-porch.png'}); await wait(6400); await drain(); await wait(500); await drain();
  console.log('d3talk', await E('story.d3talk'), 'hour', await E('hour.toFixed(2)'), 'quest', await E('questText()'));
  // real keys: out the north gate and walk to the dam (BFS waypoints), watching the clock hold at the edge of dusk
  await E(`__scape.setScene('out', 448, 40, 1); 1`); await wait(500); await hold('ArrowUp', 900); await wait(1500);
  console.log('gate msg', await E("outGate13('n')"), 'dogFire', await E('story.dogFire')); console.log('after N gate scene', await E('scene'), await E('[hero.x|0, hero.y|0]'), 'hour', await E('hour.toFixed(2)'));
  const WP = JSON.parse(await E(`(() => { const D = DAM, S = 8, x0 = Math.min(hero.x, D.edge[0]) - 200, y0 = Math.min(hero.y, D.edge[1]) - 200, W = ((Math.abs(hero.x - D.edge[0]) + 400) / S) | 0, H = ((Math.abs(hero.y - D.edge[1]) + 400) / S) | 0;
    const ok = (i, j) => { const x = x0 + i * S, y = y0 + j * S; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (!free(x + a * 7, y + b * 5)) return false; return true; };
    const st = [Math.round((hero.x - x0) / S), Math.round((hero.y - y0) / S)], tx = D.edge[0] - 20, ty = D.edge[1] + 10, en = [Math.round((tx - x0) / S), Math.round((ty - y0) / S)];
    const prev = new Map(), q = [st], key = (i, j) => i + ',' + j; prev.set(key(...st), null); let found = null, best = 1e9;
    while (q.length) { const [i, j] = q.shift(); const dd = Math.hypot(i - en[0], j - en[1]); if (dd < best) { best = dd; found = [i, j]; } if (dd < 1.5) break; for (const [a, b] of [[1,0],[-1,0],[0,1],[0,-1]]) { const n = [i + a, j + b]; if (n[0] < 0 || n[1] < 0 || n[0] >= W || n[1] >= H || prev.has(key(...n)) || !ok(...n)) continue; prev.set(key(...n), [i, j]); q.push(n); } }
    const path = []; for (let c = found; c; c = prev.get(key(...c))) path.unshift([x0 + c[0] * S, y0 + c[1] * S]);
    return JSON.stringify(path.filter((_, k) => k % 3 === 0 || k === path.length - 1)); })()`));
  console.log('path points', WP.length);
  let wi = 0, maxH = 0, readyAt = null;
  for (let i = 0; i < 400 && wi < WP.length && await E('scene') !== 'ambush'; i++) { const [hx, hy] = await E('[hero.x, hero.y]'); const [tx, ty] = WP[wi];
    if (Math.hypot(tx - hx, ty - hy) < 7) { wi++; continue; }
    const k = Math.abs(tx - hx) > Math.abs(ty - hy) ? (tx > hx ? 'ArrowRight' : 'ArrowLeft') : (ty > hy ? 'ArrowDown' : 'ArrowUp'); await hold(k, 120);
    const h = await E('hour'); if (!readyAt && await E('DAM27.ready')) readyAt = h; else if (!readyAt) maxH = Math.max(maxH, h); }
  console.log('walked to dam: max hour before the dam', maxH.toFixed(2), 'ready at', readyAt && readyAt.toFixed(2), 'scene', await E('scene'));
  for (let i = 0; i < 80 && await E('scene') !== 'ambush'; i++) { await wait(500); await drain(); }
  console.log('ambush?', await E('scene'), 'hour', await E('hour.toFixed(2)'));
  console.log('errs', errs); await b.close(); })();
