// toy 0.2.0: the Assassin's kit, by real keys where it matters. Run: node ass.js (FF_URL to point at another build)
const {chromium}=require('playwright');
const res=[];const ok=(n,p,i)=>{res.push(p);console.log((p?'PASS ':'FAIL ')+n+'  '+JSON.stringify(i));};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(process.env.FF_URL||'file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(500);await p.evaluate(()=>{FF.rules.legacy=1;FF.rules.walls=0;}); /* 0.2.13: these check move data under the old rules; tests/rules.js checks his 18 Dec rules */
 const ev=(f,a)=>p.evaluate(f,a);
 const run=(o,fn)=>ev(([o,fn])=>new Function('FF','B',fn)(FF,FF.B),[o,fn]);
 const setup="FF.start({players:2,bots:0,seed:4,p1:'ass',p2:'ass'});FF.run(150);const S=FF.state,a=S.F[0],t=S.F[1];a.x=-200;t.x=-110;a.face=1;t.face=-1;const P=(bits,n)=>FF.run(n,[bits,0]);";
 let r=await run(0,setup+"P(B.SPECIAL,1);P(0,40);return{hp:t.hp,behind:Math.sign(a.x-t.x)===-t.face?0:1,ax:a.x,tx:t.x};");
 ok('Q = blink strike: lands behind the target and hits',r.hp<100&&r.ax>r.tx,r);
 r=await run(0,setup+"t.x=200;P(B.SPECIAL|B.R,1);P(0,50);return{hp:t.hp};");
 ok('→ + Q = thrown blade hits at range',r.hp<100,r);
 r=await run(0,setup+"P(B.SPECIAL|B.DOWN,1);P(0,8);const h=a.hide;return{hide:h};");
 ok('↓ + Q = smoke: unseen for ~1.5 s',r.hide>80,r);
 r=await run(0,setup+"a.ground=false;a.y=-100;P(B.SPECIAL|B.JUMP,1);P(0,6);return{vy:a.vy,up:a.upUsed};");
 ok('↑ + Q = vanish up',r.vy<-10&&r.up,r);
 r=await run(0,setup+"const mv=[];P(B.LIGHT,1);for(let i=0;i<14;i++){P(0,1);if(a.mv&&!mv.includes(a.mv))mv.push(a.mv);}P(B.LIGHT,1);for(let i=0;i<14;i++){P(0,1);if(a.mv&&!mv.includes(a.mv))mv.push(a.mv);}P(B.HEAVY,1);for(let i=0;i<30;i++){P(0,1);if(a.mv&&!mv.includes(a.mv))mv.push(a.mv);}return{mv};");
 ok('Space Space E ends on her own finish (a_fin)',r.mv.includes('a_fin'),r);
 r=await run(0,setup+"t.face=1;a.frenzy=100;P(B.FRENZY,1);P(0,3);const fz=a.fz,dark=S.dark;t.x=a.x+70;t.face=1;t.hp=100;const d0=a.dmg;P(B.LIGHT,1);P(0,20);return{fz,dark,dmg:a.dmg-d0};");
 ok('Tab = Ghost frenzy + Lights Out; a hit from behind crits (x1.5)',r.fz>400&&r.dark>200&&Math.abs(r.dmg-3*1.25*1.5)<0.01,{fz:r.fz,dark:r.dark,dmg:r.dmg});
 r=await run(0,"FF.start({players:2,bots:0,seed:4,p1:'ass',p2:'A'});FF.run(150);const S=FF.state,a=S.F[0],t=S.F[1];a.x=0;t.x=90;a.face=1;t.face=-1;FF.run(1,[0,B.HEAVY]);FF.run(40,[0,0]);const ka=Math.abs(a.vx)+Math.abs(a.vy);"+
   "FF.start({players:2,bots:0,seed:4,p1:'A',p2:'A'});FF.run(150);const S2=FF.state,a2=S2.F[0],t2=S2.F[1];a2.x=0;t2.x=90;a2.face=1;t2.face=-1;FF.run(1,[0,B.HEAVY]);FF.run(1,[0,0]);return{};");
 r=await run(0,"FF.start({players:2,bots:0,seed:4,p1:'ass',p2:'A'});FF.run(150);let S=FF.state;S.F[0].x=0;S.F[1].x=-90;S.F[1].face=1;S.F[0].face=-1;FF.run(1,[0,B.HEAVY]);let v1=0;for(let i=0;i<30;i++){FF.run(1,[0,0]);v1=Math.max(v1,Math.abs(S.F[0].vx));}"+
   "FF.start({players:2,bots:0,seed:4,p1:'A',p2:'A'});FF.run(150);S=FF.state;S.F[0].x=0;S.F[1].x=-90;S.F[1].face=1;S.F[0].face=-1;FF.run(1,[0,B.HEAVY]);let v2=0;for(let i=0;i<30;i++){FF.run(1,[0,0]);v2=Math.max(v2,Math.abs(S.F[0].vx));}return{ass:v1,grey:v2};");
 ok('fragile: she flies 1.25x further than a grey box from the same hit',Math.abs(r.ass/r.grey-1.25)<0.02,r);
 // real keys: Q on the keyboard does the blink
 await run(0,"FF.start({players:1,bots:1,level:'idle',seed:4,p1:'ass'});FF.run(150);const S=FF.state;S.F[0].x=-200;S.F[1].x=-100;S.F[0].face=1;S.F[1].face=-1;");
 await p.keyboard.down('KeyQ');await p.waitForTimeout(40);await p.keyboard.up('KeyQ');await p.waitForTimeout(900);
 r=await ev(()=>({hp:FF.state.F[1].hp,mv:FF.state.F[0].hits}));ok('real key Q: blink strike lands',r.hp<100,r);
 // soak + replay: 4 Assassins, hard bots, 90 s
 r=await ev(()=>{FF.start({players:1,bots:3,level:'hard',seed:9,p1:'ass'});FF.run(90*60);return FF.replayCheck();});
 ok('soak: 4 Assassins (hard bots) 90 s, replay identical',r.same,r);

 r=await run(0,setup+"t.x=420;P(B.SPECIAL|B.R,1);P(0,18);const x0=a.x;P(B.SPECIAL,1);P(0,2);return{x0,x1:a.x,mv:a.mv};");
 ok('thread zip: blade out, Q again zips her along it and strikes',r.x1-r.x0>120&&r.mv==='a_zipx',r);
 r=await run(0,setup+"P(B.R,1);P(0,1);P(B.R,1);P(0,2);P(B.LIGHT,1);P(0,2);return{mv:a.mv};");
 ok('dash strike: double-tap → then Space mid-dash',r.mv==='a_dashx',r);
 r=await run(0,setup+"t.x=a.x+10;a.y=-150;a.ground=false;a.vy=2;t.y=-20;t.ground=false;a.jumps=2;P(B.LIGHT|B.DOWN,1);let vy=0,j=9;for(let i=0;i<24;i++){P(0,1);if(a.vy<vy){vy=a.vy;j=a.jumps;}}return{vy,j};");
 ok('pogo: a down-air that hits bounces her up and gives her jumps back',r.vy<-12&&r.j<=1,r);
 ok('no page errors',errs.length===0,errs.slice(0,3));
 console.log(res.filter(Boolean).length+'/'+res.length+' passed');await b.close();})();
