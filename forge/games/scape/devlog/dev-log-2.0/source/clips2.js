// Real-speed clips. k=2 and a viewport the size of the whole ranch (960x600), so the game camera never moves; slides pan smoothly.
const OUT={k:2,vw:960,vh:600};
const PREP=a=>a.ev(()=>{__scape.hour=17.4;const c=__scape.crate,h=__scape.hero;h.x=c.x-13;h.y=c.y+1;h.dir=3}).then(()=>a.skip(.4));
const start=(a,h,x,y,look)=>a.ev(([h,x,y,look])=>{if(look)__scape.setLook(look);__scape.hour=h;const o=__scape.hero;o.x=x;o.y=y;o.dir=0},[h,x,y,look]);
const chick=(a,i)=>()=>a.ev(i=>{const c=__scape.chickens[i];return [c.x-12,c.y]},i);
const flew=M=>M.ch.some(x=>x.includes('fly'));
const punchRun=st=>({...OUT,ok:flew,go:async a=>{await a.tap(['Digit7','Digit8','Digit9'][st]);await start(a,17.2,150,150);await a.skip(.2);a.rec(true);
   await a.wait(.6);await a.nav(236,183);await a.goTo(chick(a,1),3,1.5);await a.hold(['KeyD'],.1);
   await a.tap('Space',.35);await a.tap('Space',.35);await a.tap('Space',.5);await a.wait(1.6);}});
module.exports={
 ranch:{...OUT,ok:flew,go:async a=>{await start(a,17.2,150,150);await a.skip(.2);a.rec(true);
   await a.wait(.6);await a.nav(236,183);await a.goTo(chick(a,1),3,1.5);await a.hold(['KeyD'],.12);
   await a.tap('Space',.35);await a.tap('Space',.35);await a.tap('Space',.5);await a.wait(2.2);}},
 jab:punchRun(0), hay:punchRun(2),
 yard:{...OUT,go:async a=>{await start(a,17.6,244,196);await a.skip(.2);a.rec(true);await a.wait(.8);await a.nav(300,205);await a.wait(.6);await a.nav(250,175);await a.wait(1);}},
 eight:{...OUT,go:async a=>{await start(a,17.4,200,204);await a.skip(.2);a.rec(true);await a.wait(.4);
   for(const ks of [['KeyD'],['KeyD','KeyS'],['KeyS'],['KeyS','KeyA'],['KeyA'],['KeyA','KeyW'],['KeyW'],['KeyW','KeyD']]) await a.hold(ks,.4);
   await a.wait(.6);}},
 daynight:{...OUT,go:async a=>{await start(a,16.8,192,176);await a.skip(.2);
   a.each(f=>a.ev(h=>{__scape.hour=h},16.8+Math.min(1,f/(30*7.6))*4.6));
   a.rec(true);await a.wait(.4);await a.nav(196,196);await a.wait(1.0);await a.nav(244,196);await a.wait(1.2);await a.nav(244,176);await a.wait(2.6);await a.nav(200,196);await a.wait(.6);a.each(null);}},
 door:{...OUT,ok:M=>M.scene.includes('house'),go:async a=>{await start(a,17.3,150,140);await a.skip(.2);a.rec(true);await a.wait(.4);
   await a.nav(207,120,3,6,3);await a.hold(['KeyW'],.15);await a.wait(1.1);await a.tap('Enter',.2);await a.wait(1.6);
   await a.nav(120,120,4,4,3);await a.wait(.8);await a.nav(205,118,4,4,3);await a.wait(1.4);}},
 dry:{...OUT,go:async a=>{await start(a,17.3,207,120,'dry');await a.skip(1.5);a.rec(true);await a.wait(.4);await a.nav(170,150,4,6,3);await a.nav(300,205);await a.wait(.5);}},
 green:{...OUT,go:async a=>{await start(a,17.3,207,120,'green');await a.skip(1.5);a.rec(true);await a.wait(.4);await a.nav(170,150,4,6,3);await a.nav(300,205);await a.wait(.5);}},
 circle:{k:2,mk:3,vw:1680,vh:1152,go:async a=>{await a.tap('Digit3');await a.skip(1.5);await a.ev(()=>{__scape.hour=17.4});await a.skip(.3);
   const [gx,gy]=await a.ev(()=>[__scape.hero.x,__scape.hero.y]);a.rec(true);await a.wait(.5);await a.hold(['KeyW'],2.2);await a.wait(.4);await a.hold(['KeyW','KeyD'],.6);await a.hold(['KeyW'],1.0);await a.wait(1.2);}},
 fight:{k:2,mk:3,vw:1344,vh:912,fmt:'jpg',go:async a=>{await a.ev(()=>{const D=__scape;D.hour=17.4;D.openNow();D.setScene('dungeon',220,240,1);D.resetFight();});await a.skip(.5);
   a.rec(true);await a.wait(.4);await a.bot();await a.wait(.5);await a.wait(+process.env.SEC||24);await a.ev(()=>{window.__preStep=null});}},
 circle2:{k:2,mk:3,vw:1680,vh:1152,fmt:'jpg',ok:M=>M.scene.includes('dungeon'),go:async a=>{await a.tap('Digit3');await a.skip(1.5);await a.ev(()=>{__scape.hour=17.4});await a.skip(.3);
   a.rec(true);await a.wait(.4);await a.nav(280,212,3,6,3);await a.hold(['KeyW'],.12);await a.wait(.5);await a.tap('Enter',.2);await a.wait(3.2);
   await a.nav(280,188,2,4,2);await a.hold(['KeyW'],1.2);await a.wait(1.4);await a.nav(240,200,4,3,3);await a.wait(1.2);}},
 fight2:{k:2,mk:3,vw:1344,vh:912,fmt:'jpg',go:async a=>{await a.ev(()=>{const D=__scape;D.hour=17.4;D.openNow();D.setScene('dungeon',220,240,1);D.resetFight();});await a.skip(.5);
   a.rec(true);await a.wait(.4);await a.ev(()=>{});await a.bot2();await a.wait(+process.env.SEC||20);await a.ev(()=>{window.__preStep=null});}},
 haven:{k:2,vw:1280,vh:1200,fmt:'jpg',go:async a=>{await a.tap('Digit4');await a.skip(1.8);await a.ev(()=>{__scape.hour=17.2});await a.skip(.3);
   a.rec(true);await a.wait(.5);await a.nav(320,420,4,8,3);await a.nav(320,330,4,6,3);await a.wait(.4);await a.nav(470,320,4,6,3);await a.nav(500,325,3,4,3);await a.wait(.3);await a.tap('Enter',.3);await a.wait(2.6);}},
 hall:{k:2,vw:1280,vh:1200,fmt:'jpg',go:async a=>{await a.tap('Digit4');await a.skip(1.8);await a.ev(()=>{__scape.hour=18.6;__scape.story.dungeon1Done=true;const h=__scape.hero;h.x=320;h.y=372;});await a.skip(.5);
   a.rec(true);await a.wait(.4);await a.nav(320,196,4,8,3);await a.hold(['KeyW'],.3);await a.wait(.6);await a.tap('Enter',.3);await a.wait(2.8);}},
 heavy:{k:2,mk:3,vw:1344,vh:912,fmt:'jpg',go:async a=>{await a.ev(()=>{const D=__scape;D.hour=17.4;D.openNow();D.setScene('dungeon',200,205,1);D.resetFight();});await a.skip(.3);
   a.rec(true);await a.wait(.3);const el=()=>a.ev(()=>{const s=__scape.spirits().find(s=>s.kind==='pip');return [s.x+16,s.y+2]});
   await a.goTo(el,4,2);await a.hold(['KeyA'],.08);await a.hold(['Space'],.85);await a.wait(1.2);await a.goTo(el,4,1.2);await a.hold(['KeyA'],.08);await a.hold(['Space'],.85);await a.wait(1.6);}},
 // living still shots: the hero stands, the world moves (v2.1, his notes 6 Dec)
 s_ranch:{...OUT,go:async a=>{await start(a,17.5,192,176);await a.ev(()=>{__scape.hero.dir=0});await a.skip(.3);a.rec(true);await a.wait(8);}},
 s_dry:{...OUT,go:async a=>{await start(a,17.5,192,176,'dry');await a.skip(1.5);a.rec(true);await a.wait(6);}},
 s_green:{...OUT,go:async a=>{await start(a,17.5,192,176,'green');await a.skip(1.5);a.rec(true);await a.wait(6);}},
 s_daynight:{...OUT,go:async a=>{await start(a,17.9,192,176);await a.skip(.2);a.each(f=>a.ev(h=>{__scape.hour=h},17.9+Math.min(1,f/(30*7.4))*2.8));a.rec(true);await a.wait(8.8);a.each(null);}},
 s_door:{...OUT,go:async a=>{await start(a,17.4,207,121);await a.ev(()=>{__scape.hero.dir=1});await a.skip(.6);a.rec(true);await a.wait(6);}},
 s_house:{...OUT,go:async a=>{await a.ev(()=>{__scape.hour=19.2;__scape.setScene('house',150,120,0)});await a.skip(1.2);a.rec(true);await a.wait(7);}},
 s_circle:{k:2,mk:3,vw:1680,vh:1152,fmt:'jpg',go:async a=>{await a.tap('Digit3');await a.skip(1.5);await a.ev(()=>{__scape.hour=17.4;const h=__scape.hero;h.x=520;h.y=370});await a.skip(.5);a.rec(true);await a.wait(7);}},
 // punch styles on the crate, hero planted (v2.1)
 p_smear:{...OUT,go:async a=>{await a.tap('Digit8');await PREP(a);a.rec(true);await a.wait(.3);for(let i=0;i<3;i++){await a.tap('Space',.6);} await a.wait(1.5);}},
 p_jab:{...OUT,go:async a=>{await a.tap('Digit7');await PREP(a);a.rec(true);await a.wait(.3);for(let i=0;i<3;i++){await a.tap('Space',.6);} await a.wait(1.5);}},
 p_hay:{...OUT,go:async a=>{await a.tap('Digit9');await PREP(a);a.rec(true);await a.wait(.3);for(let i=0;i<3;i++){await a.tap('Space',.6);} await a.wait(1.5);}},
 home:{...OUT,ok:M=>M.scene.includes('house'),go:async a=>{await start(a,17.3,150,140);await a.skip(.2);a.rec(true);await a.wait(.4);await a.nav(207,120,3,6,3);await a.hold(['KeyW'],.15);await a.wait(1.1);await a.tap('Enter',.2);await a.wait(1.4);await a.ev(()=>{window.__WS=12});await a.wait(.2);await a.nav(120,120,4,8,3);await a.wait(.8);await a.nav(205,118,4,10,3);await a.wait(1.2);}},
 // 2.x living still shots
 r_break:{k:2,mk:3,vw:1680,vh:1152,fmt:'jpg',go:async a=>{await a.tap('Digit3');await a.skip(1.5);await a.ev(()=>{__scape.hour=17.4;const h=__scape.hero;h.x=280;h.y=214;h.dir=1});await a.skip(.6);a.rec(true);await a.wait(1.2);await a.tap('Enter',.2);await a.wait(4.6);}},
 s_wood:{k:2,mk:3,vw:1344,vh:912,fmt:'jpg',go:async a=>{await a.ev(()=>{const D=__scape;D.hour=17.4;D.openNow();D.setScene('dungeon',430,40,0);D.resetFight();});await a.skip(.6);a.rec(true);await a.wait(7);}},
 s_haven:{k:2,vw:1280,vh:1200,fmt:'jpg',go:async a=>{await a.tap('Digit4');await a.skip(1.8);await a.ev(()=>{__scape.hour=17.3;const h=__scape.hero;h.x=320;h.y=372;h.dir=1});await a.skip(.5);a.rec(true);await a.wait(7);}},
 s_hall:{k:2,vw:1280,vh:1200,fmt:'jpg',go:async a=>{await a.tap('Digit4');await a.skip(1.8);await a.ev(()=>{__scape.hour=18.4;__scape.story.dungeon1Done=true;const h=__scape.hero;h.x=321;h.y=162;h.dir=1});await a.skip(.6);a.rec(true);await a.wait(1.4);await a.tap('Enter',.3);await a.wait(4);}},
};
