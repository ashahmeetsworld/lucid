const {chromium}=require('playwright');
// harness: opens the build, counts canvas calls per frame, jumps to beats
exports.open=async(file,{gpu=false,init='',w=1920,h=1080}={})=>{
 const args=gpu?['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--enable-gpu-rasterization']:[];
 args.push('--enable-precise-memory-info','--js-flags=--expose-gc');
 const b=await chromium.launch({args}),p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 if(init)await p.addInitScript(init);
 const t0=Date.now();await p.goto('file://'+file);await p.waitForFunction('window.__scape&&window.__slot',null,{timeout:120000});
 const E=s=>p.evaluate(s=>window.__slot.ev(s),s);
 const J=async i=>{await E(`localStorage.setItem(SAVE_KEY,JUMP27[${i}][2]);loadGame();0`);await p.waitForTimeout(1200);if(await E('TITLE'))console.log('still title');};
 return {b,p,E,J,errs,boot:Date.now()-t0};};
exports.COUNT=`(()=>{const C=window.__cc={on:false,m:{},at:{}};const P=CanvasRenderingContext2D.prototype;
const wrap=(o,n,lab)=>{const f=o[n];o[n]=function(){if(!C.on)return f.apply(this,arguments);const t=performance.now();const r=f.apply(this,arguments);const d=performance.now()-t;const k=lab||n;const e=C.m[k]||(C.m[k]=[0,0]);e[0]++;e[1]+=d;if(n==='getImageData'||n==='putImageData'||n==='createElement'&&arguments[0]==='canvas'||n==='getContext'){const main=this.canvas&&this.canvas.id==='c'?'MAIN ':'';const s=k+' '+main+(new Error().stack.split('\\n').slice(2,5).map(x=>x.trim().replace(/^at /,'').replace(/\\(?file.*html:/,':').replace(/\\)$/,'')).join(' < '));const a=C.at[s]||(C.at[s]=[0,0]);a[0]++;a[1]+=d}return r}};
for(const n of ['getImageData','putImageData','drawImage','fillRect','fill','stroke','save','clearRect','createRadialGradient','createLinearGradient','fillText','createPattern'])wrap(P,n);wrap(document,'createElement');wrap(Storage.prototype,'setItem');
for(const n of ['filter','globalCompositeOperation']){const d=Object.getOwnPropertyDescriptor(P,n);Object.defineProperty(P,n,{get:d.get,set(v){if(C.on){const k='set '+n+(n==='filter'&&v!=='none'?' on':'');(C.m[k]||(C.m[k]=[0,0]))[0]++}d.set.call(this,v)}})}
})()`;
exports.frames=(p,ms)=>p.evaluate(ms=>new Promise(r=>{const a=[];let l=0;const t0=performance.now();const f=t=>{if(l)a.push(t-l);l=t;if(performance.now()-t0<ms)requestAnimationFrame(f);else{a.sort((x,y)=>x-y);r({n:a.length,fps:+(1000*a.length/a.reduce((x,y)=>x+y,0)).toFixed(1),p50:+a[a.length>>1].toFixed(1),p95:+a[a.length*.95|0].toFixed(1),max:+a[a.length-1].toFixed(1),over50:a.filter(x=>x>50).length})}};requestAnimationFrame(f)}),ms);
