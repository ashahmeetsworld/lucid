// Entrance test, real keys: walk from the stair foot into the doorway (screencast clip), Room 1 loads and the bot clears it; glitch checks.
const {chromium} = require('playwright'); const {makeBot, snap} = require('./bot.js'); const fs = require('fs');
const OUT = process.argv[2] || '/tmp/d3rooms/ent'; fs.rmSync(OUT + '/frames', {recursive: true, force: true}); fs.mkdirSync(OUT + '/frames', {recursive: true});
(async () => { const b = await chromium.launch(); const errs = []; const R = {};
  const p = await b.newPage({viewport: {width: 1280, height: 720}}); p.on('pageerror', e => errs.push(e.message));
  await p.goto('file:///tmp/d3rooms/OUT-smell.html'); await p.waitForTimeout(900);
  R.startsIn = await p.evaluate(() => ({ent: __ent.ENTS.on, boy: [__d3.BOY.x, __d3.BOY.y], spirits: __d3.spirits.length, hud: (() => { const d = gh.getImageData(0, 0, VW, VH).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) n++; return n; })()}));
  // layering by y: the boy just behind a foot pillar is covered by it; just in front, he covers it. Same against a tree trunk and a front column.
  R.layer = await p.evaluate(() => { const B = __d3.BOY, out = {}, keep = [B.x, B.y], Rg = __d3.units[1], rk = [Rg.x, Rg.y]; Rg.x = 600; Rg.y = 300;
    const px = (x, y) => Array.from(gw.getImageData(x, y, 1, 1).data.slice(0, 3)).join(',');
    for (const [name, ox, oy, probe] of [['pillar', EI(279), EJ(648), [Math.round(EI(279)), Math.round(EJ(648)) - 16]], ['column', EI(278), EJ(346), [Math.round(EI(278)) - 1, Math.round(EJ(346)) - 14]], ['tree', EI(240), EJ(432), [Math.round(EI(240)), Math.round(EJ(432)) - 8]]]) {
      B.x = ox; B.y = oy - 4; draw(); const behind = px(...probe); B.x = ox; B.y = oy + 10; draw(); const front = px(...probe); B.x = -999; B.y = -999; draw(); const none = px(...probe);
      out[name] = {behindCoveredByProp: behind === none, frontCoversProp: front !== none}; }
    B.x = keep[0]; B.y = keep[1]; Rg.x = rk[0]; Rg.y = rk[1]; return out; });
  // the walk, real keys, with a screencast
  const cdp = await p.context().newCDPSession(p); const frames = []; let n = 0;
  cdp.on('Page.screencastFrame', async f => { const fn = `${OUT}/frames/f${String(n++).padStart(5, '0')}.jpg`; fs.writeFileSync(fn, Buffer.from(f.data, 'base64')); frames.push({fn, ts: f.metadata.timestamp}); try { await cdp.send('Page.screencastFrameAck', {sessionId: f.sessionId}); } catch (e) {} });
  await cdp.send('Page.startScreencast', {format: 'jpeg', quality: 90, maxWidth: 1280, maxHeight: 720, everyNthFrame: 1});
  await p.waitForTimeout(1200);
  const t0 = Date.now(); const cams = [], ys = []; await p.keyboard.down('KeyW'); let entered = null;
  while (Date.now() - t0 < 20000) { const s = await p.evaluate(() => ({cy: __d3.cam.y, by: __d3.BOY.y, bx: __d3.BOY.x, ent: __ent.ENTS.on, room: __d3.D3.room.id, fade: __ent.ENTS.fade, ry: __d3.units[1].y}));
    if (s.ent) { cams.push(s.cy); ys.push(s.by); } if (!s.ent && s.room === 1) { entered = {ms: Date.now() - t0, fade: s.fade}; break; } await p.waitForTimeout(30); }
  await p.keyboard.up('KeyW'); await p.waitForTimeout(1800); await cdp.send('Page.stopScreencast');
  fs.writeFileSync(OUT + '/frames.json', JSON.stringify(frames));
  let camBack = 0, yBack = 0; for (let i = 1; i < cams.length; i++) { if (cams[i] > cams[i - 1] + .5) camBack++; if (ys[i] > ys[i - 1] + .5) yBack++; }
  R.walk = {entered, samples: cams.length, camReversals: camBack, boyYReversals: yBack, rangerFollowedTo: await p.evaluate(() => null)};
  R.room1 = await p.evaluate(() => ({room: __d3.D3.room.id, spirits: __d3.spirits.length, mode: __d3.mode, fade: __ent.ENTS.fade, boy: [Math.round(__d3.BOY.x), Math.round(__d3.BOY.y)], units: __d3.units.length}));
  // R restarts Room 1; E goes back to the entrance; then into Room 1 and clear it with the bot
  await p.keyboard.press('KeyE'); await p.waitForTimeout(300); R.eKey = await p.evaluate(() => ({ent: __ent.ENTS.on, boy: [__d3.BOY.x, __d3.BOY.y], hudPx: (() => { const d = gh.getImageData(0, 0, VW, VH).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) n++; return n; })()}));
  await p.keyboard.press('KeyR'); await p.waitForTimeout(300); R.rKey = await p.evaluate(() => ({ent: __ent.ENTS.on, room: __d3.D3.room.id, t: __d3.D3.t}));
  const bot = makeBot(p), t1 = Date.now(); let st; const W8 = {bad: 0, samples: 0, maxStill: 0}; const still = new Map();
  while (Date.now() - t1 < 300000) { st = await bot.tick(Date.now() - t1); if (st.mode === 'over') break;
    const w = await p.evaluate(() => __d3.spirits.filter(s => s.state !== 'calm' && s.state !== 'rise').map(s => ({i: s.i, k: s.kind, x: s.x, y: s.y, ok: walkable(s.x, s.y) || s.K.rooted})).concat(__d3.units.map((u, i) => ({i: 'u' + i, x: u.x, y: u.y, ok: walkable(u.x, u.y)}))));
    for (const q of w) { W8.samples++; if (!q.ok) W8.bad++; }
    await p.waitForTimeout(40); }
  R.walkWatch = W8;
  await bot.release(); R.clear = {mode: st.mode, gameT: Math.round(st.t), D: st.D};
  R.errs = errs; console.log(JSON.stringify(R, null, 1)); await b.close(); })();
