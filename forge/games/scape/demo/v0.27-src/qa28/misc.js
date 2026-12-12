const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}});
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + process.argv[2], {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.evaluate(() => { localStorage.clear(); window.ScapeGrade && (ScapeGrade.apply = () => false); });
  const E = s => p.evaluate(s => __k27.ev(s), s), wait = ms => p.waitForTimeout(ms);
  const hold = async (k, ms) => { await p.keyboard.down(k); await wait(ms); await p.keyboard.up(k); };
  await p.keyboard.press('Enter'); await wait(800); await p.keyboard.press('Enter'); await wait(5000);
  await E("story.talkedGran = true; 1");
  // crate: two thumps then a long pause = settles shut; then three = open; feed comes out
  const C = await E('[crate.x, crate.y]');
  await E(`crate.broken = false; crate.hp = 3; crate.cave = 0; story.feedGot = false; __scape.setScene('out', ${C[0]}, ${C[1] + 14}, 0); 1`); await wait(300); await hold('ArrowUp', 70); await wait(150);
  await p.keyboard.press('Space'); await wait(300); await p.keyboard.press('Space'); await wait(2200);
  console.log('2 thumps + pause: hp', await E('crate.hp'), 'open', await E('crate.broken || crate.cave > 0'));
  for (let i = 0; i < 3; i++) { await p.keyboard.press('Space'); await wait(200); } await wait(1200);
  console.log('3 thumps: open', await E('crate.broken'), 'feed drop', await E('feedDrop.on || story.feedGot'));
  // a press far from the crate does nothing to it
  await E(`crate.broken = false; crate.hp = 3; crate.cave = 0; __scape.setScene('out', ${C[0] + 80}, ${C[1] + 30}, 0); 1`); await wait(300);
  for (let i = 0; i < 3; i++) { await p.keyboard.press('Space'); await wait(200); } await wait(600); console.log('far presses: hp', await E('crate.hp'));
  // water sound distance
  await E("__scape.setScene('wild', 1050, 3010, 0); 1"); await wait(400);
  const W = await E(`(() => { const o = []; for (const [x, y] of [[2544, 815], [2594, 815], [3311, 1218], [1050, 3010], [5417, 100]]) { hero.x = x; hero.y = y; WATER28.t = 0; o.push([x, y, Math.round(water28()[0]), +water28()[1].toFixed(2)]); } return o; })()`);
  console.log('water28 [x,y,dist,pan]', JSON.stringify(W));
  // packs: before the dam 2/3 bars, after 3
  const P = await E(`(() => { const o = {}; story.dogGone = false; story.day = 2; let s = pk22Spirit('pip', 100, 100, 0); o.before = s.start; story.dogGone = true; s = pk22Spirit('pip', 100, 100, 0); o.pipAfter = s.start; s = pk22Spirit('moss', 100, 100, 0); o.mossAfter = s.start; story.dogGone = false; return o; })()`);
  console.log('packs', JSON.stringify(P)); console.log('errs', errs.slice(0, 3)); await b.close(); })();
