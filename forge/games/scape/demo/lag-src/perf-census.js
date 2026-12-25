// every jump point: full cost of one frame (drawing forced to finish), and who causes it. args: file part of [hourOverride]
const L=require('./lib.js'),fs=require('fs');(async()=>{const [,,f,part,of,hr,only]=process.argv;const {b,p,E,errs}=await L.open(f,{init:L.COUNT+`;(()=>{const P=CanvasRenderingContext2D.prototype,f=P.drawImage;window.__self=0;P.drawImage=function(i){if(i&&i.id==='c')__self++;return f.apply(this,arguments)}})()`});
const c=await p.context().newCDPSession(p);await c.send('Profiler.enable');await c.send('Profiler.setSamplingInterval',{interval:400});const n=await E('JUMP27.length');const out=[];
const list=only?only.split(',').map(Number):[...Array(n).keys()];
for(let q=+part;q<list.length;q+=+of){const i=list[q];try{await E(`localStorage.setItem(SAVE_KEY,JUMP27[${i}][2]);loadGame();slotClose();0`);await p.waitForTimeout(1500);if(hr)await E(`hour=${hr};0`);
await E('for(let k=0;k<4;k++){update(1/60);draw(lastDoor,lastNear)};0');
await E('window.__sv=step;step=()=>{};0');await p.waitForTimeout(60);
const t=JSON.parse(await E(`(()=>{const F=()=>g.getImageData(0,0,1,1);F();const a=[];for(let k=0;k<30;k++){const t=performance.now();update(1/60);const u=performance.now();draw(lastDoor,lastNear);const d=performance.now();F();a.push([u-t,d-u,performance.now()-d])}const m=j=>a.map(x=>x[j]).sort((x,y)=>x-y)[15];return JSON.stringify([m(0),m(1),m(2)].map(x=>+x.toFixed(2)))})()`));
await p.evaluate(()=>{__self=0;__cc.m={};__cc.at={};__cc.on=true});await E('for(let k=0;k<20;k++){update(1/60);draw(lastDoor,lastNear)};0');const m=await p.evaluate(()=>{__cc.on=false;return [__cc.m,__self,__cc.at]});
await c.send('Profiler.start');await E('for(let k=0;k<60;k++){update(1/60);draw(lastDoor,lastNear)};0');const {profile:P}=await c.send('Profiler.stop');
const by={},incl={},N=new Map(P.nodes.map(x=>[x.id,x])),par={};for(const x of P.nodes)for(const k of x.children||[])par[k]=x.id;const nm=x=>(x.callFrame.functionName||'anon')+':'+(x.callFrame.lineNumber+1-456);
P.samples.forEach((s,i)=>{const d=P.timeDeltas[i]/60000;by[nm(N.get(s))]=(by[nm(N.get(s))]||0)+d;const seen=new Set();let id=s;while(id){const n=nm(N.get(id));if(!seen.has(n)){seen.add(n);incl[n]=(incl[n]||0)+d}id=par[id]}});
const sh=(o,k,re)=>Object.entries(o).filter(([n])=>!re||!re.test(n)).sort((a,b)=>b[1]-a[1]).slice(0,k).map(([n,v])=>n+' '+v.toFixed(2)).join(' | ');
const C=k=>((m[0][k]||[0])[0]/20)|0;const r={i,t,title:await E(`JUMP27[${i}][1]+' '+scene+' h'+hour.toFixed(1)`),self:m[1]/20,read:C('getImageData'),put:C('putImageData'),fr:C('fillRect'),di:C('drawImage'),grad:C('createRadialGradient')+C('createLinearGradient'),filt:C('set filter on'),newc:C('createElement'),gco:C('set globalCompositeOperation'),selfms:sh(by,10,/program|root/),incl:sh(incl,28,/root|anon:-455|evaluate|ev:18403|^draw:|^drawWorld|program/),at:Object.entries(m[2]).sort((x,y)=>y[1][0]-x[1][0]).slice(0,6).map(([s,[c]])=>(c/20).toFixed(1)+' '+s.slice(0,170))};
out.push(r);console.log(i,r.title,'| upd/draw/raster',t.join('/'),'| self',r.self,'read',r.read,'put',r.put,'fr',r.fr,'di',r.di,'grad',r.grad,'filt',r.filt,'new',r.newc,'gco',r.gco)}catch(e){console.log(i,'ERR',e.message.slice(0,200))}
await E('step=window.__sv;last=performance.now();requestAnimationFrame(step);0').catch(()=>0)}
fs.writeFileSync(`/tmp/w/census${hr||''}_${part}.json`,JSON.stringify(out));await b.close()})()
