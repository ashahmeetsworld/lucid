require('fs').mkdirSync('/tmp/v17/qa/keepers', {recursive: true});
// pixel compare of the locked scenes between two builds: seeded Math.random, SIM on (anim + clock frozen), same hero spot
const {chromium} = require('playwright'); const fs = require('fs');
const [A, B] = process.argv.slice(2);
const SPOTS = [['house', 160, 140, 1, 11], ['house', 160, 140, 1, 22], ['barn', 160, 150, 1, 11], ['dungeon', null, null, 1, 11], ['hear', null, null, 1, 11], ['out', 190, 146, 1, 11], ['out', 190, 146, 1, 21.5], ['haven', 320, 300, 1, 11], ['haven', 320, 300, 1, 21], ['circle', 280, 300, 1, 11]];
async function grab(page) {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1920, height: 1080}});
  await p.addInitScript(() => { const raf = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = f => raf(() => f(5000)); performance.now = () => 5000; Date.now = () => 1700000000000; Math.random = () => .5; });
  await p.goto('file://' + page, {waitUntil: 'domcontentloaded', timeout: 120000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 120000});
  const out = [];
  await p.waitForTimeout(1200); out.push(['title menu', await p.evaluate(() => document.getElementById('c').toDataURL())]);   // before any new game: the title menu (TV grade)
  for (const [sc, x, y, dir, h] of SPOTS) {
    const url = await p.evaluate(async ([sc, x, y, dir, h]) => { const H = __scape; localStorage.clear(); H.newGame(); H.SIM = true; H.setHour(h);
      const X = x != null ? x : sc === 'dungeon' ? H.A_.dungeon.stair[0] : H.HEAR.stair[0], Y = y != null ? y : sc === 'dungeon' ? H.A_.dungeon.stair[1] - 14 : H.HEAR.stair[1] - 14;
      H.setScene(sc, X, Y, dir); await new Promise(r => setTimeout(r, 400)); return document.getElementById('c').toDataURL(); }, [sc, x, y, dir, h]);
    out.push([sc + '@' + h, url]); }
  await b.close(); return out;
}
(async () => { const a = await grab(A), b = await grab(B);
  for (let i = 0; i < a.length; i++) { fs.writeFileSync(`/tmp/v17/qa/keepers/keep_${i}_a.png`, Buffer.from(a[i][1].split(',')[1], 'base64')); fs.writeFileSync(`/tmp/v17/qa/keepers/keep_${i}_b.png`, Buffer.from(b[i][1].split(',')[1], 'base64'));
    console.log(a[i][0], a[i][1] === b[i][1] ? 'IDENTICAL' : 'DIFFERENT'); } })();
