// Dev Log 3.0 clips. Portrait viewport 1296x1620 (4:5): the game picks 6x zoom (round(1620/270)), a 216x270 game view.
// Every clip runs at true in-game speed: 32 ms clock step per frame, 30 fps out.
const P={vw:1296,vh:1620};
const at=(a,sc,h,x,y,dir)=>a.ev(([sc,h,x,y,dir])=>{const D=__scape;D.setScene(sc,x,y,dir);D.hour=h;},[sc,h,x,y,dir]);
const ranger=a=>a.ev(()=>{const D=__scape,h=D.hero;D.story.ranger=true;if(!D.party.some(q=>q.id==='ranger'))D.party.push({id:'ranger',x:h.x-14,y:h.y+4,dir:h.dir,walk:0,moving:false,cd:1.2,shot:0,aim:null,side:1,wait:0,fadeIn:0});});
const E8=[['KeyD'],['KeyD','KeyS'],['KeyS'],['KeyS','KeyA'],['KeyA'],['KeyA','KeyW'],['KeyW'],['KeyW','KeyD']];
module.exports={
 // Grandma at her morning chores, the hero stands by (9 am, ranch yard)
 s_gran:{...P,go:async a=>{await at(a,'out',9,300,204,1);await a.skip(1);await a.ev(()=>{const g=__scape.gran;g.x=296;g.y=176;g.spot=3;g.st='work';g.t=0;g.dur=60;g.path=null;g.face=-1;});await a.skip(1.5);a.rec(true);await a.wait(12);}},
 // the dog by its kennel, the hero beside it
 s_dog:{...P,go:async a=>{await at(a,'out',10,58,152,0);await a.skip(2.5);a.rec(true);await a.wait(8);}},
 // the hero walks all 8 directions (late afternoon light)
 w_hero8:{...P,go:async a=>{await at(a,'out',16.6,232,166,0);await a.skip(2.5);a.rec(true);await a.wait(.5);for(const ks of E8)await a.hold(ks,.55);await a.wait(.8);}},
 // the Ranger walking with the hero (outlands road by the fisher, day)
 w_ranger:{...P,go:async a=>{await at(a,'wild',15.5,1700,1540,0);await ranger(a);await a.skip(3);a.rec(true);await a.wait(.6);
   await a.hold(['KeyD'],1.6);await a.hold(['KeyD','KeyS'],1.0);await a.hold(['KeyS'],1.0);await a.wait(1.8);}},
 // lantern town folk at dusk
 s_lantern:{...P,go:async a=>{await at(a,'sacral',19.2,380,300,1);await a.skip(3);a.rec(true);await a.wait(9);}},
 // the cafe: barista and a reader
 s_cafe:{...P,go:async a=>{await at(a,'cafe',10,180,140,1);await a.skip(2.5);a.rec(true);await a.wait(8);}},
 // the bar: barkeep, musician, a regular (evening)
 s_bar:{...P,go:async a=>{await at(a,'bar',20,150,140,1);await a.skip(2.5);a.rec(true);await a.wait(8);}},
};
