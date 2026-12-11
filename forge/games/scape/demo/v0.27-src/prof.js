const {chromium} = require('playwright');
const [PAGE, sc, x, y, h] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}});
  await p.goto('file://' + PAGE, {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.evaluate(() => localStorage.clear());
  await p.keyboard.press('Enter'); await p.waitForTimeout(800); await p.keyboard.press('Enter'); await p.waitForTimeout(4500);
  await p.evaluate(() => { const H = __scape; Object.assign(H.story, {day: 3, talkedGran: true, eggs: true, haven1: true, chased: true, dungeon1Done: true, home2: true, d3talk: true, ambush: true, dogGone: true, granGone: true, sawEmpty: true, called: true, jamDone: true});
    Object.assign(H.S17(), {keep: 'shawl17', held: true, stones: true, atGate: true, vouched: true, chair: true, shedOK: true, hd: 2, boards: 1}); });
  await p.evaluate(([sc, x, y, h]) => { __scape.setScene(sc, +x, +y, 0); __scape.setHour(+h); window.ScapeGrade && (ScapeGrade.apply = () => false); }, [sc, x, y, h]); await p.waitForTimeout(2000);
  const c = await p.context().newCDPSession(p); await c.send('Profiler.enable'); await c.send('Profiler.start');
  await p.waitForTimeout(8000);
  const {profile} = await c.send('Profiler.stop');
  const self = {}; const byId = {}; for (const n of profile.nodes) byId[n.id] = n;
  const dt = profile.timeDeltas; const cnt = {}; profile.samples.forEach((s, i) => { cnt[s] = (cnt[s] || 0) + (dt[i] || 0); });
  for (const n of profile.nodes) { const k = n.callFrame.functionName + ':' + n.callFrame.lineNumber; self[k] = (self[k] || 0) + (cnt[n.id] || 0); }
  Object.entries(self).sort((a, b) => b[1] - a[1]).slice(0, 25).forEach(([k, v]) => console.log((v / 1000).toFixed(0).padStart(6), 'ms', k));
  // inclusive by walking parents
  const parent = {}; for (const n of profile.nodes) for (const ch of n.children || []) parent[ch] = n.id;
  const inc = {}; for (const n of profile.nodes) { let id = n.id; const seen = new Set(); while (id) { const m = byId[id]; const k = m.callFrame.functionName + ':' + m.callFrame.lineNumber; if (!seen.has(k)) { inc[k] = (inc[k] || 0) + (cnt[n.id] || 0); seen.add(k); } id = parent[id]; } }
  console.log('--- inclusive'); Object.entries(inc).sort((a, b) => b[1] - a[1]).slice(0, 30).forEach(([k, v]) => console.log((v / 1000).toFixed(0).padStart(6), 'ms', k));
  await b.close(); })();
