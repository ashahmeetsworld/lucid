// Fatal Frenzy feel test: the newcomer, real keys in real time, from the title. node feel-newcomer.js skip|tut
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');const mode=process.argv[2]||'skip',OUT=process.env.OUT||'.';
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720}});const log=[],t0=Date.now(),errs=[];p.on('pageerror',e=>errs.push(e.message));
const say=(m,o)=>{log.push([+((Date.now()-t0)/1000).toFixed(1),m,o]);};
const ev=(f,a)=>p.evaluate(f,a),wait=ms=>p.waitForTimeout(ms);let sn=0;const shot=n=>p.screenshot({path:`${OUT}/new-${mode}-${String(++sn).padStart(2,'0')}-${n}.jpg`,type:'jpeg',quality:80});
const tap=async(k,h=90)=>{await p.keyboard.down(k);await wait(h);await p.keyboard.up(k);await wait(60);};
await p.goto('file://'+path.resolve(__dirname,'../index.html'));await wait(1200);await p.addScriptTag({path:path.join(__dirname,'feel-lib.js')});await shot('title');say('title');
const play=async(tag,maxS)=>{let down=new Set(),t=Date.now(),mem=null,last='';const K={1:'ArrowLeft',2:'ArrowRight',4:'ArrowUp',8:'ArrowDown',16:'Space'};let next=4000,ko=0;
  await ev(()=>{window.__m=FEEL.mk(3);window.__e=[];const o=FF.fx.events;if(!FF.fx.__w){FF.fx.__w=1;FF.fx.events=function(E){for(const e of E)if('hit pop finisher ko recover'.includes(e.t)||e.t==='break')__e.push([+(FF.state.tick/60).toFixed(1),e.t,e.s,e.v,e.mv,e.launch?1:0]);return o.call(FF.fx,E);};}});
  while(Date.now()-t<maxS*1000){const st=await ev(()=>{const S=FF.state;if(FF.screen!=='play')return{end:FF.screen};const f=S.F[0];return{bits:FEEL.policy('new',S,f,__m),hp:f.hp|0,l:f.lives,fz:f.frenzy|0,br:f.broken,tick:S.tick};});
    if(st.end){for(const k of down)await p.keyboard.up(k);await ev(()=>0);say(tag+' ended',await ev(()=>({tick:FF.state.tick/60|0,w:FF.state.winner,F:FF.state.F.map(f=>[f.kind,f.lives,f.kos,f.hits,Math.round(f.dmg),f.falls,f.pops])})));await wait(900);await shot(tag+'-results');break;}
    for(const c in K){const on=!!(st.bits&c),h=down.has(K[c]);if(on&&!h){await p.keyboard.down(K[c]);down.add(K[c]);}else if(!on&&h){await p.keyboard.up(K[c]);down.delete(K[c]);}}
    if(st.fz>=100&&last!=='fz'){say(tag+' frenzy ready, newcomer does nothing with it',st.tick/60|0);await shot(tag+'-frenzyready');last='fz';}
    if(Date.now()-t>next){await shot(tag);next+=9000;}
    await wait(16);}
  for(const k of down)await p.keyboard.up(k);say(tag+' events',await ev(()=>__e));};
if(mode==='skip'){await wait(1500);await tap('Space');await wait(700);say('select',await ev(()=>FF.screen));await shot('select');await wait(1500);await tap('Space');await wait(500);await shot('picked');await tap('Space');await wait(500);await shot('arena');await tap('Space');await wait(300);say('fight',await ev(()=>({s:FF.screen,o:FF.state&&FF.state.opts})));await shot('fight');
  await play('m1',190);if(await ev(()=>FF.screen)==='results'){await tap('Space');await wait(200);say('one Space on results gives',await ev(()=>FF.screen));}}
else{await tap('ArrowDown');await tap('ArrowDown');await tap('Space');await wait(400);await tap('Space');await wait(300);await tap('Space');await wait(500);say('tut',await ev(()=>FF.tut&&FF.tut.i));
  // reads each card for 2 s, then does exactly what the card says at a beginner's pace
  const combos=[['ArrowRight*600','ArrowLeft*600'],['ArrowUp','ArrowUp'],['Space','Space','Space'],['ControlLeft'],['ArrowDown+Space'],['ArrowUp+ControlLeft'],['ArrowUp+ControlLeft','ArrowUp','Space'],['KeyQ'],['Space','KeyQ'],['ShiftLeft*1000'],['ShiftLeft+Space'],['ShiftLeft+ArrowRight'],['Tab']];
  for(let i=0;i<13;i++){const s=Date.now();let tries=0;await wait(1500);await shot('tut'+(i+1));
    while((await ev(()=>FF.tut?FF.tut.i:99))===i&&tries<14){tries++;const ok=await ev(()=>FF.tut.ok);if(ok){await wait(300);tries--;continue;}
      if(i>=2)for(let g=0;g<40;g++){const d=await ev(()=>FF.state.F[1].x-FF.state.F[0].x);const k=d>0?'ArrowRight':'ArrowLeft';if(Math.abs(d)<70){await tap(k,30);break;}await p.keyboard.down(k);await wait(50);await p.keyboard.up(k);}
      for(const c of combos[i]){const[q,h]=c.split('*'),ks=q.split('+');for(const k of ks){await p.keyboard.down(k);await wait(30);}await wait(+h||90);for(const k of ks.reverse())await p.keyboard.up(k);await wait(i===6&&tries>5?450:160);}
      await wait(350);}
    say('step '+(i+1),{sec:+((Date.now()-s)/1000).toFixed(1),tries});}
  await shot('tutdone');await tap('Escape');await wait(300);await shot('pause');await tap('ArrowUp');await tap('Enter');await wait(400);say('after quit',await ev(()=>FF.screen));}
fs.writeFileSync(`${OUT}/new-${mode}.json`,JSON.stringify(log));for(const l of log)console.log(JSON.stringify(l).slice(0,1500));console.log(errs);await b.close();})();
