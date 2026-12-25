#!/usr/bin/env node
/* Photographs each arena empty, from the game's own drawing, into places/<id>.png. Run: node places.js <toy.html> <arenas.js> */
const{chromium}=require('playwright'),fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const[,,toy,art]=process.argv,out=path.join(__dirname,'places');fs.mkdirSync(out,{recursive:true});let h=fs.readFileSync(toy,'utf8');
const wrap=`\n{ARENA_ART.preload();for(const k of['back','rainBack','rainFront','floor','plats','tower','pit','split']){if(!AR[k])continue;const o=AR[k].bind(AR);AR[k]=(...x)=>{const A=ARENA_ART[window.__AR];return A&&A[k]?A[k](...x):o(...x);};}}window.__shot=c=>{Object.assign(cam,c);S.F.forEach(f=>f.out=true);S.charge=null;S.P.length=0;drawWorld(false);};\n`;
if(!h.includes('ARENA_ART.'))h=h.replace('function drawWorld(sil){',()=>fs.readFileSync(art,'utf8')+wrap+'function drawWorld(sil){');
const f=require('os').tmpdir()+'/places-toy.html';fs.writeFileSync(f,h);
const CAM={hall:{x:0,y:-300,w:1750},breaks:{x:0,y:-330,w:2050},sinks:{x:-20,y:-470,w:2150},splits:{x:0,y:-190,w:2050}};
(async()=>{const b=await chromium.launch();await Promise.all(Object.keys(CAM).map(async a=>{const p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log(a,e.message));
await p.addInitScript(a=>{window.__AR=a;window.requestAnimationFrame=()=>1;},a);await p.goto('file://'+f);await p.waitForTimeout(900);
const d=await p.evaluate(([a,c])=>{FF.start({players:1,bots:1,seed:3,p1:'ass',level:'idle',arena:a});FF.run(200);__shot(c);return document.querySelector('canvas').toDataURL('image/png');},[a,CAM[a]]);
const t=out+'/'+a+'.png';fs.writeFileSync(t,Buffer.from(d.split(',')[1],'base64'));execFileSync('convert',[t,'-gravity','center','-crop','1080x620+0+0','+repage','-filter','box','-resize','400x230!','-dither','None','-colors','72','PNG8:'+t]);console.log(a,fs.statSync(t).size);}));await b.close();})();
