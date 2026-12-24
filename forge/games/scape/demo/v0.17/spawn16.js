// every arrival point (each door's / edge's `at`, the new-game spawn, respawns, the cutscene drop, load fallbacks):
// he must stand on free ground and be able to walk off it (real update steps with a held direction)
const {chromium} = require('playwright');
const PAGE = process.argv[2] || '/tmp/v13/the-ranch-v0.13.html';
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1920, height: 1080}});
  require('fs').mkdirSync('/tmp/v16/qa', {recursive: true}); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + PAGE, {waitUntil: 'domcontentloaded', timeout: 120000});
  await p.waitForFunction(() => window.__scape && window.__scape.FOLK && window.__scape.wlReady, null, {timeout: 120000});
  const r = await p.evaluate(() => {
    const H = __scape; H.newGame(); Object.assign(H.story, {talkedGran: true, hasDog: true, called: true, ranger: true}); H.beat('ranger');
    const spots = [['house', 244, 118, 'new game'], ['out', 190, 146, 'after the dog'], ['circle', 280, 330, 'load fallback'], ['wild', H.WL_ENTRY[0], H.WL_ENTRY[1], 'outlands entry'], ['wild', 4300, 1030, 'load fallback (hear)'], ['wild', H.RANGER_SPOT[0] - 6, H.RANGER_SPOT[1] + 16, 'by the Ranger']];
    for (const st of H.LEAD_STOPS || []) spots.push(['wild', st.x | 0, st.y | 0, 'dog stop ' + st.k]);
    // v0.13: the dam fight (and its respawn), the deeper ruin's checkpoints and respawns, the grave drop after the dam, the house bed (sleep), Kindlewick's doors
    spots.push(['ambush', H.AMB.x - 40, H.AMB.y + 10, 'dam fight start / respawn'], ['wild', H.AMB.x - 60, H.AMB.y - 20, 'load fallback (dam)'], ['out', 216, 266, 'after the dam (by the grave)'],
      ['hear2', H.H2P.stair[0], H.H2P.stair[1] - 14, 'hear2 arrival'], ['hear2', 160, 464, 'hear2 checkpoint (drip hall)'], ['wild', 4300, 1030, 'hear2 exit'], ['house', 244, 118, 'wake (each morning)']);
    for (const k of ['a', 'b']) { const F = H.H2F[k]; spots.push(['hear2', F.c[0], F.c[1] + F.r[1] - 20, 'hear2 fight ' + k + ' respawn']); }
    for (const [name, sc] of Object.entries(H.SCENES)) for (const d of sc.doors) if (d.at) spots.push([d.to, d.at[0], d.at[1], name + ' -> ' + d.to]);
    const out = [];
    H.SIM = true;
    for (const [sc, x, y, why] of spots) {
      H.setScene(sc, x, y, 0); H.hero.inv = 99;
      const ok0 = H.free(x, y); let moved = 0; const dirs = [];
      for (const k of ['up', 'down', 'left', 'right']) {
        H.setScene(sc, x, y, 0); for (const kk of ['up', 'down', 'left', 'right']) H.keys[kk] = false; H.keys[k] = true;
        for (let i = 0; i < 20; i++) H.update(1 / 60);
        H.keys[k] = false;
        const d = Math.hypot(H.hero.x - x, H.hero.y - y); if (d > 3) { moved++; dirs.push(k); }
      }
      out.push({sc, x, y, why, free: ok0, moved, dirs: dirs.join(',')});
    }
    H.SIM = false; return out;
  });
  const bad = r.filter(q => !q.free || q.moved < 2);
  console.log(JSON.stringify({spots: r.length, bad, errs}, null, 1));
  require('fs').writeFileSync('/tmp/v16/qa/spawn-log.json', JSON.stringify(r, null, 1));
  await b.close();
})();
