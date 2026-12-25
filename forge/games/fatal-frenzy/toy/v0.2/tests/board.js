// Clip board: films ten short clips of one build for him to mark (potential and execution out of 10).
// Eight clips are each fighter's busiest five seconds across six bot matches (most different moves landed, then turning points), so potential gets its best case.
// Two are ordinary on purpose: 20 to 28 seconds into an Easy one-on-one with a first-timer script, and into a four-player fight. Nobody picked them.
// node board.js <build.html> <out folder>     Needs ffmpeg. Writes c01.mp4 to c10.mp4, the frames, and clips.json (fighter, seed, start tick).
const {chromium}=require('playwright'),path=require('path'),fs=require('fs'),{spawnSync}=require('child_process');
const [file,out]=process.argv.slice(2);if(!out){console.error('node board.js <build.html> <out>');process.exit(1);}
const K=['echo','ass','rush','grap','anch','boun','ward','hex'],SEC=+(process.env.SEC||7),only=(process.env.ONLY||'').split(',').filter(Boolean);
const jobs=[...K.map((k,i)=>({id:k,cast:[{k,p:null},{k:K[(i+3)%8],p:null}],level:'hard',pick:'busiest'})),
 {id:'easy',cast:[{k:'rush',p:'new'},{k:'grap',p:null}],level:'easy',pick:'plain'},{id:'four',cast:['ass','rush','grap','echo'].map(k=>({k,p:null})),level:'normal',pick:'plain'}].map((j,i)=>({...j,file:'c'+String(i+1).padStart(2,'0'),arena:(process.env.ARENAS||'').split(',').filter(Boolean)[i%Math.max(1,(process.env.ARENAS||'').split(',').filter(Boolean).length)]}));
// a copy of the build with one opening: a script can hold player one's buttons while the game's own loop runs
const src=fs.readFileSync(file,'utf8'),HOOK='simStep(humanInputs())';if(!src.includes(HOOK)){console.error('build has no '+HOOK);process.exit(1);}
fs.mkdirSync(out,{recursive:true});const copy=path.join(out,'_filming.html');fs.writeFileSync(copy,src.replace(HOOK,'simStep(window.__ins!=null?[window.__ins]:humanInputs())'));
async function film(b,j){const p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log('ERR',j.id,e.message));
 await p.addInitScript(()=>{window.__raf=null;window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
 await p.goto('file://'+path.resolve(copy));await p.waitForTimeout(600);await p.addScriptTag({path:path.join(__dirname,'feel-lib.js')});
 if(j.arena)await p.evaluate(a=>{const o=FF.start;FF.start=x=>o({...x,arena:a});},j.arena); // ARENAS=breaks,sinks,splits films each clip in one of them (board 2)
 const best=await p.evaluate(j=>{if(j.pick==='plain')return{seed:17,at:20*60};let B={sc:-1};
  for(let seed=1;seed<=6;seed++){const H=[],o=FF.fx.events;FF.fx.events=function(E){for(const e of E){if(e.t==='hit')H.push([FF.state.tick,e.s,e.mv]);else if((e.t==='pop'||e.t==='finisher')&&e.s===0)H.push([FF.state.tick,0,'!'+e.t]);}return o.call(FF.fx,E);};FEEL.match(j.cast,j.level,seed);FF.fx.events=o;
   for(const h of H){if(h[0]<240)continue;const w=H.filter(x=>x[0]>=h[0]&&x[0]<h[0]+300),me=w.filter(x=>x[1]===0),kinds=new Set(me.map(x=>x[2]));const sc=kinds.size*3+me.filter(x=>x[2][0]==='!').length*2+me.length*.3-(w.length-me.length)*.3;if(sc>B.sc)B={sc:+sc.toFixed(1),seed,at:h[0]-45,moves:[...kinds]};}}return B;},j);
 const dir=path.join(out,'f_'+j.file);fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
 // the logged match again, stopped at the clip, then the game's own frame loop takes over so slow motion plays at true speed
 await p.evaluate(([j,at,seed])=>{const cv=document.querySelector('canvas');window.__now=performance.now();if(__raf)__raf(__now);
  let done=false;
  try{FEEL.match(j.cast,j.level,seed,(S,n)=>{if(n>=at-40&&!done){done=true;throw 'stop';}});}catch(e){if(e!=='stop')throw e;}
  // a scripted (not bot) player keeps playing its script through the game's own step
  const S=FF.state,mem=j.cast.map((c,i)=>FEEL.mk(seed*7+i*3));const go=()=>{const c=j.cast[0];if(c.p)window.__ins=FEEL.policy(c.p,S,S.F[0],mem[0]);__now+=1000/60;__raf(__now);};FF.fx.slowT=0;FF.fx.finZ=false; /* fast-forwarding leaves an old finisher's slow motion behind */
  for(let i=0;i<40;i++)go(); /* lets the camera settle before filming */
  window.__step=()=>{go();const t=document.createElement('canvas');t.width=1280;t.height=720;t.getContext('2d').drawImage(cv,0,0,1280,720);return t.toDataURL('image/jpeg',.92);};},[j,best.at,best.seed]);
 const n=SEC*60;let i=0;for(let a=0;a<n;a+=20){const im=await p.evaluate(k=>{const r=[];for(let q=0;q<k;q++)r.push(__step());return r;},Math.min(20,n-a));for(const u of im)fs.writeFileSync(path.join(dir,String(i++).padStart(4,'0')+'.jpg'),Buffer.from(u.split(',')[1],'base64'));}
 const end=await p.evaluate(()=>[FF.state.tick,FF.screen]);await p.close();
 const r=spawnSync('ffmpeg',['-y','-loglevel','error','-framerate','60','-i',path.join(dir,'%04d.jpg'),'-c:v','libx264','-preset','slow','-crf','23','-pix_fmt','yuv420p','-movflags','+faststart',path.join(out,j.file+'.mp4')]);if(r.status)console.log(String(r.stderr));
 console.log(j.file,j.id,JSON.stringify(best),'ends at tick',end.join(' '));return{file:j.file,id:j.id,arena:j.arena||'hall',cast:j.cast.map(c=>c.k),level:j.level,pick:j.pick,...best};}
(async()=>{const b=await chromium.launch(),L=[];const J=jobs.filter(j=>!only.length||only.includes(j.id));
 await Promise.all([0,1,2].map(async()=>{for(let j;j=J.shift();)L.push(await film(b,j));}));await b.close();fs.rmSync(copy);if(!only.length)fs.writeFileSync(path.join(out,'clips.json'),JSON.stringify(L.sort((a,b)=>a.file<b.file?-1:1),null,1));})();
