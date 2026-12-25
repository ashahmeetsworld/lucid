/* v2.0 scenes: the vortex, the magnet on Grappler, Echo without a teleport. */
Stage.prototype.vortex=function(x,y,r,o,t,flat){if(o<=0)return;const c=this.c,q=r*o;c.save();c.translate(x,y);c.scale(flat==='y'?1:.62,flat==='y'?.36:1);
  c.fillStyle='#07060c';c.beginPath();c.arc(0,0,q*1.18,0,7);c.fill();
  for(let a=0;a<4;a++){for(let i=0;i<15;i++){const u=i/15,ang=t*9+a*1.571+u*3.6,d=q*(1.12-u*.98),s=Math.max(1.2,(1-u)*q*.24);c.fillStyle=u<.12?'#fff0dc':u<.5?'#ff7a2a':u<.8?'#a83a10':'#4a1606';c.fillRect(Math.cos(ang)*d-s/2,Math.sin(ang)*d-s/2,s,s);}}
  c.fillStyle='#07060c';c.beginPath();c.arc(0,0,q*.2,0,7);c.fill();c.restore();
  this.glow(g=>{const k=g.createRadialGradient(x,y,2,x,y,r*1.9);k.addColorStop(0,'#ff7a2a77');k.addColorStop(1,'#ff7a2a00');g.fillStyle=k;g.fillRect(x-r*2,y-r*2,r*4,r*4);},o);};
DEMO.vort={dur:5.6,keys:[[.35,'Space'],[.95,'Space'],[1.5,'Space'],[2.35,'Q'],[2.95,'Q'],[3.6,'E']],draw(g,t){
  /* each Space: in through one, out of another, always from a new side */
  const S=[[.35,84,.62,204,0,true],[.95,204,1.17,150,62,false],[1.5,150,1.72,96,0,false]],o=(a,b)=>Math.min(eo(P(t,a,a+.12)),1-P(t,b,b+.16));
  let x=84,y=0,f=false,a=1,z=1,vis=true;for(const s of S){if(t>=s[2]){x=s[3];y=s[4];f=s[5];}else if(t>=s[0]+.06){vis=false;}}
  if(within(t,1.17,1.5))y=K(t,[1.17,62],[1.42,22,'in'],[1.5,14]);
  const k1=eo(P(t,2.4,2.6))*(1-P(t,4.9,5.2)),k2=eo(P(t,3,3.2))*(1-P(t,4.9,5.2));
  g.vortex(214,78,26,k1,t);g.vortex(118,15,30,k2,t,'y');
  g.vortex(84,82,25,o(.35,.55),t);g.vortex(210,82,25,o(.5,.8),t);g.vortex(204,82,25,o(.95,1.1),t);g.vortex(150,22,27,o(1.05,1.3),t,'y');g.vortex(150,82,22,o(1.5,1.6),t);g.vortex(92,82,25,o(1.6,1.9),t);
  let rx=150,ry=0,show=true;if(t>=3.65){rx=K(t,[3.65,150],[3.9,212,'in']);if(t>=3.92){rx=118;ry=K(t,[3.92,100],[4.3,0,'in']);}}
  g.rival(hurt(t,[.7,1.4,1.8,3.65,3.8,3.95,4.1,4.3,4.5],idle(t)),rx,{y:ry,flip:!(t>.62&&t<1.17),z:within(t,3.78,3.92)?.7:1});
  if(vis)g.sp('tear0',S.some(s=>within(t,s[2],s[2]+.26))?'slash':within(t,3.55,3.82)?'slash':atk(t,[2.4,3],idle(t)),K(t,[0,x],[3.4,x],[3.6,x+22]),{flip:f,y});
  g.cut(t,.66,176,82,30,'#ff7a2a',true);g.hit(t,.68,158,80,COL.spot,.9);g.cut(t,1.36,150,66,32,'#ff7a2a',false,.8);g.hit(t,1.38,150,68,COL.spot,1);g.cut(t,1.76,124,82,32,'#ff7a2a');g.hit(t,1.78,142,80,COL.spot,1.3);
  g.hit(t,3.65,146,82,COL.spot,1);g.hit(t,3.92,214,78,COL.spot,.7);g.hit(t,4.3,120,FY-8,COL.spot,2.2);}};
DEMO.grapM={dur:5.2,keys:[[.4,'Space'],[1,'Space'],[1.4,'Space'],[2.35,'Q']],draw(g,t){
  const red='#ff2a4a',held=within(t,.55,1.6),rx=t<.55?K(t,[0,140],[.4,140],[.55,132]):K(t,[.55,130],[1.45,130],[1.75,172],[2.62,172],[2.86,212,'in'],[3.4,196]),bx=K(t,[0,262],[2.62,262],[2.86,234,'in'],[3.4,252]),on=t>1&&t<3.9,hit=2.86;
  if(on)g.aura(rx,86,red,t,30);if(within(t,1.5,3.9))g.aura(bx,86,red,t+.4,t<2.35?14:30);
  if(within(t,2.35,2.86))g.glow(c=>{for(let i=0;i<6;i++){c.strokeStyle=i%2?red:'#ffd0d6';c.lineWidth=2;c.beginPath();c.moveTo(rx,86);c.quadraticCurveTo((rx+bx)/2,34+i*20+Math.sin(t*44+i)*7,bx,86);c.stroke();}});
  g.rival(hurt(t,[2.62,2.75,2.86,3.05,3.25],idle(t+1)),bx,{k:'rush',y:K(t,[2.86,0],[3.1,26],[3.5,0,'in'])});
  g.rival(held||within(t,1.4,1.8)?'hurt':hurt(t,[2.62,2.75,2.86,3.05,3.25],idle(t)),rx,{y:t<.55?0:held?14:K(t,[1.6,14],[1.85,0,'in'],[2.86,0],[3.1,30],[3.5,0,'in'])});
  g.sp('grap',within(t,.25,.4)||within(t,2.3,2.48)?'wind':within(t,.4,.6)||within(t,1,1.14)||within(t,1.4,1.6)||within(t,2.48,2.95)?'slash':held?'block':idle(t*.6),86+(within(t,1,1.14)||within(t,1.4,1.55)?9:0));
  if(held)g.ring(rx-12,72,8+Math.sin(t*20),red,.8,2);g.hit(t,.5,124,76,red,.6);g.hit(t,1,122,66,red,.9);g.hit(t,1.42,124,70,red,1.2);
  g.hit(t,2.48,124,80,red,1);g.ring(124,80,P(t,2.48,2.8)*90,red,t>2.48?1-P(t,2.48,2.8):0,4);g.hit(t,hit,222,82,red,2.5);}};
DEMO.echo2={dur:3.9,keys:[[.35,'Q'],[1.45,'Space'],[1.8,'Space'],[2.15,'Space'],[2.75,'E']],draw(g,t){
  const x=K(t,[0,88],[.5,88],[1.25,214,'lin']),k=[1.45,1.8,2.15,2.75],air=K(t,[2.75,0],[3.15,46],[3.6,0,'in']);
  g.sp('echo',t<.55?idle(t):atk(t,k.map(q=>q+.12),'idle0'),88,{tint:COL.echo,ta:.85,a:t>.4?.78:0});if(t>.35)g.ring(88,84,P(t,.35,.7)*40,COL.echo,1-P(t,.35,.7),3);
  g.rival(hurt(t,[1.45,1.57,1.8,1.92,2.15,2.27],air>2?'hurt':idle(t)),150,{y:air});
  g.sp('echo',within(t,.5,1.25)?'jump':atk(t,k,idle(t)),x,{flip:t>1.25,y:Math.sin(P(t,.5,1.25)*3.14)*44});
  k.forEach((q,i)=>{g.cut(t,q,186,86,32,'#fff',true);g.cut(t,q+.12,116,86,32,COL.echo,false);if(i<3){g.hit(t,q,160,88,COL.echo,.5);g.hit(t,q+.12,142,82,COL.echo,.5);}});g.hit(t,2.87,150,84,COL.echo,1.8);}};
