// how lives are lost: per fighter, KOs split by cause (cursed, hit in the last 2 s, finisher, alone)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(300);
const r=await p.evaluate(()=>{const K=['rush','grap','ass','anch','boun','ward','hex','echo','rock'];const D={};for(const k of K)D[k]={lost:0,cursed:0,hit2s:0,fin:0,alone:0,dealt:0,taken:0};
 for(let i=0;i<9;i++)for(let j=0;j<9;j++){if(i===j)continue;for(let s=0;s<2;s++){FF.start({players:1,bots:1,level:'hard',seed:5+i*13+j*3+s*77,p1:K[i],botKinds:[K[j]]});const S=FF.state;S.F[0].isBot=true;S.F[0].level='hard';
  const ev=FF.fx.events.bind(FF.fx);FF.fx.events=function(E){for(const e of E){if(e.t==='hit'){D[S.F[e.s].kind].dealt+=e.dm||0;D[S.F[e.v].kind].taken+=e.dm||0;}if(e.t==='finisher')D[S.F[e.v].kind].fin++;
   if(e.t==='ko'){const v=S.F[e.s];if(!v)continue;const d=D[v.kind];d.lost++;if(v.curse>0)d.cursed++;else if(S.tick-v.lastHitF<120)d.hit2s++;else d.alone++;}}return ev(E);};
  let n=0;while(!S.over&&n<20000){FF.run(60);n+=60;}FF.fx.events=ev;}}
 return D;});
for(const k in r){const d=r[k];d.dealt=Math.round(d.dealt);d.taken=Math.round(d.taken);console.log(k.padEnd(5),JSON.stringify(d));}await b.close();})();
