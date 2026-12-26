const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
for(const f of fs.readdirSync('.').filter(f=>/^p\d+\.html$/.test(f)).sort()){await p.goto('file://'+process.cwd()+'/'+f);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(250);await p.screenshot({path:'pages/'+f.replace('.html','.png')});fs.unlinkSync(f)}
await b.close()})();
