/* v3 scenes: X = too much of the gift (the rival wins), L = the thing they learn. */
const BONE='#f2e9d8';
const gears=(g,x,n)=>{for(let i=0;i<3;i++){const y=38-i*6;g.c.fillStyle=i<n?COL.rush:'#2a2840';g.c.beginPath();g.c.moveTo(x-8,y);g.c.lineTo(x,y-5);g.c.lineTo(x+8,y);g.c.lineTo(x,y-2);g.c.fill();}};
const wall=(g,x,up,crack)=>{if(up<=0)return;const c=g.c;c.fillStyle='#07060c';c.fillRect(x-12,FY-80*up-2,24,80*up+2);const q=c.createLinearGradient(x-10,0,x+10,0);q.addColorStop(0,'#cfe4ff');q.addColorStop(.3,'#4a8aff');q.addColorStop(1,'#1a3a8a');c.fillStyle=q;c.fillRect(x-10,FY-80*up,20,80*up);if(crack){c.strokeStyle='#fff';c.lineWidth=1.5;c.beginPath();c.moveTo(x-10,64);c.lineTo(x,80);c.lineTo(x-5,94);c.lineTo(x+8,112);c.stroke();}};
const shards=(g,t,t0,x,dir)=>{const p=P(t,t0,t0+.8);if(p<=0||p>=1)return;for(let i=0;i<26;i++){const d=eo(p)*(30+rnd(i*7)*130),a=(rnd(i)-.5)*1.4;g.c.save();g.c.globalAlpha=1-p;g.c.translate(x+dir*Math.cos(a)*d,80+Math.sin(a)*d+40*p*p);g.c.rotate(a+p*8);g.c.fillStyle=i%2?'#cfe4ff':COL.ward;g.c.beginPath();g.c.moveTo(-6,3);g.c.lineTo(7,0);g.c.lineTo(-3,-4);g.c.fill();g.c.restore();}};
const wound=(g,x,i,a,hot)=>{const w=[[-16,-52,16,-24],[14,-58,-12,-22],[-18,-30,18,-44]][i],c=g.c;c.save();c.globalAlpha=a;for(const[s,l]of[['#07060c',4],[hot?'#fff':COL.ass,1.6]]){c.strokeStyle=s;c.lineWidth=l;c.beginPath();c.moveTo(x+w[0],FY+w[1]);c.lineTo(x+w[2],FY+w[3]);c.stroke();}c.restore();};
const gone=(g,x,t,t0)=>{if(t>t0)g.glow(c=>{const p=P(t,t0,t0+.55);c.fillStyle='#5fe8ff';c.fillRect(x-12,H-130*eo(p),24,140);},1-P(t,t0,t0+.55));};
const R={k:'rush'};
Object.assign(DEMO,{
rushX:{dur:3.9,edge:236,keys:[[.3,'Space'],[.45,'Space'],[.6,'Space'],[.75,'Space'],[.9,'Space'],[1.05,'Space'],[1.2,'Space'],[1.35,'Space']],draw(g,t){
  const L=[.3,.45,.6,.75,.9],x=K(t,[0,104],[1.05,112],[1.3,150,'lin'],[1.75,222],[2.3,230],[2.65,256]),y=K(t,[2.4,0],[2.6,14],[3.2,-90,'in']),skid=within(t,1.45,2.35);
  if(within(t,1.05,1.7))g.streak(x-70,x,100,COL.rush);
  g.rival(hurt(t,L,within(t,1,1.6)?'jump':within(t,2.3,2.5)?'slash':within(t,2.15,2.3)?'wind':t>1.6&&t<2.15?run(t):idle(t)),K(t,[1,142],[1.65,142],[2.2,198,'lin']),{y:K(t,[1,0],[1.3,58],[1.65,0,'in']),flip:t<1.45});
  g.sp('rush',skid?((t*14%1)<.5?'hurt':'blink'):t>2.35?'hurt':L.some(q=>within(t,q,q+.09))||within(t,1,1.45)?'slash':idle(t),x,{y,rot:skid?Math.sin(t*22)*.16:t>2.4?(t-2.4)*5:0});
  if(skid)g.glow(c=>{c.fillStyle='#fff';for(let i=0;i<8;i++)c.fillRect(x-14-i*6-rnd(i+g.n)*8,FY-2-rnd(i*3+g.n)*7,3,2);},.8);
  L.forEach((q,i)=>{g.cut(t,q,124,88,24,i%2?'#fff':COL.rush);g.hit(t,q,136,90-(i%3)*9,COL.rush,.35);});g.hit(t,2.35,220,84,BONE,1.5);gone(g,256,t,3);if(t<2.3)gears(g,x,t<.4?1:t<.7?2:3);}},
rushL:{dur:3.9,keys:[[.3,'Space'],[.45,'Space'],[.6,'Space'],[.75,'Space'],[.9,'Space'],[1.15,'wait'],[2.1,'E']],draw(g,t){
  const L=[.3,.45,.6,.75,.9],x=K(t,[0,104],[.95,112],[2.1,112],[2.2,140]),air=K(t,[2.2,0],[2.5,58],[3.1,0,'in']);
  if(within(t,1.05,2.1)){g.aura(x,86,COL.rush,t,24+P(t,1.05,2.1)*20);}
  g.rival(hurt(t,L,air>2?'hurt':within(t,1.45,1.6)?'wind':within(t,1.6,2.1)?'slash':t>1.05&&t<1.45?'block':idle(t)),K(t,[0,142],[1.5,142],[1.65,160],[2.2,160],[3,238]),{y:air,flip:true});
  if(within(t,1.6,1.8))g.cut(t,1.6,136,72,28,BONE,true,-.6);
  g.sp('rush',within(t,1.05,2.1)?'block':L.some(q=>within(t,q,q+.09))||within(t,2.1,2.35)?'slash':idle(t),x-(within(t,1.55,2.1)?14:0));
  L.forEach((q,i)=>{g.cut(t,q,124,88,24,i%2?'#fff':COL.rush);g.hit(t,q,136,90-(i%3)*9,COL.rush,.35);});if(within(t,2.1,2.3))g.streak(80,x,100,COL.rush);g.hit(t,2.2,160,84,COL.rush,2.4);if(t<2.2)gears(g,x-(within(t,1.55,2.1)?14:0),t<.4?1:t<.7?2:3);}},
grapX:{dur:3.8,keys:[[.35,'Space'],[1,'Space']],draw(g,t){
  const held=within(t,.5,2.2),rx=t<.5?K(t,[0,190],[.35,190],[.5,178]):held?176:K(t,[2.2,176],[2.6,214]),x=132+(within(t,1,1.14)?9:0)+K(t,[2.15,0],[2.5,-6]);
  if(held)g.aura(rx,86,COL.grap,t,30);
  g.rival(held?'hurt':idle(t),rx,{y:held?14:K(t,[2.2,14],[2.4,0,'in'])});
  g.rival(within(t,1.95,2.1)?'wind':within(t,2.1,2.35)||within(t,2.6,2.8)?'slash':t>.9&&t<1.95?run(t):idle(t),K(t,[.9,20],[1.9,82,'lin'],[2.1,92]),{...R,flip:false});
  g.sp('grap',within(t,.2,.35)?'wind':within(t,.35,.55)||within(t,1,1.14)?'slash':within(t,2.1,3.3)?'hurt':held?'block':idle(t*.6),x);
  if(held)g.ring(rx-12,72,8+Math.sin(t*20),COL.grap,.8,2);g.hit(t,.45,170,76,COL.grap,.6);g.hit(t,1,168,66,COL.grap,1);g.hit(t,2.12,116,84,BONE,1.9);g.hit(t,2.62,118,80,BONE,1.2);}},
grapL:{dur:4.3,keys:[[.35,'Space'],[.85,'Space'],[1.25,'let go'],[2.35,'Q']],draw(g,t){
  const held=within(t,.5,1.25),rx=t<.5?K(t,[0,190],[.35,190],[.5,178]):K(t,[1.25,176],[1.9,250],[2.45,250],[2.75,74,'in'],[3.3,52]),ax=K(t,[.9,16],[2.2,80,'lin'],[2.75,80],[3.3,40]),on=t>.85&&t<3.2;
  if(on)g.aura(rx,86,COL.grap,t,30);if(within(t,2.35,2.8))g.glow(c=>{for(let i=0;i<6;i++){c.strokeStyle=i%2?COL.grap:'#ffd0d6';c.lineWidth=2;c.beginPath();c.moveTo(rx,86);c.quadraticCurveTo(150,26+i*22+Math.sin(t*44+i)*7,ax,86);c.stroke();}});
  g.rival(held||t>2.45&&t<3.6?'hurt':t>1.25&&t<1.9?run(t):idle(t),rx,{y:held?14:K(t,[1.25,14],[1.45,0,'in'],[2.45,0],[2.6,34],[2.75,10],[3,34],[3.4,0,'in']),rot:within(t,2.45,2.75)?-(t-2.45)*9:0,flip:t<1.25||t>1.9});
  g.rival(t>2.72&&t<3.6?'hurt':within(t,2.05,2.72)?'wind':t>.9&&t<2.05?run(t):idle(t),ax,{...R,flip:false,y:K(t,[2.75,0],[3,30],[3.4,0,'in'])});
  g.sp('grap',within(t,.2,.35)?'wind':within(t,.35,.55)||within(t,.85,1)?'slash':held?'block':within(t,2.2,2.35)?'wind':within(t,2.35,2.9)?'slash':idle(t*.6),132+(within(t,.85,1)?9:0),{y:K(t,[2.5,0],[2.65,10],[2.85,0])});
  if(held)g.ring(rx-12,72,8+Math.sin(t*20),COL.grap,.8,2);g.hit(t,.45,170,76,COL.grap,.6);g.hit(t,.87,168,66,COL.grap,1);g.hit(t,2.36,146,76,COL.grap,.8);g.hit(t,2.75,78,84,COL.grap,2.5);}},
assX:{dur:3.8,keys:[[.3,'Space'],[.7,'Space'],[1.1,'Space']],draw(g,t){
  const x=K(t,[0,92],[.3,92],[.4,208],[.7,208],[.8,92],[1.1,92],[1.2,208],[2,208],[2.5,262]),mv=[.3,.7,1.1].find(q=>within(t,q,q+.12)),lost=t>1.96;
  if(mv!=null)g.streak(92,210,100,COL.ass);const rx=K(t,[1.45,150],[1.85,182,'lin']);
  g.rival(within(t,1.8,1.93)?'wind':within(t,1.93,2.2)?'slash':t>1.45&&t<1.8?run(t):idle(t),rx,{flip:t<1.3});
  for(let i=0;i<3;i++)if(t>[.36,.76,1.16][i])wound(g,rx+(lost?0:0),i,lost?1-P(t,1.96,2.5):1);
  g.sp('ass',mv!=null?'blink':lost&&t<3.2?'hurt':within(t,1.4,1.95)?'block':idle(t),x,{flip:within(t,.4,.75)||within(t,1.2,1.96),y:K(t,[1.96,0],[2.2,34],[2.6,0,'in']),rot:within(t,1.96,2.6)?(t-1.96)*7:0});
  g.hit(t,1.95,204,80,BONE,2.3);if(lost)g.glow(c=>{const p=P(t,1.96,2.8);c.fillStyle=COL.ass;for(let i=0;i<16;i++)c.fillRect(rx-20+rnd(i)*40,FY-30-rnd(i*3)*34+p*40,2,2);},1-P(t,1.96,2.8));}},
assL:{dur:4.6,keys:[[.3,'Space'],[.7,'Space'],[1.1,'Space'],[2.75,'E']],draw(g,t){
  const x=K(t,[0,92],[.3,92],[.4,208],[.7,208],[.8,92],[1.1,92],[1.2,214],[1.6,214],[2.3,178,'lin']),mv=[.3,.7,1.1].find(q=>within(t,q,q+.12)),op=[2.9,3,3.1],air=K(t,[3.1,0],[3.45,58],[4.1,0,'in']);
  if(mv!=null)g.streak(92,210,100,COL.ass);
  g.rival(t>2.88&&t<4.1?'hurt':within(t,2.45,2.88)?'wind':idle(t),K(t,[3.1,146],[3.9,70]),{y:air,flip:t<1.3});
  for(let i=0;i<3;i++)if(t>[.36,.76,1.16][i]&&t<op[i]+.08)wound(g,146,i,1,t>2.75);
  g.sp('ass',mv!=null?'blink':t>1.6&&t<2.3?run(t*.4):t>=2.3&&t<3.4?'block':idle(t),x,{flip:within(t,.4,.75)||t>1.2});if(within(t,2.35,2.85))g.ring(x-8,84,30*(1-P(t,2.35,2.85))+4,'#fff',.8,2);
  op.forEach((q,i)=>g.hit(t,q,146+(i-1)*12,84-(i-1)*10-air*.6,COL.ass,1.5+i*.6));}},
anchX:{dur:4,edge:236,keys:[[.35,'Space'],[1.05,'Space']],draw(g,t){
  const hx=K(t,[.4,96],[.62,186,'lin']),rx=K(t,[0,190],[1.05,190],[1.3,180],[1.55,184],[1.95,252],[2.6,262]),ry=K(t,[1.5,0],[1.75,34],[2.05,4,'in'],[2.6,-110,'in']),x=K(t,[1.7,84],[2.35,236,'in'],[2.8,254]),y=K(t,[1.7,0],[2,10],[2.35,0],[2.95,-110,'in']),off=t>1.7;
  const by=FY-ry-40,ay=FY-y-42;if(within(t,.4,.62)){g.chain(92,82,hx,82);g.hook(hx,82);}else if(t>.62&&t<2.9)g.chain(x+6,ay,rx-4,by,COL.anch,t<1.4?8:0);
  g.rival(within(t,.62,.8)||within(t,1.05,1.3)?'hurt':within(t,1.35,1.55)?run(t):t>1.55?'jump':idle(t),rx,{y:ry,flip:t<1.3});
  g.sp('anch',off?'hurt':atk(t,[.4,1.05],idle(t*.7)),x,{y,rot:off?P(t,1.7,2.6)*1.3:0});
  if(within(t,1.75,2.4))g.glow(c=>{c.fillStyle=COL.anch;for(let i=0;i<9;i++)c.fillRect(x-12-i*8,FY-2-rnd(i+g.n)*6,4,2);},.8);
  g.hit(t,.62,188,82,COL.anch,.6);g.hit(t,1.7,92,82,BONE,1.1);gone(g,258,t,2.75);}},
anchL:{dur:3.8,keys:[[.35,'Space'],[1,'wait'],[2,'E']],draw(g,t){
  const hx=K(t,[.4,70],[.62,146,'lin']),rx=K(t,[0,150],[1.25,150],[2.05,238,'lin'],[2.2,240],[2.9,276]),x=K(t,[1.45,58],[2.12,206,'in']),y=K(t,[1.45,0],[1.8,30],[2.12,0,'in']),air=K(t,[2.14,0],[2.45,60],[3,0,'in']);
  if(within(t,.4,.62)){g.chain(66,82,hx,82);g.hook(hx,82);}else if(t>.62&&t<2.12)g.chain(x+6,80-y,rx-4,82,COL.anch,t<1.25?9:0);
  if(within(t,1.5,2.12))g.streak(x-80,x,100-y,COL.anch);
  g.rival(within(t,.62,.8)||t>2.12&&t<3?'hurt':t>1.25&&t<2.12?run(t):idle(t),rx,{flip:t<1.2,y:air});
  g.sp('anch',atk(t,[.4,2.08],within(t,1.45,2)?'jump':idle(t*.7)),x,{y});g.cut(t,2.06,222,80,42,COL.anch);g.hit(t,.62,148,82,COL.anch,.6);g.hit(t,2.13,238,82,COL.anch,2.7);}},
bounX:{dur:3.8,keys:[[.3,'Space'],[.85,'Space'],[1.4,'Space']],draw(g,t){
  const L=[.3,.85],rx=K(t,[.3,150],[.5,168],[.85,168],[1.05,196],[1.25,196],[1.75,104,'lin']);
  if(t<2){const r=t<.3?50:t<.85?66:88;g.c.globalAlpha=.8;g.c.fillStyle=COL.boun;g.c.fillRect(74+r-3,FY-2,8,4);g.c.globalAlpha=.25;g.c.fillRect(74,FY-1,r,2);g.c.globalAlpha=1;}
  g.rival(hurt(t,L,within(t,1.25,1.75)?'blink':within(t,1.95,2.1)?'wind':within(t,2.1,2.3)||within(t,2.4,2.55)||within(t,2.7,2.9)?'slash':idle(t)),rx+K(t,[2.1,0],[2.8,18]),{...R,y:0});
  if(within(t,1.28,1.72))g.streak(rx,rx+60,104,BONE);
  g.sp('boun',atk(t,L,within(t,1.35,2)?'slash':t>2.1&&t<3.2?'hurt':idle(t)),74+K(t,[2.1,0],[2.8,-22]));
  L.forEach((q,i)=>{const z=i?192:148;g.glow(c=>{c.fillStyle=COL.boun;c.fillRect(92,80,(z-92)*(1-P(t,q,q+.22)),3);},within(t,q,q+.22)?1:0);g.hit(t,q+.03,z,82,COL.boun,.9+i*.3);});g.glow(c=>{c.fillStyle=COL.boun;c.fillRect(92,80,122,3);},within(t,1.4,1.95)?.7:0);
  g.hit(t,2.12,90,84,BONE,1.1);g.hit(t,2.42,88,78,BONE,1.1);g.hit(t,2.72,84,84,BONE,1.7);}},
bounL:{dur:3.9,edge:240,keys:[[.35,'Space'],[1.05,'↓'],[2.05,'E']],draw(g,t){
  const rx=K(t,[.35,130],[.55,112],[.95,100],[1.55,206,'lin'],[1.85,214],[2.12,214],[2.5,262]),ry=K(t,[2.12,0],[2.35,26],[3,-110,'in']),x=K(t,[0,190],[1.05,190],[1.25,176],[1.9,176],[2.1,188]),duck=within(t,1.05,1.75);
  g.rival(hurt(t,[.37],within(t,.95,1.6)?'blink':within(t,1.6,2.1)?'slash':t>2.1?'hurt':idle(t)),rx,{...R,y:ry,flip:false,rot:t>2.2?(t-2.2)*4:0});if(within(t,1,1.55))g.streak(rx-60,rx,104,BONE);
  if(duck)g.glow(c=>{c.strokeStyle=COL.boun;c.lineWidth=3;c.beginPath();c.moveTo(150,64);c.quadraticCurveTo(176,64+P(t,1.05,1.3)*44,204,64);c.stroke();});
  g.sp('boun',duck?'block':atk(t,[.37,2.1],idle(t)),x,{flip:t<1.4,a:duck?.75:1});g.hit(t,.38,136,82,COL.boun,.9);g.cut(t,2.1,206,82,34,COL.boun);g.hit(t,2.13,220,82,COL.boun,2.2);gone(g,258,t,2.75);}},
wardX:{dur:4,keys:[[.3,'Q'],[.95,'Q'],[1.6,'Q']],draw(g,t){
  const x=206;wall(g,254,eo(P(t,.35,.6)));wall(g,118,eo(P(t,1,1.25)));if(within(t,1.65,2.2))g.ring(230,84,P(t,1.65,2.2)*30,COL.ward,1-P(t,1.65,2.2),3);
  const L=[2.35,2.65,2.95],bx=K(t,[2.35,x],[2.5,226],[2.95,226],[3.05,232]);
  g.rival(L.some(q=>within(t,q,q+.16))?'slash':within(t,2.1,2.35)?'wind':t>1.3&&t<2.1?run(t*.6):idle(t),K(t,[0,160],[1.3,158],[2.1,176,'lin'],[2.6,192]),{flip:false});
  g.sp('ward',t>2.35&&t<3.6?'hurt':within(t,1.75,2.35)?'block':atk(t,[.35,1,1.65],idle(t*.8)),bx,{flip:t>.7});
  g.hit(t,2.37,204,84,BONE,1);g.hit(t,2.67,218,78,BONE,1);g.hit(t,2.97,226,84,BONE,1.9);}},
wardL:{dur:3.9,keys:[[.3,'Q'],[1.35,'wait'],[2.1,'E']],draw(g,t){
  const up=eo(P(t,.35,.6)),b=2.12;if(t<b)wall(g,164,up,t>1.8);
  g.rival(t>b&&t<3.2?'hurt':t>.8&&t<1.2?run(t):within(t,1.2,b)?'block':idle(t),K(t,[.8,236],[1.2,192],[b,192],[2.9,262]),{y:K(t,[b,0],[2.45,54],[3.1,0,'in']),flip:t>1.2||t<.8});
  if(within(t,1.55,2.1))g.ring(112,84,(1-P(t,1.55,2.1))*46+4,COL.ward,.9,3);
  g.sp('ward',within(t,1.5,2.05)?'wind':atk(t,[.35,2.1],idle(t*.8)),92+K(t,[2,0],[2.12,34],[2.8,34]));shards(g,t,b,164,1);g.hit(t,b,164,80,COL.ward,2.3);g.hit(t,b+.1,204,80,COL.ward,1.4);}},
hexX:{dur:4,keys:[[2.1,'Space']],draw(g,t){
  const L=[.5,.9,1.3],n=L.filter(q=>t>q).length,x=K(t,[.5,120],[1.4,106],[2.1,106],[2.7,48]);if(n&&t<2.15)g.aura(x,86,COL.hex,t,14+n*12);
  g.rival([...L,2].some(q=>within(t,q,q+.16))?'slash':[...L,2].some(q=>within(t,q-.14,q))?'wind':idle(t),K(t,[0,156],[.5,150],[1.4,138],[1.9,138],[2.05,128]));
  g.sp('hex',hurt(t,L,t>2.05&&t<3.4?'hurt':within(t,1.65,2.05)?'wind':idle(t)),x,{y:K(t,[2.05,0],[2.35,44],[2.9,0,'in']),rot:within(t,2.05,2.9)?-(t-2.05)*5:0});
  L.forEach(q=>g.hit(t,q,x+14,84,BONE,.7));g.hit(t,2.05,116,82,BONE,2.4);if(t>2.05)g.glow(c=>{const p=P(t,2.05,2.9);c.fillStyle=COL.hex;for(let i=0;i<30;i++){const a=rnd(i)*6.28;c.fillRect(110+Math.cos(a)*p*80,80+Math.sin(a)*p*50+20*p,2,2);}},1-P(t,2.05,2.9));}},
hexL:{dur:4.8,keys:[[.35,'hold Space'],[1.1,'← → ?'],[2.75,'E']],draw(g,t){
  const own=within(t,.7,2.8),x=K(t,[1,150],[1.35,122],[1.6,122],[2,166],[2.4,140]),y=K(t,[1.55,0],[1.75,30],[1.98,0,'in']),b=2.8;if(own){g.aura(x,86-y,COL.hex,t,38);g.ring(x,86-y,32+Math.sin(t*14)*3,COL.hex,.8,2);}
  [[64,false,'boun',1.5],[240,true,'rush',1.75]].forEach(([rx,f,k,q],i)=>{const d=i?1:-1,on=t>3.05&&t<4.6;if(on)g.aura(rx,86,COL.hex,t+i,34);g.rival(within(t,b+.22,b+.6)?'hurt':on?((t*9%1)<.5?'run0':'run1'):within(t,q,q+.2)?'slash':within(t,q-.15,q)?'wind':idle(t+i),rx+(within(t,q-.1,q+.3)?-d*22:0)+(on?d*P(t,3.2,4.4)*18:0),{k,flip:on?!f:f});});
  g.sp('hex',within(t,.35,.8)?'block':within(t,1,1.55)||within(t,2,2.4)?run(t):y>2?'jump':atk(t,[b],idle(t)),x,{y,flip:within(t,1,1.9)});g.hit(t,.7,150,84,COL.hex,.7);g.hit(t,b,x,84,COL.hex,1.6);const p=P(t,b,b+.5);if(p>0)g.ring(x,84,p*150,COL.hex,1-p,7);g.hit(t,b+.22,64,84,COL.hex,1);g.hit(t,b+.22,240,84,COL.hex,1);}},
echoX:{dur:3.8,keys:[[.5,'Space'],[1.3,'Space']],draw(g,t){
  const k=[.5,1.3],e=[.5,.8,1.3,1.6],hop=e.reduce((m,q)=>Math.max(m,Math.sin(P(t,q-.1,q+.2)*3.14)),0),b=2.1;
  g.sp('echo',t>b&&t<3?'hurt':atk(t,k.map(q=>q+.3),'idle0'),58-K(t,[b,0],[2.6,20]),{tint:COL.echo,ta:.85,a:t>b?.7*(1-P(t,b,b+.5)):.7});
  g.rival(within(t,b-.15,b)?'wind':within(t,b,b+.22)?'slash':hop>.05?'jump':idle(t),150+K(t,[1.75,0],[2.05,-14]),{y:hop*24,rot:0});
  g.sp('echo',t>b&&t<3.2?'hurt':atk(t,k,idle(t)),108-K(t,[b,0],[2.7,40]),{y:K(t,[b,0],[2.35,22],[2.7,0,'in'])});
  k.forEach(q=>{g.cut(t,q,134,100,28,'#fff');g.cut(t,q+.3,92,100,28,COL.echo);g.streak(84,130,FY-4,COL.echo,within(t,q+.3,q+.42)?.7:0);});g.hit(t,b,122,82,BONE,2.1);}},
echoL:{dur:3.8,keys:[[.5,'↑ Space'],[.78,'↓ Space'],[1.7,'↑ Space'],[1.98,'↓ Space']],draw(g,t){
  const h=[.8,2],air=K(t,[2.02,0],[2.4,52],[3,0,'in']);
  g.sp('echo',atk(t,[.8,2],'idle0'),200,{tint:COL.echo,ta:.85,a:.8,flip:true});g.rival(hurt(t,[.8,.95,2,2.15],air>2?'hurt':within(t,.35,2)?'block':idle(t)),154+K(t,[2.02,0],[2.8,-60]),{y:air,flip:true});
  g.sp('echo',atk(t,[.5,.8,1.7,2],idle(t)),108);[.5,1.7].forEach(q=>{g.cut(t,q,136,64,28,'#fff',false,-.8);g.ring(144,66,P(t,q,q+.2)*16,'#fff',within(t,q,q+.2)?.8:0,2);});h.forEach((q,i)=>{g.cut(t,q,178,64,32,COL.echo,true,-.8);g.cut(t,q,136,108,32,'#fff',false,.8);g.hit(t,q,152,106,'#fff',.7+i*.6);g.hit(t,q+.02,160,68,COL.echo,.8+i*1.2);});}},
spotX:{dur:4,keys:[[.35,'Space'],[1.05,'Space'],[1.75,'Space']],draw(g,t){
  const o=(a,b)=>Math.min(eo(P(t,a,a+.12)),1-P(t,b,b+.16));let x=84,f=false,vis=true,y=0;for(const s of[[.35,.62,204,true],[1.05,1.35,84,false],[1.75,2.4,228,true]]){if(t>=s[1]){x=s[2];f=s[3];}else if(t>=s[0]+.06)vis=false;}
  if(t>2.45){x=K(t,[2.45,228],[2.9,272]);y=K(t,[2.45,0],[2.7,30],[3.1,0,'in']);}
  g.vortex(84,82,24,o(.35,.5),t);g.vortex(204,82,20,o(.5,.75),t);g.vortex(204,82,22,o(1.05,1.2),t);g.vortex(84,82,28,o(1.15,1.5),t);g.vortex(84,82,24,o(1.75,1.9),t);g.vortex(232,80,40,o(1.85,2.6),t);
  g.rival(hurt(t,[.68,1.42],within(t,2.25,2.42)?'wind':within(t,2.42,2.7)?'slash':t>1.85&&t<2.2?run(t):idle(t)),K(t,[0,148],[1.85,148],[2.2,196,'lin']),{flip:t<.55||within(t,1.2,1.85)});
  if(vis)g.sp('tear0',t>2.42&&t<3.2?'hurt':[.62,1.35].some(q=>within(t,q,q+.24))?'slash':idle(t),x,{flip:f,y});
  g.cut(t,.66,176,82,28,COL.spot,true);g.hit(t,.68,158,82,COL.spot,.8);g.cut(t,1.4,118,82,30,COL.spot);g.hit(t,1.42,138,82,COL.spot,1);g.hit(t,2.45,222,82,BONE,2.3);}},
spotL:{dur:3.8,keys:[[.35,'Space'],[.6,'let go'],[1.9,'E']],draw(g,t){
  const o=(a,b)=>Math.min(eo(P(t,a,a+.12)),1-P(t,b,b+.16)),air=K(t,[1.95,0],[2.3,54],[2.9,0,'in']);
  g.vortex(66,82,24,o(.35,.6),t);g.vortex(232,80,38,o(.5,2),t);
  g.rival(within(t,1.95,2.95)?'hurt':within(t,1.2,1.45)?'wind':within(t,1.45,1.9)?'slash':t>.65&&t<1.2?run(t):idle(t),K(t,[0,144],[.65,144],[1.2,180,'lin'],[1.95,184],[2.7,262]),{flip:t<.62,y:air});if(within(t,1.45,1.7))g.cut(t,1.45,206,82,26,BONE);
  g.sp('tear0',within(t,.35,.65)?'block':within(t,1.05,1.7)?run(t*.6):atk(t,[1.93],idle(t)),K(t,[0,84],[1,84],[1.75,142,'lin'],[1.95,158]));g.cut(t,1.93,174,82,36,COL.spot);g.hit(t,1.96,186,82,COL.spot,2.5);}}
});
