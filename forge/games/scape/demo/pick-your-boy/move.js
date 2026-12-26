const h=require('./h');const [n,hh,j]=process.argv.slice(2);(async()=>{const p=await h.open({file:"/tmp/pb/new2.html",ls:{'scape.boy.last':JSON.stringify({n:+n,h:+hh})}});await p.ev(`menuGo('j${j||9}')`);await p.waitForTimeout(500);await p.keyboard.press('Enter');await p.waitForTimeout(6500);const T='m'+n+'_';
const D=[['ArrowDown'],['ArrowUp'],['ArrowLeft'],['ArrowRight'],['ArrowDown','ArrowLeft'],['ArrowDown','ArrowRight'],['ArrowUp','ArrowLeft'],['ArrowUp','ArrowRight']];let i=0;
for(const d of D){for(const k of d)await p.keyboard.down(k);await p.waitForTimeout(250);await p.crop(T+'w'+i++,60,54);for(const k of d)await p.keyboard.up(k);}
i=0;for(const d of ['ArrowDown','ArrowRight','ArrowUp']){await p.hold([d],90);for(let q=0;q<3;q++){await p.keyboard.press('Space');await p.waitForTimeout(60);await p.crop(T+'p'+i+q,60,54);await p.waitForTimeout(60)}await p.waitForTimeout(700);i++}
await p.hold(['ArrowRight'],80);await p.keyboard.press('ShiftLeft');await p.waitForTimeout(50);await p.crop(T+'d0',60,54);await p.waitForTimeout(700);
await p.keyboard.down('Space');await p.waitForTimeout(700);await p.crop(T+'c0',60,54);await p.keyboard.up('Space');await p.waitForTimeout(70);await p.crop(T+'c1',60,54);
console.log(n,await p.ev('[PICK60.now,scene,hero.x,hero.y]'),p.errs);await p.done()})()
