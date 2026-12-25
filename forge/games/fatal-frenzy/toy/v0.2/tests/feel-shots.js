// Fatal Frenzy feel test: the feeler. Replays one scripted four-way and films chosen moments frame by frame. node feel-shots.js scan | shoot <tick:frames:step:name>...
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');const OUT=process.env.OUT||'.';
const CAST=[{k:'ass',p:'comp'},{k:'rush',p:'mash'},{k:'grap',p:'new'},{k:'boun',p:'edge'}];
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720}});
await p.addInitScript(()=>{window.__raf=null;window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(500);await p.addScriptTag({path:path.join(__dirname,'feel-lib.js')});
const seed=+(process.env.SEED||17);const[m,...a]=process.argv.slice(2);
if(m==='scan'){const r=await p.evaluate(([c,s])=>FEEL.match(c,'normal',s),[CAST,seed]);console.log(JSON.stringify(r.R));console.log(r.big.map(x=>x.join(' ')).join(' | '));}
else{const W=a.map(x=>{const[t,n,st,nm]=x.split(':');return{t:+t,n:+n,st:+st,nm};});
 const want={};for(const w of W)for(let i=0;i<w.n;i++)want[w.t+i*w.st]=w.nm+'-'+String(i).padStart(2,'0');
 const imgs=await p.evaluate(([c,s,want])=>{const now=performance.now();if(__raf)__raf(now);const out={},cv=document.querySelector('canvas');const T=Object.keys(want).map(Number);/* the camera eases inside render, so draw every frame for two seconds before a still */FEEL.match(c,'normal',s,(S,n)=>{if(T.some(t=>t>=n&&t-n<120)){/* slow motion shows about four drawn frames per game tick */const k=FF.fx.slowT>0?4:1;for(let i=want[n]?1:0;i<k;i++)__raf(now);}if(want[n]){__raf(now);out[want[n]]=cv.toDataURL('image/jpeg',0.8);}});return out;},[CAST,seed,want]);
 for(const k in imgs)fs.writeFileSync(`${OUT}/${k}.jpg`,Buffer.from(imgs[k].split(',')[1],'base64'));console.log(Object.keys(imgs).length);}
await b.close();})();
