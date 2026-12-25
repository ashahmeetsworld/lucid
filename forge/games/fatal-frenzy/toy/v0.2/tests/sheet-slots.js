const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.addInitScript(()=>{window.requestAnimationFrame=()=>1;});await p.goto('file://'+process.argv[2]);await p.waitForTimeout(400);
const r=await p.evaluate(()=>{const K=['rush','echo','grap','ass','anch','boun','ward','hex'],B=FF.B,out={};
 const SL={space:[B.LIGHT],c2:[B.LIGHT,B.LIGHT],c3:[B.LIGHT,B.LIGHT,B.LIGHT],heavy:[B.HEAVY],dSpace:[B.LIGHT|B.DOWN],fSpace:[B.LIGHT|B.R],uSpace:[B.LIGHT|B.JUMP],sp:[B.SPECIAL],fE:[B.HEAVY|B.R],dE:[B.HEAVY|B.DOWN]};
 for(const k of K){out[k]={};for(const [sl,seq] of Object.entries(SL)){FF.start({players:2,bots:0,seed:3,p1:k,p2:'boun'});const S=FF.state,f=S.F[0],t=S.F[1];f.x=-200;t.x=-130;f.face=1;t.face=-1;FF.run(20,[0,0]);
  const mv=[];const x0=f.x,hp0=t.hp,tx0=t.x;let maxdx=0;for(let i=0;i<70;i++){const bi=Math.floor(i/9);FF.run(1,[(i%9===0&&bi<seq.length)?seq[bi]:((i%9<3&&bi<seq.length)?seq[bi]&~(B.LIGHT|B.HEAVY|B.SPECIAL):0),0]);if(f.mv&&mv[mv.length-1]!==f.mv)mv.push(f.mv);maxdx=Math.max(maxdx,Math.abs(f.x-x0));}
  const last=mv[seq.length-1]||mv[mv.length-1];const m=FF.MOVES[last]||{};out[k][sl]={mv:last,all:mv.join('>'),su:m.su|0,ac:m.ac|0,re:m.re|0,reach:m.reach|0,top:m.top|0,h:m.h|0,kx:m.kx||0,ky:m.ky||0,dmg:m.dmg||0,move:Math.round(maxdx),push:Math.round(Math.abs(t.x-tx0)),hurt:+(hp0-t.hp).toFixed(1)};}}
 return out;});
console.log(JSON.stringify(r));await b.close();})();
