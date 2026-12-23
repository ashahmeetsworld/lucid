const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:960,height:540}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
const E=s=>p.evaluate(s=>__slot.ev(s),s);await p.goto('file:///tmp/r1/new2.html');await p.waitForFunction(()=>window.__scape&&__scape.wlReady&&window.__slot,null,{timeout:180000});
await p.keyboard.press('Enter');await p.waitForTimeout(900);const N=await E('JUMP27.length');console.log(N,JSON.stringify(await E('JUMP27.map(j=>j[1])')));
const L=(process.argv[2]||'0,1,2,3,4,5,6,7,8').split(',').map(Number);
for(const i of L){if(i>=N)continue;await E(`localStorage.setItem(SAVE_KEY,JUMP27[${i}][2]);loadGame();0`);await p.waitForTimeout(1800);console.log(i,await E(`JSON.stringify([JUMP27[${i}][1],scene,hero.x|0,hero.y|0,+hour.toFixed(1),questText(),S17().lamp,items.has('lamp01'),free(hero.x,hero.y)])`));await p.screenshot({path:'/tmp/r1/shots/j'+i+'.jpg',type:'jpeg',quality:80});}
console.log('dungeons',await E(`typeof DUNGEONS!=='undefined'?JSON.stringify(DUNGEONS.map(d=>d.name||d[1])):'?'`).catch(e=>'x'));console.log('errs',errs);await b.close()})();
