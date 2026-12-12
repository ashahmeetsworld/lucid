const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});
for(const v of ['A','B','C']){await p.goto('file:///tmp/w/mood3.html?v='+v);await p.waitForFunction(()=>document.title=='done');
const el=await p.$('canvas');await el.screenshot({path:`/tmp/w/out/raw-${v}.png`});}
await b.close()})();
