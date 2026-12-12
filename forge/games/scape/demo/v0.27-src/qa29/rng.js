const {chromium} = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}});
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + process.argv[2], {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.evaluate(() => { localStorage.clear(); window.ScapeGrade && (ScapeGrade.apply = () => false); });
  const E = s => p.evaluate(s => __k28.ev(s), s), wait = ms => p.waitForTimeout(ms);
  await p.keyboard.press('Enter'); await wait(800); await p.keyboard.press('Enter'); await wait(5000);
  const J = JSON.parse(fs.readFileSync('/tmp/v21/jumps.json')); const snap = JSON.parse(J.find(x => x[0].startsWith('1.34'))[2]);
  await E(`Object.assign(story, ${JSON.stringify(snap.story)}); story.dogGone = true; if (!party.some(q => q.id === 'ranger')) addParty('ranger', true); 1`);
  // spots: open dark land, in the wild, with water or cliffs around: sample many
  await E("__scape.setScene('wild', 1460, 3670, 0); 1"); await wait(300);
  const res = {spawn: 0, unreach: 0, saidOff: 0, saidOn: 0, tries: 0};
  for (let k = 0; k < 40; k++) {
    const pt = await E(`(() => { for (let n = 0; n < 400; n++) { const x = 600 + Math.random() * 5000, y = 300 + Math.random() * 3600; if (free(x, y) && !inCity(x, y) && !inHavenW(x, y) && !lightAt(x, y)) return [x, y]; } })()`); if (!pt) continue;
    const on = k % 2 === 0;
    await E(`__scape.setScene('wild', ${pt[0]}, ${pt[1]}, 0); hour = 23.5; nightReset(); NIGHT17.said = false; NIGHT17.cd = 0; const R = party.find(q => q.id === 'ranger'); R.x = hero.x + (${on} ? 30 : 400); R.y = hero.y; 1`);
    await wait(250); res.tries++;
    const r = await E(`(() => { const P = NIGHT17.pack.filter(m => m.st !== 'still'); return [P.length, P.filter(m => !walk28(hero.x, hero.y, m.x, m.y)).length, NIGHT17.said, party.find(q => q.id === 'ranger').x - hero.x]; })()`);
    if (r[0]) res.spawn++; res.unreach += r[1]; if (r[2] && Math.abs(r[3]) > 220) res.saidOff++; if (r[2] && Math.abs(r[3]) <= 220) res.saidOn++;
  }
  console.log('night spawns', JSON.stringify(res));
  // pack alert across water: put the boy 40 px from a pack spirit with water between
  const A = await E(`(() => { let tested = 0, alerted = 0, clear = 0, clearAlert = 0; hour = 23.5;
    for (const pk of PK22.packs) { if (pk.done) continue; pk22Wake(pk); const s = pk.list[0]; if (!s) continue;
      for (let a = 0; a < 6.28; a += .5) { const x = s.x + Math.cos(a) * 45, y = s.y + Math.sin(a) * 35; if (!free(x, y)) continue; hero.x = x; hero.y = y; const w = walk28(x, y, s.x, s.y);
        PK22.cur = null; pk22Alert(pk); const al = !!PK22.cur; if (al) pk22End(false);
        if (w) { clear++; if (al) clearAlert++; } else { tested++; if (al) alerted++; } } if (tested > 30 && clear > 30) break; }
    return {blockedTested: tested, blockedAlerted: alerted, clearTested: clear, clearAlerted: clearAlert}; })()`);
  console.log('pack alert', JSON.stringify(A)); console.log('errs', errs.slice(0, 5)); await b.close(); })();
