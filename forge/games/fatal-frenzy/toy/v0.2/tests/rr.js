// Fatal Frenzy balance: bot v bot round robin, all nine, 1v1 (hard by default), both sides, N seeds. Prints wins per fighter, per bucket, and how lives were lost.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(process.env.FF_URL||'file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(400);
const level=process.argv[2]||'hard',N=+(process.argv[3]||2);
const TU=JSON.parse(process.env.TUNE||'{}');const r=await p.evaluate(([level,N,TU])=>{Object.assign(FF.tune,TU);const K=['rush','grap','ass','anch','boun','ward','hex','echo','rock'];const W={},P={};const t0=performance.now();let secs=[];
 for(const k of K)W[k]={w:0,l:0,d:0};
 for(let i=0;i<K.length;i++)for(let j=0;j<K.length;j++){if(i===j)continue;for(let s=0;s<N;s++){
   FF.start({players:1,bots:1,level,seed:11+i*31+j*7+s*101,p1:K[i],botKinds:[K[j]]});const S=FF.state;S.F[0].isBot=true;S.F[0].level=level;let n=0;while(!S.over&&n<20000){FF.run(60);n+=60;}
   secs.push(Math.round(S.tick/60));const a=K[i],c=K[j];if(S.winner===0){W[a].w++;W[c].l++;}else if(S.winner===1){W[c].w++;W[a].l++;}else{W[a].d++;W[c].d++;}
   const key=a<c?a+'-'+c:c+'-'+a;P[key]=P[key]||{};const wk=S.winner===0?a:S.winner===1?c:'draw';P[key][wk]=(P[key][wk]||0)+1;}}
 secs.sort((x,y)=>x-y);return{W,P,ms:Math.round(performance.now()-t0),med:secs[secs.length>>1]};},[level,N,TU]);
const BK={rush:'H',grap:'H',ass:'H',anch:'O',boun:'O',ward:'O',hex:'T',echo:'T',rock:'T'};
for(const k in r.W){const x=r.W[k];console.log(k.padEnd(5),'win%',Math.round(100*x.w/(x.w+x.l+x.d)),JSON.stringify(x));}
const bb={};for(const key in r.P){const [a,c]=key.split('-');if(BK[a]===BK[c])continue;const A=BK[a],C=BK[c];for(const [wk,v] of Object.entries(r.P[key])){if(wk==='draw')continue;const L=wk===a?C:A,Wb=BK[wk];bb[Wb+'>'+L]=(bb[Wb+'>'+L]||0)+v;}}
console.log('buckets (H hunters, O holders, T twisters):',JSON.stringify(bb),'median sec',r.med,'ms',r.ms);console.log('errors',errs.slice(0,3));await b.close();})();
