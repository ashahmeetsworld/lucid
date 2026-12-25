const {chromium}=require('playwright');(async()=>{const [,,BUILD,I]=process.argv;const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});const E=s=>p.evaluate(s=>__slot.ev(s),s);const wait=ms=>p.waitForTimeout(ms);
const boot=async()=>{await p.goto('file://'+BUILD,{waitUntil:'domcontentloaded',timeout:180000});await p.waitForFunction(()=>window.__scape&&window.__scape.wlReady&&window.__slot,null,{timeout:180000});await wait(400);};
await boot();await E(`localStorage.setItem(SAVE_KEY, JUMP27[${I}][2]);0`);await boot();await p.keyboard.press('Enter');await wait(500);if(await E('TITLE'))await E('loadGame();0');await E('typeof slotClose=="function"&&slotClose();0');await wait(4000);
for(let k=0;k<30&&await E('!!(convo||cut)');k++){if(await E('!!cut'))await wait(300);else{await p.keyboard.press('Enter');await wait(150);}}
const c=await p.context().newCDPSession(p);await c.send('Profiler.enable');await c.send('Profiler.setSamplingInterval',{interval:300});await c.send('Profiler.start');
const tm=await p.evaluate(()=>{window.__markFn=function MARKER_FN(){const t=performance.now();while(performance.now()-t<40);return t};return window.__markFn()});
await p.evaluate(()=>{window.__big=[];let last=performance.now();const f=n=>{const d=n-last;if(d>90)window.__big.push([last,n,Math.round(d),__slot.ev('scene'),Math.round(__slot.ev('hero.x')),Math.round(__slot.ev('hero.y')),!!__slot.ev('convo'),!!__slot.ev('cut')]);last=n;requestAnimationFrame(f)};requestAnimationFrame(f)});
for(const k of ['ArrowRight','ArrowUp','ArrowLeft','ArrowDown','ArrowRight','ArrowUp']){await wait(1500);await p.keyboard.down(k);await wait(2500);await p.keyboard.up(k);}
const {profile}=await c.send('Profiler.stop');const big=await p.evaluate(()=>window.__big);
const id2n={},par={};for(const n of profile.nodes){id2n[n.id]=n;for(const ch of n.children||[])par[ch]=n.id;}
const ts=[];let t=profile.startTime;for(let i=0;i<profile.samples.length;i++){t+=profile.timeDeltas[i];ts.push(t/1000);}
let mk=null;for(let i=0;i<ts.length;i++){if(id2n[profile.samples[i]].callFrame.functionName==='MARKER_FN'){mk=ts[i];break;}}const off=mk-tm; // profile ms = perf ms + off
for(const B of big){const a=B[0]+off,z=B[1]+off;const incl={};let ns=0;for(let i=0;i<ts.length;i++){if(ts[i]<a||ts[i]>z)continue;ns++;let id=profile.samples[i];const seen=new Set();while(id){const m=id2n[id];const kk=m.callFrame.functionName+'@'+m.callFrame.lineNumber;if(!seen.has(kk)){incl[kk]=(incl[kk]||0)+1;seen.add(kk);}id=par[id];}}
console.log('FRAME',B.slice(2).join(' '),'samples',ns);Object.entries(incl).filter(([k])=>!/^\(root\)|^@-1/.test(k)).sort((x,y)=>y[1]-x[1]).slice(0,18).forEach(([k,v])=>console.log('  '+Math.round(100*v/Math.max(1,ns))+'% '+k));}
await b.close();})();
