// Every string of every fighter, played on a still dummy in the hall: which moves fire, when each hit lands (the rhythm),
// how far the attacker travels, where the rival ends up, how it ends, and who moves first afterwards.
// node tests/strings-audit.js <index.html> <out.json>
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.addInitScript(()=>{window.requestAnimationFrame=()=>1;});
await p.goto('file://'+require('path').resolve(process.argv[2]));await p.waitForTimeout(400);
const r=await p.evaluate(()=>{const K=['rush','grap','ass','anch','boun','ward','hex','echo'],B=FF.B;
 const L=B.LIGHT,H=B.HEAVY,Q=B.SPECIAL,J=B.JUMP,D=B.DOWN,R=B.R;
 const mash=(btn,hold,n,first)=>{const s=[];for(let i=0;i<n;i++)s.push([i*4,(i===0&&first!=null?first:btn),hold]);return s;};
 // [tick, press bits, held bits]
 const ST={
  'Space x6':mash(L,0,10),
  'fwd Space x6':mash(L,R,10),
  'down Space x6':mash(L,D,10),
  'up Space x6':mash(L,0,10,L|J),
  'Space E':[[0,L,0],[6,H,0],[10,H,0]],
  'Space Space E':[[0,L,0],[4,L,0],[8,L,0],[14,H,0],[18,H,0],[22,H,0]],
  'Space Space Space E':[[0,L,0],[4,L,0],[8,L,0],[12,L,0],[16,L,0],[22,H,0],[26,H,0],[30,H,0]],
  'down Space E':[[0,L,D],[4,L,D],[10,H,0],[14,H,0]],
  'Space Q':[[0,L,0],[6,Q,0],[10,Q,0]],
  'E':[[0,H,0]],'fwd E':[[0,H,R]],'up E':[[0,H|J,0]],'down E':[[0,H,D]],
  'Q':[[0,Q,0]],'fwd Q':[[0,Q,R]],'up Q':[[0,Q|J,0]],'down Q':[[0,Q,D]],
  'air Space x5':[[0,J,0],...mash(L,0,8).map(([t,b2,h])=>[t+12,b2,h])],
  'air E':[[0,J,0],[12,H,0]],'air fwd Space':[[0,J,0],[12,L,R]],'air down Space':[[0,J,0],[12,L,D]],'air up Space':[[0,J,0],[12,L|J,0]],'air up E':[[0,J,0],[12,H|J,0]],'air down E':[[0,J,0],[12,H,D]],
 };
 const out={};let CAP=[];const ofx=FF.fx.events;FF.fx.events=function(E){for(const e of E)CAP.push(e);return ofx.call(this,E);};
 for(const k of K){out[k]={};for(const [nm,seq] of Object.entries(ST)){
  FF.start({players:2,bots:0,seed:3,p1:k,p2:'boun',arena:'hall'});const S=FF.state,f=S.F[0],t=S.F[1];
  f.x=-150;t.x=-75;f.face=1;t.face=-1;t.hp=100;FF.run(20,[0,0]);
  const x0=f.x,tx0=t.x,ty0=t.y,hp0=t.hp;const mv=[],hits=[];let tyMin=0,last=-1,maxRun=200;CAP=[];
  let aFree=-1,tFree=-1,tAir=0,tKO=0;
  for(let i=0;i<maxRun;i++){let pr=0,hd=0;for(const [tt,bb,hh] of seq){if(tt===i)pr|=bb;if(i>=tt&&i<tt+3)hd|=hh;}
   // keep holding the direction through the whole string, like a player
   const lastT=seq[seq.length-1][0];if(i<=lastT+2)for(const [tt,bb,hh] of seq)hd|=hh;
   const air=nm.startsWith('air');if(air&&last<0&&i>=8){const dn=nm.includes('down'),upp=nm.includes('up');t.y=f.y+(dn?60:upp?-90:0);t.vy=0;t.ground=false;t.x=f.x+(dn||upp?20:70)*f.face;} // air strings: the rival hangs beside you until the first hit, so the string's shape is measured, not the approach
   FF.run(1,[pr|hd,0]);
   for(const e of CAP){if(e.t==='hit'&&e.s===0){hits.push({i,mv:e.mv,dm:e.dm,launch:!!e.launch});last=i;}}CAP=[];
   if(f.mv&&mv[mv.length-1]!==f.mv)mv.push(f.mv);
   tyMin=Math.min(tyMin,t.y-ty0);
   if(last>=0&&i>last){if(aFree<0&&f.st==='idle')aFree=i;if(tFree<0&&t.st==='idle')tFree=i;}
   if(t.out||t.respawn)tKO=1;
   if(last>=0&&i>last+5&&aFree>=0&&tFree>=0&&i>lastT+10)break;}
  const gaps=hits.slice(1).map((h,j)=>h.i-hits[j].i);
  out[k][nm]={mv:mv.join('>'),n:hits.length,first:hits.length?hits[0].i:-1,gaps,dur:hits.length?hits[hits.length-1].i-hits[0].i:0,
   dmg:+(hp0-t.hp).toFixed(1),adx:Math.round((f.x-x0)),tdx:Math.round(t.x-tx0),tup:Math.round(-tyMin),tAirEnd:!t.ground,
   launch:hits.some(h=>h.launch),adv:(aFree>=0&&tFree>=0)?tFree-aFree:null,ko:tKO,gap:Math.round(Math.abs(t.x-f.x))};}}
 return out;});
require('fs').writeFileSync(process.argv[3],JSON.stringify(r,null,0));await b.close();})();
