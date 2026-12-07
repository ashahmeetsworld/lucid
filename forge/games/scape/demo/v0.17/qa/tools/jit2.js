// follower jitter metric: a 6 s walk with sharp turns, then 5 s standing still. Logs positions per frame (window.__f14rec),
// counts facing flips / s and per-frame speed spikes, overlap frames, and saves sampled frames.
const {chromium} = require('playwright');
const PAGE = process.argv[2], OUT = process.argv[3] || '/tmp/v14/shots/jit', X = +(process.argv[4] || 2448), Y = +(process.argv[5] || 4400);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1920, height: 1080}});
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + PAGE, {waitUntil: 'domcontentloaded', timeout: 120000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 120000});
  require('fs').mkdirSync(OUT, {recursive: true});
  await p.evaluate(([x, y]) => { const H = __scape; localStorage.clear(); H.newGame(); Object.assign(H.story, {talkedGran: true, hasDog: true, called: true, ranger: true, day: 2, haven1: true}); H.beat('ranger'); H.dogC.on = true; H.setHour(11); H.setScene('wild', x, y, 0); }, [X, Y]);
  await p.waitForTimeout(2500);
  // let convos close
  for (let i = 0; i < 8; i++) { if (await p.evaluate(() => !!__scape.convo)) { await p.keyboard.press('Enter'); await p.waitForTimeout(200); } }
  await p.evaluate(() => { window.__jl = []; const H = __scape; const f = () => { const t = performance.now() | 0, h = H.hero; if (H.dogC.on) __jl.push([t, 'dog', H.dogC.x, H.dogC.y, H.dogC.face, H.dogC.moving ? 1 : 0, h.x, h.y, H.wlBlock(H.dogC.x, H.dogC.y) ? 1 : 0]);
  for (const q of H.party) __jl.push([t, q.id, q.x, q.y, q.dir, q.moving ? 1 : 0, h.x, h.y, H.wlBlock(q.x, q.y) ? 1 : 0]); requestAnimationFrame(f); }; requestAnimationFrame(f); });
  const seq = [['ArrowRight', 1000], ['ArrowUp', 700], ['ArrowLeft', 900], ['ArrowDown', 600], ['ArrowRight', 400], ['ArrowLeft', 400], ['ArrowUp', 1000], ['ArrowRight', 1000]];
  let k = 0;
  for (const [key, ms] of seq) { await p.keyboard.down(key); await p.waitForTimeout(ms / 2); await p.screenshot({path: `${OUT}/w${k++}.png`}); await p.waitForTimeout(ms / 2); await p.keyboard.up(key); }
  const tWalkEnd = await p.evaluate(() => performance.now());
  // tiny taps (sensitivity test)
  for (const key of ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowLeft']) { await p.keyboard.down(key); await p.waitForTimeout(70); await p.keyboard.up(key); await p.waitForTimeout(250); }
  const tTapEnd = await p.evaluate(() => performance.now());
  await p.waitForTimeout(5000); await p.screenshot({path: `${OUT}/still.png`});
  const log = await p.evaluate(() => __jl.slice());
  require('fs').writeFileSync(`${OUT}/positions.json`, JSON.stringify(log));
  const ids = [...new Set(log.map(r => r[1]))], res = {};
  for (const id of ids) {
    const L = log.filter(r => r[1] === id);
    const ph = (t0, t1) => L.filter(r => r[0] >= t0 && r[0] < t1);
    const met = R => { if (R.length < 3) return null; let blk = 0, far = 0, flips = 0, spikes = 0, moveFrames = 0, overlap = 0; const dur = (R[R.length - 1][0] - R[0][0]) / 1000;
      for (let i = 1; i < R.length; i++) { if (R[i][4] !== R[i - 1][4]) flips++; if (R[i][5]) moveFrames++; if (R[i][8]) blk++; if (Math.hypot(R[i][2]-R[i][6], R[i][3]-R[i][7]) > 80) far++;
        const dt = (R[i][0] - R[i - 1][0]) / 1000 || 1 / 60, v = Math.hypot(R[i][2] - R[i - 1][2], R[i][3] - R[i - 1][3]) / dt;
        if (i > 1) { const dt0 = (R[i - 1][0] - R[i - 2][0]) / 1000 || 1 / 60, v0 = Math.hypot(R[i - 1][2] - R[i - 2][2], R[i - 1][3] - R[i - 2][3]) / dt0; if (Math.abs(v - v0) > 45 && dt < .05 && dt0 < .05) spikes++; }
        if (((R[i][2] - R[i][6]) / 15) ** 2 + ((R[i][3] - R[i][7]) / 10) ** 2 < 1) overlap++; }
      return {dur: +dur.toFixed(2), frames: R.length, flipsPerS: +(flips / dur).toFixed(2), spikesPerS: +(spikes / dur).toFixed(2), movingPct: +(moveFrames / R.length * 100).toFixed(1), overlapFrames: overlap, blockedFrames: blk, farFrames: far}; };
    res[id] = {walk: met(ph(0, tWalkEnd)), taps: met(ph(tWalkEnd, tTapEnd)), still: met(ph(tTapEnd + 1500, 1e12))};
  }
  { const by = {}; for (const r of log) (by[r[0]] = by[r[0]] || {})[r[1]] = r; let ov = 0, n = 0; for (const t in by) { const a = by[t].dog, c = by[t].ranger; if (a && c) { n++; if (((a[2] - c[2]) / 16) ** 2 + ((a[3] - c[3]) / 9) ** 2 < 1) ov++; } } res.dogRangerOverlapFrames = ov + '/' + n; }
  console.log(JSON.stringify({res, errs}, null, 1));
  await b.close();
})();
