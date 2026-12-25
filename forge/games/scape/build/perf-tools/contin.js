const {chromium}=require('playwright');(async()=>{const [,,BUILD,I,WAITS]=process.argv;const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});const E=s=>p.evaluate(s=>__slot.ev(s),s);const errs=[];p.on('pageerror',e=>errs.push(e.message));
const boot=async()=>{await p.goto('file://'+BUILD,{waitUntil:'domcontentloaded',timeout:180000});await p.waitForFunction(()=>window.__scape&&window.__scape.wlReady&&window.__slot,null,{timeout:180000});};
await boot();await E(`localStorage.setItem(SAVE_KEY, JUMP27[${I}][2]);0`);await boot();await p.waitForTimeout(+WAITS*1000);
const pre=await E('WL_CC.size+"/"+WL_CDAY.size');
await p.evaluate(()=>{window.__fr=[];let last=performance.now();const f=n=>{window.__fr.push(n-last);last=n;if(window.__fr.length<400)requestAnimationFrame(f)};requestAnimationFrame(f)});
await p.keyboard.press('Enter');await p.waitForTimeout(300);if(await E('TITLE'))await E('loadGame();0');await E('typeof slotClose=="function"&&slotClose();0');await p.waitForTimeout(4000);
const fr=await p.evaluate(()=>window.__fr);const big=fr.filter(x=>x>60).map(Math.round);console.log(I,'ready before',pre,'scene',await E('scene'),'frames>60ms',big.length,'worst',Math.round(Math.max(...fr)),'big',big.slice(0,8).join(','),'errors',errs.slice(0,2));await b.close();})();
