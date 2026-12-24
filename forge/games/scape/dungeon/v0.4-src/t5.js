const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1280,height:720}}); const errs=[];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type()==='error') errs.push(m.text()); });
  await p.goto('file:///tmp/dg/v3/out40.html'); await p.waitForTimeout(600);
  await p.evaluate(() => __dg.pick(['breaker','ranger'])); await p.waitForTimeout(2500);
  const st = () => p.evaluate(() => ({lead: __dg.lead, pass: __dg.pass && {k: __dg.pass.k, to: __dg.pass.to.id || 'boy'}, chain: __dg.chain.n, marks: __dg.spirits.filter(s=>s.mark).map(s=>s.mark.k), st: __dg.stats.passes}));
  // boy marks a spirit open (as if he dodged through it)
  await p.evaluate(() => { const s = __dg.spirits.find(s => s.state !== 'rise' && s.state !== 'calm') || __dg.spirits[0]; const B = __dg.units[0]; s.x = B.x + 30; s.y = B.y; s.state='notice'; __dg.setMark(s, 'open', B); });
  console.log('after open', await st()); await p.waitForTimeout(150); await p.screenshot({path:'/tmp/dg/qa3/v4_pass1.png'});
  await p.keyboard.press('Tab'); await p.waitForTimeout(450); console.log('after tab1', await st()); await p.screenshot({path:'/tmp/dg/qa3/v4_tag1.png'});
  await p.keyboard.press('Tab'); await p.waitForTimeout(500); console.log('after tab2', await st()); await p.screenshot({path:'/tmp/dg/qa3/v4_tag2.png'});
  await p.keyboard.press('Tab'); await p.waitForTimeout(600); console.log('after tab3', await st()); await p.screenshot({path:'/tmp/dg/qa3/v4_tag3.png'});
  await p.keyboard.press('Tab'); await p.waitForTimeout(400); console.log('after tab4', await st());
  // shifts
  await p.keyboard.press('Digit2'); await p.waitForTimeout(200); await p.keyboard.press('ShiftLeft'); await p.waitForTimeout(400); console.log('breaker shift', await st());
  await p.keyboard.press('Digit3'); await p.waitForTimeout(200); await p.keyboard.press('ShiftLeft'); await p.waitForTimeout(500); console.log('ranger shift', await st());
  // let AI fight for a while as boy
  await p.keyboard.press('Digit1'); for (let i=0;i<20;i++){ await p.keyboard.press('Space'); await p.waitForTimeout(300);} 
  console.log('end', await p.evaluate(()=>({u:__dg.units.map(u=>[u.id||'boy',u.hearts,Math.round(u.x),Math.round(u.y)]), stats:__dg.stats, wave:__dg.wave})));
  await p.screenshot({path:'/tmp/dg/qa3/v4_fight.png'});
  console.log(errs.slice(0,5)); await b.close(); })();
