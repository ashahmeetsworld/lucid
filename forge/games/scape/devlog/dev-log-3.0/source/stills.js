const {open}=require('./lib.js');
const shots={
 ranger_water:async p=>{await p.evaluate(()=>{const D=__scape;D.story.called=true;D.story.ranger=false;const [x,y]=D.RANGER_SPOT;D.setScene('wild',x+40,y+78,5);D.hour=17.6;});},
 grandma_yard:async p=>{await p.evaluate(()=>{const D=__scape;D.setScene('out',296,214,1);D.hour=9;});await p.clock.runFor(800);await p.evaluate(()=>{const g=__scape.gran;g.x=296;g.y=176;g.spot=3;g.st='work';g.t=0;g.dur=60;g.path=null;g.face=-1;});},
 cafe_local:async p=>{await p.evaluate(()=>{__scape.setScene('cafe',300,175,1);__scape.hour=10;});},
 outlands_local:async p=>{await p.evaluate(()=>{__scape.setScene('wild',1690,1528,1);__scape.hour=15.5;});},
};
(async()=>{for(const n of process.argv.slice(2)){const {b,p}=await open(1296,1620);await shots[n](p);await p.clock.runFor(2500);
 console.log(n,await p.evaluate(()=>JSON.stringify(__scape.RANGER_SPOT)));
 await p.screenshot({path:`/tmp/dl3/v2/ctx-${n}.png`});await b.close();}})();
