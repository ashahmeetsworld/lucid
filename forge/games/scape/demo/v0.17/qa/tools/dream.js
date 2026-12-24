// settled dream depth (__scape.dreamTarget at the spot and hour) at the checker's spots
const {chromium} = require('playwright');
const PAGE = process.argv[2];
const SP = [['near ranch', 2440, 4590], ['paddocks', 2800, 4250], ['J1', 2320, 4000], ['windy road', 2700, 3620], ['crossroads J2', 2300, 2950], ['long grass', 2420, 2660], ['well fork J3', 2260, 1650],
  ['woodcutter', 3760, 3250], ['old road', 3050, 2860], ['haven gate', 2420, 840], ['gate trail', 4080, 2160], ['old gate', 4180, 1660], ['rain pond', 4110, 1260], ['stones trail', 4700, 2800], ['stones approach', 5560, 2920],
  ['east road', 5450, 1160], ['heath', 6420, 1070], ['ford', 7040, 1150], ['poplar mile', 7500, 1110], ['orchard country', 8150, 1300], ['KW south gate', 9200, 2100], ['KW square', 9220, 1100], ['deep north woods', 4800, 700], ['east woods', 4600, 2100]];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 960, height: 540}});
  await p.goto('file://' + PAGE, {waitUntil: 'domcontentloaded', timeout: 120000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 120000});
  const r = await p.evaluate(SP => { const H = __scape; H.newGame(); H.SIM = true; const out = [];
    for (const [n, x, y] of SP) { const row = [n]; for (const h of [11, 18, 22.5]) { H.setHour(h); H.setScene('wild', x, y, 0); row.push(+H.dreamTarget().toFixed(2)); } out.push(row); } return out; }, SP);
  console.log('spot'.padEnd(18), 'day  gold night'); for (const row of r) console.log(row[0].padEnd(18), row.slice(1).map(v => v.toFixed(2)).join(' '));
  await b.close();
})();
