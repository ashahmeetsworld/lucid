// Fatal Frenzy: the village child. Someone who has never seen a game and can't read it, handed the keys (or a controller) at the title.
// They poke, watch what changes, and repeat whatever answered. node feel-child.js run <keys|pad> <easy|normal> [seeds]  |  words
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');const OUT=process.env.OUT||'.';
const [mode='run',dev='keys',level='normal',N='24']=process.argv.slice(2);
const CLOCK=()=>{let t=1000,f=null;performance.now=()=>t;window.requestAnimationFrame=g=>{f=g;return 1;};window.__go=n=>{for(let i=0;i<n;i++){t+=1000/60;const g=f;f=null;g(t);}};window.__draw=()=>{const g=f;f=null;g(t);};
  window.__pad={index:0,connected:true,mapping:'standard',axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))};};
const CHILD=([dev,seed,cap])=>{
  let r=seed*7919+13;const rnd=()=>{r=(r*1103515245+12345)&0x7fffffff;return r/0x7fffffff;};
  // what a hand finds: big or central keys first. Everything is a guess at a first-timer
  const W=dev==='pad'?{b0:3,b1:2,b2:2,b3:2,left:3,right:3,up:2,down:2,b4:1,b5:1,b6:1,b7:1,b8:.5,b9:.5}
   :Object.fromEntries([...'QWERTYUIOPASDFGHJKLZXCVBNM'].map(c=>['Key'+c,1]).concat([...'1234567890'].map(c=>['Digit'+c,.6]),
     ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].map(c=>[c,2]),[['Space',5],['Enter',3],['Tab',1],['ShiftLeft',1],['ShiftRight',1],['ControlLeft',1],['Escape',.8],['Backspace',1],['Comma',.6],['Period',.6],['Slash',.6]]));
  const DP={up:12,down:13,left:14,right:15};
  const set=(k,on)=>{if(dev==='pad'){const b=__pad.buttons[k in DP?DP[k]:+k.slice(1)];b.pressed=on;b.value=+on;}else window.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code:k,bubbles:true}));};
  if(dev==='pad')navigator.getGamepads=()=>[__pad];
  const know={},L={dev,seed,route:[],firstMove:null,firstHit:null,fightAt:null,fzReady:null,fzPop:null,press:0,dead:0,poke:0,pokeDead:0,matches:[],inMenu:0,inTut:0,paused:0,hits:0,offs:0};
  let sec=0,last='',M=null;const o0=FF.fx.events;
  FF.fx.events=function(E){for(const e of E){if(e.t==='hit'&&e.s===0){L.hits++;if(L.firstHit==null)L.firstHit=+sec.toFixed(1);}if(e.t==='pop'&&e.s===0&&L.fzPop==null)L.fzPop=+sec.toFixed(1);}return o0.call(FF.fx,E);};
  const go=n=>{__go(n);sec+=n/60;const s=FF.screen+(FF.screen==='play'&&FF.tut?'(tutorial)':'');if(s!==last){L.route.push([+sec.toFixed(1),s]);if(s==='play'){if(L.fightAt==null)L.fightAt=+sec.toFixed(1);M={t:sec};}
      if(s==='results'&&M){const S=FF.state;L.matches.push({len:+(S.tick/60).toFixed(0),won:S.winner===0,lives:S.F.map(f=>f.lives),falls:S.F[0].falls});}last=s;}
    const q=n/60;if(s==='play'){const f=FF.state.F[0];if(f.frenzy>=100&&L.fzReady==null)L.fzReady=+sec.toFixed(1);}else if(s.includes('tut'))L.inTut+=q;else if(s==='pause')L.paused+=q;else L.inMenu+=q;};
  const look=()=>{const S=FF.state,m=FF.menu();return FF.screen==='play'&&S?null:FF.screen+JSON.stringify(m);};
  go(90);
  while(sec<cap){let k=null,S=FF.state,play=FF.screen==='play'&&S,f=play&&S.F[0],hold=6+rnd()*20|0;
    const g=play&&S.F.slice(1).filter(x=>!x.out&&!x.respawn)[0],able=play&&!f.respawn&&!f.out&&f.st!=='stun'&&f.st!=='crack'&&!(f.hs>0);
    const of=w=>Object.keys(know).filter(c=>know[c][w]>=2);let poke=true;
    if(able&&g&&rnd()<.6){const dx=g.x-f.x,c=Math.abs(dx)>90?of(dx>0?'right':'left'):of('atk');if(c.length){k=c[rnd()*c.length|0];poke=false;if(Math.abs(dx)>90)hold=Math.min(60,Math.abs(dx)/7|0);}}
    if(!k){let t=0;for(const c in W)t+=W[c];t*=rnd();for(const c in W){t-=W[c];if(t<=0){k=c;break;}}}
    const a=look(),q=able?{x:f.x,g:f.ground,st:f.st,mv:f.mv,bl:f.blocking,v:f.vx,fz:f.fz,j:f.jumps}:null;
    set(k,true);let did=null;
    for(let i=0;i<hold;i++){go(1);if(q&&FF.screen==='play'&&!did){const h=FF.state.F[0];if(h.st==='stun')break;if(h.st==='atk'&&h.mv!==q.mv)did='atk';else if(h.fz>0&&!(q.fz>0))did='frenzy';else if(h.blocking&&!q.bl)did='block';else if(q.g&&!h.ground&&h.vy<0||h.jumps>q.j)did='jump';else if(h.st==='idle'&&h.vx>3&&q.v<=3)did='right';else if(h.st==='idle'&&h.vx<-3&&q.v>=-3)did='left';}}
    set(k,false);go(1);
    if(q||a){L.press++;const b=look(),ok=q?!!did||(FF.screen!=='play'):a!==b;if(poke)L.poke++;if(!ok){L.dead++;if(poke)L.pokeDead++;W[k]=Math.max(.15,W[k]*.6);}else{if(did){know[k]=know[k]||{};know[k][did]=(know[k][did]||0)+1;if(L.firstMove==null)L.firstMove=+sec.toFixed(1);}W[k]=Math.min(6,W[k]*1.35);}}
    go(10+rnd()*28|0);}
  L.know=Object.fromEntries(Object.entries(know).filter(([c,v])=>Math.max(...Object.values(v))>=2).map(([c,v])=>[c,Object.entries(v).sort((a,b)=>b[1]-a[1])[0][0]]));
  for(const c of['inMenu','inTut','paused'])L[c]=+L[c].toFixed(0);return L;};
(async()=>{const b=await chromium.launch();
if(mode==='run'){const out=[],errs=[];for(let s=1;s<=+N;s++){const p=await b.newPage({viewport:{width:320,height:180}});p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(CLOCK);await p.addInitScript(()=>{/* nobody looks at these runs: skip the painting, the fight is the same */for(const k of['drawImage','fill','stroke','fillRect','strokeText','fillText','clearRect'])CanvasRenderingContext2D.prototype[k]=function(){};});await p.addInitScript(l=>localStorage.setItem('ff.settings',JSON.stringify({level:l})),level);
  await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(250);out.push(await p.evaluate(CHILD,[dev,s,240]));await p.close();}
  fs.writeFileSync(`${OUT}/child-${dev}-${level}.json`,JSON.stringify(out));console.log(dev,level,out.length,'errors',errs.length,errs[0]||'');}
else{ // every screen with all its words taken off, beside the normal one
  for(const words of[1,0]){const p=await b.newPage({viewport:{width:1280,height:720}});await p.addInitScript(CLOCK);if(!words)await p.addInitScript(()=>{CanvasRenderingContext2D.prototype.fillText=CanvasRenderingContext2D.prototype.strokeText=function(){};});
   await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(500);await p.addScriptTag({path:path.join(__dirname,'feel-lib.js')});
   const shot=n=>p.screenshot({path:`${OUT}/${n}-${words?'words':'blank'}.jpg`,type:'jpeg',quality:85}),go=n=>p.evaluate(n=>__go(n),n),key=async k=>{await p.keyboard.down(k);await go(4);await p.keyboard.up(k);await go(4);};
   await go(60);await shot('1-title');await key('Space');await go(60);await shot('2-select');await key('Space');await go(20);await key('Space');await go(60);await shot('2-arena');await key('Space');await go(20);await shot('3-start');
   const at=async(cast,seed,ev,after,n)=>{await p.evaluate(([c,s,ev,after])=>{let hit=null;const st=FF.fx.events;try{FEEL.match(c,'normal',s,(S,n,big)=>{__draw();if(hit==null){if(ev==='ready'?S.F[0].frenzy>=100&&!S.F[0].fz:ev==='out'?S.F.some(f=>f.out):ev==='off'?S.F[0].respawn>0:big.some(x=>x[1]===ev))hit=n;}if(hit!=null&&n>=hit+after)throw'stop';});}catch(e){if(e!=='stop')throw e;}FF.fx.events=st;__draw();},[cast,seed,ev,after]);await shot(n);};
   {const two=[{k:'ass',p:'comp'},{k:'rush',p:'mash'}],four=[...two,{k:'grap',p:'new'},{k:'boun',p:'edge'}];
    await at(two,3,'ready',10,'4-ready');await at(two,3,'break',25,'5-broken');await at(two,3,'finisher',40,'6-finisher');await at(four,17,'out',60,'7-fourway-one-out');await at(two,3,'off',30,'8-back-in');}
   await p.close();}}
await b.close();})();
