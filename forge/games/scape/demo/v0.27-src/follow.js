// follower audit: walk with real keys from many road spots; per frame watch the dog / Ranger for: inside something solid (>0.25 s),
// visible jumps (>20 px in a frame, on screen), left far behind (>170 px for >3 s). node follow.js PAGE dog|ranger N
const {chromium} = require('playwright');
const [PAGE, who, N] = [process.argv[2], process.argv[3] || 'dog', +(process.argv[4] || 40)];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}});
  await p.goto('file://' + PAGE, {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.evaluate(() => { localStorage.clear(); window.ScapeGrade && (ScapeGrade.apply = () => false); });
  const E = s => p.evaluate(s => __k27.ev(s), s), wait = ms => p.waitForTimeout(ms);
  await p.keyboard.press('Enter'); await wait(800); await p.keyboard.press('Enter'); await wait(5000);
  if (who === 'dog') await E("Object.assign(story, {awake: true, talkedGran: true, day: 2, eggs: true, hasDog: true, feedGot: true, rooster: true, hens: true, wood: true, water: true}); dogC.on = true; dogC.st = 'heel'; 1");
  else await E("Object.assign(story, {day: 3, talkedGran: true, eggs: true, haven1: true, chased: true, dungeon1Done: true, home2: true, d3talk: true, ambush: true, dogGone: true, granGone: true, sawEmpty: true, called: true, jamDone: true, ranger: true}); Object.assign(S17(), {keep: 'x', atGate: true, vouched: true, chair: true, shedOK: true, boards: 2, joinNext: true}); dogC.on = false; addParty('ranger', true); 1");
  await E("__scape.setScene('wild', 1050, 3010, 0); 1"); await wait(500);
  // road spots, seeded
  const spots = await E(`(() => { const o = []; let s = 7; const R = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 60000 && o.length < ${N}; i++) { const x = 100 + R() * 6040, y = 100 + R() * 3880; if (c21Road(x | 0, y | 0) && free(x, y) && !(x > 3800 && x < 5330 && y < 1680)) o.push([x | 0, y | 0]); } return o; })()`);
  await E(`window.__fa = {ev: [], on: false}; (() => { const W = window.__fa; let last = {}; const f = () => { if (W.reset) { last = {}; W.reset = 0; } if (W.on && !cut && !convo && scene === 'wild') { const L = ${who === 'dog' ? '[dogC]' : 'party'};
    for (const m of L) { const id = m.id || 'dog'; const l = last[id]; const on = m.x > cam.x && m.x < cam.x + W_ && m.y > cam.y && m.y < cam.y + H_;
      if (!free(m.x, m.y)) { m.__in = (m.__in || 0) + 1 / 60; if (m.__in > .25 && !m.__inLog) { m.__inLog = 1; W.ev.push(['solid', id, m.x | 0, m.y | 0, hero.x | 0, hero.y | 0]); } } else { m.__in = 0; m.__inLog = 0; }
      if (l && on && Math.hypot(m.x - l[0], m.y - l[1]) > 20) W.ev.push(['jump', id, l[0] | 0, l[1] | 0, m.x | 0, m.y | 0]);
      const d = Math.hypot(m.x - hero.x, m.y - hero.y); if (d > 170) { m.__far = (m.__far || 0) + 1 / 60; if (m.__far > 3 && !m.__farLog) { m.__farLog = 1; W.ev.push(['behind', id, m.x | 0, m.y | 0, hero.x | 0, hero.y | 0]); } } else { m.__far = 0; m.__farLog = 0; }
      last[id] = [m.x, m.y]; } } requestAnimationFrame(f); }; requestAnimationFrame(f); })(); 1`.replace(/W_/g, 'W').replace(/H_/g, 'H').replace('const W = window.__fa', 'const FA = window.__fa').replace(/W\.on/g, 'FA.on').replace(/W\.reset/g, 'FA.reset').replace(/W\.ev/g, 'FA.ev'));
  const dirs = ['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft'];
  for (const [i, [x, y]] of spots.entries()) {
    await E(`__fa.on = false; __scape.setScene('wild', ${x}, ${y}, 0); hour = 11; ${who === 'dog' ? 'dogC.x = hero.x + 14; dogC.y = hero.y + 6;' : 'for (const m of party) { m.x = hero.x - 16; m.y = hero.y + 8; }'} 1`); await wait(500);
    await E('__fa.on = true; __fa.reset = 1; 1');
    const d1 = dirs[i % 4], d2 = dirs[(i + 1) % 4];
    await p.keyboard.down(d1); await wait(1600); await p.keyboard.down(d2); await wait(900); await p.keyboard.up(d1); await wait(900); await p.keyboard.up(d2); await wait(700);
  }
  const ev = await E('__fa.ev'); const by = {}; for (const e of ev) by[e[0]] = (by[e[0]] || 0) + 1;
  console.log(who, 'spots', spots.length, JSON.stringify(by)); for (const e of ev.slice(0, 40)) console.log(JSON.stringify(e));
  require('fs').writeFileSync('/tmp/qa27/follow-' + who + '.json', JSON.stringify(ev)); await b.close(); })();
