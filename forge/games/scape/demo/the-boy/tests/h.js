const {chromium}=require('playwright');
exports.open=async(o={})=>{const b=await chromium.launch();const c=await b.newContext({viewport:o.vp||{width:1280,height:720}});const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message.slice(0,200)));p.on('console',m=>m.type()=='error'&&p.errs.push('C '+m.text().slice(0,200)));
if(o.ls)await p.addInitScript(l=>{if(!sessionStorage.t){sessionStorage.t=1;for(const k in l)localStorage.setItem(k,l[k])}},o.ls);
await p.goto('file://'+(o.file||'/tmp/pb1/new.html'));await p.waitForTimeout(5500);
p.ev=s=>p.evaluate(s=>{const r=window.__k48.ev(s);return r===undefined?null:JSON.parse(JSON.stringify(r)??'null')},s);
p.shot=(n)=>p.screenshot({path:'/tmp/pb1/shots/'+n+'.png'});
// crop round the hero, from the game canvas
p.crop=async(n,w=90,h=80)=>{const [x,y]=await p.ev('[Math.round(hero.x-cam.x),Math.round(hero.y-(hero.z||0)-cam.y)]');const r=await p.evaluate(()=>{const c=[...document.querySelectorAll('canvas')].find(c=>c.offsetWidth>600);const q=c.getBoundingClientRect();return[q.x,q.y,q.width]});const W=await p.ev('W');const k=r[2]/W;const cl={x:Math.max(0,r[0]+(x-w/2)*k),y:Math.max(0,r[1]+(y-h*.68)*k),width:w*k,height:h*k};cl.x=Math.min(cl.x,1280-cl.width);cl.y=Math.min(cl.y,720-cl.height);await p.screenshot({path:'/tmp/pb1/shots/'+n+'.png',clip:cl})};
p.hold=async(ks,ms)=>{for(const k of ks)await p.keyboard.down(k);await p.waitForTimeout(ms);for(const k of ks)await p.keyboard.up(k)};
p.done=()=>b.close();return p};
