// Fatal Frenzy feel test: the 18-match plan + repeat seeds to see which marks are luck. node feel.js <group> [seeds]
// groups: new mash comp edge exp couch lab (the newcomer's real-key run and feeler: feel-newcomer.js, feel-shots.js)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const NINE=['ass','rush','grap','anch','boun','ward','hex','echo'],SEVEN=NINE.slice(2);
const G={
 mash:[['ass','mash','easy','rush'],['rush','mash','easy','ass'],['ass','mash','normal','rush'],['rush','mash','normal','ass'],['ass','mash','hard','rush'],['rush','mash','hard','ass']],
 comp:[['ass','comp','normal','rush'],['rush','comp','normal','ass'],['ass','comp','hard','rush'],['rush','comp','hard','ass']],
 edge:[['ass','edge','normal','rush'],['rush','edge','normal','ass']],
 new:[['ass','new','easy','rush'],['ass','new','normal','rush'],['rush','new','easy','ass'],['rush','new','normal','ass']],
 exp:SEVEN.map((k,i)=>[k,'try','easy',i%2?'ass':'rush'])};
const COUCH=[['ass','rush','grap','boun'],['ward','hex','echo','anch'],['echo','ass','hex','rush']],WHO=(process.env.WHO||'comp,mash,new,edge').split(',');
(async()=>{const g=process.argv[2],seeds=+(process.argv[3]||1);const b=await chromium.launch(),p=await b.newPage();if(process.env.FEEL_CAP)await p.addInitScript(c=>{window.FEEL_CAP=c;},+process.env.FEEL_CAP); // 0.2.64: 24000 plays the full 5:00 clock (default stops at 233 s)
const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(process.env.FF_URL||'file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(300);await p.addScriptTag({path:path.join(__dirname,'feel-lib.js')});if(process.env.RULESJSON)await p.evaluate(j=>Object.assign(FF.rules,JSON.parse(j)),process.env.RULESJSON); // try a draft rule: RULESJSON='{"duel":1}'

 if(process.env.RULES)await p.evaluate(j=>Object.assign(FF.rules,JSON.parse(j)),process.env.RULES); // e.g. RULES='{"rise":1}' to feel-test a draft
 let res=[];
 if(g==='lab')res=await p.evaluate(ks=>Object.fromEntries(ks.map(k=>[k,FEEL.lab(k)])),NINE);
 else for(let s=1;s<=seeds;s++)res.push(...await p.evaluate(([L,s])=>L.map(l=>FEEL.match(l.cast,l.level,s*13+l.cast.length)),[g==='couch'?COUCH.map((c,i)=>({level:'normal',cast:c.map((k,j)=>({k,p:WHO[(j+i+s)%4]}))})):G[g].map(x=>({level:x[2],cast:[{k:x[0],p:x[1]},{k:x[3],p:null}]})),s]));
 fs.writeFileSync((process.env.OUT||'.')+'/feel-'+g+'.json',JSON.stringify(res));console.log(g,Array.isArray(res)?res.length:9,'errors',errs);await b.close();})();
