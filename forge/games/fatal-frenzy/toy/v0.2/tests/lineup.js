// Line-up: films every fighter's own attacks with the names, clock and health panel hidden, one numbered sheet each, shuffled.
// For the Eye (which would he love most?) and the Reader (who is each one, which two feel the same?).
// node lineup.js <build.html> <out folder> [seed]   Which number is which fighter is in key.json. Never give it to the judge.
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
const OFF=[-14,-7,-2,2,7,14],K=['ass','rush','grap','anch','boun','ward','hex','echo'];
const [file,out,seedArg]=process.argv.slice(2);if(!out){console.error('node lineup.js <build.html> <out> [seed]');process.exit(1);}
const seed=+(seedArg||9),key={};
(async()=>{const b=await chromium.launch();const order=K.map((_,i)=>i);for(let i=order.length-1;i>0;i--){const j=require('crypto').randomInt(i+1);[order[i],order[j]]=[order[j],order[i]];}fs.mkdirSync(out,{recursive:true});
await Promise.all(order.map(async(ix,n)=>{const k=K[ix];const p=await b.newPage({viewport:{width:1280,height:720}});
 await p.addInitScript(()=>{window.__raf=null;window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
 await p.goto('file://'+path.resolve(file));await p.waitForTimeout(600);await p.addScriptTag({path:path.join(__dirname,'feel-lib.js')});
 const C=[{k,p:null},{k:k==='rush'?'ass':'rush',p:null}];
 const hits=await p.evaluate(([c,seed])=>{const H=[],o=FF.fx.events;FF.fx.events=function(E){for(const e of E)if(e.t==='hit'&&e.s===0)H.push([FF.state.tick,e.mv,(FF.MOVES[e.mv]||{}).cls||'']);return o.call(FF.fx,E);};FEEL.match(c,'hard',seed);FF.fx.events=o;return H;},[C,seed]);
 const seen=new Set(),rows=[];for(const h of hits){if(seen.has(h[1])||h[0]<200||h[0]>9000||rows.some(r=>Math.abs(r[0]-h[0])<40))continue;seen.add(h[1]);rows.push(h);if(rows.length===4)break;}
 const want=rows.flatMap(r=>OFF.map(o=>r[0]+o));
 const im=await p.evaluate(([c,want,seed])=>{const now=performance.now();if(__raf)__raf(now);const cv=document.querySelector('canvas'),got={};FEEL.match(c,'hard',seed,(S,n)=>{if(want.some(t=>t>=n&&t-n<100))__raf(now);if(want.includes(n)){const t=document.createElement('canvas');t.width=640;t.height=290;const g=t.getContext('2d');g.drawImage(cv,0,0,cv.width,580*cv.height/720,0,0,640,290);g.fillStyle='#000';g.fillRect(0,0,110,14);g.fillRect(270,0,100,40);got[n]=t.toDataURL('image/jpeg',.85);}});return got;},[C,want,seed]);
 await p.close();const q=await b.newPage({viewport:{width:1920,height:145*rows.length}});await q.setContent('<body style="margin:0;background:#000;display:grid;grid-template-columns:repeat(6,320px)">'+want.map(t=>'<img style="width:320px;height:145px;display:block" src="'+im[t]+'">').join(''));await q.waitForTimeout(200);await q.screenshot({path:path.join(out,'fighter-'+(n+1)+'.jpg'),type:'jpeg',quality:88});key[n+1]={fighter:k,moves:rows.map(r=>r[1])};}));fs.writeFileSync(path.join(out,'key.json'),JSON.stringify(key,null,1));console.log('done',out);await b.close();})();