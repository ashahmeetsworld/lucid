const {chromium}=require('playwright');
const results=[];const ok=(name,pass,info)=>{results.push({name,pass,info});console.log((pass?'PASS ':'FAIL ')+name+'  '+JSON.stringify(info))};
(async()=>{
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await p.goto((process.env.FF_URL||'file://'+require('path').resolve(__dirname,'../index.html'))+'');await p.waitForTimeout(400);await p.evaluate(()=>{FF.rules.legacy=1;FF.rules.walls=0;}); /* 0.2.13: these check move data under the old rules; tests/rules.js checks his 18 Dec rules */
 const ev=(f,a)=>p.evaluate(f,a);
 await p.evaluate(()=>{window.__pads=[{id:'test pad',index:0,connected:true,mapping:'standard',axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))}];navigator.getGamepads=()=>window.__pads;});
 const padDown=i=>ev(i=>{window.__pads[0].buttons[i].pressed=true;},i),padUp=i=>ev(i=>{window.__pads[0].buttons[i].pressed=false;},i);
 async function padTap(i){await padDown(i);await p.waitForTimeout(40);await padUp(i);await p.waitForTimeout(34);}
 const tick=()=>ev(()=>FF.state?FF.state.tick:0);
 async function frames(n){const t0=await tick();const w0=Date.now();while((await tick())<t0+n){if(Date.now()-w0>8000){console.log('frames timeout',await ev(()=>FF.screen));break;}await p.waitForTimeout(8);}}
 async function setup(o,fn){await ev(([o,fn])=>{FF.start(o);FF.run(150);const S=FF.state;new Function('S',fn)(S);},[o,fn||'']);}
 async function tap(k,hold=40){await p.keyboard.down(k);await p.waitForTimeout(hold);await p.keyboard.up(k);await p.waitForTimeout(34);}
 const F=i=>ev(i=>{const f=FF.state.F[i];return{x:f.x,y:f.y,hp:f.hp,st:f.st,lives:f.lives,fz:f.fz,frenzy:f.frenzy,hits:f.hits,ground:f.ground,plat:f.plat,broken:f.broken,respawn:f.respawn,shield:f.shield}},i);
 const rec=()=>ev(()=>{window.__r={minY:0,maxX:-1e9,minX:1e9};const loop=()=>{const f=FF.state.F[0];window.__r.minY=Math.min(window.__r.minY,f.y);window.__r.maxX=Math.max(window.__r.maxX,f.x);window.__r.minX=Math.min(window.__r.minX,f.x);requestAnimationFrame(loop)};loop();});
 const base={players:1,bots:1,level:'idle',seed:11,p1:'A'};
 // 1 title > brawl > fighter select > fight, by keys
 let st=await ev(()=>FF.screen);
 await tap('Enter');st=await ev(()=>({scr:FF.screen}));console.log('after Enter',st);
 await tap('Space');let pk=await ev(()=>FF.screen);
 for(let i=0;i<6;i++)await tap('KeyA');await tap('Enter');for(let i=0;i<6;i++)await tap('KeyD');st=await ev(()=>({b:FF.settings.bots,scr:FF.screen}));console.log('menu',st);
 await tap('Enter');await p.waitForTimeout(80);await tap('Enter');await frames(5);
 st=await ev(()=>({scr:FF.screen,n:FF.state.F.length,k:FF.state.F[0].kind}));
 ok('title > Brawl > pick fighter (Space) > bots 2 > ARENA > FIGHT (Enter)',st.scr==='play'&&st.n===3,st);
 // 2 walk
 await setup(base,'S.F[1].x=600');await rec();let f0=await F(0);
 await p.keyboard.down('KeyD');await frames(30);await p.keyboard.up('KeyD');await frames(10);let f1=await F(0);
 ok('walk right (D) ~7 px a frame',f1.x-f0.x>150&&f1.x-f0.x<330,{moved:Math.round(f1.x-f0.x)});
 // 3 jump
 await setup(base,'S.F[1].x=600');await rec();await tap('KeyW');await frames(50);let r=await ev(()=>window.__r);
 ok('jump (W) peaks near 220 px',r.minY<-200&&r.minY>-240,{peak:Math.round(r.minY)});
 // 4 double jump
 await setup(base,'S.F[1].x=600');await rec();await tap('KeyW');await frames(14);await tap('KeyW');await frames(60);r=await ev(()=>window.__r);
 ok('double jump goes higher (second 160)',r.minY<-300,{peak:Math.round(r.minY)});
 // 5 drop through
 await setup(base,'S.F[1].x=600;const f=S.F[0];f.x=-390;f.y=-190;f.ground=true;f.plat=0;');await frames(5);
 let a=await F(0);await tap('KeyS');await frames(40);let c=await F(0);
 ok('drop through a floating platform (S)',a.plat===0&&c.y===0&&c.plat===-1,{before:a.plat,afterY:c.y});
 // 6 light chain x3
 await setup(base,'S.F[1].x=S.F[0].x+70;S.F[0].face=1;S.F[1].face=-1');
 for(let i=0;i<3;i++){await tap('Space',30);await frames(7);} await frames(30);
 let t=await F(1);a=await F(0);
 ok('light x3 chain (Space x3) = 3 hits, 12 damage',a.hits===3&&Math.abs(t.hp-88)<0.01,{hits:a.hits,botHp:t.hp});
 // 7 heavy
 await setup(base,'S.F[1].x=S.F[0].x+80;S.F[0].face=1');await tap('KeyE');await frames(50);t=await F(1);
 ok('heavy (E) = 12 damage',Math.abs(t.hp-88)<0.01,{botHp:t.hp});
 // 7b combo Q Q E
 await setup(base,'S.F[1].x=S.F[0].x+70;S.F[0].face=1;S.F[1].face=-1');
 await tap('Space',30);await frames(7);await tap('Space',30);await frames(7);await tap('KeyE',30);await frames(50);t=await F(1);a=await F(0);
 ok('combo Space Space E: light, light, heavy = 3 hits, 20 damage',a.hits===3&&Math.abs(t.hp-80)<0.01,{hits:a.hits,botHp:t.hp});
 // 8 special ranged
 await setup(base,'S.F[1].x=S.F[0].x+450;S.F[0].face=1');await tap('KeyQ');await frames(70);t=await F(1);
 ok('special (Q) shot crosses the stage = 10 damage',Math.abs(t.hp-90)<0.01,{botHp:t.hp});
 // 9 block (2 players: P1 holds J, P2 attacks with comma)
 await setup({players:2,bots:0,seed:3,p1:'A',p2:'B'},'S.F[1].x=S.F[0].x+70;S.F[0].face=1;S.F[1].face=-1');
 await p.keyboard.down('ShiftLeft');await frames(4);await padTap(2);await frames(25);a=await F(0);await p.keyboard.up('ShiftLeft');
 ok('block (hold Shift) cuts a light hit by 80%',Math.abs(a.hp-99.2)<0.01,{p1Hp:a.hp});
 // 10 block crack after 2 s
 await setup({players:2,bots:0,seed:3},'');await p.keyboard.down('ShiftLeft');await frames(125);a=await F(0);await p.keyboard.up('ShiftLeft');
 ok('holding block 2 s cracks it (40 f stun)',a.st==='crack',{st:a.st});
 // 11 dash = double-tap D
 await setup(base,'S.F[1].x=700;S.F[0].face=1');await frames(3);a=await F(0);
 await ev(()=>{window.__d=0;const l=()=>{if(FF.state.F[0].st==='dash')window.__d++;requestAnimationFrame(l)};l();});
 await tap('KeyD',30);await tap('KeyD',30);await frames(16);c=await F(0);let dashed=await ev(()=>window.__d);
 ok('dash (double-tap D) ~160 px',dashed>=5&&c.x-a.x>150,{dashFrames:dashed,moved:Math.round(c.x-a.x)});
 await setup(base,'S.F[1].x=700;S.F[0].face=1');await frames(3);await ev(()=>{window.__d=0});await tap('KeyD',30);await frames(30);await tap('KeyD',30);await frames(16);dashed=await ev(()=>window.__d);
 ok('two slow taps of D = walk, not dash',dashed===0,{dashFrames:dashed});
 // 12 dash i-frames: P2 heavy timed onto P1 dashing through
 await setup({players:2,bots:0,seed:3,p1:'A',p2:'B'},'S.F[1].x=S.F[0].x+60;S.F[1].face=-1;S.F[0].face=1');
 a=await ev(()=>{const S=FF.state;const f=S.F[0];f.st='dash';f.dashF=0;f.dashDir=1;f.dashCD=40;S.F[1].st='atk';S.F[1].mv='light';S.F[1].mf=3;S.F[1].hitIds=0;FF.run(2);return{hp:f.hp,hitsP2:S.F[1].hits}});
 ok('dash: cannot be hit in its first 4 frames',a.hp===100&&a.hitsP2===0,a);
 // 13 frenzy pop with Q+E
 await setup(base,'S.F[1].x=S.F[0].x+70;S.F[0].face=1;S.F[0].frenzy=100');
 await tap('Tab');await frames(14);a=await F(0);
 ok('frenzy pops with Tab when full',a.fz>400,{fz:a.fz});
 await tap('Space');await frames(25);t=await ev(()=>FF.state.F[0].dmg);
 ok('frenzy hits 25% harder (light 4 -> 5)',Math.abs(t-5)<0.01,{dmgDealt:t});
 // 14 finisher
 await setup(base,'S.F[1].x=S.F[0].x+200;S.F[0].face=1;S.F[0].fz=400;S.F[0].frenzy=80;S.F[1].hp=0;S.F[1].broken=true;S.F[1].st="stun";S.F[1].stun=200');
 await tap('KeyQ');let post=false,tk0=await tick();for(let i=0;i<60&&!post;i++){post=await ev(()=>!!FF.fx.cutin);await p.waitForTimeout(8);}await p.waitForTimeout(150);let flowing=(await tick())-tk0>10;post=post&&flowing;
 await p.screenshot({path:'k-finisher.png'});
 await frames(60);t=await F(1);
 ok('finisher: corner poster cut-in while the fight keeps running, takes a life',post&&t.lives===2,{cutinAndNoPause:post,botLives:t.lives});
 // 15 break the bar (x-ray frame), then a second hit on the broken fighter launches it off
 await setup(base,'S.F[0].x=300;S.F[1].x=370;S.F[0].face=1;S.F[1].hp=8');
 await tap('KeyE');let xr=false;for(let i=0;i<20&&!xr;i++){xr=await ev(()=>FF.fx&&FF.fx.xray>0);await p.waitForTimeout(8);}
 await p.screenshot({path:'k-xray.png'});await frames(40);t=await F(1);
 ok('bar break: x-ray bones on the broken fighter, no pause, still on stage',xr&&t.broken&&t.lives===3,{xray:xr,broken:t.broken,x:Math.round(t.x)});
 await ev(()=>{const S=FF.state;S.F[0].x=S.F[1].x-70;S.F[0].face=1;});await tap('KeyE');await frames(110);t=await F(1);
 ok('hit a broken fighter = x2.5 launch off the stage, lose a life',t.lives===2,{botLives:t.lives,respawn:t.respawn});
 for(let i=0;i<60;i++){t=await F(1);if(t.respawn===0)break;await frames(3);}
 ok('back in 2 s with full bar and a shield',t.respawn===0&&t.hp===100&&t.shield>0,{hp:t.hp,shield:t.shield});
 // 15b double KO on the same frame = draw
 await setup(base,'S.F[0].lives=1;S.F[1].lives=1;S.F[0].x=-1200;S.F[1].x=1200;S.F[0].y=-50;S.F[1].y=-50');await frames(5);
 let dk=await ev(()=>({w:FF.state.winner,e:FF.state.ending>0||FF.state.over}));
 ok('double KO on one frame = no one stands (not slot order)',dk.e&&dk.w===-1,dk);
 // 16 pause
 await setup(base,'');await tap('Escape');await frames(1).catch(()=>{});let sc=await ev(()=>FF.screen);let tk=await tick();await p.waitForTimeout(200);let tk2=await tick();
 await tap('Escape');await p.waitForTimeout(100);let sc2=await ev(()=>FF.screen);
 ok('Esc pauses (game stops) and Esc resumes',sc==='pause'&&tk===tk2&&sc2==='play',{sc,frozen:tk===tk2,sc2});
 // 17 timer end -> results -> rematch
 await setup({players:1,bots:1,level:'idle',seed:5},'S.clock=30;S.F[1].lives=2');await frames(140);
 sc=await ev(()=>({scr:FF.screen,w:FF.state.winner}));await p.screenshot({path:'k-results.png'});
 await p.waitForTimeout(900);await tap('Enter');await frames(3);sc2=await ev(()=>({scr:FF.screen,clock:FF.state.clock}));
 ok('3:00 bell: most lives wins, results, Enter = rematch',sc.scr==='results'&&sc.w===0&&sc2.scr==='play'&&sc2.clock>10000,{sc,sc2});
 // 18 tie -> sudden death
 await setup({players:1,bots:1,level:'idle',seed:5},'S.clock=5');await frames(20);sc=await ev(()=>({sd:FF.state.sd,hp:FF.state.F.map(f=>f.hp)}));
 ok('tie at the bell = sudden death, all broken',sc.sd&&sc.hp.every(h=>h===0),sc);
 // 19 charge-up
 await setup(base,'S.elapsed=1799;S.F[1].x=700');await frames(3);a=await ev(()=>!!FF.state.charge);
 await ev(()=>{const f=FF.state.F[0];f.x=-60});await p.keyboard.down('KeyD');await frames(20);await p.keyboard.up('KeyD');c=await F(0);
 ok('charge-up at 0:30, mid-stage, +35 frenzy',a&&Math.round(c.frenzy)===35,{spawned:a,frenzy:c.frenzy});
 // 20 saves
 const sv=await ev(()=>({s:localStorage.getItem('ff.settings'),t:localStorage.getItem('ff.stats'),keys:Object.keys(localStorage)}));
 ok('saves only under ff.',sv.keys.every(k=>k.startsWith('ff.'))&&!!sv.t,sv);
 // 21 determinism: real-key session replays to the same hash
 await setup({players:1,bots:3,level:'hard',seed:99},'');
 for(const k of ['KeyD','KeyQ','Space','KeyE','KeyA','Tab','ShiftLeft','KeyD','KeyD','KeyQ']){await tap(k,60);await frames(6);}
 await frames(200);const rc=await ev(()=>FF.replayCheck());
 ok('replay from seed + input log gives the same state',rc.same,rc);
 // 22 fps with 4 fighters
 // v0.2.64: three fights, not one. One seed's first 2.6 s measured what happened in it (a burst of big hits = invert copies) more than the cost of a frame; the bar stays 55
 const fl=[];for(const sd of [4,5,6]){await setup({players:1,bots:3,level:'hard',seed:sd},'');await p.waitForTimeout(2600);fl.push(await ev(()=>FF.fps));}const fps=Math.round(fl.reduce((a,b)=>a+b,0)/fl.length);
 ok('frame rate with 4 fighters (headless, mean of 3 fights)',fps>=55&&Math.min(...fl)>=40,{fps,each:fl});
 console.log('page errors',errs);
 console.log(results.filter(r=>r.pass).length+'/'+results.length+' passed');
 await b.close();
})();
