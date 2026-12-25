// hitch.js build "Jump" scene|- keys : where the time goes inside the longest frames (inclusive by function)
const {chromium}=require('playwright');(async()=>{const [,,B,T,sc,ks]=process.argv;const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720}});
await p.addInitScript(()=>{const r=window.requestAnimationFrame.bind(window);window.__L=[];window.requestAnimationFrame=f=>r(t=>{const a=performance.now();f(t);const d=performance.now()-a;if(window.__on)__L.push([a,d])})});
const E=s=>p.evaluate(s=>window.__slot.ev(s),s),w=ms=>p.waitForTimeout(ms),R=()=>p.waitForFunction('window.__scape&&window.__scape.wlReady&&window.__slot',null,{timeout:90000});
await p.goto('file://'+B);await R();await E(`localStorage.setItem(SAVE_KEY,JUMP27.find(j=>j[1]===${JSON.stringify(T)})[2]);0`);await p.reload();await R();await p.keyboard.press('Enter');await w(500);if(await E('TITLE'))await E('loadGame();0');await E('try{slotClose()}catch(e){};0');await w(1500);
const c=await p.context().newCDPSession(p);await c.send('Profiler.enable');await c.send('Profiler.setSamplingInterval',{interval:500});await c.send('Profiler.start');const t0=await p.evaluate('__on=1,performance.now()');
if(sc!=='-')await E(`cut=null;convo=null;scene='${sc}';snapCam();0`);const K=ks.split(','),s=Date.now();let i=0;while(Date.now()-s<14000){const k=K[i++%K.length];await p.keyboard.down(k);await w(1500);await p.keyboard.up(k)}
const {profile:pr}=await c.send('Profiler.stop');const L=await p.evaluate('__L');const N={},par={};pr.nodes.forEach(n=>{N[n.id]=n;(n.children||[]).forEach(k=>par[k]=n.id)});
let t=pr.startTime;const S=pr.samples.map((id,i)=>{t+=pr.timeDeltas[i];return [id,(t-pr.startTime)/1000+t0,pr.timeDeltas[i]/1000]});
console.log('## '+T,sc,'frames',L.length,'over 33:',L.filter(l=>l[1]>33).length);
for(const [a,d] of L.filter(l=>l[1]>28).sort((x,y)=>y[1]-x[1]).slice(0,4)){const inc={},slf={};for(const [id,at,dt] of S){if(at<a||at>a+d+2)continue;const seen=new Set();let u=id;const nm=n=>(n.callFrame.functionName||'anon')+':'+(n.callFrame.lineNumber+1);slf[nm(N[id])]=(slf[nm(N[id])]||0)+dt;while(u){const q=nm(N[u]);if(!seen.has(q)){seen.add(q);inc[q]=(inc[q]||0)+dt}u=par[u]}}
const f=o=>Object.entries(o).sort((x,y)=>y[1]-x[1]).filter(e=>e[1]>d*.08).slice(0,22).map(e=>e[0]+' '+e[1].toFixed(0)).join(' | ');console.log(' '+d.toFixed(0)+'ms at +'+((a-t0)/1000).toFixed(1)+'s\n  INC '+f(inc)+'\n  SELF '+f(slf))}
await b.close()})()
