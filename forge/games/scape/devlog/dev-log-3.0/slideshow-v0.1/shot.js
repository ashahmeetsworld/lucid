const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
const fs_=fs.readdirSync('.').filter(f=>/^p\d+\.html$/.test(f)).sort();
for(const f of fs_){await p.goto('file://'+process.cwd()+'/'+f);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);await p.screenshot({path:f.replace('.html','.png')});}
await b.close();})();
