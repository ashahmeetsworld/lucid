// plays Taste with real keys, reading only what a player can see. node bot_taste.js page.html style out-prefix   (style: good | boy | still | mash | slow)
const {chromium} = require('playwright'); (async () => { const [F, ST, O] = process.argv.slice(2), b = await chromium.launch(), p = await b.newPage({viewport: {width: 1280, height: 760}}); const er = []; p.on('pageerror', e => er.push(e.message.slice(0, 200)));
  await p.route(/fonts\./, r => r.abort()); await p.goto('file://' + F); await p.waitForFunction(() => typeof kStart === 'function' && !!D3.room); const T0 = Date.now(), held = new Set(), log = [];
  const hold = async (k, on) => { if (on && !held.has(k)) { held.add(k); await p.keyboard.down(k); } else if (!on && held.has(k)) { held.delete(k); await p.keyboard.up(k); } };
  const go = async (dx, dy, m = 5) => { await hold('ArrowRight', dx > m); await hold('ArrowLeft', dx < -m); await hold('ArrowDown', dy > m); await hold('ArrowUp', dy < -m); };
  const st = () => p.evaluate(() => { const a = __a2, L = a.lead, S = neonS, H = deadS; return {id: a.A2.id, mode: a.mode, x: L.x, y: L.y, who: L.id, hp: L.hearts, fade: a.A2.fade, k: H.k, m: S.m, open: S.open, gate: S.gateV, stage: S.stage, tries: S.tries, rushed: S.rushed, rings: (S.rings || []).map(r => [r.x, r.y]), en: a.spirits.filter(s => s.state !== 'calm').map(s => ({k: s.kind, x: s.x, y: s.y, st: s.st, on: s.D.open(s)})), party: a.units.map(u => u.hearts), retry: a.A2.retry, stats: {...a.stats}}; });
  let last = '', shots = 0, r1 = 0, i = 0; const shot = async n => { if (O) await p.screenshot({path: `${O}${n}.png`}); };
  while (Date.now() - T0 < (ST === 'still' ? 30000 : 150000)) { const s = await st(); i++; const key = [s.id, s.stage, s.open > 0 ? 'OPEN' : '', s.who, Math.floor(s.m / 3), s.retry, s.tries].join(); const t = ((Date.now() - T0) / 1000).toFixed(1); if (key !== last) { log.push(t + 's ' + key + ' hp' + s.party); if (s.id === 'r1' && shots < 14) await shot('r1-' + shots++); last = key; }
    if (s.mode === 'over') { log.push(t + 's DONE'); await shot('over'); break; }
    if (s.mode !== 'play') { await go(0, 0); await p.waitForTimeout(60); continue; }
    if (s.id === 'ent') { if (ST === 'still' && i < 60) { await p.waitForTimeout(80); continue; } const near = s.x > 352; await go(near && s.k < .6 ? 0 : 438 - s.x, near ? 298 - s.y : 306 - s.y, 6); await p.waitForTimeout(50); continue; }
    if (!r1) { r1 = 1; await go(0, 0); log.push(t + 's into room 1'); }
    if (ST === 'still') { await p.waitForTimeout(100); continue; }
    if (ST === 'mash') { await p.keyboard.press(['Space', 'Space', 'KeyQ', 'Tab', 'ShiftLeft', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'][Math.floor(Math.random() * 9)], {delay: 70}); continue; }
    if (s.open > 0) { await go(438 - s.x, s.x > 426 && s.x < 450 ? 226 - s.y : 250 - s.y, 3); await p.waitForTimeout(30); continue; }
    if (ST === 'good' && s.stage === 2 && s.who !== 'hustler') { await p.keyboard.press('Tab'); await p.waitForTimeout(80); continue; }
    const es = s.en.map(e => ({...e, d: Math.hypot(e.x - s.x, e.y - s.y)})).sort((a, b) => (b.on - a.on) * 200 + a.d - b.d), e = es[0];
    if (!e) { await go(Math.sin(i / 8) * 20, 0); await p.waitForTimeout(50); continue; }
    if (es.some(q => q.k === 'strider')) { if (s.who !== 'hustler') { if (ST !== 'boy' || i % 40 === 0) await p.keyboard.press('Tab', {delay: 50}); await p.waitForTimeout(60); continue; } const M = es.filter(q => q.k === 'strider').sort((a, b) => a.x - b.x)[0]; if (!e.on) { await go(M.x - 26 - s.x, M.y - s.y, 6); await p.waitForTimeout(40); continue; } const n = es.filter(q => q.on).sort((a, b) => a.d - b.d)[0]; await go(n.x - s.x, n.y - s.y, 8); await p.keyboard.press('KeyQ', {delay: 45}); await p.waitForTimeout(60); continue; }
    if (!e.on) { await go(Math.sin(i / 6) * 30, Math.cos(i / 6) * 30); await p.waitForTimeout(ST === 'slow' ? 200 : 60); continue; }
    if (ST === 'good' && s.who === 'hustler' && e.d > 45 && i % 4 === 0) { await go(e.x - s.x, e.y - s.y, 8); await p.keyboard.press('KeyQ', {delay: 45}); continue; }
    if (e.d > 20) { await go(e.x - s.x, e.y - s.y, 4); await p.waitForTimeout(ST === 'slow' ? 120 : 35); } else { await go(e.x - s.x, 0, 14); await p.keyboard.press('Space', {delay: 30}); await p.waitForTimeout(ST === 'slow' ? 420 : 110); } }
  const s = await st(); console.log(ST, '\n ', log.join('\n  '), '\n  end', JSON.stringify({id: s.id, m: s.m, hp: s.party, retry: s.retry, tries: s.tries, stats: s.stats}), 'errors', er.length, er.slice(0, 3)); await b.close(); })();
