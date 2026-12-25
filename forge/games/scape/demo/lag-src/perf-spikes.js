// node spike.js file jumps [frames]: walk about from each jump, find frames far over the usual one and name the function that took the time
const L=require('./perf-lib.js');(async()=>{const [,,f,list,NF='420']=process.argv;const {b,p,E,errs}=await L.open(f);const c=await p.context().newCDPSession(p);await c.send('Profiler.enable');await c.send('Profiler.setSamplingInterval',{interval:250});
for(const i of list.split(',')){try{await E(`localStorage.setItem(SAVE_KEY,JUMP27[${i}][2]);loadGame();slotClose();window.__sv=window.__sv||step;step=()=>{};0`);await p.waitForTimeout(400);
await c.send('Profiler.start');
const fr=JSON.parse(await E(`(()=>{const K=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'];let cur=null;const kd=(k,t)=>window.dispatchEvent(new KeyboardEvent(t,{key:k,code:k,bubbles:true}));function __mark(){const t=performance.now();while(performance.now()-t<6);return t}
const m=__mark();const a=[];fade=0;for(let k=0;k<${NF};k++){if(k%70===0){if(cur)kd(cur,'keyup');cur=K[(k/70+${i})%4|0];kd(cur,'keydown')}const t=performance.now();update(1/60);const u=performance.now();draw(lastDoor,lastNear);g.getImageData(0,0,1,1);a.push([t-m,u-t,performance.now()-u,Math.round(hero.x),Math.round(hero.y),scene])}kd(cur,'keyup');return JSON.stringify(a)})()`));
const {profile:P}=await c.send('Profiler.stop');const N=new Map(P.nodes.map(n=>[n.id,n]));const par=new Map;P.nodes.forEach(n=>(n.children||[]).forEach(q=>par.set(q,n.id)));
let t=P.startTime,T=[],mk=null;P.samples.forEach((s,k)=>{t+=P.timeDeltas[k];T.push(t/1000);if(mk===null&&N.get(s).callFrame.functionName==='__mark')mk=t/1000});
const nm=n=>n.callFrame.functionName+':'+(n.callFrame.lineNumber>=456?n.callFrame.lineNumber-455:'');
const srt=fr.map(x=>x[1]+x[2]).sort((a,b)=>a-b),med=srt[srt.length>>1];
const bad=fr.map((x,k)=>[k,x[1]+x[2],x]).filter(x=>x[1]>Math.max(12,med*1.8));const by={};
for(const [k,ms,x] of bad){const a=mk+x[0],z=a+ms,I={},DD={};let tot=0;T.forEach((q,j)=>{if(q<a||q>z)return;const w=P.timeDeltas[j+1]/1000||.25;tot+=w;let n=P.samples[j];const st=[];while(n){st.push(nm(N.get(n)));n=par.get(n)}st.reverse();const seen=new Set;st.forEach((s,d)=>{if(seen.has(s))return;seen.add(s);I[s]=(I[s]||0)+w;DD[s]=Math.max(DD[s]||0,d)})});
let best='?',bd=-1;for(const s in I)if(I[s]>tot*.5&&DD[s]>bd){best=s;bd=DD[s]}const chain=Object.entries(I).filter(([s,v])=>v>tot*.3).sort((a,b)=>DD[a[0]]-DD[b[0]]).filter(q=>!/liveBlock|^drawWorld|^story/.test(q[0])).slice(-11).map(q=>q[0]).join('>');
const e=by[best]||(by[best]={n:0,ms:0,max:0,ch:chain,at:x.slice(3)});e.n++;e.ms+=ms;if(ms>e.max){e.max=ms;e.ch=chain;e.at=[k,...x.slice(3)]}}
console.log(`== ${i} ${await E(`JUMP27[${i}][1]||JUMP27[${i}][0]`)} usual ${med.toFixed(1)} worst ${srt[srt.length-1].toFixed(0)} slow ${bad.length}/${fr.length}`);
for(const [s,e] of Object.entries(by).sort((a,b)=>b[1].ms-a[1].ms).slice(0,6))console.log(`   ${e.n}x max ${e.max.toFixed(0)}ms ${s}  @${e.at}  [${e.ch}]`);
await E('step=window.__sv;0')}catch(e){console.log(i,'ERR',e.message.slice(0,200))}}
console.log('errs',errs.slice(0,3));await b.close()})()
