const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(process.env.FF_URL||'file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(300);
const r=await p.evaluate(()=>{const out=[];for(const level of ['easy','normal','hard'])for(let seed=1;seed<=15;seed++){
 FF.start({players:1,bots:3,level,seed});const S=FF.state;S.F[0].isBot=true;S.F[0].level=level; // all four are bots for the soak
 let n=0,bad=false;while(!S.over&&n<14000){FF.run(100);n+=100;for(const f of S.F)if(!isFinite(f.x)||!isFinite(f.hp))bad=true;}
 out.push({level,seed,f:S.tick,over:S.over,sd:S.sd,bad,pops:S.F.reduce((a,f)=>a+f.pops,0),fins:S.F.reduce((a,f)=>a+f.fins,0),blocks:0,
  selfFalls:S.F.reduce((a,f)=>a+f.falls,0)-S.F.reduce((a,f)=>a+f.kos,0)});}
 return out;});
const by={};for(const x of r){const k=x.level;by[k]=by[k]||{n:0,ended:0,sd:0,bad:0,sec:0,pops:0,fins:0,selfFalls:0};const o=by[k];o.n++;o.ended+=x.over;o.sd+=x.sd;o.bad+=x.bad;o.sec+=x.f/60;o.pops+=x.pops;o.fins+=x.fins;o.selfFalls+=x.selfFalls;}
for(const k in by){const o=by[k];o.sec=Math.round(o.sec/o.n);}
console.log(JSON.stringify(by,null,1));console.log('errors',errs);await b.close();})();
