// First Space only, names hidden: each fighter presses Space once from standing, 8 frames, cropped to the pair. Shuffled; key in key.json.
// node firstspace.js <abs build.html> <out folder>   (0.2.63; the Reader looks at sheet.jpg before key.json)
const {chromium}=require('playwright'),fs=require('fs');const [file,out]=process.argv.slice(2);
const K=['ass','rush','grap','anch','boun','ward','hex','echo'];const T=[0,2,4,6,8,11,15,22];
(async()=>{const b=await chromium.launch();const order=K.map((_,i)=>i).sort(()=>Math.random()-0.5);const key={};const imgs=[];
for(let n=0;n<order.length;n++){const k=K[order[n]];key[n+1]=k;const p=await b.newPage({viewport:{width:1280,height:720}});await p.addInitScript(()=>{window.__raf=null;window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
 await p.goto('file://'+file);await p.waitForTimeout(600);
 const got=await p.evaluate(([k,T])=>{const now=performance.now();FF.start({players:2,bots:0,seed:3,p1:k,p2:'boun',arena:'hall'});const S=FF.state,f=S.F[0],t=S.F[1];FF.run(400,[0,0]);f.x=-60;t.x=30;f.face=1;t.face=-1;FF.run(60,[0,0]);
  const cv=document.querySelector('canvas'),fr=[];for(let i=0;i<=T[T.length-1];i++){FF.run(1,[i===0?FF.B.LIGHT:0,0]);if(T.includes(i)){__raf(now);const [sx,sy]=FF.w2s(0,-70),[ex]=FF.w2s(200,-70),wd=Math.max(120,(ex-sx)*1.6),r=cv.width/innerWidth;const c=document.createElement("canvas");c.width=300;c.height=220;c.getContext("2d").drawImage(cv,(sx-wd/2)*r,(sy-wd*0.4)*r,wd*r,wd*0.733*r,0,0,300,220);fr.push(c.toDataURL('image/jpeg',.85));}}return fr;},[k,T]);
 imgs.push(got);await p.close();}
const q=await b.newPage({viewport:{width:2400,height:220*imgs.length}});await q.setContent('<body style="margin:0;background:#000;font:bold 28px sans-serif;color:#fff">'+imgs.map((r,i)=>'<div style="display:flex;position:relative">'+r.map(s=>'<img src="'+s+'" width=300 height=220>').join('')+'<span style="position:absolute;left:6px;top:4px;background:#000;padding:2px 8px">'+(i+1)+'</span></div>').join('')+'</body>');
await q.screenshot({path:out+'/sheet.jpg',type:'jpeg',quality:80});fs.writeFileSync(out+'/key.json',JSON.stringify(key));await b.close();})();
