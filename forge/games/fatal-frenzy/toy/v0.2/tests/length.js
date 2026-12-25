// match length + how fighters go out, four-way, all bots (lean: 8 matches per level)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../index.html')+'');await p.waitForTimeout(400);
const lv=process.argv[2]||'normal';
const r=await p.evaluate((lv)=>{const N=['ass','rush','grap','anch','boun','ward','hex','echo','rock'];const out=[];
 for(let i=0;i<8;i++){const c=[N[i%9],N[(i+2)%9],N[(i+4)%9],N[(i+7)%9]];FF.start({players:1,bots:3,level:lv,seed:100+i,p1:c[0],botKinds:c.slice(1)});const S=FF.state;S.F[0].isBot=true;S.F[0].level=lv;
  let kos=0,fins=0,broke=0,firstOut=-1,fz=0,firstFz=-1;const evs=FF.fx.events.bind(FF.fx);
  FF.fx.events=function(E){for(const e of E){if(e.t==='ko'){kos++;}if(e.t==='finisher')fins++;if(e.t==='hit'&&e.launch)broke++;if(e.t==='pop'){fz++;if(firstFz<0)firstFz=S.tick;}}return evs(E);};
  let n=0;while(!S.over&&n<20*60*60){FF.run(30);n+=30;if(firstOut<0&&S.F.some(f=>f.out))firstOut=S.tick;}
  FF.fx.events=evs;out.push({c:c.join(','),sec:Math.round(S.tick/60),kos,fins,broke,fz,firstFz:Math.round(firstFz/60),firstOut:Math.round(firstOut/60),win:S.winner>=0?S.F[S.winner].kind:'-'});}
 return out;},lv);
for(const x of r)console.log(JSON.stringify(x));const s=r.map(x=>x.sec).sort((a,b)=>a-b);console.log(lv,'median sec',s[s.length>>1],'range',s[0],s[s.length-1],'errors',errs);await b.close();})();
