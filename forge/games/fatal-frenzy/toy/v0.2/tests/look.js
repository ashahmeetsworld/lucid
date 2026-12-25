// Fatal Frenzy look lock (his call, 25 Dec 2026 19:15): the effects stay exactly as explosive and colourful as toy 0.2.11.
// Counts effects per minute in the same bot matches the 0.2.11 baseline used, and fails if any falls below 90% of 0.2.11,
// or if a layer that sits over or tones the effects is switched on. Run on every build: node look.js
const {chromium}=require('playwright');const path=require('path');
const URL=process.env.FF_URL||'file://'+path.resolve(__dirname,'../index.html');
const BASE=require('./look-baseline-0.2.11.json');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:960,height:540}});await p.goto(URL);await p.waitForTimeout(400);
const r=await p.evaluate(async()=>{const fx=FF.fx,C={};for(const k of ['burst','flash','split','kick','zoom','ring','splat','xrHit','pop']){if(typeof fx[k]!=='function')continue;const o=fx[k].bind(fx);fx[k]=function(...a){C[k]=(C[k]||0)+1;if(k==='kick')C.kickSum=(C.kickSum||0)+a[0];if(k==='pop')C.popDm=(C.popDm||0)+(a[4]||0);return o(...a);};}
 const res={};for(const [tag,bots,lv] of [['1v1hard',1,'hard'],['4way',3,'normal']]){for(const k in C)delete C[k];let heat=0,hn=0;
  for(let s=0;s<4;s++){FF.start({players:1,bots,level:lv,seed:20+s,p1:'ass'});const S=FF.state;S.F[0].isBot=true;S.F[0].level=lv;
   for(let n=0;n<60*60&&!S.over;n++){FF.run(1);if(FF.fx.update)FF.fx.update();heat+=fx.heat;hn++;}}
  const mins=hn/3600;const o={heat:heat/hn};for(const k in C)o[k]=C[k]/mins;res[tag]=o;}
 const T=FF.tune||{};return {res,layers:{hold:T.hold|0,pops:T.pops|0,danger:T.danger|0}};});
let pass=0,fail=0;const line=(ok,msg)=>{console.log((ok?'PASS ':'FAIL ')+msg);ok?pass++:fail++;};
for(const k of ['hold','pops','danger'])line(!r.layers[k],`layer ${k} is off`);
for(const tag of Object.keys(BASE))for(const k of Object.keys(BASE[tag])){const v=(r.res[tag]||{})[k]||0,base=BASE[tag][k];line(v>=base*0.9,`${tag} ${k}: ${v.toFixed(2)} a minute (0.2.11: ${base}, floor 90%)`);}
console.log(`${pass}/${pass+fail} passed`);await b.close();process.exit(fail?1:0);})();
