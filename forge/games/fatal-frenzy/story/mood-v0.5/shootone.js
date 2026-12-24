const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1536,height:864}});
await p.goto('file:///tmp/w/one.html');await p.waitForFunction(()=>document.title=='done');
await (await p.$('canvas')).screenshot({path:'/tmp/w/out/one-raw.png'});await b.close()})();
