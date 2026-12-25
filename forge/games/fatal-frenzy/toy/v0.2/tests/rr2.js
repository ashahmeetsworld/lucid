// Round robin, Hard bots, 10 seeds a pairing (5 each side). Wins, losses, draws apart. node rr2.js <build> <workers> [seeds]
const {chromium}=require('playwright');const [file,W,NS]=[process.argv[2],+(process.argv[3]||4),+(process.argv[4]||10)];
const K=['rush','ass','anch','boun','ward','hex','echo','grap'];const jobs=[];
for(let i=0;i<K.length;i++)for(let j=i+1;j<K.length;j++)for(let s=0;s<NS;s++)jobs.push(s%2?[K[j],K[i],100+s]:[K[i],K[j],100+s]);
(async()=>{const b=await chromium.launch();const out=[];let next=0;const t0=Date.now();
await Promise.all([...Array(W)].map(async()=>{const p=await b.newPage({viewport:{width:320,height:180}});await p.addInitScript(()=>{window.requestAnimationFrame=()=>1;});await p.goto('file://'+file);await p.waitForTimeout(400);await p.addScriptTag({path:require('path').join(__dirname,'feel-lib.js')});
 while(next<jobs.length){const jb=jobs[next++];const r=await p.evaluate(([a,c,seed])=>{window.FEEL_CAP=24000;FEEL.match([{k:a,p:null},{k:c,p:null}],'hard',seed);const S=FF.state,A=S.F[0],C=S.F[1];return {a,c,seed,la:A.lives,lc:C.lives,ha:Math.round(A.hp),hc:Math.round(C.hp),sec:Math.round(S.tick/60),over:!!S.over,w:S.winner==null?(S.over&&S.over.w):S.winner};},jb);out.push(r);}
 }));
require('fs').writeFileSync(process.env.OUT||'/tmp/rr2-out.json',JSON.stringify(out));
const T={};for(const k of K)T[k]={w:0,l:0,d:0,dh:0};let draws=0,secs=0;
for(const r of out){secs+=r.sec;if(r.la===r.lc){draws++;T[r.a].d++;T[r.c].d++;}else if(r.la>r.lc){T[r.a].w++;T[r.c].l++;}else{T[r.c].w++;T[r.a].l++;}}
console.log('matches',out.length,'draws',draws,'avg sec',Math.round(secs/out.length),'wall s',Math.round((Date.now()-t0)/1000));
for(const k of K)console.log(k.padEnd(5),'W',T[k].w,'L',T[k].l,'D',T[k].d);
console.log('sample',JSON.stringify(out.slice(0,4)));await b.close();})();
