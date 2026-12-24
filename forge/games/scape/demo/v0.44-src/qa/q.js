const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const W=t=>new Promise(r=>setTimeout(r,t));
const go=async(n,f)=>{const p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log(n,'ERR',e.message));await p.goto('file:///tmp/r9/shrine.html');await p.waitForTimeout(700);await f(p);await p.screenshot({path:`/tmp/r9/q-${n}.png`});await p.close()};
await Promise.all([
// idle burn: does the ranger alone finish it? what happens if every puffling lands
go('idleburn',async p=>{await p.evaluate(()=>{kStart('witch');K.R.cp=1;K.retry=1;d3Start();});await W(600);await p.evaluate(()=>{for(const s of spirits)if(s.kind==='mourner')calmIt(s)});for(let i=0;i<9;i++){await W(4500);console.log('idleburn',await p.evaluate(()=>[K.R.st,K.R.burn.toFixed(2),JSON.stringify(K.prog),spirits.length].join(' ')))}}),
// R in the middle of the scenes
go('r',async p=>{for(const id of['witch','veil']){await p.evaluate(i=>{kStart(i);if(i==='witch'){K.R.g.pin=null;spirits=[];K.R.st=2;K.R.t=2;BOY.x=250;BOY.y=262}},id);await W(3300);await p.keyboard.press('KeyR');await W(700);console.log('R',id,await p.evaluate(()=>[K.id,mode,K.R.st,units.length,lead,!!K.sc,!!K.cam].join()))}})]);await b.close()})()
