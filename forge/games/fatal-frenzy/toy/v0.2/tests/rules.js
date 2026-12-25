// Fatal Frenzy 0.2.13: his 18 Dec rules. Only falling into the abyss takes a life; sides and sky are walls; knockback doesn't grow with damage; getting hit fills frenzy.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(process.env.FF_URL||'file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(400);
let pass=0,n=0;const ok=(name,c,info)=>{n++;if(c)pass++;console.log((c?'PASS ':'FAIL ')+name,c?'':JSON.stringify(info||''));};
const ev=(f,a)=>p.evaluate(f,a);
let r=await ev(()=>{FF.start({players:1,bots:1,level:'idle',p1:'ass',seed:3});const S=FF.state,f=S.F[1];FF.run(30);f.x=1050;f.vx=40;f.y=-200;f.vy=0;f.ground=false;FF.run(6);const side={x:f.x,lives:f.lives,out:f.out};f.x=0;f.y=-1250;f.vy=-60;FF.run(6);const top={y:f.y,lives:f.lives};return{side,top};});
ok('side edge is a wall: no life lost',r.side.lives===3&&r.side.x<=1100,r);
ok('sky is a ceiling: no life lost',r.top.lives===3&&r.top.y>=-1300,r);
r=await ev(()=>{FF.start({players:1,bots:1,level:'idle',p1:'ass',seed:3});const S=FF.state,f=S.F[1];FF.run(30);f.x=1000;f.y=900;FF.run(2);return{lives:f.lives};});
ok('falling into the abyss takes a life',r.lives===2,r);
r=await ev(()=>{const out=[];for(const hp of [100,20]){FF.start({players:1,bots:1,level:'idle',p1:'ass',seed:3});const S=FF.state,a=S.F[0],t=S.F[1];FF.run(30);a.x=0;t.x=60;a.face=1;t.hp=hp;t.face=-1;FF.run(1,[FF.B.HEAVY]);let mx=0;for(let i=0;i<40;i++){FF.run(1);mx=Math.max(mx,Math.abs(t.vx));}out.push(mx);}return out;});
ok('knockback is the same at full and low health',Math.abs(r[0]-r[1])<0.01,r);
r=await ev(()=>{FF.start({players:1,bots:1,level:'idle',p1:'ass',seed:3});const S=FF.state,a=S.F[0],t=S.F[1];FF.run(30);a.x=0;t.x=60;a.face=1;a.frenzy=0;t.frenzy=0;FF.run(1,[FF.B.HEAVY]);FF.run(40);return{a:a.frenzy,t:t.frenzy};});
ok('getting hit fills your frenzy more than hitting',r.t>r.a&&r.t>0,r);
r=await ev(()=>{FF.start({players:1,bots:1,level:'idle',p1:'ass',seed:3});return FF.state.clock;});
ok('the clock leaves room for a 3-5 min round',r===300*60,r);
// 0.2.16 DRAFTS: knocked-out players steer the abyss (FF.rules.ghosts), the eruption hits the clear leader harder (FF.rules.blue)
const ghostRun=(G,blue)=>ev(([G,blue])=>{FF.rules.ghosts=G;FF.rules.blue=blue;FF.start({players:1,bots:2,level:'idle',p1:'ass',seed:3});const S=FF.state,me=S.F[0],t=S.F[1],u=S.F[2];FF.run(30);u.lives=1;me.lives=1;me.x=0;me.y=900;FF.run(2);
  t.x=300;t.y=0;t.hp=100;u.x=-500;FF.run(1);const B=FF.B;let k=0,i=0;while(i<400){k=0;if(me.gx!=null){k=t.x>me.gx+8?B.R:t.x<me.gx-8?B.L:0;if(i%30<2&&Math.abs(t.x-me.gx)<20)k|=B.LIGHT;}FF.run(1,[k]);i++;if(t.hp<100)break;}
  const r={out:me.out,gx:me.gx,hp:t.hp,vy:t.vy,frames:i};FF.rules.ghosts=1;FF.rules.blue=1;return r;},[G,blue]);
r=await ghostRun(1,0);
ok('out of lives, you can still crack the abyss open under someone (draft)',r.out&&r.hp<100,r);
const h1=r.hp;r=await ghostRun(1,1);
ok('the eruption hits the clear leader harder (blue draft)',r.hp<h1,{lead:r.hp,plain:h1});
r=await ghostRun(0,0);
ok('ghosts off: the knocked-out only watch',r.out&&r.hp===100&&r.gx==null,r);
// 0.2.23 DRAFT: an Easy or Normal bot that is clearly winning eases off (FF.rules.ease); Hard never does
const easeRun=(E,lv)=>ev(([E,lv])=>{FF.rules.ease=E;FF.start({players:1,bots:1,level:lv,p1:'ass',seed:5});const S=FF.state,me=S.F[0],bot=S.F[1];me.lives=1;FF.run(40);const r={eased:!!bot.eased};FF.rules.ease=1;return r;},[E,lv]);
r=await easeRun(1,'normal');ok('a Normal bot a life up on you eases off (draft)',r.eased,r);
r=await easeRun(1,'hard');ok('a Hard bot never eases off',!r.eased,r);
r=await easeRun(0,'normal');ok('ease off switched off: the bot keeps pressing',!r.eased,r);
// 0.2.27 DRAFT: frenzy fills 1.6 times faster in a 1v1 (FF.rules.duel); a 4-way is untouched
const duelRun=(D,bots)=>ev(([D,bots])=>{FF.rules.duel=D;FF.start({players:1,bots,level:'idle',p1:'grap',seed:3});const S=FF.state,a=S.F[0],t=S.F[1];FF.run(30);a.x=0;t.x=60;t.y=0;a.face=1;t.frenzy=0;FF.run(1,[FF.B.HEAVY]);FF.run(40);const r=t.frenzy;FF.rules.duel=0;return r;},[D,bots]);
{const on=await duelRun(1,1),off=await duelRun(0,1),four=await duelRun(1,3),fourOff=await duelRun(0,3);
ok('a 1v1 fills frenzy faster (draft)',on>off*1.4,{on,off});ok('a 4-way fills frenzy as before',Math.abs(four-fourOff)<0.01,{four,fourOff});}
{const sh=(on)=>ev((on)=>{FF.rules.shrink=on;FF.start({players:1,bots:1,level:'idle',p1:'grap',seed:3});const S=FF.state,a=S.F[0];const w=[];for(const t of [119,121,181,241]){while(S.elapsed<t*60)FF.run(1);w.push(S.mw);}a.x=500;a.y=0;a.vy=0;a.ground=true;FF.run(20);const fell=a.y>20||a.lives<3;FF.rules.shrink=0;return {w,fell};},on);
 const on=await sh(1),off=await sh(0);ok('the ground breaks away in three stages (draft)',on.w.join()==='800,560,360,200'&&on.fell,on);ok('ground stays whole with the draft off',off.w.join()==='800,800,800,800'&&!off.fell,off);}
ok('no page errors',errs.length===0,errs);
console.log(pass+'/'+n+' passed');await b.close();})();
