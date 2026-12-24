const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1280,height:720}}); const errs=[];
  p.on('pageerror', e => errs.push(e.message));
  await p.goto('file:///tmp/dg/v3/out40.html'); await p.waitForTimeout(600);
  await p.evaluate(() => { __dg.pick(['breaker','ranger']); __dg.setWave(4); }); await p.waitForTimeout(3000);
  let chains=[], dists=[];
  for (let r=0;r<6;r++){
    await p.evaluate(() => { const L=__dg.units[__dg.lead]; const s=__dg.spirits.filter(s=>s.state!=='calm'&&s.state!=='rise').sort((a,b)=>Math.hypot(a.x-L.x,a.y-L.y)-Math.hypot(b.x-L.x,b.y-L.y))[0]; if(s) __dg.setMark(s, 'open', L); });
    for (let k=0;k<4;k++){ await p.waitForTimeout(120); const has = await p.evaluate(()=>!!__dg.pass); if(!has) break; await p.keyboard.press('Tab'); await p.waitForTimeout(420); }
    chains.push(await p.evaluate(()=>__dg.stats.passes||0));
    await p.keyboard.press('Digit1'); await p.waitForTimeout(800);
  }
  for (let i=0;i<40;i++){ dists.push(await p.evaluate(()=>{const R=__dg.units[2],L=__dg.units[__dg.lead];const sp=__dg.spirits.filter(s=>s.state!=='calm');const n=sp.length?Math.min(...sp.map(s=>Math.hypot(s.x-R.x,s.y-R.y))):0;return [Math.round(Math.hypot(R.x-L.x,R.y-L.y)),Math.round(n)]})); await p.waitForTimeout(250); }
  await p.screenshot({path:'/tmp/dg/qa3/v4_w4.png'});
  console.log('passes cumulative', chains); const dl=dists.map(d=>d[0]).sort((a,b)=>a-b), ds=dists.map(d=>d[1]).sort((a,b)=>a-b);
  console.log('ranger->lead median', dl[20], 'min', dl[0], 'max', dl[39], '| ranger->nearest spirit median', ds[20]);
  console.log(errs.slice(0,5)); await b.close(); })();
