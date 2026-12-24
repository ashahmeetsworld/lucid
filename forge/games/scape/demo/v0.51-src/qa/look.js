// look.js build outdir part...  : stages the new moments and takes pictures
const {chromium}=require('playwright'),fs=require('fs');const [,,B,O,...P]=process.argv;fs.mkdirSync(O,{recursive:true});
const go=async(name,fn)=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720}}),errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
 await p.goto('file://'+B);await p.waitForFunction('window.__scape&&window.__slot',null,{timeout:60000});const E=s=>p.evaluate(s=>window.__slot.ev(s),s),w=ms=>p.waitForTimeout(ms),shot=n=>p.screenshot({path:`${O}/${n}.png`}),K=async(k,ms=250)=>{await p.keyboard.press(k);await w(ms)};
 const jump=async t=>{await E(`localStorage.setItem(SAVE_KEY,JUMP27.find(j=>j[1]===${JSON.stringify(t)})[2]);0`);await p.reload();await p.waitForFunction('window.__scape&&window.__slot',null,{timeout:60000});await K('Enter',500);if(await E('TITLE'))await E('loadGame();0');await w(1800);};
 try{await fn({p,E,w,shot,K,jump});}catch(e){console.log(name,'ERR',e.message.slice(0,300))}console.log(name,'done',JSON.stringify(errs.slice(0,4)));await b.close();};
const T={
 // the joins round the haven, day and night, from both sides
 joins:async({E,w,shot,jump})=>{await jump('Ep 5 · Shut out');for(const [n,sc,x,y] of [['west_in','haven',60,250],['west_out','wild',560,2440],['lane_w','haven',600,336],['lane_e','wild',1262,2532],['hill_w','haven',600,186],['hill_e','wild',1262,2384],['cart','wild',1330,2790],['tree','wild',1560,2392],['gateN','wild',1430,1957],['stair','wild',1731,2470]])for(const h of [[11,0],[21.5,1]].map(q=>q)){await E(`e37().night=${h[1]};scene='${sc}';hero.x=${x};hero.y=${y};hour=${h[0]};fit();snapCam();0`);await w(450);await shot(n+(h[1]?'_n':'_d'));}},
};
Promise.all(P.map(n=>go(n,T[n])));
