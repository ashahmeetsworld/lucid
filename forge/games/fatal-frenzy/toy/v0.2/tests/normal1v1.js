// Normal 1v1 (node tests/normal1v1.js $PWD/index.html): player script POL (each of 8 fighters) v a bot (next fighter), 4 seeds = 32 fights. env LV POL AR MID
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.requestAnimationFrame=()=>1;window.FEEL_CAP=24000;});await p.goto('file://'+process.argv[2]);await p.waitForTimeout(400);await p.addScriptTag({path:require('path').join(__dirname,'feel-lib.js')});
const r=await p.evaluate((H)=>{if(H.mid!=null)FF.rules.mid=H.mid;if(H.ar){const o=FF.start;FF.settings.arena=H.ar;FF.start=x=>o({...x,arena:H.ar});}
 const K=['rush','grap','ass','anch','boun','ward','hex','echo'],o={win:0,n:0,sec:0,hpm:0,lost:{},botLost:{}};
 const why=(x,S)=>x[5]<0||x[6]>4?'nobody hit':x[6]<=1.5?'hit just before':'hit 1.5-4 s before';
 for(let i=0;i<8;i++)for(const s of [1,2,3,4]){const me=K[i],op=K[(i+1+s)%8];const m=FEEL.match([{k:me,p:H.pol},{k:op,p:null}],H.lv,90+s+i*7);const S=FF.state;o.n++;if(S.winner===0)o.win++;o.sec+=m.R.sec;o.hpm+=m.R.hits/m.R.sec*60;
  for(const x of m.R.koList){const w=why(x)+' · '+x[2];const tgt=x[1]===0?o.lost:o.botLost;tgt[w]=(tgt[w]||0)+1;}}
 o.sec=Math.round(o.sec/o.n);o.hpm=Math.round(o.hpm/o.n);return o;},{lv:process.env.LV||'normal',pol:process.env.POL||'comp',ar:process.env.AR||'',mid:process.env.MID!=null?+process.env.MID:null});
console.log((process.env.LV||'normal').padEnd(7),(process.env.POL||'comp').padEnd(5),(process.env.AR||'hall').padEnd(7),'mid='+(process.env.MID||0),JSON.stringify(r),errs.slice(0,1));await b.close();})();
