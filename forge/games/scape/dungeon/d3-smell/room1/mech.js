// Mechanics checks with real keys: tail hit, heavy shove out of fumes, a dodge holds your breath, death restarts the room, layering.
const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 720}}); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.goto('file:///tmp/d3rooms/OUT-smell.html'); await p.waitForTimeout(600);
  await p.evaluate(() => { if (window.__ent && __ent.ENTS.on) { __ent.ENTS.on = false; __ent.ENTS.fade = 0; __ent.ENTS.fadeDir = 0; d3Start(); } }); await p.waitForTimeout(300);
  const out = {};
  // 1. tail: a trail in clean air, the boy behind it at its tail, facing it; tap Space
  await p.evaluate(() => { const D = __d3.D3; D.s.step = 9; __d3.spirits.length = 0; const B = __d3.BOY; B.x = 400; B.y = 400; B.dir = 3;
    const t = d3Make('trail', 428, 404, {now: true, K: d3TrailK()}); t.face = -1; t.cd = 5; window.__t = t; });
  await p.waitForTimeout(100);
  await p.evaluate(() => { const t = __t; t.mface = -1; t.face = -1; t.state = 'dazed'; t.t = 3; const [tx, ty] = __d3.tail(t); __d3.BOY.x = tx + 6; __d3.BOY.y = ty + 12; __d3.BOY.dir = 2; });
  for (let i = 0; i < 3 && !(await p.evaluate(() => __t.lost > 0)); i++) { await p.keyboard.press('Space'); await p.waitForTimeout(280); }
  out.tail = await p.evaluate(() => ({lost: +__t.lost.toFixed(2), tailHits: __d3.D3.tailHits, steps: __t.steps, start: __t.start}));
  // 2. heavy in the fumes: a mourner deep in a bank, the boy behind it (fume side); hold Space for the heavy
  await p.evaluate(() => { __d3.spirits.length = 0; const m = d3Make('mourner', 530, 372, {now: true, steps: 4, firstFlood: 99}); window.__m = m; const B = __d3.BOY; B.x = 552; B.y = 372; B.dir = 2; B.expo = 0; B.hearts = 8; });
  await p.waitForTimeout(60); const x0 = await p.evaluate(() => [__m.x, __d3.fumed(__m)]);
  await p.keyboard.down('Space'); await p.waitForTimeout(900); await p.keyboard.up('Space'); await p.waitForTimeout(700);
  out.shove = await p.evaluate(x0 => ({from: Math.round(x0[0]), fumedBefore: x0[1], to: Math.round(__m.x), steps: __m.steps, start: __m.start, bounces: __d3.D3.bounces}), x0);
  // 3. dodge holds your breath: stand in thick fumes vs dodge through them
  await p.evaluate(() => { __d3.spirits.length = 0; const B = __d3.BOY; B.x = 540; B.y = 380; B.expo = 0; B.inv = 0; });
  await p.waitForTimeout(500); const e1 = await p.evaluate(() => __d3.BOY.expo);
  await p.evaluate(() => { const B = __d3.BOY; B.x = 560; B.y = 380; B.expo = 0; });
  await p.keyboard.down('KeyA'); await p.keyboard.press('ShiftLeft'); await p.waitForTimeout(250); await p.keyboard.up('KeyA'); const e2 = await p.evaluate(() => __d3.BOY.expo);
  out.breath = {stand500ms: +e1.toFixed(3), dodge250ms: +e2.toFixed(3)};
  // 4. death restarts the room
  await p.evaluate(() => { const B = __d3.BOY; B.hearts = 1; B.inv = 0; B.x = 540; B.y = 380; B.expo = .99; });
  await p.waitForTimeout(400); const m1 = await p.evaluate(() => __d3.mode); await p.waitForTimeout(2200);
  out.death = {after: m1, then: await p.evaluate(() => __d3.mode), hearts: await p.evaluate(() => __d3.BOY.hearts), t: await p.evaluate(() => +__d3.D3.t.toFixed(1))};
  // 5. R restarts
  await p.waitForTimeout(3000); await p.keyboard.press('KeyR'); await p.waitForTimeout(100); out.restartKey = await p.evaluate(() => +__d3.D3.t.toFixed(2));
  // 6. jitter: a resting spirit's drawn position over 40 frames (idle swap must not move it)
  // 6. a lone runner left in the fumes wanders back out to clean ground (no soft-lock)
  await p.evaluate(() => { __d3.D3.s.step = 9; __d3.spirits.length = 0; const g = {id: 99, t: 6}; window.__r = d3Make('runner', 520, 372, {now: true, g}); __d3.BOY.x = 400; __d3.BOY.y = 410; __d3.BOY.hearts = 8; });
  const r0 = await p.evaluate(() => __d3.fumed(__r)); await p.waitForTimeout(7000);
  out.loneRunner = {fumedAtStart: r0, fumedAfter7s: await p.evaluate(() => __d3.fumed(__r)), at: await p.evaluate(() => [Math.round(__r.x), Math.round(__r.y)])};
  out.errs = errs; console.log(JSON.stringify(out, null, 1)); await b.close(); })();
