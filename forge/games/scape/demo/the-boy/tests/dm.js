const h=require('./h');const [tag,downs,n]=process.argv.slice(2);(async()=>{const p=await h.open({file:'/tmp/pb1/new.html',ls:n==0?{}:{'scape.boy.last':JSON.stringify({n:+n,h:2})}});
for(let i=0;i<8;i++){if(await p.ev("MENU[menuI].dataset.m==='dng'"))break;await p.keyboard.press('ArrowDown');await p.waitForTimeout(60)}
await p.keyboard.press('Enter');await p.waitForTimeout(700);for(let i=0;i<+downs;i++)await p.keyboard.press('ArrowDown');await p.keyboard.press('Enter');await p.waitForTimeout(7000);const f=p.frames().find(f=>f!==p.mainFrame());if(!f){await p.shot(tag+'0');console.log('no frame');return p.done()}
await f.locator('body').click({position:{x:640,y:300}}).catch(()=>{});await p.keyboard.press('Enter');await p.waitForTimeout(2500);await p.shot(tag+'1');
await p.keyboard.down('ArrowUp');await p.waitForTimeout(350);await p.shot(tag+'2');await p.keyboard.up('ArrowUp');await p.keyboard.press('Space');await p.waitForTimeout(90);await p.keyboard.press('Space');await p.waitForTimeout(90);await p.shot(tag+'3');await p.waitForTimeout(500);await p.keyboard.press('ShiftLeft');await p.waitForTimeout(70);await p.shot(tag+'4');
const r=await f.evaluate(()=>{try{return eval("JSON.stringify([!!window.__BOY,HB.w,hc.width,mode,hearts])")}catch(e){return e.message}});
const d=await f.evaluate(()=>{try{eval("typeof hurtHero==='function'?hurtHero(99):0");}catch(e){return e.message}});await p.waitForTimeout(900);await p.shot(tag+'5');
console.log(tag,r,d,p.errs);await p.done()})().catch(e=>{console.log(e.message);process.exit()})
