// close-up scene stills: render at 12x (viewport 2592x3240), then crop a 1296x1620 window centred on the subject (108x135 game px)
const {open}=require('./lib.js');const sharp=null;const fs=require('fs');
const S={
 ranger_water:{go:async p=>p.evaluate(()=>{const D=__scape;D.story.called=true;D.story.ranger=false;const [x,y]=D.RANGER_SPOT;D.setScene('wild',x+40,y+48,5);D.hour=17.6;}),sub:()=>{const D=__scape;return [D.rangerNpc.x+12,D.rangerNpc.y+8];}},
 grandma_yard:{go:async p=>{await p.evaluate(()=>{const D=__scape;D.setScene('out',300,204,1);D.hour=9;});await p.clock.runFor(800);await p.evaluate(()=>{const g=__scape.gran;g.x=296;g.y=176;g.spot=3;g.st='work';g.t=0;g.dur=60;g.path=null;g.face=-1;});},sub:()=>{const g=__scape.gran;return [g.x+2,g.y+6];}},
 outlands_local:{go:async p=>p.evaluate(()=>{__scape.setScene('wild',1676,1522,1);__scape.hour=15.5;}),sub:()=>{const f=__scape.FOLK.find(f=>f.id==='fisher');return [f.x,f.y+6];}},
 haven_local:{go:async p=>p.evaluate(()=>{const D=__scape,f=D.FOLK.find(f=>f.id==='lamplighter');D.setScene('sacral',f.x+40,f.y+22,4);D.hour=16.8;}),sub:()=>{const f=__scape.FOLK.find(f=>f.id==='lamplighter');return [f.x+28,f.y+2];}},
};
(async()=>{for(const n of process.argv.slice(2)){const s=S[n];const {b,p}=await open(2592,3240);await s.go(p);await p.clock.runFor(2500);
 const r=await p.evaluate(sub=>{const [x,y]=eval(sub)();const c=document.querySelector('#c').getBoundingClientRect();const D=__scape;const k=c.width/document.querySelector('#c').width;return {sx:c.left+(x-D.cam.x)*k,sy:c.top+(y-D.cam.y)*k,k,cw:c.width,ch:c.height,cl:c.left,ct:c.top};},'('+s.sub.toString()+')');
 const W=+process.env.W||1296,H=+process.env.H||1620;let x=Math.round(r.sx-W/2),y=Math.round(r.sy-H*0.55);x=Math.max(r.cl,Math.min(x,r.cl+r.cw-W));y=Math.max(r.ct,Math.min(y,r.ct+r.ch-H));
 await p.screenshot({path:`/tmp/dl3/v2/${process.env.P||"zoom"}-${n}.png`,clip:{x,y,width:W,height:H}});console.log(n,JSON.stringify(r));await b.close();}})();
