// Puts arenas.js into a private copy of the toy and photographs real matches. node shoot.js <arena> <outdir> [name:tick:setup ...]
const{chromium}=require('playwright'),fs=require('fs'),path=require('path');
const[,,id,out,...shots]=process.argv;const D=__dirname,toy=path.resolve(D,'../../../toy/v0.2');
let h=fs.readFileSync(toy+'/index.html','utf8');const a=fs.readFileSync(D+'/../arenas.js','utf8');
const wrap=`\n{ARENA_ART.preload();for(const k of['back','rainBack','rainFront','floor','plats','tower','pit','split']){if(!AR[k])continue;const o=AR[k].bind(AR);AR[k]=(...x)=>{const A=ARENA_ART[window.__AR];return A&&A[k]?A[k](...x):o(...x);};}window.__cam=cam;window.__R=RULES;window.__fn={setPlats:s=>setPlats(s)};}\n`;
h=h.replace(/\/\*ARENA_ART>\*\/[\s\S]*?\/\*<ARENA_ART\*\//,'');h=h.replace('function drawWorld(sil){',()=>a+wrap+'function drawWorld(sil){');fs.mkdirSync(out,{recursive:true});const f='/tmp/toy-'+id+'.html';fs.writeFileSync(f,h);
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1600,height:900}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(()=>{window.__raf=null;window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
await p.goto('file://'+f);await p.waitForTimeout(700);await p.addScriptTag({path:toy+'/tests/feel-lib.js'});
for(const s of shots){const[n,t,js,cj]=s.split('::');const r=await p.evaluate(([id,t,js,cj])=>{window.__AR=id;if(!FF.__w){const st=FF.start.bind(FF);FF.__w=1;FF.start=o=>st(Object.assign({arena:window.__AR},o));}const now=performance.now();let out;
 const set=js?new Function('S','cam','R',js):null;
 try{FEEL.match([{k:'ass',p:'comp'},{k:'hex',p:null},{k:'boun',p:null},{k:'echo',p:null}],'normal',17,(S,n)=>{if(set&&n===t-100)set(S,__cam,__R);if(cj&&n>t-90)new Function('S','cam',cj)(S,__cam);if(n>t-90)__raf(now);if(n===t){if(cj)new Function('S','cam',cj)(S,__cam);__raf(now);out=document.querySelector('canvas').toDataURL('image/jpeg',.92);throw 'stop';}});}catch(e){if(e!=='stop')return 'ERR '+(e.stack||e);}return out||'none';},[id,+t,js,cj]);
 if(r.startsWith('data'))fs.writeFileSync(out+'/'+n+'.jpg',Buffer.from(r.split(',')[1],'base64'));else console.log(n,r);}
await b.close();})();
