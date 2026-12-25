const fs=require('fs'),{chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1.5});await p.goto('file:///tmp/live.html');await p.waitForTimeout(7000);
const img={};for(const n of [2,3,5,6,8])for(const h of [0,1,2,3])img[n+''+h]='data:image/png;base64,'+fs.readFileSync(`/tmp/boy/r8/pick/${n}${h}.png`).toString('base64');
const info=await p.evaluate((img)=>{
 const btn=[...document.querySelectorAll('*')].filter(e=>e.children.length<3&&/New game/.test(e.textContent)&&e.getBoundingClientRect().width>200).pop();
 const cont=[...document.querySelectorAll('*')].filter(e=>e.children.length<3&&/^\s*Dungeon Mode\s*$/.test(e.textContent)&&e.getBoundingClientRect().width>200).pop();
 const s=getComputedStyle(btn),ff=s.fontFamily.replace(/"/g,"'");
 const m=btn.closest('div');
 const W=innerWidth;document.querySelectorAll('body *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&r.width<W*.9&&r.height<innerHeight*.9)e.style.visibility='hidden'});[...document.querySelectorAll('body *')].forEach(e=>{if([...e.childNodes].some(n=>n.nodeType==3&&/demo v/.test(n.data)))e.style.visibility='hidden'});
 document.querySelectorAll('button,h1,h2,p,span,a').forEach(e=>e.style.visibility='hidden');
 const L=document.createElement('div');L.style.cssText=`position:fixed;inset:0;z-index:999999;font-family:${ff};color:#f6efdd;background:linear-gradient(rgba(8,8,24,0) 200px,rgba(8,8,24,.5) 250px)`;
 const bs=(c)=>`font-family:${ff};font-size:18px;padding:14px 22px;border-radius:6px;box-shadow:0 4px 0 #0b0d1c,0 0 0 2px #0b0d1c;`+(c?'background:#f2e8d2;color:#33261f;':'background:#161a33;color:#f6efdd;');
 let H='<div style="position:absolute;top:226px;width:100%;text-align:center;font-size:32px;text-shadow:0 4px 0 #14101f">Pick your boy</div>';
 [[2,2],[3,1],[5,3],[6,1],[8,1]].forEach(([n,h],i)=>{const on=i==1,x=152+i*244,k=on?7:5,w=40*k;
  H+=`<div style="position:absolute;left:${x-92}px;top:282px;width:184px;height:244px;border-radius:8px;background:${on?'rgba(242,232,210,.16)':'rgba(16,18,42,.5)'};box-shadow:0 0 0 ${on?4:2}px ${on?'#f2e8d2':'#0b0d1c'}"></div>`;
  H+=`<div style="position:absolute;left:${x-50}px;top:496px;width:100px;height:16px;border-radius:50%;background:rgba(5,5,18,.55)"></div>`;
  H+=`<img data-k="${k}" data-x="${x}" src="${img[n+''+h]}" style="position:absolute;image-rendering:pixelated;${on?'':'filter:brightness(.88)'}">`});
 const hair=['#4a3026','#6e452c','#7c5236','#a87c4a'];
 H+='<div style="position:absolute;top:556px;left:430px;font-size:22px">Hair</div>';
 hair.forEach((c,i)=>H+=`<div style="position:absolute;top:546px;left:${520+i*64}px;width:44px;height:44px;border-radius:6px;background:${c};box-shadow:0 0 0 ${i==1?4:2}px ${i==1?'#f2e8d2':'#0b0d1c'}"></div>`);
 H+=`<div style="position:absolute;top:626px;left:440px;width:156px;text-align:center;${bs(0)}">Back</div><div style="position:absolute;top:626px;left:660px;width:156px;text-align:center;${bs(1)}">▶ Start</div>`;
 L.innerHTML=H;document.body.appendChild(L);
 return [...document.querySelectorAll('canvas,svg,img:not([data-k])')].filter(e=>getComputedStyle(e).visibility!='hidden'&&e.getBoundingClientRect().width).map(e=>e.tagName+e.id+'.'+e.className+' '+e.getBoundingClientRect().width).join('|')},img);
await p.waitForTimeout(400);
await p.evaluate(()=>document.querySelectorAll('img[data-k]').forEach(i=>{const k=+i.dataset.k;i.style.width=i.naturalWidth*k+'px';i.style.left=(+i.dataset.x-20*k)+'px';i.style.top=(506-i.naturalHeight*k)+'px'}));
await p.waitForTimeout(500);await p.screenshot({path:'/tmp/boy/r8/pick-your-boy-mock-v0.1.png'});console.log(info);await b.close()})()
