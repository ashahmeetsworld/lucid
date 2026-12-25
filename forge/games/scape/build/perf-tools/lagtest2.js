const {chromium}=require('playwright');(async()=>{const [,,BUILD,I]=process.argv;const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1280,height:720}});const E=s=>p.evaluate(s=>__slot.ev(s),s);const wait=ms=>p.waitForTimeout(ms);const errs=[];p.on('pageerror',e=>errs.push(e.message));
const boot=async()=>{await p.goto('file://'+BUILD,{waitUntil:'domcontentloaded',timeout:180000});await p.waitForFunction(()=>window.__scape&&window.__scape.wlReady&&window.__slot,null,{timeout:180000});await wait(400);};
await boot();await E(`localStorage.setItem(SAVE_KEY, JUMP27[${I}][2]);0`);await boot();await p.keyboard.press('Enter');await wait(500);if(await E("TITLE"))await E("loadGame();0");await E("typeof slotClose==\"function\"&&slotClose();0");await wait(2500);
for(let k=0;k<30&&await E('!!(convo||cut)');k++){if(await E('!!cut'))await wait(300);else{await p.keyboard.press('Enter');await wait(150);}}
let lag=0,worst=0;
for(const k of ['ArrowRight','ArrowUp','ArrowLeft','ArrowDown','ArrowRight','ArrowUp']){
 await wait(2500); // a natural pause (looking around)
 await p.keyboard.down(k);
 const r=await p.evaluate(()=>new Promise(res=>{let t0=performance.now(),last=t0,l=0,w=0;function f(now){const d=now-last;last=now;if(d>60)l++;w=Math.max(w,d);if(now-t0<2500)requestAnimationFrame(f);else res([l,Math.round(w)])}requestAnimationFrame(f)}));
 await p.keyboard.up(k);lag+=r[0];worst=Math.max(worst,r[1]);}
console.log(I,'lagFrames',lag,'worst',worst,'cache',await E('WL_CDAY.size'),'errors',errs.slice(0,2));await b.close();})();
