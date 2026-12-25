/* One little scene per idea. t = seconds. */
const within=(t,a,b)=>t>=a&&t<b;
const atk=(t,ts,def)=>{for(const x of ts){if(within(t,x-.1,x))return'wind';if(within(t,x,x+.17))return'slash';}return def;};
const hurt=(t,ts,def)=>{for(const x of ts)if(within(t,x,x+.24))return'hurt';return def;};
const DEMO={
echo:{dur:3.9,keys:[[.35,'Q'],[1.45,'Space'],[1.8,'Space'],[2.15,'Space'],[2.75,'E']],draw(g,t){
  const x=K(t,[0,88],[.55,88],[1.15,214]),k=[1.45,1.8,2.15,2.75],air=K(t,[2.75,0],[3.15,46],[3.6,0,'in']);
  g.sp('echo',t<.55?idle(t):atk(t,k,'idle0'),88,{tint:COL.echo,ta:.85,a:t>.4?.72:0});
  g.rival(hurt(t,[1.45,1.55,1.8,1.9,2.15,2.25],air>2?'hurt':idle(t)),150+Math.sin(t*90)*(k.some(q=>within(t,q,q+.2))?2:0),{y:air});
  if(within(t,.55,1.1))g.streak(x-50,x,100,COL.echo,.8);
  g.sp('echo',within(t,.55,1.15)?'jump':atk(t,k,idle(t)),x,{flip:t>1.15,y:Math.sin(P(t,.55,1.15)*3.14)*34});
  k.forEach((q,i)=>{g.cut(t,q,186,86,32,'#fff',true);g.cut(t,q+.1,116,86,32,COL.echo,false);if(i<3){g.hit(t,q,160,88,COL.echo,.5);g.hit(t,q+.1,142,82,COL.echo,.5);}});g.hit(t,2.75,150,84,COL.echo,1.7);}},
rush:{dur:3.8,keys:[[.3,'Space'],[.5,'Space'],[.7,'Space'],[1,'Q'],[1.35,'Space'],[1.5,'Space'],[1.65,'Space'],[1.9,'Q'],[2.2,'Space'],[2.32,'Space'],[2.44,'Space'],[2.75,'E']],draw(g,t){
  const L=[.3,.5,.7,1.35,1.5,1.65,2.2,2.32,2.44],x=K(t,[0,112],[1,112],[1.18,186],[1.9,186],[2.02,112]),fl=t>1.18&&t<2.02,gear=t<.3?0:t<1?1:t<1.9?2:3,air=K(t,[2.75,0],[3.05,52],[3.5,0,'in']);
  g.rival(hurt(t,L,air>2?'hurt':idle(t)),149+K(t,[2.75,0],[3.3,70]),{y:air});
  if(within(t,1,1.2))g.streak(112,x,100,COL.rush);if(within(t,1.9,2.1))g.streak(186,x,100,COL.rush);
  g.sp('rush',within(t,1,1.18)||within(t,1.9,2.02)?'blink':atk(t,[2.75],L.some(q=>within(t,q,q+.1))?'slash':idle(t)),x,{flip:fl});
  L.forEach((q,i)=>{g.cut(t,q,fl?172:128,90-(i%3)*7,20+gear*3,i%2?'#fff':COL.rush,fl,(i%3-1)*.4);g.hit(t,q,149,92-(i%3)*10,COL.rush,.32+gear*.1);});g.hit(t,2.75,150,84,COL.rush,1.9);
  for(let i=0;i<3;i++){g.c.fillStyle=i<gear&&t<2.75?COL.rush:'#2a2840';const y=40-i*6;g.c.beginPath();g.c.moveTo(x-8,y);g.c.lineTo(x,y-5);g.c.lineTo(x+8,y);g.c.lineTo(x,y-2);g.c.fill();}}},
grap:{dur:4.2,keys:[[.45,'Space'],[1.05,'Space'],[1.45,'Space'],[2.45,'→ E']],draw(g,t){
  const x=K(t,[0,86],[1.6,86],[2.3,118,'lin']),held=within(t,.55,2.55),rx=t<.55?K(t,[0,136],[.45,136],[.55,128]):held?x+44+(t>2.3?K(t,[2.3,0],[2.42,-26],[2.55,10]):0):K(t,[2.55,172],[2.85,232,'lin'],[3.3,262]),ry=held?16:K(t,[2.55,24],[2.85,14],[3.3,0]);
  g.rival(t>2.85?'hurt':idle(t+1),K(t,[2.85,244],[3.3,276]),{k:'rush',y:K(t,[2.85,0],[3.1,30],[3.5,0,'in'])});
  g.rival(held||t>2.55&&t<3.5?'hurt':idle(t),rx,{y:ry,rot:t>2.55&&t<2.9?(t-2.55)*9:0});
  const bx=within(t,1.05,1.2)||within(t,1.45,1.6)?9:0;g.sp('grap',within(t,.3,.45)?'wind':within(t,1.6,2.3)?run(t*.5):within(t,2.3,2.5)?'wind':within(t,.45,.6)||bx||within(t,2.5,2.8)?'slash':held?'block':idle(t*.6),x+bx);
  if(held)g.ring(rx-12,72,8+Math.sin(t*20),COL.grap,.8,2);g.hit(t,.5,124,76,COL.grap,.6);g.hit(t,1.05,122,64,COL.grap,.9);g.hit(t,1.45,122,64,COL.grap,1.1);if(within(t,2.55,2.85))g.streak(150,rx,96,COL.grap);g.hit(t,2.85,238,84,COL.grap,2);}},
ass:{dur:4.3,keys:[[.3,'Space'],[.62,'Space'],[.94,'Space'],[2.5,'E']],draw(g,t){
  const x=K(t,[0,92],[.3,92],[.4,208],[.62,208],[.72,92],[.94,92],[1.04,222],[1.4,222],[2.4,258,'lin']),mv=[.3,.62,.94].find(q=>within(t,q,q+.12)),ws=[[134,70,166,98],[164,64,138,100],[132,92,168,78]],op=[2.62,2.74,2.86],air=K(t,[2.86,0],[3.2,40],[3.7,0,'in']);
  g.rival(t>2.6&&t<3.8?'hurt':within(t,1.1,2.5)?idle(t*.7):'idle0',150,{y:air});
  if(mv!=null)g.streak(92,210,100,COL.ass);
  ws.forEach((w,i)=>{if(t<[.36,.68,1][i]||t>op[i]+.1)return;const c=g.c;c.strokeStyle='#07060c';c.lineWidth=4;c.beginPath();c.moveTo(w[0],w[1]);c.lineTo(w[2],w[3]);c.stroke();c.strokeStyle=t>2.5?'#fff':COL.ass;c.lineWidth=1.6;c.stroke();});
  g.sp('ass',mv!=null?'blink':within(t,1.4,2.4)?run(t*.45):within(t,2.4,2.6)?'block':within(t,.4,.62)?'slash':idle(t),x,{flip:within(t,.4,.7)});
  op.forEach((q,i)=>g.hit(t,q,(ws[i][0]+ws[i][2])/2,(ws[i][1]+ws[i][3])/2-air*.6,COL.ass,1.1+i*.35));}},
boun:{dur:4.1,keys:[[.3,'Q'],[1,'Space'],[1.25,'Space'],[1.5,'Space'],[2.25,'hold E']],draw(g,t){
  const L=[1,1.25],up=eo(P(t,.35,.6)),rx=K(t,[0,150],[1.5,150],[1.8,232],[1.9,238],[2.28,136,'in'],[2.65,250],[3,262]),bow=Math.max(0,rx-226)*(t<2.1?1:0),c=g.c;
  if(up>0){for(const q of[0,1,2]){c.strokeStyle='#07060c';c.lineWidth=5;c.beginPath();c.moveTo(236,FY);c.quadraticCurveTo(236+bow*2,FY-40*up-q*4,236,FY-86*up);c.stroke();}c.strokeStyle=COL.boun;c.lineWidth=2.5;c.stroke();g.glow(k=>{k.strokeStyle=COL.boun;k.lineWidth=7;k.globalAlpha=.25;k.beginPath();k.moveTo(236,FY);k.quadraticCurveTo(236+bow*2,FY-40*up,236,FY-86*up);k.stroke();});c.fillStyle=COL.boun;c.fillRect(232,FY-90*up,8,5);}
  if(within(t,1.95,2.28))g.streak(rx,rx+50,100,'#fff');
  g.rival(within(t,1,3.3)?hurt(t,[...L,1.5,1.7,1.9,2.1,2.28,2.5,2.7,2.9,3.1],'hurt'):idle(t),rx,{k:'rush',y:K(t,[1.5,0],[1.7,16],[1.9,10],[2.28,6],[2.6,40],[3.1,0,'in'])});
  g.sp('boun',within(t,.3,.5)?'slash':within(t,1.7,2.26)?'block':atk(t,[...L,1.5],within(t,2.26,2.6)?'blink':idle(t)),84);
  L.forEach(q=>{g.cut(t,q,116,84,30,COL.boun);g.hit(t,q,140,86,COL.boun,.5);});g.hit(t,1.5,144,84,COL.boun,.9);g.ring(238,84,P(t,1.88,2.2)*46,COL.boun,t>1.88?1-P(t,1.88,2.2):0,3);g.hit(t,2.28,128,82,COL.boun,2);if(within(t,1.7,2.26))g.ring(92,82,34+Math.sin(t*30)*2,COL.boun,.7);}},
ward:{dur:4.1,keys:[[.3,'Q'],[1.05,'Space'],[1.35,'Space'],[1.65,'Space'],[2.5,'E']],draw(g,t){
  const up=eo(P(t,.35,.6)),rx=K(t,[0,150],[1.65,150],[1.85,196],[2.15,182],[2.52,182],[2.95,108]),c=g.c,L=[1.05,1.35,1.65],sh=t>2.52;
  if(up>0&&!sh){c.fillStyle='#07060c';c.fillRect(208,FY-82*up-2,24,82*up+2);const gr=c.createLinearGradient(210,0,230,0);gr.addColorStop(0,'#cfe4ff');gr.addColorStop(.3,'#4a8aff');gr.addColorStop(1,'#1a3a8a');c.fillStyle=gr;c.fillRect(210,FY-82*up,20,82*up);c.fillStyle='#ffffff66';for(let i=0;i<5;i++)c.fillRect(212+i*3,FY-76*up+i*15,3,8);if(t>1.85){c.strokeStyle='#fff';c.lineWidth=1.5;c.beginPath();c.moveTo(210,70);c.lineTo(219,82);c.lineTo(214,94);c.lineTo(226,108);c.stroke();}}
  g.rival(hurt(t,[...L,1.85,2.55,2.75,2.95],idle(t)),rx,{y:K(t,[2.52,0],[2.75,34],[3.2,0,'in'])});
  g.sp('ward',atk(t,[.35,...L,2.5],idle(t*.8)),92+K(t,[1.55,0],[1.7,24],[2.3,24]));
  L.forEach((q,i)=>g.hit(t,q,140,88,COL.ward,i<2?.45:.9));g.hit(t,1.85,208,84,COL.ward,1);
  if(sh){g.hit(t,2.52,218,80,COL.ward,2);for(let i=0;i<26;i++){const p=P(t,2.52,3.3),a=rnd(i)*6.28,d=eo(p)*(40+rnd(i*7)*110);c.save();c.globalAlpha=1-p;c.translate(218+Math.cos(a)*d-20*p,84+Math.sin(a)*d*.6+40*p*p);c.rotate(a+p*8);c.fillStyle=i%2?'#cfe4ff':COL.ward;c.beginPath();c.moveTo(-6,3);c.lineTo(7,0);c.lineTo(-3,-4);c.fill();c.restore();}g.hit(t,2.62,170,80,COL.ward,1.1);}}},
hexA:{dur:4.6,keys:[[.35,'Space'],[1.3,'Q'],[2,'E'],[2.75,'↑ E']],draw(g,t){bolt(g,t,.4,.85);
  const ry=K(t,[2.05,0],[2.25,12],[2.5,0,'in'],[2.8,0],[3.15,70],[3.8,0,'in']);
  if(t>.85&&t<3.8)g.aura(238,88-ry,COL.hex,t);g.rival(hurt(t,[.85,1,2.05,2.2,2.8,2.95,3.1,3.3,3.5],idle(t)),238+K(t,[2.05,0],[2.4,10]),{y:ry});
  const d=eo(P(t,1.35,1.65));if(d>0&&t<3.9){const dy=K(t,[2.05,0],[2.2,4],[2.4,0],[2.8,0],[3.15,26],[3.8,0,'in']);g.glow(c=>{c.strokeStyle=COL.hex;c.lineWidth=2;c.setLineDash([5,4]);c.lineDashOffset=-t*40;c.beginPath();c.moveTo(136,102-dy);c.quadraticCurveTo(180,20,238,88-ry);c.stroke();c.setLineDash([]);},.9);g.aura(136,106-dy,COL.hex,t,18);g.rival(hurt(t,[2.05,2.2,2.8,3],'idle0'),136,{z:.42*d,y:dy,tint:COL.hex,ta:.5});}
  g.sp('hex',atk(t,[.4,1.35,2.05,2.8],idle(t)),84);g.cut(t,2.05,112,96,34,COL.hex);g.cut(t,2.8,112,92,36,COL.hex,false,-.6);
  g.hit(t,2.05,138,102,COL.hex,.6);g.hit(t,2.1,236,86,COL.hex,1.5);g.hit(t,2.8,138,98,COL.hex,.7);g.hit(t,2.85,240,80,COL.hex,2.1);}},
hexB:{dur:4.6,keys:[[.35,'Space'],[1.2,'Q'],[2.1,'↑ E'],[3.05,'E']],draw(g,t){bolt(g,t,.4,.8,196);
  const y=K(t,[1.25,0],[1.7,112,'in'],[3.1,112],[3.35,0,'in']),up=t>1.45&&t<3.2;if(t>.8&&t<3.4)g.aura(196,FY-Math.min(y,94)-(up?-24:34),COL.hex,t);
  if(within(t,1.25,1.75))g.glow(c=>{c.fillStyle=COL.hex;for(let i=0;i<14;i++)c.fillRect(170+i*4,FY-((t*260+i*37)%120),1.5,20);},.7);
  g.c.fillStyle='#07060c';g.c.fillRect(0,0,W,9);g.c.fillStyle='#6a5cff';g.c.fillRect(0,9,W,1);
  g.rival(hurt(t,[.8,2.15,2.3,3.1,3.35,3.5,3.7],up?run(t*.6):t<1.3?idle(t):'jump'),196+K(t,[1.7,0],[2.1,-22,'lin'],[2.4,-8]),{y,up});
  g.sp('hex',atk(t,[.4,1.25,2.15,3.1],idle(t)),K(t,[1.7,84],[2,150]));g.cut(t,2.15,168,62,44,COL.hex,false,-1);g.hit(t,2.15,176,46,COL.hex,1.2);g.hit(t,3.35,188,FY-6,COL.hex,2.2);if(t>3.35)g.ring(188,FY,P(t,3.35,3.8)*110,COL.hex,1-P(t,3.35,3.8),4);}},
hexC:{dur:4.4,keys:[[.35,'Space'],[1.05,'Q']],draw(g,t){bolt(g,t,.4,.75,150);
  const a=K(t,[0,150],[1.2,150],[1.9,216,'lin'],[2.5,170,'lin']),b=K(t,[0,250],[2,250],[3,218]),on=t<1.9?[a,86]:[b,86],tick=t>1.1&&t<3.1,bl=t<2.4?4:9;
  g.rival(within(t,1.2,2.6)?run(t):idle(t),a,{flip:t>1.9||t<1.2});g.rival(hurt(t,[1.9,3.1,3.3,3.5],within(t,2,3)?run(t):idle(t+1)),b,{k:'rush',y:K(t,[3.1,0],[3.45,60],[4,0,'in'])});
  if(t>.75&&t<3.1){g.aura(on[0],on[1],COL.hex,t,30);if(tick){const p=(t*bl*.5)%1;g.ring(on[0],on[1]-44,9,'#fff',1,2);g.c.fillStyle=p<.5?'#fff':COL.hex;g.c.beginPath();g.c.moveTo(on[0],on[1]-44);g.c.arc(on[0],on[1]-44,8,-1.57,-1.57+6.28*(1-P(t,1.1,3.1)));g.c.fill();}}
  g.hit(t,1.9,234,86,COL.hex,.8);g.sp('hex',atk(t,[.4,1.1],idle(t)),62);g.hit(t,3.1,b,84,COL.hex,2.6);if(t>3.1)g.ring(218,84,P(t,3.1,3.6)*130,COL.hex,1-P(t,3.1,3.6),5);}},
anchA:{dur:5,keys:[[.35,'Space'],[1.35,'E'],[2.75,'Q']],draw(g,t){
  const hx=K(t,[.45,96],[.7,226,'lin'],[.8,226],[1.2,128,'in']),r1=t<1.4?(t<.8?236:hx+10):K(t,[1.4,138],[1.8,222],[2.95,222],[3.9,158,'in'],[4.1,162]),r2=K(t,[2.95,284],[3.9,192,'in']);
  if(within(t,.45,1.3)){g.chain(92,82,hx,80);g.hook(hx+3,80);}
  const pl=eo(P(t,2.8,3)),x=172;if(pl>0&&t<4.5){for(let i=0;i<4;i++){const q=1-((t*1.1+i/4)%1);g.c.save();g.c.translate(x,FY-6);g.c.scale(1,.3);g.c.globalCompositeOperation='lighter';g.c.globalAlpha=1-q*.7;g.c.strokeStyle=COL.anch;g.c.lineWidth=5;g.c.beginPath();g.c.arc(0,0,q*110,t*5+i,t*5+i+5);g.c.stroke();g.c.restore();}g.hook(x,K(t,[2.8,30],[3,FY-12,'in']),COL.anch,1.7);}
  g.rival(hurt(t,[.7,.9,1.1,1.4,1.6,3.95,4.1],within(t,3,3.9)?'block':idle(t)),r1,{y:K(t,[1.4,0],[1.6,30],[1.9,0,'in'])});if(t>2.4)g.rival(within(t,3,4.2)?'block':idle(t),r2,{k:'rush'});
  g.sp('anch',atk(t,[.45,1.4,2.8,3.95],idle(t*.7)),84);g.hit(t,.7,232,80,COL.anch,.6);g.cut(t,1.4,112,84,42,COL.anch);g.hit(t,1.4,134,84,COL.anch,1.9);g.hit(t,2.98,x,FY-10,COL.anch,.9);g.hit(t,3.95,174,92,COL.anch,1.9);}},
anchB:{dur:4.6,keys:[[.35,'hold Q'],[1.95,'Space'],[2.2,'Space'],[2.6,'E']],draw(g,t){
  const hx=K(t,[1,70],[1.22,266,'lin'],[1.36,266],[1.75,104,'in']),rx=t<1.36?276:t<2.65?hx+12:K(t,[2.65,116],[3.1,230]);
  if(t>.4&&t<1){g.ring(60,82,60*(1-P(t,.4,1)),COL.anch,1,3);g.aura(60,86,COL.anch,t,40);}
  if(within(t,1,1.8)){g.chain(66,82,hx,80);g.hook(hx+3,80,COL.anch,1.6);}if(within(t,1.36,1.75))g.streak(hx,hx+90,100,COL.anch);
  g.rival(hurt(t,[1.22,1.4,1.6,1.75,1.95,2.2,2.4,2.65,2.85],idle(t)),rx,{y:K(t,[2.65,0],[2.9,42],[3.4,0,'in'])});
  g.sp('anch',within(t,.35,1)?'wind':atk(t,[1.02,1.98,2.22,2.65],idle(t*.7)),58);g.hit(t,1.22,270,82,COL.anch,1.4);g.hit(t,1.75,108,82,COL.anch,.7);g.hit(t,1.98,108,86,COL.anch,.5);g.hit(t,2.22,108,80,COL.anch,.5);g.hit(t,2.65,112,82,COL.anch,2);}},
anchC:{dur:5.6,edge:232,keys:[[.35,'Space'],[1.1,'Space'],[1.9,'E'],[3.5,'Q']],draw(g,t){
  const T=t-2,ang=K(t,[2,0],[2.9,6.6,'lin']),sw=within(t,2,2.9),fall=P(t,3.85,4.5);let rx,ry=0;
  if(t<.65)rx=196;else if(t<2)rx=K(t,[.65,196],[1.15,196],[1.4,146]);else if(sw){rx=84+Math.cos(ang)*62;ry=34-Math.sin(-ang)*-44;ry=34+Math.sin(ang)*44;}else rx=K(t,[2.9,146],[3.1,160],[3.75,160],[4.1,240,'in'],[4.6,250]);
  if(t>4.1)ry=-ei(P(t,4.1,4.6))*90;const by=FY-ry-40,hx=K(t,[.45,90],[.65,192,'lin']);
  if(t<4.5)g.rival(within(t,2.45,3.1)?'hurt':idle(t+1),K(t,[2.45,196],[2.8,216],[3.2,206]),{k:'rush',y:K(t,[2.45,0],[2.65,36],[3,0,'in'])});
  if(t>=.45&&t<.65){g.chain(90,82,hx,82);g.hook(hx,82);}
  if(t>=.65&&t<4.6){g.chain(90,82,rx-4,by,COL.anch,t<1.1||within(t,1.5,1.9)?10:0);if(t<3.6)g.ring(rx,by,9+Math.sin(t*12)*1.5,COL.anch,1,2);}
  if(t>3.55){const ax=K(t,[3.55,96],[3.85,252]),ay=K(t,[3.55,70],[3.7,44],[4,FY,'in'],[4.5,190,'lin']);g.chain(rx,by,ax,ay-14);g.hook(ax,ay,COL.anch,1.7);}
  if(t<4.7)g.rival(t>.65&&t<4.7&&(sw||t>3.8||hurt(t,[.65,1.2,1.4],0))?'hurt':idle(t),rx,{y:ry,rot:sw?ang*.6:0});
  if(sw)g.ring(84,84,62,COL.anch,.35,9);
  g.sp('anch',atk(t,[.45,1.15,2,3.55],sw?((t*12%1)<.5?'slash':'wind'):idle(t*.7)),84,{flip:sw&&Math.cos(ang)<0});
  g.hit(t,.65,194,82,COL.anch,.6);g.hit(t,1.38,146,84,COL.anch,.8);g.hit(t,2.45,190,80,COL.anch,1.4);g.hit(t,2.9,150,84,COL.anch,1.6);if(t>4.5)g.glow(c=>{const p=P(t,4.5,5.1);c.fillStyle='#5fe8ff';c.fillRect(240,H-130*eo(p),24,140);},1-P(t,4.5,5.1));}},
tear:{dur:4.9,keys:[[.35,'Space'],[.75,'Space'],[1.45,'Q'],[1.95,'Q'],[2.6,'E']],draw(g,t){
  const p=[.4,.8].find(q=>within(t,q-.08,q+.26)),o=p!=null?Math.sin(P(t,p-.08,p+.26)*3.14):0,a=eo(P(t,1.5,1.7))*(1-P(t,4,4.3)),b=eo(P(t,2,2.2))*(1-P(t,4,4.3));
  g.slit(200,72,26,a);g.slit(120,14,26,b,1.57);
  let rx=K(t,[0,150],[2.65,150],[2.9,200,'in']),ry=0,show=true;if(t>=2.9){rx=120;ry=K(t,[2.9,94],[3.25,0,'in']);}
  g.rival(hurt(t,[.4,.55,.8,.95,2.65,2.8,2.95,3.1,3.25,3.4],idle(t)),rx,{y:ry,flip:true,rot:within(t,2.65,2.9)?-.5:0});
  if(p!=null){g.slit(112,80,16,o);g.slit(196,74,16,o);g.sp('tear',99e9?'slash':'',84,{a:0});const c=g.c;c.fillStyle='#07060c';c.fillRect(196-24*o,69,24*o,9);c.fillStyle='#15120f';c.fillRect(196-22*o,71,22*o,5);c.fillStyle='#ffd8b0';c.fillRect(168+4*(1-o),68,8,9);}
  g.sp('tear0',atk(t,[.4,.8,1.5,2,2.65],idle(t)),K(t,[2.3,76],[2.6,106],[3,106],[3.2,92]));
  g.hit(t,.44,168,72,COL.spot,.7);g.hit(t,.84,168,72,COL.spot,.8);g.hit(t,2.65,142,82,COL.spot,1.2);g.hit(t,2.9,200,72,COL.spot,.7);g.hit(t,3.25,122,FY-8,COL.spot,2.1);}},
mag:{dur:4.8,keys:[[.35,'← Space'],[.85,'→ Space'],[1.6,'E'],[3.05,'Q']],draw(g,t){
  const hot='#ff7a2a',cold='#6fc4ff',a=K(t,[0,86],[1.7,86],[1.95,136,'in'],[2.4,112],[3.1,112],[3.45,44]),b=K(t,[0,214],[1.7,214],[1.95,164,'in'],[2.4,188],[3.1,188],[3.45,256]),y=K(t,[1.45,0],[1.75,62],[2.3,0,'in']);
  const same=t>3.05;if(t>.45&&t<3.9)g.aura(a,86,hot,t);if(t>.95&&t<3.9)g.aura(b,86,same?hot:cold,t);
  if(within(t,1.55,1.95))g.glow(c=>{for(let i=0;i<5;i++){c.strokeStyle=i%2?hot:cold;c.lineWidth=2;c.beginPath();c.moveTo(a,86);c.quadraticCurveTo(150,40+i*22+Math.sin(t*40+i)*6,b,86);c.stroke();}});
  g.rival(hurt(t,[.45,1.75,1.95,2.15,3.1,3.3,3.5],idle(t)),a,{flip:false,y:K(t,[1.95,0],[2.1,14],[2.4,0,'in'])});g.rival(hurt(t,[.95,1.75,1.95,2.15,3.1,3.3,3.5],idle(t+1)),b,{k:'rush',y:K(t,[1.95,0],[2.1,14],[2.4,0,'in'])});
  g.sp('mag',y>4?'jump':atk(t,[.45,.95,3.1],idle(t*.8)),150,{flip:t<.75,y});
  g.hit(t,.45,106,86,hot,.6);g.hit(t,.95,194,86,cold,.6);g.hit(t,1.95,150,84,'#ffb06a',2.3);if(t>3.1)g.ring(150,84,P(t,3.1,3.5)*140,hot,1-P(t,3.1,3.5),6);g.hit(t,3.1,150,84,hot,1.5);}},
ric:{dur:4.6,keys:[[.35,'Q'],[.85,'↑'],[1.25,'←'],[1.7,'↓'],[2.35,'E']],draw(g,t){
  const N=[[.45,60,24],[.8,262,60],[1.05,180,112],[1.3,150,34],[1.55,34,84],[1.75,90,112],[1.95,150,34],[2.12,250,100],[2.3,206,112],[2.6,150,30]],pos=u=>{if(u<=N[0][0])return[60,0];for(let i=1;i<N.length;i++)if(u<N[i][0]){const q=P(u,N[i-1][0],N[i][0]);return[lerp(N[i-1][1],N[i][1],q),lerp(N[i-1][2],N[i][2],q)];}return[150+K(u,[2.6,0],[3,-64]),K(u,[2.6,30],[2.8,44],[3.1,0,'in'])];};
  const fly=within(t,.45,2.6),h=[1.3,1.95];g.c.fillStyle='#07060c';g.c.fillRect(0,0,W,7);g.c.fillStyle='#6a5cff';g.c.fillRect(0,7,W,1);
  g.rival(hurt(t,[...h,2.6,2.8,3],idle(t)),150+K(t,[2.6,0],[3.1,72]),{y:K(t,[2.6,0],[2.9,48],[3.4,0,'in'])});
  if(fly)g.glow(c=>{for(let i=1;i<16;i++){const q=pos(t-i*.016),z=1-i/16;c.globalAlpha=z*.6;c.fillStyle=i%2?COL.spot:'#fff';c.beginPath();c.arc(q[0],FY-q[1]-(q[1]>90?0:14),(5+t*4)*z,0,7);c.fill();}});
  const q=pos(t);if(fly)g.sp('ric','blink',q[0],{y:Math.min(q[1],78),rot:t*22,z:.85});else g.sp('ric',within(t,.2,.45)?'block':within(t,2.6,2.75)?'slash':idle(t),q[0],{y:q[1]});
  N.slice(1,-1).forEach((n,i)=>{const e=h.includes(n[0]);g.hit(t,n[0],n[1],Math.max(12,FY-n[2]-(n[2]>90?0:14)),COL.spot,(e?.8:.35)+i*.07);});g.hit(t,2.6,152,86,COL.spot,2.4);}}
};
function bolt(g,t,a,b,x2=238){if(!within(t,a,b)){g.hit(t,b,x2,84,COL.hex,.7);return;}const x=lerp(112,x2,P(t,a,b)),y=78+Math.sin(t*22)*6;g.glow(c=>{for(let i=0;i<12;i++){c.globalAlpha=1-i/12;c.fillStyle=i?COL.hex:'#fff';c.beginPath();c.arc(x-i*5,78+Math.sin((t-i*.012)*22)*6,7-i*.5,0,7);c.fill();}});g.c.fillStyle='#fff';g.c.beginPath();g.c.arc(x,y,3.5,0,7);g.c.fill();}
