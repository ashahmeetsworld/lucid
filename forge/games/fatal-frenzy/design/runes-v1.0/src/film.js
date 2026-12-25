const {chromium}=require('playwright'),fs=require('fs');const SRC=process.env.SRC||'old.html';
(async()=>{let h=fs.readFileSync(SRC,'utf8');const K='ctx.globalAlpha=1;for(const f of S.F)drawFighter(f,sil);';if(!h.includes(K))throw 'no hook';h=h.replace(K,'if(!sil&&window.RN)RN.under(ctx,S,fx);'+K);fs.writeFileSync('patched.html',h);
const b=await chromium.launch(),p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(()=>{window.__raf=null;window.requestAnimationFrame=f=>{window.__raf=f;return 1;};let s=7;Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647;};});
await p.goto('file:///home/user/rn/patched.html');await p.waitForTimeout(600);await p.addScriptTag({path:'rune.js'});await p.addScriptTag({path:'scenes.js'});
for(const n of process.argv.slice(2)){fs.rmSync('f_'+n,{recursive:true,force:true});fs.mkdirSync('f_'+n);const len=await p.evaluate(n=>SC.begin(n),n);let i=0;for(let a=0;a<len;a+=30){const im=await p.evaluate(([n,k])=>SC.go(n,k),[n,Math.min(30,len-a)]);for(const u of im)fs.writeFileSync(`f_${n}/${String(i++).padStart(3,'0')}.jpg`,Buffer.from(u.split(',')[1],'base64'));}console.log(n,i);}
await b.close();})();
