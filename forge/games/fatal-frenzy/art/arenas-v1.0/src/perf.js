// cost of drawing one frame, today's arena against ours, and a look from high up. node perf.js <arena>
const{chromium}=require('playwright'),fs=require('fs'),path=require('path');const id=process.argv[2];
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(()=>{window.__raf=null;window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
await p.goto('file:///tmp/toy-'+id+'.html');await p.waitForTimeout(700);
console.log(await p.evaluate(id=>{const o={};for(const a of['hall',id]){window.__AR=a;__R.rise=id==='splits'?0:1;FF.start({players:1,bots:3,level:'normal',seed:4});FF.run(200,[0]);const cv=document.querySelector('canvas'),c=cv.getContext('2d');const now=performance.now();for(let i=0;i<20;i++)__raf(now);c.getImageData(0,0,1,1);const t=performance.now();for(let i=0;i<60;i++){FF.run(1,[0]);__raf(now);c.getImageData(0,0,1,1);}o[a]=((performance.now()-t)/60).toFixed(1)+' ms';}return JSON.stringify(o);},id));
await b.close();})();
