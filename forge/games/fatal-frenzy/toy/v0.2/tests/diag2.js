const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(300);
const W=process.argv.slice(2);
const r=await p.evaluate((W)=>{const K=['rush','grap','ass','anch','boun','ward','hex','echo','rock'];const D={};
 for(const w of W){D[w]={mv:{},lost:{fall:0,hit:0},blockedBy:0,airT:0,frames:0};for(const o of K){if(o===w)continue;for(let s=0;s<3;s++){FF.start({players:1,bots:1,level:'hard',seed:9+s*41+K.indexOf(o),p1:w,botKinds:[o]});const S=FF.state;S.F[0].isBot=true;S.F[0].level='hard';
  const ev=FF.fx.events.bind(FF.fx);FF.fx.events=function(E){for(const e of E){if(e.t==='hit'&&e.s===0){D[w].mv[e.mv]=(D[w].mv[e.mv]||0)+(e.dm||0);}if(e.t==='block'&&e.s===0)D[w].blockedBy++;if(e.t==='ko'&&S.F[e.s]===S.F[0]){if(S.tick-S.F[0].lastHitF<120)D[w].lost.hit++;else D[w].lost.fall++;}}return ev(E);};
  let n=0;while(!S.over&&n<20000){FF.run(1);n++;D[w].frames++;if(!S.F[0].ground)D[w].airT++;}FF.fx.events=ev;}}
  D[w].mv=Object.entries(D[w].mv).sort((a,b)=>b[1]-a[1]).slice(0,8).map(x=>x[0]+':'+Math.round(x[1])).join(' ');D[w].air=Math.round(100*D[w].airT/D[w].frames)+'%';delete D[w].airT;delete D[w].frames;}
 return D;},W);
for(const k in r)console.log(k,JSON.stringify(r[k]));await b.close();})();
