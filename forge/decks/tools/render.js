const {chromium}=require('playwright');
(async()=>{const [dir,only]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+dir+'/index.html?render');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1500);
const n=await p.$$eval('section.s',e=>e.length);require('fs').mkdirSync(dir+'/png',{recursive:true});
for(let i=1;i<=n;i++){if(only&&!only.split(',').includes(String(i)))continue;const el=await p.$('#p'+i);await el.screenshot({path:`${dir}/png/p${String(i).padStart(2,'0')}.png`});}
const fonts=await p.evaluate(()=>[...document.fonts].filter(f=>f.status=='loaded').map(f=>f.family+' '+f.style+' '+f.weight));console.log(n,JSON.stringify([...new Set(fonts)]));await b.close();})();
