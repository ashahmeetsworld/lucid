// Fatal Frenzy self-play matrix: scripted players (masher / tactician) x fighter x difficulty x bot count.
const {chromium}=require('playwright');
const URL=process.env.FF_URL||'file://'+require('path').resolve(__dirname,'../index.html');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(URL);await p.waitForTimeout(400);
const res=await p.evaluate(()=>{
 const B=FF.B,M=FF.MOVES;const out=[];
 function policy(kind,S,me,mem){
   const alive=S.F.filter(g=>g!==me&&!g.out&&!g.respawn);if(!alive.length)return 0;
   let o=alive[0];for(const g of alive)if(Math.abs(g.x-me.x)+Math.abs(g.y-me.y)<Math.abs(o.x-me.x)+Math.abs(o.y-me.y))o=g;
   const dx=o.x-me.x,dy=o.y-me.y,ad=Math.abs(dx),toward=dx>0?B.R:B.L,t=S.tick;let k=0;
   // recovery, shared: off the main stage or below it
   if(!me.ground&&(me.x<-790||me.x>790||me.y>20)){k|=me.x<0?B.R:B.L;if(me.vy>-2&&(t%9)<2)k|=B.JUMP;if(me.vy>2&&me.jumps>=2&&!me.upUsed&&(t%12)<2)k|=B.JUMP|B.SPECIAL;return k;}
   if(kind==='mash'){
     if(ad>70)k|=toward;
     if(((t+mem.ph)%5)<2&&ad<160)k|=B.LIGHT;           // spam Space
     if(((t+mem.ph)%47)<2&&ad<140)k|=B.HEAVY;          // the odd heavy
     if(((t+mem.ph)%97)<2)k|=B.SPECIAL;
     if(((t*7+mem.ph)%113)<2||(dy<-80&&(t%20)<2))k|=B.JUMP;
     if(me.frenzy>=100&&(t%30)<2)k|=B.FRENZY;
     return k;}
   // tactician
   const oatk=o.st==='atk'&&o.mv&&M[o.mv],startup=oatk&&o.mf<M[o.mv].su;
   if(me.frenzy>=100&&ad<300&&(t%10)<2)return B.FRENZY;
   if(startup&&ad<130&&mem.blockCD<=0){mem.blockT=10;mem.blockCD=25;}
   if(mem.blockT>0){mem.blockT--;mem.blockCD--;return B.BLOCK|(o.st==='atk'&&o.mf>=M[o.mv].su+M[o.mv].ac?0:0);}
   mem.blockCD--;
   if(mem.seqT>0){mem.seqT--;const st=mem.seq[mem.seqI];if(st){if(mem.seqW>0){mem.seqW--;return st.hold||0;}
       const r=(st.bits|(st.hold||0));mem.seqI++;mem.seqW=st.w;return r;}mem.seqT=0;}
   if(dy<-110&&ad<120&&me.ground&&(t%15)<2)return B.JUMP|toward;
   if(ad>260){if((t%40)<2)mem.dash=6;if(mem.dash>0){mem.dash--;return (mem.dash===5||mem.dash===3)?toward:0;}return toward;}
   if(ad>110&&ad<=260){ if(me.kind==='ass'&&ad<200&&(t%25)<2)return toward|B.LIGHT; // lunge in
                         if(me.kind==='rush'&&(t%30)<2)return toward|B.SPECIAL;     // drill rush
                         return toward;}
   if(ad<60&&o.st!=='stun'&&(t%3)===0)return (dx>0?B.L:B.R); // make a little space
   // in range and not blocking: pick a string (route variety)
   const strings=me.kind==='ass'?[
     [{bits:B.LIGHT,w:7},{bits:B.LIGHT,w:7},{bits:B.LIGHT,w:7},{bits:B.HEAVY,w:14}],
     [{bits:B.LIGHT,w:7},{bits:0,w:9},{bits:B.LIGHT,w:9},{bits:B.HEAVY,w:14}],          // late route
     [{bits:B.LIGHT,w:7},{bits:B.LIGHT|B.JUMP,w:9},{bits:B.JUMP,w:6},{bits:B.LIGHT,w:8},{bits:B.LIGHT,w:8}], // launch + air chase
     [{bits:B.LIGHT|B.DOWN,w:7,hold:B.DOWN},{bits:B.HEAVY|B.DOWN,w:14,hold:B.DOWN}]]
    :me.kind!=='rush'?[
     [{bits:B.LIGHT,w:7},{bits:B.LIGHT,w:7},{bits:B.HEAVY,w:14}],
     [{bits:B.LIGHT|B.DOWN,w:7,hold:B.DOWN},{bits:B.HEAVY,w:14}],
     [{bits:B.SPECIAL|toward,w:20,hold:toward}],
     [{bits:B.LIGHT|B.JUMP,w:9},{bits:B.JUMP,w:6},{bits:B.LIGHT,w:8},{bits:B.SPECIAL,w:20}],
     [{bits:B.SPECIAL,w:20}],[{bits:B.HEAVY|toward,w:16,hold:toward}]]
    :[
     [{bits:B.LIGHT,w:2},{bits:0,w:1},{bits:B.LIGHT,w:2},{bits:0,w:1},{bits:B.LIGHT,w:2},{bits:0,w:1},{bits:B.LIGHT,w:2},{bits:B.HEAVY,w:14}], // flurry into launch
     [{bits:B.LIGHT|B.DOWN,w:6,hold:B.DOWN},{bits:B.LIGHT|B.DOWN,w:6,hold:B.DOWN},{bits:B.HEAVY,w:14}],
     [{bits:B.LIGHT|B.JUMP,w:9},{bits:B.JUMP,w:6},{bits:B.SPECIAL,w:20}],                  // up then tornado
     [{bits:B.HEAVY|toward,w:16,hold:toward}]];
   const sq=strings[mem.n++%strings.length];mem.seq=sq.map(s=>Object.assign({},s));mem.seqI=0;mem.seqW=0;mem.seqT=60;return 0;
 }
 const NINE=['ass','rush','grap','anch','boun','ward','hex','echo','rock'];
 for(const p1 of NINE)for(const [pol,level] of [['mash','easy'],['tact','hard']])for(const bots of [1]){
   const seed=7+bots*3+(level.length);FF.start({players:1,bots,level,seed,p1});const S=FF.state,me=S.F[0];
   const mem={ph:seed%5,n:0,blockT:0,blockCD:0,seqT:0,seq:[],seqI:0,seqW:0,dash:0};
   const st={hits:0,dmg:0,heavyHits:0,moves:{},xr:0,launches:0,taken:0,blocked:0,meBlocked:0,presses:0,combos:[],gaps:[],selfFalls:0,kos:0,fins:0,pops:0};
   let cur=0,lastHitT=-999,lastV=-1,prevBits=0;
   const evs=FF.fx.events.bind(FF.fx);
   FF.fx.events=function(E){for(const e of E){
     if(e.t==='hit'){if(e.s===0){st.hits++;st.dmg+=e.dm||0;if(e.m==='heavy')st.heavyHits++;st.moves[e.mv]=(st.moves[e.mv]||0)+1;if(e.launch)st.launches++;if(e.fz||e.broken)st.xr++;
        const gap=S.tick-lastHitT;if(lastHitT>0)st.gaps.push(gap);if(gap<=45&&e.v===lastV)cur++;else{if(cur>1)st.combos.push(cur);cur=1;}lastHitT=S.tick;lastV=e.v;}
       if(e.v===0)st.taken+=e.dm||0;}
     if(e.t==='block'){if(e.s===0)st.blocked++;if(e.v===0)st.meBlocked++;}
     if(e.t==='finisher'&&e.s===0)st.fins++;
     if(e.t==='pop'&&e.s===0)st.pops++;}
     return evs(E);};
   let n=0;while(!S.over&&n<11500){const bits=policy(pol,S,me,mem);if(bits&~prevBits&(B.LIGHT|B.HEAVY|B.SPECIAL))st.presses++;prevBits=bits;FF.run(1,[bits]);n++;}
   FF.fx.events=evs;if(cur>1)st.combos.push(cur);
   const gs=st.gaps.slice().sort((a,b)=>a-b);
   out.push({p1,pol,level,bots,sec:Math.round(S.tick/60),won:S.winner===0,lives:me.lives,kos:me.kos,falls:me.falls,hits:st.hits,dmg:Math.round(st.dmg),taken:Math.round(st.taken),
     hitPerPress:+(st.hits/Math.max(1,st.presses)).toFixed(2),heavyShare:+(st.heavyHits/Math.max(1,st.hits)).toFixed(2),maxCombo:Math.max(0,...st.combos),avgCombo:+(st.combos.reduce((a,b)=>a+b,0)/Math.max(1,st.combos.length)).toFixed(1),
     medGap:gs.length?gs[gs.length>>1]:null,distinctMoves:Object.keys(st.moves).length,top:Object.entries(st.moves).sort((a,b)=>b[1]-a[1]).slice(0,5).map(x=>x[0]+':'+x[1]).join(' '),
     launches:st.launches,xr:st.xr,fins:st.fins,pops:st.pops,blockedByBots:st.blocked,iBlocked:st.meBlocked});
 }
 // bot v bot balance: Assassin vs Rushdown, hard and easy
 const bal=[];for(let i=0;i<NINE.length;i++)for(let j=i+1;j<NINE.length;j++){const level='hard',seed=3+i*9+j;FF.start({players:1,bots:1,level,seed,p1:NINE[i],botKinds:[NINE[j]]});const S=FF.state;S.F[0].isBot=true;S.F[0].level=level;let n=0;while(!S.over&&n<11500){FF.run(50);n+=50;}
   bal.push({a:NINE[i],b:NINE[j],w:S.winner,sec:Math.round(S.tick/60),A:{hits:S.F[0].hits,dmg:Math.round(S.F[0].dmg),kos:S.F[0].kos,falls:S.F[0].falls},B:{hits:S.F[1].hits,dmg:Math.round(S.F[1].dmg),kos:S.F[1].kos,falls:S.F[1].falls}});}
 return {out,bal};});
require('fs').writeFileSync(require('path').resolve(__dirname,'selfplay-'+(process.env.TAG||'x')+'.json'),JSON.stringify(res,null,1));
for(const r of res.out)console.log([r.p1,r.pol,r.level,r.bots,'won:'+r.won,'sec:'+r.sec,'lives:'+r.lives,'kos:'+r.kos,'falls:'+r.falls,'hits:'+r.hits,'dmg:'+r.dmg,'taken:'+r.taken,'h/p:'+r.hitPerPress,'hv:'+r.heavyShare,'maxC:'+r.maxCombo,'avgC:'+r.avgCombo,'gap:'+r.medGap,'mv:'+r.distinctMoves,'L:'+r.launches,'xr:'+r.xr,'fin:'+r.fins,'pop:'+r.pops,'bb:'+r.blockedByBots,'ib:'+r.iBlocked].join(' '),'|',r.top);
const w={};for(const x of res.bal){for(const k of [x.a,x.b]){w[k]=w[k]||{won:0,lost:0,draw:0,falls:0,hits:0};}
 if(x.w===0){w[x.a].won++;w[x.b].lost++;}else if(x.w===1){w[x.b].won++;w[x.a].lost++;}else{w[x.a].draw++;w[x.b].draw++;}
 w[x.a].falls+=x.A.falls;w[x.b].falls+=x.B.falls;w[x.a].hits+=x.A.hits;w[x.b].hits+=x.B.hits;}
console.log('BOT v BOT hard round robin:');for(const k in w)console.log(k,JSON.stringify(w[k]));
console.log('errors',errs);await b.close();})();
