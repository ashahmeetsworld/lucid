// Blind pair check: films the same bot match in two builds and hides which is which, so a judge can't lean towards the newer one.
// node blind.js <build one.html> <build two.html> <out folder> [seed] [seed for build two, to pit a build against itself as a trap]
// Rows are ORDINARY moments, not the best ones: the first heavy or special hit after 10, 20, 30 and 40 seconds (the first hit of any kind if none lands within 8 s).
// Six frames a row, from just before the hit to about a third of a second after it. The judge gets sheet-A.jpg and sheet-B.jpg; which is which is in key.json (never give it to the judge).
const {chromium}=require('playwright'),path=require('path'),fs=require('fs'),crypto=require('crypto');
const [one,two,out,seedArg,seedTwo]=process.argv.slice(2);if(!out){console.error('node blind.js <one.html> <two.html> <out> [seed]');process.exit(1);}
const seeds=[+(seedArg||17),+(seedTwo||seedArg||17)],CAST=['ass','rush','grap','echo'].map(k=>({k,p:null})),AT=[10,20,30,40].map(s=>s*60),OFF=[-3,1,4,8,13,20];
async function film(b,file,seed){const p=await b.newPage({viewport:{width:1280,height:720}});
 await p.addInitScript(()=>{window.__raf=null;window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
 await p.goto('file://'+path.resolve(file));await p.waitForTimeout(500);await p.addScriptTag({path:path.join(__dirname,'feel-lib.js')});
 const hits=await p.evaluate(([c,s])=>{const H=[],o=FF.fx.events;FF.fx.events=function(E){for(const e of E)if(e.t==='hit'){const m=FF.MOVES[e.mv]||{};H.push([FF.state.tick,m.cls||'',e.mv]);}return o.call(FF.fx,E);};FEEL.match(c,'normal',s);FF.fx.events=o;return H;},[CAST,seed]);
 const big=h=>/heavy|special|_h|_q|_s[a-z]|tornado|rail|grab/i.test(h[1]+h[2]);
 const rows=AT.map(t=>{const n=hits.filter(h=>h[0]>=t);return (n.find(h=>big(h)&&h[0]<t+480)||n[0]);}).filter(Boolean);
 const want=rows.flatMap(r=>OFF.map(o=>r[0]+o));
 const imgs=await p.evaluate(([c,s,want])=>{const now=performance.now();if(__raf)__raf(now);const cv=document.querySelector('canvas'),got={};
  FEEL.match(c,'normal',s,(S,n)=>{if(want.some(t=>t>=n&&t-n<120)){const k=FF.fx.slowT>0?4:1;for(let i=0;i<k;i++)__raf(now);}
   if(want.includes(n)){const t=document.createElement('canvas');t.width=640;t.height=360;const g=t.getContext('2d');g.drawImage(cv,0,0,640,360);g.fillStyle='#000';g.fillRect(0,0,110,14);g.fillRect(270,0,100,40);g.fillRect(0,300,640,60);/* version line, clock and health panel all give the build away */got[n]=t.toDataURL('image/jpeg',.85);}});return got;},[CAST,seed,want]);
 await p.close();return{rows,cells:want.map(t=>imgs[t])};}
(async()=>{const b=await chromium.launch();const R=await Promise.all([film(b,one,seeds[0]),film(b,two,seeds[1])]);const flip=crypto.randomInt(2);fs.mkdirSync(out,{recursive:true});
 for(const[i,l]of[[flip,'A'],[1-flip,'B']]){const p=await b.newPage({viewport:{width:1920,height:Math.ceil(R[i].cells.length/6)*180}});
  await p.setContent('<body style="margin:0;background:#000;display:grid;grid-template-columns:repeat(6,320px)">'+R[i].cells.map(s=>`<img style="width:320px;height:180px;display:block" src="${s}">`).join(''));
  await p.waitForTimeout(200);await p.screenshot({path:path.join(out,`sheet-${l}.jpg`),type:'jpeg',quality:88});}
 fs.writeFileSync(path.join(out,'key.json'),JSON.stringify({A:[one,two][flip],B:[one,two][1-flip],seeds:[seeds[flip],seeds[1-flip]],rows:{A:R[flip].rows,B:R[1-flip].rows}},null,1));console.log('done',out);await b.close();})();
