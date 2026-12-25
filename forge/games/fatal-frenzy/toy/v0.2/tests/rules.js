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
ok('no page errors',errs.length===0,errs);
console.log(pass+'/'+n+' passed');await b.close();})();
