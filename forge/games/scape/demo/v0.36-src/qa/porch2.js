const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:960,height:540}});p.on('pageerror',e=>console.log('PE',e.message));p.on('console',m=>m.type()=='error'&&console.log('CE',m.text().slice(0,300)));await p.goto('file:///tmp/r1/new2.html');await p.waitForFunction(()=>window.__scape&&__scape.wlReady&&window.__slot,null,{timeout:180000});
const E=s=>p.evaluate(s=>__slot.ev(s),s);await p.keyboard.press('Enter');await p.waitForTimeout(900);await p.keyboard.press('Enter');await p.waitForTimeout(2500);
await E('convo=null;cut=null;talkClose();scene="out";hero.x=172;hero.y=120;hero.dir=1;story.talkedGran=true;story.hens=story.wood=story.water=story.jam=true;items.delete("jam");snapCam();0');
const S=async(n,x,y)=>{const d=await p.evaluate(([x,y])=>__slot.ev(`(()=>{const c=document.createElement('canvas');c.width=640;c.height=480;const X=c.getContext('2d');X.imageSmoothingEnabled=false;const k=cv.width/W;X.drawImage(cv,(${x}-40-cam.x)*k,(${y}-30-cam.y)*k,80*k,60*k,0,0,640,480);return c.toDataURL('image/png')})()`),[x,y]);require('fs').writeFileSync('/tmp/r1/shots/M_'+n+'.png',Buffer.from(d.split(',')[1],'base64'));};
await p.waitForTimeout(500);console.log(await E('JSON.stringify([interactNear()&&interactNear().label(),S17().lamp,questText()])'));await S('hook12',190,98);
await E('hour=21;0');await p.waitForTimeout(600);await S('hook21',190,98);
await p.keyboard.press('Enter');await p.waitForTimeout(600);console.log(await E('JSON.stringify([S17().lamp,[...items],sayEl.textContent,talk.who])'));
for(let d=0;d<4;d++){await E(`talkClose();hour=12;scene="wild";hero.x=1360;hero.y=3380;hero.dir=${d};snapCam();0`);await p.waitForTimeout(350);await S('d'+d,1360,3366);await E('hour=22.5;0');await p.waitForTimeout(350);await S('n'+d,1360,3366);}
await p.screenshot({path:'/tmp/r1/shots/wnight.png'});
await b.close()})();
