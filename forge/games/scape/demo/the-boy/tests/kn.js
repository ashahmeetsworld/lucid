const h=require('./h');(async()=>{const p=await h.open();await p.ev("menuGo('j8')");await p.waitForTimeout(500);await p.keyboard.press('Enter');await p.waitForTimeout(6000);
await p.ev("(()=>{const h0=drawHero;window.__q=1;drawHero=function(...q){const o=P8.dog;if(window.__q===1){P8.dog={kn:1};try{return h0(...q)}finally{P8.dog=o}}return h0(...q)};return 1})()");await p.waitForTimeout(400);await p.crop('kn1',60,54);
await p.evaluate(()=>{window.__q=0});await p.ev("P8.sit=true");await p.waitForTimeout(400);await p.crop('kn2',60,54);console.log(p.errs);await p.done()})()
