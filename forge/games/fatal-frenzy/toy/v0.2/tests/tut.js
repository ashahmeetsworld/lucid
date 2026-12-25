const {chromium}=require('playwright');
const results=[];const ok=(name,pass,info)=>{results.push({name,pass,info});console.log((pass?'PASS ':'FAIL ')+name+'  '+JSON.stringify(info))};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto((process.env.FF_URL||'file://'+require('path').resolve(__dirname,'../index.html'))+'');await p.waitForTimeout(400);
const ev=(f,a)=>p.evaluate(f,a);const tick=()=>ev(()=>FF.state?FF.state.tick:0);
async function frames(n){const t0=await tick();const w0=Date.now();while((await tick())<t0+n){if(Date.now()-w0>8000)break;await p.waitForTimeout(8);}}
async function tap(k,hold=45){await p.keyboard.down(k);await p.waitForTimeout(hold);await p.keyboard.up(k);await p.waitForTimeout(40);}
const step=()=>ev(()=>FF.tut?FF.tut.i:-1);
async function waitStep(n,ms=4000){const w0=Date.now();while(Date.now()-w0<ms){if((await step())>=n)return true;await p.waitForTimeout(30);}return false;}
// gear: → from the title, Enter = settings; back
await tap('ArrowRight');await tap('Enter');let sc=await ev(()=>FF.screen);await tap('Escape');let sc2=await ev(()=>FF.screen);
ok('title: → selects the settings gear, Enter opens settings',sc==='settings'&&sc2==='title',{sc,sc2});
await p.screenshot({path:'t-gear.png'});
// tutorial band (0.2.47: from the gear, ← lands on the menu-look button first, then ← again on the words)
await tap('ArrowLeft');await tap('ArrowLeft');await tap('ArrowDown');await tap('ArrowDown');await tap('Enter');await p.waitForTimeout(150);
let trs=await ev(()=>({scr:FF.screen,mode:FF.sel.mode}));ok('TUTORIAL opens training fighter select',trs.scr==='select'&&trs.mode==='training',trs);
await tap('Enter');await tap('Enter');await p.waitForTimeout(150);
let st=await ev(()=>({scr:FF.screen,tut:!!FF.state.opts.tutorial}));ok('title: third band is TUTORIAL; pick a fighter and it starts the practice',st.scr==='play'&&st.tut,st);
await ev(()=>{const S=FF.state;S.F[1].x=500;});
await p.waitForTimeout(300);await p.screenshot({path:'t-tut1.png'});
// 1 move
await p.keyboard.down('ArrowRight');await p.waitForTimeout(500);await p.keyboard.up('ArrowRight');await p.keyboard.down('ArrowLeft');await p.waitForTimeout(400);await p.keyboard.up('ArrowLeft');
ok('step 1 MOVE passes by running',await waitStep(1),{i:await step()});
// 2 jump twice
await tap('ArrowUp');await frames(14);await tap('ArrowUp');ok('step 2 JUMP passes with a double jump',await waitStep(2),{i:await step()});
for(let i=0;i<200&&!(await ev(()=>FF.state.F[0].ground));i++)await p.waitForTimeout(20);await frames(10);
// 3 attack chain
await ev(()=>{const S=FF.state;S.F[0].x=-300;S.F[0].y=0;S.F[0].plat=-1;S.F[0].vy=0;S.F[1].x=-230;S.F[1].y=0;S.F[0].face=1;S.F[1].face=-1;S.F[1].hp=100;});await frames(3);
let dbg=[];for(let i=0;i<3;i++){await tap('Space',30);dbg.push(await ev(()=>[FF.screen,FF.state.F[0].st,FF.state.F[0].mv,FF.state.F[1].shield,FF.state.F[1].st,FF.state.F[0].face,FF.state.F[0].kind,FF.state.F[1].y,FF.state.F[0].y]));await frames(7);}console.log(JSON.stringify(dbg));ok('step 3 ATTACK passes with Space x3',await waitStep(3),{i:await step(),d:await ev(()=>({h:FF.state.F[0].hits,ch:FF.state.F[0].chain,x0:FF.state.F[0].x,x1:FF.state.F[1].x,g:FF.state.F[0].ground,t:FF.tut}))});
// skip to frenzy: jump the step counter to the last one and use real keys
await ev(()=>{FF.tutSkip(13);});await frames(5);await tap('Tab');ok('last step FRENZY: Tab pops frenzy and the tutorial ends',await waitStep(14),{i:await step()});
await p.waitForTimeout(300);await p.screenshot({path:'t-tut-done.png'});
const lv=await ev(()=>FF.state.F.map(f=>f.lives));ok('nobody runs out of lives in practice',lv.every(l=>l===3),lv);
ok('no page errors',errs.length===0,errs);{await ev(()=>{FF.start({players:1,bots:1,level:'idle',p1:'ass',tutorial:1,training:1});});const tr=await ev(()=>{const S=FF.state,f=S.F[0];FF.run(200);f.x=0;f.y=4000;FF.run(5);return{lives:f.lives,clock:S.clock,kind:f.kind};});ok('training: falling off costs no life, clock stays',tr.lives===3&&tr.clock===300*60,tr);}
console.log(results.filter(r=>r.pass).length+'/'+results.length+' passed');await b.close();})();
