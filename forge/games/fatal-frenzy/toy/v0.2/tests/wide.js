// Wide playtest: every arena x 1-3 bots x Easy/Normal/Hard x player type (masher, careful, runner, newcomer), full 5:00 clock.
// node wide.js <build.html> [out.json]   Prints the outliers; writes every match's numbers to out.json.
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');const [file,out]=process.argv.slice(2);
const K=['rush','grap','ass','anch','boun','ward','hex','echo'],AR=['hall','breaks','sinks','splits'],POL=['mash','comp','edge','new'],LV=['easy','normal','hard'];const J=[];let n=0;
for(const arena of AR)for(const bots of [1,2,3])for(const level of LV)for(const pol of POL){const me=K[(n+(n>>2))%8],others=[1,2,3].slice(0,bots).map(i=>K[(n+(n>>2)+i*3)%8]);J.push({arena,bots,level,pol,cast:[{k:me,p:pol},...others.map(k=>({k,p:null}))],seed:500+n});n++;}
(async()=>{const b=await chromium.launch(),R=[],errs=[];const t0=Date.now();
await Promise.all([0,1,2,3].map(async()=>{const p=await b.newPage({viewport:{width:320,height:180}});p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.requestAnimationFrame=()=>1;window.FEEL_CAP=24000;});await p.goto('file://'+path.resolve(file));await p.waitForTimeout(400);await p.addScriptTag({path:path.join(__dirname,'feel-lib.js')});
 for(let j;j=J.shift();){const r=await p.evaluate(j=>{const o=FF.start;FF.settings.arena=j.arena;FF.start=x=>o({...x,arena:j.arena});let m;try{m=FEEL.match(j.cast,j.level,j.seed);}catch(e){return{err:String(e)};}finally{FF.start=o;}
   const P=m.P[0],S=FF.state;return{arena:j.arena,bots:j.bots,level:j.level,pol:j.pol,me:j.cast[0].k,cast:m.cast,seed:j.seed,sec:m.R.sec,over:S.over,won:S.winner===0,place:S.F[0].lives,dead:P.dead,deadOwn:P.deadOwn,deadBlank:P.deadBlank,noCtl:P.noCtl,stuckMax:P.stuckMax,quietMax:P.quietMax,nMoves:P.nMoves,hits:P.hits,taken:P.taken,kos:P.kos,fzFirst:P.fzFirst,driftMax:m.R.driftMax,top:P.top};},j);
  if(r.err)errs.push(r.err);else R.push(r);}}));
await b.close();if(out)fs.writeFileSync(out,JSON.stringify(R));
console.log(R.length,'matches',((Date.now()-t0)/1000|0)+'s','page errors',errs.length,errs.slice(0,3));
const g=(f,k)=>{const o={};for(const r of R){const key=f(r);(o[key]=o[key]||[]).push(r[k]);}return Object.entries(o).map(([a,v])=>a+' '+(v.reduce((x,y)=>x+(+y||0),0)/v.length).toFixed(2)).join(' | ');};
console.log('player wins by level:',g(r=>r.level,'won'));console.log('player wins by type:',g(r=>r.pol,'won'));console.log('player wins by bots:',g(r=>r.bots,'won'));console.log('own falls by arena:',g(r=>r.arena,'deadOwn'));console.log('match length by arena:',g(r=>r.arena,'sec'));
console.log('not finished:',R.filter(r=>!r.over).map(r=>r.arena+'/'+r.level+'/'+r.pol+'/'+r.me).join(' ')||'none');
console.log('stuck 3 s+:',R.filter(r=>r.stuckMax>=3).map(r=>r.arena+'/'+r.pol+'/'+r.me+' '+r.stuckMax+'s').join(' ')||'none');
console.log('no control 5 s+:',R.filter(r=>r.noCtl>=5).map(r=>r.arena+'/'+r.pol+'/'+r.me+' '+r.noCtl+'s').join(' ')||'none');
console.log('3+ own falls:',R.filter(r=>r.deadOwn>=3).map(r=>r.arena+'/'+r.level+'/'+r.pol+'/'+r.me+' x'+r.deadOwn).join(' ')||'none');})();
