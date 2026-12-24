// Plays the room from a fresh load with real keys until cleared (exit reached) or a time cap. Usage: node play.js runs
const {chromium} = require('playwright'); const {makeBot, snap} = require('./bot.js');
(async () => { const runs = +(process.argv[2] || 2), b = await chromium.launch(); const res = [];
  for (let r = 0; r < runs; r++) { const p = await b.newPage({viewport: {width: 1280, height: 720}}); const errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.goto('file:///tmp/d3rooms/OUT-smell.html'); await p.waitForTimeout(800);
    const bot = makeBot(p); const t0 = Date.now(); let st, lastLog = 0, mins = [], offTell = 0, tellSeen = new Set(), offStart = 0;
    while (Date.now() - t0 < 300000) { st = await bot.tick(Date.now() - t0); if (st.mode === 'over') break;
      for (const s of st.S) { if (s.tell && !s.on) offTell++; const key = s.i + ':' + (s.tell ? 1 : 0); if (s.tell && !tellSeen.has(s.i)) { tellSeen.add(s.i); if (!s.on) offStart++; } if (!s.tell) tellSeen.delete(s.i); }
      if (Date.now() - lastLog > 10000) { lastLog = Date.now(); console.log(r, Math.round(st.t), 'step', st.step, 'hp', st.B.hp, 'alive', st.S.map(s => s.k + (s.fumed ? '*' : '')).join(','), JSON.stringify(st.D)); }
      await p.waitForTimeout(40); }
    await bot.release(); const fin = await snap(p);
    res.push({run: r, cleared: fin.mode === 'over', t: Math.round(fin.t), D: fin.D, errs: errs.length, offscreenTellFrames: offTell, offscreenTellStarts: offStart, wallS: Math.round((Date.now() - t0) / 1000)}); console.log('RUN', JSON.stringify(res[res.length - 1]), errs.slice(0, 3));
    await p.close(); }
  await b.close(); })();
