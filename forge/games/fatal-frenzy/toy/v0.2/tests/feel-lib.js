// Fatal Frenzy feel test: the scripted players and the feel logger. Injected into the toy page by feel.js / feel-shots.js.
window.FEEL=(()=>{
 const B=FF.B,M=FF.MOVES,ATK=B.LIGHT|B.HEAVY|B.SPECIAL;
 const near=(S,me)=>{let o=null,b=1e9;for(const g of S.F){if(g===me||g.out||g.respawn)continue;const d=Math.abs(g.x-me.x)+Math.abs(g.y-me.y);if(d<b){b=d;o=g;}}return o;};
 // coming back to the stage. skill 0 = jumps once, sometimes forgets the up special; 1 = good; 2 = leaves it late on purpose
 function recover(me,t,skill){const SN=FF.sense;if(me.ground)return -1;
   let k;if(SN){if(!SN.off(me))return -1;const h=SN.home(me);if(!h)return -1;k=h.x>me.x?B.R:B.L;} // v0.2.72 arena sense: back to the nearest ground a person can see (the stage, the far lip of the split, the floor above)
   else{if(!(me.x<-790||me.x>790||me.y>20))return -1;k=me.x<0?B.R:B.L;}
   if(skill===2&&me.y<120&&me.vy<14&&me.jumps<2)return k;
   if(me.vy>-2&&me.jumps<2&&(t%(skill?9:22))<2)k|=B.JUMP;
   else if(skill&&me.vy>2&&!me.upUsed&&(t%12)<2)k|=B.JUMP|B.SPECIAL;return k;}
 const mk=seed=>({ph:seed%11,n:seed%4,blockT:0,blockCD:0,seqT:0,seq:[],seqI:0,seqW:0,dash:0,see:[],x:0});
 function policy(kind,S,me,mem){let k=policy0(kind,S,me,mem);const SN=FF.sense; // v0.2.72 a person doesn't walk into a hole they can see: on the ground, a step toward open air stops at the edge
   if(SN&&me.ground&&k&&me.st!=='atk'){const d=(k&B.R)?1:(k&B.L)?-1:0;if(d&&!(k&B.JUMP)&&!SN.floorAt(me.x+d*60,me.y))k&=~(B.L|B.R|B.DASH);}return k;}
 function policy0(kind,S,me,mem){
   const t=S.tick,o0=near(S,me);if(!o0||me.respawn||me.out)return 0;
   let dx=o0.x-me.x,dy=o0.y-me.y,ad=Math.abs(dx),tw=dx>0?B.R:B.L,k=0;
   const r=recover(me,t,kind==='new'?0:kind==='edge'?2:1);if(r>=0)return r;
   const SN=FF.sense;if(SN&&me.ground&&SN.warned(me)&&(t+mem.ph)%40<3)return B.JUMP|(me.x<0?B.R:B.L); // the floor under them is going: a person climbs
   // someone is on a platform right above or below: go to them (without this two scripts can swing at each other through a floor for minutes)
   if(ad<150&&me.ground&&me.plat>=0&&dy>80&&me.st==='idle')return (t%8)<2?B.DOWN:0;
   if(ad<150&&dy<-150&&me.st==='idle'&&o0.ground)return (t%16)<2?B.JUMP|tw:tw;
   if(kind==='new'){ // first timer: arrows and Space, slow eyes (sees the fight a third of a second late), hesitates, never blocks
     mem.see.push([dx,dy]);if(mem.see.length>20)mem.see.shift();[dx,dy]=mem.see[0];ad=Math.abs(dx);tw=dx>0?B.R:B.L;
     if(((t+mem.ph*31)%260)<45)return 0;
     if(ad>75)k|=tw;if(ad<170&&((t+mem.ph)%14)<3)k|=B.LIGHT;if(dy<-90&&(t%45)<3)k|=B.JUMP;return k;}
   if(kind==='mash'){
     if(ad>70)k|=tw;if(((t+mem.ph)%5)<2&&ad<160)k|=B.LIGHT;if(((t+mem.ph)%47)<2&&ad<140)k|=B.HEAVY;
     if(((t+mem.ph)%97)<2)k|=B.SPECIAL;if(((t*7+mem.ph)%113)<2||(dy<-80&&(t%20)<2))k|=B.JUMP;
     if(me.frenzy>=100&&(t%30)<2)k|=B.FRENZY;return k;}
   if(kind==='edge'){ // lives at the sides: waits near a ledge, throws and heavies outward
     const side=me.x<0?-1:1,out=side>0?B.R:B.L,inn=side>0?B.L:B.R,home=620*side;
     if(me.frenzy>=100&&ad<300&&(t%10)<2)return B.FRENZY;
     if(me.fz>0&&o0.broken&&ad<140&&(t%8)<2)return tw|B.SPECIAL;
     const outer=Math.sign(o0.x-me.x)===side;
     if(o0.st==='atk'&&ad<140&&mem.blockCD<=0){mem.blockT=12;mem.blockCD=40;}
     mem.blockCD--;if(mem.blockT>0){mem.blockT--;return B.BLOCK;}
     if(ad<95&&Math.abs(dy)<80){const c=((t+mem.ph)/18|0)%4;if((t%18)<2)return outer?(c<2?out|B.HEAVY:c===2?out|B.LIGHT:out|B.SPECIAL):(c<2?out|B.BLOCK|B.LIGHT:B.LIGHT);if(!outer&&c<2)return out;return 0;}
     if(!o0.ground&&Math.abs(o0.x)>760&&ad<260)return tw|((t%14)<2?B.JUMP:0)|((t%14)===7?B.HEAVY:0); // goes out after them
     if(Math.abs(me.x-home)>60)return me.x<home?B.R:B.L;
     return 0;}
   if(kind==='try'){ // the experimenter: every button with every direction, in turn, walking in between
     if(me.frenzy>=100&&(t%30)<2)return B.FRENZY;
     const L=[0,tw,B.JUMP,B.DOWN],btn=[B.LIGHT,B.HEAVY,B.SPECIAL];
     if(ad>(mem.n%3===2?220:95))return tw|((t%50)<2&&dy<-90?B.JUMP:0);
     const slot=(t/26|0);if(slot!==mem.x){mem.x=slot;mem.n++;}
     const f=t%26,i=mem.n%14;if(i===12)return f<8?B.BLOCK|(f>2&&f<5?B.LIGHT:0):0;if(i===13)return f<8?B.BLOCK|(f>2&&f<5?tw:0):0;
     return f<3?L[i%4]|btn[i/4|0]:0;}
   // competitor: spacing, blocks start-ups, punishes, grabs blockers, runs routes, spends frenzy on the finisher
   const od=o0,oatk=od.st==='atk'&&od.mv&&M[od.mv],su=oatk&&od.mf<M[od.mv].su&&od.mf>=3,rec=oatk&&od.mf>=M[od.mv].su+M[od.mv].ac;
   if(me.frenzy>=100&&ad<300&&(t%10)<2)return B.FRENZY;
   if(me.fz>0&&od.broken&&ad<150&&Math.abs(dy)<90&&(t%6)<2)return tw|B.SPECIAL;
   if(su&&ad<130&&mem.blockCD<=0&&me.face===Math.sign(dx)){mem.blockT=10;mem.blockCD=25;}
   if(mem.blockT>0){mem.blockT--;mem.blockCD--;return B.BLOCK;}mem.blockCD--;
   if(rec&&ad<100&&Math.abs(dy)<70&&(t%4)<2)return me.face===Math.sign(dx)?B.HEAVY:tw;
   if(od.blocking&&ad<75&&(t%12)<4)return B.BLOCK|((t%12)>1?B.LIGHT:0);
   if(mem.seqT>0){mem.seqT--;const st=mem.seq[mem.seqI];if(st){if(mem.seqW>0){mem.seqW--;return st[2]||0;}mem.seqI++;mem.seqW=st[1];return st[0]|(st[2]||0);}mem.seqT=0;}
   if(dy<-110&&ad<120&&me.ground&&(t%15)<2)return B.JUMP|tw;
   if(ad>260){if((t%40)<2)mem.dash=6;if(mem.dash>0){mem.dash--;return(mem.dash===5||mem.dash===3)?tw:0;}return tw;}
   if(ad>110){if((t%30)<2&&me.kind==='ass'&&ad<200)return tw|B.LIGHT;if((t%30)<2&&(me.kind==='rush'||me.kind==='grap'||me.kind==='boun'))return tw|B.SPECIAL;if((t%60)<2&&'anch hex rock'.includes(me.kind))return B.SPECIAL;return tw;}
   if(ad<60&&od.st!=='stun'&&(t%3)===0)return dx>0?B.L:B.R;
   const L=B.LIGHT,H=B.HEAVY,D=B.DOWN,U=B.JUMP,Q=B.SPECIAL;
   const st=me.kind==='rush'?[[[L,2],[0,1],[L,2],[0,1],[L,2],[0,1],[L,2],[H,14]],[[L,6,D],[L,6,D],[H,14]],[[L|U,9],[U,6],[Q,20]],[[H,16,tw]]]
    :[[[L,7],[L,7],[L,7],[H,14]],[[L,7],[0,9],[L,9],[H,14]],[[L,7],[L|U,9],[U,6],[L,8],[L,8]],[[L,7,D],[H,14,D]]];
   mem.seq=st[mem.n++%st.length];mem.seqI=0;mem.seqW=0;mem.seqT=60;return 0;}
 /* one match, logged. cast = [{k:kind,p:policy|null(bot)}] */
 function match(cast,level,seed,hook){
   FF.start({players:1,bots:cast.length-1,level,seed,p1:cast[0].k,botKinds:cast.slice(1).map(c=>c.k)});
   const S=FF.state,N=S.F.length;S.F.forEach((f,i)=>{f.isBot=!cast[i].p;});
   const mem=cast.map((c,i)=>mk(seed*7+i*3));
   const P=cast.map(c=>({kind:c.k,pol:c.p||'bot',hits:0,taken:0,press:0,dead:0,deadStun:0,deadOwn:0,deadBlank:0,noCtl:0,stuck:0,stuckMax:0,free:0,quiet:0,quietMax:0,watch:0,moves:{},same:0,sameMax:0,lm:null,kos:0,ko:{},fz:0,fzFirst:null,fins:0,saves:0,offT:0,str:0,strMax:0,pend:0,behindMax:0}));
   const big=[],tl=[],R={sec:0,lead:0,intr:0,revenge:0,brk:0,brkRec:0,brkFin:0,brkOut:0,drift:0,driftMax:0,blocks:0,types:{},xr:0,koList:[],arc:[]};
   let leader=-1,cont=0,brkT={},lastBy={},hitN=0;
   const orig=FF.fx.events;FF.fx.events=function(E){for(const e of E){const T=S.tick,b10=T/600|0;R.arc[b10]=R.arc[b10]||[0,0];
     if(e.t==='hit'){const a=P[e.s],v=P[e.v];hitN++;R.arc[b10][0]++;a.hits++;v.taken++;a.quiet=v.quiet=0;a.moves[e.mv]=(a.moves[e.mv]||0)+1;if(a.lm===e.mv)a.same++;else a.same=1;a.lm=e.mv;a.sameMax=Math.max(a.sameMax,a.same);
        const V=S.F[e.v];if(lastBy[e.v]&&lastBy[e.v][0]!==e.s&&T-lastBy[e.v][1]<45)R.intr++;lastBy[e.v]=[e.s,T];if(V.cmb>1){a.str=V.cmb;a.strMax=Math.max(a.strMax,V.cmb);}
        if(e.launch){R.brk++;brkT[e.v]=T;R.arc[b10][1]++;big.push([T,'break',e.s,e.v]);}}
     else if(e.t==='block'){R.blocks++;P[e.s].quiet=P[e.v].quiet=0;}
     else if(e.t==='pop'){P[e.s].fz++;if(P[e.s].fzFirst==null)P[e.s].fzFirst=+(T/60).toFixed(1);R.arc[b10][1]++;big.push([T,'frenzy',e.s]);}
     else if(e.t==='finisher'){P[e.s].fins++;R.brkFin++;delete brkT[e.v];R.arc[b10][1]++;big.push([T,'finisher',e.s,e.v]);}
     else if(e.t==='recover'){R.brkRec++;delete brkT[e.s];}
     else if(e.t==='swing'){P[e.s].pend=0;}
     else if(e.t==='breakout')big.push([T,'breakout',e.s]);
     else if(e.t==='sd')big.push([T,'suddendeath']);}
     return orig.call(FF.fx,E);};
   let prev=cast.map(()=>0),koSnap=S.F.map(()=>null),n=0;
   while(!S.over&&n<(window.FEEL_CAP||14000)){
     const pre=S.F.map(f=>({x:f.x,y:f.y,vx:f.vx,br:f.broken,hp:f.hp,falls:f.falls,g:f.ground,st:f.st,lh:f.lastHit,lt:S.tick-f.lastHitF,fin:f.finT,mv:f.mv,mf:f.mf}));
     const ins=S.F.map((f,i)=>cast[i].p?policy(cast[i].p,S,f,mem[i]):0);
     S.F.forEach((f,i)=>{const e=ins[i]&~prev[i];if(e&ATK&&!f.out&&!f.respawn){P[i].press++;P[i].pend=10;P[i].why=f.st==='stun'||f.hs>0||f.st==='crack'?'deadStun':f.st==='atk'?'deadOwn':'deadBlank';}prev[i]=ins[i];});
     FF.run(1,ins);n++;if(hook)hook(S,n,big);
     let mind=1e9;
     S.F.forEach((f,i)=>{const p=P[i],q=pre[i];if(p.pend>0){if(f.st==='atk'&&(f.mv!==q.mv||f.mf<q.mf||q.st!=='atk'))p.pend=0;else if(f.mv==='r_jabs')p.pend=0;else if(--p.pend===0){p.dead++;p[p.why]++;}}
       if(f.falls>q.falls){const cause=q.fin>0?'finisher':q.y>600?'below':q.y<-1200?'top':'side';const how=q.fin>0?'finisher':q.br?'broken':'healthy';R.types[cause+'/'+how]=(R.types[cause+'/'+how]||0)+1;p.ko[cause+'/'+how]=(p.ko[cause+'/'+how]||0)+1;R.koList.push([+(S.tick/60).toFixed(1),i,cause,how,Math.round(q.hp),q.lh,q.lh<0?null:+(q.lt/60).toFixed(1)]);R.arc[S.tick/600|0]=R.arc[S.tick/600|0]||[0,0];R.arc[S.tick/600|0][1]++;big.push([S.tick,'ko',i,q.lh,cause]);if(brkT[i]!=null){if(cause!=='finisher')R.brkOut++;delete brkT[i];}}
       if(f.out){if(!S.ending)p.watch++;return;}if(f.respawn){p.noCtl++;return;}
       p.quiet++;p.quietMax=Math.max(p.quietMax,p.quiet);
       const no=f.st==='stun'||f.st==='crack'||f.finT>0;if(no){p.noCtl++;p.stuck++;p.free=0;}else if(++p.free>10)p.stuck=0;else if(p.stuck)p.stuck++;p.stuckMax=Math.max(p.stuckMax,p.stuck);
       const off=!f.ground&&(Math.abs(f.x)>830||f.y>20);if(off)p.offT++;else{if(p.offT>12&&f.ground)p.saves++;if(f.ground)p.offT=0;}
       const o=near(S,f);if(o)mind=Math.min(mind,Math.hypot(o.x-f.x,o.y-f.y));});
     if(mind>300&&mind<1e9){R.drift++;cont++;R.driftMax=Math.max(R.driftMax,cont);}else cont=0;
     const sc=S.F.map(f=>f.out?-1:f.lives*200+(f.broken?0:f.hp));const mx=Math.max(...sc),ld=sc.filter(s=>s>mx-15).length===1?sc.indexOf(mx):-1;if(ld>=0&&ld!==leader){if(leader>=0)R.lead++;leader=ld;}
     S.F.forEach((f,i)=>{P[i].behindMax=Math.max(P[i].behindMax,mx-sc[i]);P[i].kos=f.kos;});
     if(n%30===0)tl.push(S.F.map(f=>f.out?-1:+(f.lives-1+(f.broken?0:f.hp/100)).toFixed(2)));
   }
   FF.fx.events=orig;R.sec=+(S.tick/60).toFixed(1);R.winner=S.winner;R.level=level;R.seed=seed;R.sd=S.sd;R.hits=hitN;R.winnerBehind=S.winner>=0?Math.round(P[S.winner].behindMax):null;
   R.end=S.F.map(f=>[f.lives,Math.round(f.hp)]);R.driftPct=+(100*R.drift/n).toFixed(1);R.driftMax=+(R.driftMax/60).toFixed(1);delete R.drift;
   for(const p of P){for(const k of['noCtl','stuckMax','quietMax','watch'])p[k]=+(p[k]/60).toFixed(1);for(const k of['stuck','free','quiet','lm','same','offT','str','pend','why'])delete p[k];p.nMoves=Object.keys(p.moves).length;p.top=Object.entries(p.moves).sort((a,b)=>b[1]-a[1]).slice(0,4).map(x=>x.join(':')).join(' ');p.topShare=+(Math.max(0,...Object.values(p.moves))/Math.max(1,p.hits)).toFixed(2);delete p.moves;}
   return {cast:cast.map(c=>c.k+'/'+(c.p||'bot')).join(' '),R,P,big,tl};}
 /* lab: every button x direction for one fighter against a standing dummy: what comes out, does it do anything */
 function lab(kind){const L={n:0,side:B.R,up:B.JUMP,down:B.DOWN},out={};
   for(const[bn,b]of[['light',B.LIGHT],['heavy',B.HEAVY],['special',B.SPECIAL]])for(const d in L){
     let hit=0,dmg=0,mv=null,first=null,ends=null,kx=0;
     for(const gap of[70,150]){FF.start({players:1,bots:1,level:'idle',seed:5,p1:kind,botKinds:['ass'],training:1});const S=FF.state,a=S.F[0],v=S.F[1];a.x=-gap/2;v.x=gap/2;a.face=1;v.face=-1;FF.run(3,[0]);const hp=v.hp;
       let m1=null;for(let i=0;i<100;i++){FF.run(1,[i<3?L[d]|b:0]);if(a.st==='atk'&&!m1){m1=a.mv;first=i+1;}if(m1&&a.st!=='atk'&&ends==null&&gap===70)ends=i;}
       mv=mv||m1;if(v.hp<hp){hit|=gap===70?1:2;dmg=Math.max(dmg,hp-v.hp);kx=Math.max(kx,Math.abs(v.x-gap/2));}}
     out[bn+'_'+d]={mv,first,hit,dmg:+dmg.toFixed(1),push:Math.round(kx),len:ends};}
   return out;}
 return{policy,match,lab,mk};
})();
