const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:960,height:540}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2],{waitUntil:'domcontentloaded',timeout:180000});await p.waitForFunction(()=>window.__scape&&window.__scape.wlReady&&window.__slot,null,{timeout:180000});await p.evaluate(()=>localStorage.clear());await p.reload({waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.__scape&&window.__scape.wlReady&&window.__slot,null,{timeout:180000});
await p.waitForTimeout(1500);await p.keyboard.press('Enter',{delay:90});await p.waitForTimeout(900);await p.keyboard.press('Enter',{delay:90});await p.waitForTimeout(3000);
const E=s=>p.evaluate(s=>{const ev=window.__kr3.ev;return ev(s)},s);
console.log('start',await E('scene'),await E('typeof X39.fly'));
const sz=JSON.parse(await E('JSON.stringify([typeof WL_W!=="undefined"?WL_W:0,typeof WL_H!=="undefined"?WL_H:0])'));console.log('size',sz);
const X=sz[0]>1000?sz[0]:6000,Y=sz[1]>1000?sz[1]:4000;let n=0,bad=[];
if(process.argv[3]){const st=require('fs').readFileSync(process.argv[3],'utf8');await E('Object.assign(story,JSON.parse('+JSON.stringify(st)+').story);0');console.log('m2On',await E('m2On()'));} await E('convo=null;cut=null;0');
for(let y=150;y<Y;y+=260)for(let x=240;x<X;x+=460){await E(`scene='wild';hero.x=${x};hero.y=${y};convo=null;0`);const e0=errs.length;const a=await E('anim');await p.waitForTimeout(130);const c=await E('anim');n++;if(c===a||errs.length>e0){await p.waitForTimeout(400);const d=await E('anim');if(d===a||errs.length>e0){bad.push([x,y,d===a?'FROZEN':'err',errs[errs.length-1]]);if(d===a)break;}}}
console.log('screens',n,'bad',JSON.stringify(bad),'errs',JSON.stringify([...new Set(errs)]));await b.close();})().catch(e=>{console.log('ERR',e.message.slice(0,300));process.exit(1)});
