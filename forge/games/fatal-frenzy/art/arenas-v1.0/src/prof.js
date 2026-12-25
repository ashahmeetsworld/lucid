// where a frame's drawing time goes, one kind of call at a time. node prof.js <arena> [arenas.js]. Same seeded match each time, forced to finish drawing
const{chromium}=require('playwright'),fs=require('fs'),path=require('path');const id=process.argv[2],af=process.argv[3]||__dirname+'/../arenas.js';
let h=fs.readFileSync(path.resolve(__dirname,'../../../toy/v0.2/index.html'),'utf8');let a=fs.readFileSync(af,'utf8');
a=a.replace(/^(\s*)function (light|pool|core|air|lamp|shaft|climb|deep|dust|edges|slab)\(([^)]*)\)\{/gm,(m,s,n,p)=>`${s}function ${n}(${p}){if(window.__off==='${n}')return;`).replace(/const (put|glow)=\((.*?)\)=>\{/g,(m,n,p)=>`const ${n}=(${p})=>{if(window.__off==='${n}'||window.__off===k)return;`);
const i=h.indexOf('/*ARENA_ART>*/'),j=h.indexOf('{ARENA_ART.preload()');h=h.slice(0,i)+'/*ARENA_ART>*/'+a+'\n'+h.slice(j);const f='/tmp/prof-'+id+'-'+process.pid+'.html';fs.writeFileSync(f,h);
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});await p.goto('file://'+f);await p.waitForTimeout(700);
const ks=(process.argv[4]||'none').split(',');console.log(id,await p.evaluate(([id,ks])=>{const c=document.querySelector('canvas').getContext('2d'),R={};FF.start({players:1,bots:3,level:'hard',seed:4,arena:id});FF.run(200,[0]);const now=performance.now();for(let i=0;i<20;i++)__raf(now);
 for(let r=0;r<12;r++)for(const k of ks){window.__off=k;__raf(now);c.getImageData(0,0,1,1);const t=performance.now();for(let i=0;i<8;i++){__raf(now);c.getImageData(0,0,1,1);}(R[k]=R[k]||[]).push((performance.now()-t)/8);}
 const o={};for(const k of ks){R[k].sort((a,b)=>a-b);o[k]=+R[k][5].toFixed(1);}return JSON.stringify(o);},[id,ks]));await b.close();fs.unlinkSync(f);})();
