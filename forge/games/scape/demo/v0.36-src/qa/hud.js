const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:960,height:540}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
const E=s=>p.evaluate(s=>__slot.ev(s),s);await p.goto('file:///tmp/r1/new2.html');await p.waitForFunction(()=>window.__scape&&__scape.wlReady&&window.__slot,null,{timeout:180000});await p.keyboard.press('Enter');await p.waitForTimeout(900);
const D=async()=>{for(let i=0;i<12&&await E('!!convo');i++){await p.keyboard.press('Enter');await p.waitForTimeout(260);}};
await E('localStorage.setItem(SAVE_KEY,JUMP27[7][2]);loadGame();0');await p.waitForTimeout(2500);await D();
await E('scene="out";hero.x=172;hero.y=121;hero.dir=1;snapCam();S17().keep="shawl17";items.add("shawl17");questSync();0');await p.waitForTimeout(2500);await p.screenshot({path:'/tmp/r1/shots/step1.jpg',type:'jpeg',quality:88});
console.log(await E('JSON.stringify([interactNear()&&interactNear().label(),outGate13("n")])'));for(let k=0;k<3&&!(await E('!!convo'));k++){await p.keyboard.press('Enter');await p.waitForTimeout(700);}await D();console.log(await E('JSON.stringify([S17().lamp,[...items],outGate13("n"),questText()])'));
await p.keyboard.press('KeyI');await p.waitForTimeout(700);await p.screenshot({path:'/tmp/r1/shots/bag.jpg',type:'jpeg',quality:88});await p.keyboard.press('KeyI');
await E('localStorage.setItem(SAVE_KEY,JUMP27[1][2]);loadGame();hour=21.5;0');await p.waitForTimeout(6500);await p.screenshot({path:'/tmp/r1/shots/glow1.jpg',type:'jpeg',quality:88});
console.log(errs);await b.close()})();
