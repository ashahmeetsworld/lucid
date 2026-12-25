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
 async function frames(n){const t0=await tick();const w0=Date.now();while((await tick())<t0+n){if(Date.now()-w0>8000){console.log('frames timeout');break;}await p.waitForTimeout(8);}}
 async function setup(o,fn){await ev(([o,fn])=>{FF.start(o);FF.run(150);const S=FF.state;new Function('S',fn)(S);
   window.__m={mvs:[],minY1:0,maxVy1:-99,minY0:0,dodge:false,x0:FF.state.F[0].x};const loop=()=>{const S=FF.state;if(!S)return;const a=S.F[0],t=S.F[1];
     if(a.mv&&window.__m.mvs[window.__m.mvs.length-1]!==a.mv)window.__m.mvs.push(a.mv);window.__m.minY1=Math.min(window.__m.minY1,t.y);window.__m.maxVy1=Math.max(window.__m.maxVy1,t.vy);
     window.__m.minY0=Math.min(window.__m.minY0,a.y);if(['roll','spot','adodge'].includes(a.st))window.__m.dodge=a.st;requestAnimationFrame(loop)};loop();},[o,fn||'']);}
 async function tap(k,hold=40){await p.keyboard.down(k);await p.waitForTimeout(hold);await p.keyboard.up(k);await p.waitForTimeout(34);}
 async function chord(ks,hold=45){for(const k of ks)await p.keyboard.down(k);await p.waitForTimeout(hold);for(const k of ks.slice().reverse())await p.keyboard.up(k);await p.waitForTimeout(34);}
 const F=i=>ev(i=>{const f=FF.state.F[i];return{x:Math.round(f.x),y:Math.round(f.y),hp:+f.hp.toFixed(2),st:f.st,mv:f.mv,hits:f.hits,ground:f.ground}},i);
 const M=()=>ev(()=>window.__m);
 const solo={players:1,bots:1,level:'idle',seed:5,p1:'A'},near='S.F[1].x=S.F[0].x+70;S.F[0].face=1;S.F[1].face=-1';
 // two hands: arrows move and jump when you play solo
 await setup(solo,'S.F[1].x=600');await p.keyboard.down('ArrowRight');await frames(20);await p.keyboard.up('ArrowRight');let a=await F(0);
 await tap('ArrowUp');await frames(30);let m=await M();
 ok('solo: arrows move (→) and jump (↑)',a.x>-300&&m.minY0<-150,{x:a.x,peak:Math.round(m.minY0)});
 // forward + Space
 await setup(solo,'S.F[1].x=S.F[0].x+100;S.F[0].face=1');await p.keyboard.down('ArrowRight');await tap('Space');await p.keyboard.up('ArrowRight');await frames(30);let t=await F(1);m=await M();
 ok('→ + Space = lunge poke, 6 damage',m.mvs.includes('ftilt')&&Math.abs(t.hp-94)<0.01,{mvs:m.mvs,hp:t.hp});
 // down + Space
 await setup(solo,near);await p.keyboard.down('ArrowDown');await tap('Space');await p.keyboard.up('ArrowDown');await frames(30);t=await F(1);m=await M();
 ok('↓ + Space = low sweep, 5 damage, pops them up',m.mvs.includes('dtilt')&&Math.abs(t.hp-95)<0.01&&m.minY1<-10,{mvs:m.mvs,hp:t.hp,minY:Math.round(m.minY1)});
 // up + Space on the ground
 await setup(solo,near);await chord(['ArrowUp','Space']);await frames(30);t=await F(1);a=await F(0);m=await M();
 ok('↑ + Space together = anti-air on the ground, 6 damage',m.mvs[0]==='utilt'&&Math.abs(t.hp-94)<0.01,{mvs:m.mvs,hp:t.hp});
 // launcher
 await setup(solo,near);await chord(['ArrowUp','KeyE']);await frames(40);t=await F(1);m=await M();
 ok('↑ + E = launcher: 11 damage, straight up',m.mvs[0]==='usmash'&&Math.abs(t.hp-89)<0.01&&m.minY1<-120,{mvs:m.mvs,hp:t.hp,peak:Math.round(m.minY1)});
 // launch and chase
 await setup(solo,near);await chord(['ArrowUp','KeyE']);await frames(14);await p.keyboard.down('ArrowUp');await frames(3);await tap('Space');await frames(8);await p.keyboard.up('ArrowUp');await frames(40);a=await F(0);m=await M();
 ok('launch and chase: ↑+E, jump, Space in the air = 2 hits',a.hits>=2&&m.mvs.includes('usmash')&&(m.mvs.includes('uair')||m.mvs.includes('nair')),{hits:a.hits,mvs:m.mvs,p1peak:Math.round(m.minY0)});
 // spike
 await setup(solo,'S.F[0].x=0;S.F[1].x=0;S.F[0].y=-420;S.F[1].y=-300;S.F[0].ground=false;S.F[1].ground=false;S.F[0].vy=0;S.F[1].vy=0;S.F[0].plat=-1;S.F[1].plat=-1;S.F[0].jumps=1;');
 await p.keyboard.down('ArrowDown');await tap('Space');await p.keyboard.up('ArrowDown');await frames(30);m=await M();a=await F(0);
 ok('↓ + Space in the air = spike, slams them down',m.mvs.includes('dair')&&m.maxVy1>8&&a.hits===1,{mvs:m.mvs,maxVy:+m.maxVy1.toFixed(1),hits:a.hits});
 // cancel into special
 await setup(solo,near);await tap('Space',30);await frames(5);await tap('KeyQ',30);await frames(60);a=await F(0);t=await F(1);m=await M();
 ok('Space then Q: the hit flows into the special (4 + 10)',m.mvs.join()==='light,special'&&a.hits===2&&Math.abs(t.hp-86)<0.01,{mvs:m.mvs,hits:a.hits,hp:t.hp});
 // side special rush
 await setup(solo,'S.F[1].x=S.F[0].x+180;S.F[0].face=1');await p.keyboard.down('ArrowRight');await tap('KeyQ');await p.keyboard.up('ArrowRight');await frames(40);t=await F(1);m=await M();
 ok('→ + Q = rush, 8 damage',m.mvs[0]==='sspec'&&Math.abs(t.hp-92)<0.01,{mvs:m.mvs,hp:t.hp});
 // up special recovery from off stage
 await setup(solo,'S.F[1].x=600;S.F[0].x=-900;S.F[0].y=100;S.F[0].vy=4;S.F[0].ground=false;S.F[0].jumps=2;S.F[0].plat=-1;');
 await p.keyboard.down('ArrowRight');await p.keyboard.down('ArrowUp');await p.waitForTimeout(30);await tap('KeyQ');await frames(25);await p.keyboard.up('ArrowUp');m=await M();
 await frames(40);await p.keyboard.up('ArrowRight');a=await F(0);
 ok('↑ + Q = rising strike: recovers from below the stage (0.2.15: or mantles onto the lip)',m.mvs[0]==='uspec'&&(m.minY0<-60||(a.y<=0&&Math.abs(a.x)<=800)),{mvs:m.mvs,rise:Math.round(m.minY0),x:Math.round(a.x),y:Math.round(a.y)});
 // A down special wave
 await setup(solo,'S.F[1].x=S.F[0].x+300;S.F[0].face=1');await p.keyboard.down('ArrowDown');await tap('KeyQ');await p.keyboard.up('ArrowDown');await frames(70);t=await F(1);m=await M();
 ok('↓ + Q (grey A) = ground wave, 6 damage',m.mvs[0]==='dspecA'&&Math.abs(t.hp-94)<0.01,{mvs:m.mvs,hp:t.hp});
 // grab beats block (2 players on one keyboard)
 const two={players:2,bots:0,seed:3,p1:'A',p2:'B'};
 await setup(two,near);await padDown(5);await frames(4);await p.keyboard.down('ShiftLeft');await tap('Space');await frames(30);await p.keyboard.up('ShiftLeft');await padUp(5);t=await F(1);m=await M();
 ok('Shift + Space = grab: goes through their block, 8 damage',m.mvs[0]==='grab'&&Math.abs(t.hp-92)<0.01,{mvs:m.mvs,hp:t.hp});
 await setup(two,near);await p.keyboard.down('ArrowUp');await p.keyboard.down('ShiftLeft');await tap('Space');await frames(30);await p.keyboard.up('ShiftLeft');await p.keyboard.up('ArrowUp');m=await M();
 ok('hold up while grabbing = up throw',m.mvs[0]==='grab'&&m.minY1<-100,{peak:Math.round(m.minY1)});
 // dodges
 await setup(solo,'S.F[1].x=600');await p.keyboard.down('ShiftLeft');await frames(3);await tap('ArrowLeft');await frames(25);await p.keyboard.up('ShiftLeft');a=await F(0);m=await M();
 ok('Shift + ← = roll away',m.dodge==='roll'&&m.x0-a.x>80,{moved:Math.round(m.x0-a.x)});
 await setup(solo,'S.F[1].x=600');await p.keyboard.down('ShiftLeft');await frames(3);await tap('ArrowDown');await frames(5);m=await M();await frames(20);await p.keyboard.up('ShiftLeft');
 ok('Shift + ↓ = dodge in place',m.dodge==='spot',{st:m.dodge});
 await setup(solo,'S.F[1].x=600');await tap('ArrowUp');await frames(12);await tap('ShiftLeft');await frames(5);m=await M();
 ok('Shift in the air = air dodge',m.dodge==='adodge',{st:m.dodge});
 // dodge really dodges: a heavy passes through a roll
 await setup(two,'S.F[1].x=S.F[0].x+60;S.F[0].face=1;S.F[1].face=-1');await padTap(3);await frames(4);await p.keyboard.down('ShiftLeft');await tap('ArrowLeft');await frames(30);await p.keyboard.up('ShiftLeft');a=await F(0);
 ok('a rolling fighter can\'t be hit',a.hp===100,{p1Hp:a.hp});
 // counter (grey B)
 await setup({players:2,bots:0,seed:3,p1:'B',p2:'A'},near);await p.keyboard.down('ArrowDown');await tap('KeyQ');await p.keyboard.up('ArrowDown');await frames(3);await padTap(2);await frames(40);a=await F(0);t=await F(1);
 ok('↓ + Q (grey B) = counter: they hit you, you hit back for 10',a.hp===100&&Math.abs(t.hp-90)<0.01,{p1Hp:a.hp,p2Hp:t.hp});
 // one keyboard = one player; player 2 is a controller
 await setup({players:2,bots:0,seed:3,p1:'A',p2:'B'},'S.F[1].x=S.F[0].x+400');let b0=await F(1);await p.keyboard.down('ArrowRight');await frames(20);await p.keyboard.up('ArrowRight');a=await F(0);let b1=await F(1);
 ok('2 players: arrows move player 1 only',a.x>-300&&b1.x===b0.x,{p1x:a.x,p2before:b0.x,p2after:b1.x});
 await padDown(15);await frames(20);await padUp(15);b1=await F(1);ok('player 2 moves with the controller',b1.x>b0.x+40,{p2x:b1.x});
 await ev(()=>{FF.state.over=true;});await p.waitForTimeout(1200);await tap('Escape');await p.waitForTimeout(150);
 let sl=await ev(()=>({scr:FF.screen,p2:FF.sel.p2on}));if(sl.p2)await padTap(1);await p.waitForTimeout(100);sl=await ev(()=>({scr:FF.screen,p2:FF.sel.p2on}));
 await tap('Comma');await tap('Enter');await p.waitForTimeout(60);let sl2=await ev(()=>({scr:FF.screen,p2:FF.sel.p2on}));
 await padTap(9);await p.waitForTimeout(80);let sl3=await ev(()=>({scr:FF.screen,p2:FF.sel.p2on}));
 ok('fighter select: keys can\'t add a player 2, Start on a controller does',sl.scr==='select'&&!sl.p2&&!sl2.p2&&sl3.p2,{sl,sl2,sl3});
 // checker fixes: no jump-cancel off a blocked launcher; dodges need a breather; up special once per air trip
 const cf=await ev(()=>{const B=FF.B,o={};
   FF.start({players:2,bots:0,seed:3,p1:'A',p2:'B'});FF.run(150);let S=FF.state;S.F[1].x=S.F[0].x+70;S.F[0].face=1;S.F[1].face=-1;
   FF.run(4,[0,B.BLOCK]);FF.run(1,[B.JUMP|B.HEAVY,B.BLOCK]);FF.run(2,[B.JUMP,B.BLOCK]);FF.run(10,[0,B.BLOCK]);FF.run(1,[B.JUMP,B.BLOCK]);FF.run(3,[0,B.BLOCK]);o.blockedCancel=FF.state.F[0].ground;
   FF.start({players:1,bots:1,level:'idle',seed:5,p1:'A'});FF.run(150);S=FF.state;S.F[1].x=600;
   let n=0;for(let i=0;i<40;i++){FF.run(1,[B.BLOCK|((i%2)?B.L:0)]);if(FF.state.F[0].st==='roll'&&FF.state.F[0].dF===1)n++;}o.rolls=n;
   FF.start({players:1,bots:1,level:'idle',seed:5,p1:'A'});FF.run(150);S=FF.state;S.F[1].x=600;
   FF.run(1,[B.JUMP|B.SPECIAL]);FF.run(30,[B.JUMP]);FF.run(1,[0]);FF.run(1,[B.JUMP|B.SPECIAL]);o.second=FF.state.F[0].mv;return o;});
 ok('blocked launcher can\'t be jump-cancelled',cf.blockedCancel===true,cf);
 ok('dodges have a short breather (max 2 rolls in 40 frames)',cf.rolls<=2&&cf.rolls>=1,cf);
 ok('up special works once per trip in the air',cf.second!=='uspec',cf);
 // determinism: a real match with 3 hard bots using the new moves, plus scripted human inputs, replays to the same state
 const rc=await ev(()=>{const B=FF.B;FF.start({players:1,bots:3,level:'hard',seed:21,p1:'A'});
   const seq=[B.JUMP|B.HEAVY,B.JUMP,0,B.R|B.LIGHT,0,B.BLOCK,B.BLOCK|B.L,B.BLOCK,B.DOWN|B.LIGHT,0,B.BLOCK|B.LIGHT,B.BLOCK,B.JUMP,B.BLOCK,B.JUMP|B.SPECIAL,B.DOWN|B.SPECIAL,B.R|B.SPECIAL,B.LIGHT,B.SPECIAL];
   for(let i=0;i<1800;i++)FF.run(1,[seq[(i>>3)%seq.length]]);return FF.replayCheck();});
 ok('replay matches after 30 s of the new moves vs 3 hard bots',rc.same,rc);
 ok('no page errors',errs.length===0,errs);
 console.log(results.filter(r=>r.pass).length+'/'+results.length+' passed');await b.close();
})();
