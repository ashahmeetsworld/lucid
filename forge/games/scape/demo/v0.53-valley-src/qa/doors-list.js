const {chromium}=require('playwright');(async()=>{const F=process.argv[2];const b=await chromium.launch(),p=await b.newPage({viewport:{width:480,height:270}});
const E=s=>p.evaluate(s=>window.__slot.ev(s),s);await p.goto('file://'+F);await p.waitForFunction('window.__scape&&window.__scape.wlReady&&window.__slot',{timeout:60000});await E('drawWorld=()=>{};0').catch(()=>{});
console.log(await E(`Object.keys(SCENES).map(s=>s+': '+(SCENES[s].doors||[]).map(d=>d.to+(d.when?'?':'')+(d.lock?'!':'')+'['+Object.keys(d).filter(k=>!/^[xy][01]$|^(to|at|dir|kind|badge|label)$/.test(k))+']').join(' ')).join('\\n')`));
const N=await E('JUMP27.length');let last='';for(let i=0;i<N;i++){await E(`localStorage.setItem(SAVE_KEY,JUMP27[${i}][2]);cut=null;convo=null;loadGame();try{slotClose()}catch(e){};0`);await p.waitForTimeout(250);
const r=await E(`JUMP27[${i}][1]+'§'+SCENES.wild.doors.filter(d=>{const f=d.when||d.if||d.open;try{return !f||f()}catch(e){return 0}}).map(d=>d.to+'@'+Math.round(d.x0)+','+Math.round(d.y0)).join(' ')`);const [t,d]=r.split('§');console.log(t+(d===last?'  =same':'\n   '+d));last=d}
await b.close()})()
