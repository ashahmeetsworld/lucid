// Live close-up clips at true in-game speed: 12x render (2592x3240), crop 1296x1620 around the subject, 32 ms clock per frame, 30 fps.
const {open}=require('./lib.js');const fs=require('fs');
const S={
 ranger_water:{go:async p=>p.evaluate(()=>{const D=__scape;D.story.called=true;D.story.ranger=false;const [x,y]=D.RANGER_SPOT;D.setScene('wild',x+40,y+48,5);D.hour=17.6;}),sub:()=>{const D=__scape;return [D.rangerNpc.x+12,D.rangerNpc.y+8];}},
 grandma_yard:{go:async p=>{await p.evaluate(()=>{const D=__scape;D.setScene('out',300,204,1);D.hour=9;});await p.clock.runFor(800);await p.evaluate(()=>{const g=__scape.gran;g.x=296;g.y=176;g.spot=3;g.st='work';g.t=0;g.dur=60;g.path=null;g.face=-1;});},sub:()=>{const g=__scape.gran;return [g.x+2,g.y+6];}},
 outlands_local:{go:async p=>p.evaluate(()=>{__scape.setScene('wild',1676,1522,1);__scape.hour=15.5;}),sub:()=>{const f=__scape.FOLK.find(f=>f.id==='fisher');return [f.x,f.y+6];}},
 haven_local:{go:async p=>p.evaluate(()=>{const D=__scape,f=D.FOLK.find(f=>f.id==='lamplighter');D.setScene('sacral',f.x+14,f.y+26,5);D.hour=16.8;}),sub:()=>{const f=__scape.FOLK.find(f=>f.id==='lamplighter');return [f.x+6,f.y+6];}},
 fisher:{go:async p=>p.evaluate(()=>{const f=__scape.FOLK.find(f=>f.id==='fisher');__scape.setScene('wild',f.x+8,f.y+34,1);__scape.hour=15.5;}),sub:()=>{const f=__scape.FOLK.find(f=>f.id==='fisher');return [f.x,f.y+6];}},
 walk:{go:async p=>p.evaluate(()=>{__scape.setScene('out',232,166,2);__scape.hour=17.4;}),sub:()=>{const h=__scape.hero;return [h.x,h.y+20];},keys:[[0.6,[]],[2.4,['KeyD']],[1.4,['KeyD','KeyS']],[2.2,['KeyS']]]},
 dog:{go:async p=>p.evaluate(()=>{__scape.setScene('out',58,152,0);__scape.hour=10;}),sub:()=>{const h=__scape.hero;return [h.x-10,h.y];}},
};
(async()=>{const [n,secs]=[process.argv[2],+process.argv[3]||5];const s=S[n];const dir=`/tmp/dl3/v2/${n}`;fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
 const {b,p}=await open(2592,3240);await s.go(p);await p.clock.runFor(2500);
 const r=await p.evaluate(sub=>{const [x,y]=eval(sub)();const c=document.querySelector('#c').getBoundingClientRect();const D=__scape;const k=c.width/document.querySelector('#c').width;return {sx:c.left+(x-D.cam.x)*k,sy:c.top+(y-D.cam.y)*k,cw:c.width,ch:c.height,cl:c.left,ct:c.top};},'('+s.sub.toString()+')');
 const W=1296,H=1620;let x=Math.round(r.sx-W/2),y=Math.round(r.sy-H*0.55);x=Math.max(r.cl,Math.min(x,r.cl+r.cw-W));y=Math.max(r.ct,Math.min(y,r.ct+r.ch-H));
 let i=0;const shot=async()=>{await p.clock.runFor(32);await p.screenshot({path:`${dir}/f${String(i+1).padStart(4,'0')}.jpg`,type:'jpeg',quality:94,clip:{x,y,width:W,height:H}});i++;};
 if(s.keys){for(const [t,ks] of s.keys){for(const k of ks)await p.keyboard.down(k);for(let j=0;j<Math.round(t*30);j++)await shot();for(const k of ks)await p.keyboard.up(k);}}
 else for(let n2=0;n2<Math.round(secs*30);n2++){await p.clock.runFor(32);await p.screenshot({path:`${dir}/f${String(i+1).padStart(4,'0')}.jpg`,type:'jpeg',quality:94,clip:{x,y,width:W,height:H}});i++;}
 console.log(n,'done');await b.close();})();
