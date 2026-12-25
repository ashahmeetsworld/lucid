window.SC=(()=>{const B=FF.B,fx=FF.fx,RS=RN.st;let sc,t,hits;
 const CY='#3ae8ff',VI='#b066ff',BL='#4a8aff',CR='#fff1dc';
 const boom=(v,x,y,c,z,n)=>{const S=FF.state;fx.xrs[v]=Math.max(fx.xrs[v]||0,n||30);fx.xrHit(v,x,y,14);fx.star(x,y,120*z,c,'#fff');fx.prism(x,y,150*z,{n:24,l:30});fx.flame(x,y,90*z,0,CR,c,{n:16,l:16});fx.kick(12*z,16);fx.split(4);};
 const launch=(f,vx,vy)=>{f.st='stun';f.mv=null;f.stun=46;f.hs=0;f.vx=vx;f.vy=vy;f.ground=false;};
 const D={
 ass:{a:'ass',v:'boun',gap:84,len:270,key:[[24,'Space'],[52,'Space'],[80,'Space'],[176,'E']],
  inp:t=>within(t,24,27)||within(t,52,55)||within(t,80,83)?B.LIGHT:within(t,124,150)?B.L:0,
  hit(S,e,n){if(n<3)RS.marks.push({v:1,t:S.tick,x:[-62,-40,58][n],y:[10,-62,-40][n],a:[.6,-.5,.9][n],s:3+n*5,c:CY});},
  at(S,t){const v=S.F[1];if(t<176){v.vx*=.2;}if(t===182||t===190||t===198){const m=RS.marks.shift();if(m){const x=v.x+m.x*.4,y=v.y-60+m.y*.5;RN.shatter(S,v.x+m.x,v.y-60+m.y,8,CY,8);fx.crescents(v.x-50,y,1,CR,2,{r:50});fx.xrs[1]=Math.max(fx.xrs[1]||0,14);fx.star(x,y,60,CY,'#fff');fx.kick(6,8);}}if(t===206){launch(v,7,-17);boom(1,v.x,v.y-60,CY,1.25,34);}}},
 hex:{a:'hex',v:'rush',gap:270,len:280,key:[[24,'Space'],[70,'Space'],[172,'E']],
  inp:t=>within(t,24,27)||within(t,70,73)?B.SPECIAL:0,
  hit(S,e,n){if(!RS.ring)RS.ring={v:1,t:S.tick,c:VI};},
  at(S,t){const v=S.F[1];if(t===60&&!RS.ring)RS.ring={v:1,t:S.tick,c:VI};if(t<172&&t>90)v.x+=Math.sin(t*.09)*1.6;if(t===176&&RS.ring)RS.ring.up=S.tick;if(t===190){RN.shatter(S,v.x,v.y-58,92,VI,18);RS.ring=null;launch(v,6,-19);boom(1,v.x,v.y-58,VI,1.35,36);}}},
 old:{a:'ass',v:'boun',gap:84,len:120,key:[[24,'E']],inp:t=>within(t,24,27)?B.HEAVY:0,hit(){},at(){}},
 ward:{a:'ward',v:'boun',gap:84,len:290,key:[[12,'Q'],[64,'Space'],[94,'Space'],[124,'Space'],[186,'E']],
  inp:t=>within(t,64,67)||within(t,94,97)||within(t,124,127)?B.LIGHT:0,
  hit(S,e,n){if(RS.seal&&RS.seal.lit<3){RS.seal.lit++;fx.star(RS.seal.x,RS.seal.y,44,BL,'#fff');}},
  at(S,t){const v=S.F[1],a=S.F[0];if(t===16){S.Z.push({k:'wall',o:0,x:a.x+190,y:0,w:22,h:150,life:400,hm:0,cd:0});RS.seal={x:a.x+190,y:-78,t:S.tick,c:BL,n:3,lit:0};fx.kick(5,8);}if(t<186){if(v.x>a.x+150)v.x=a.x+150;v.vx*=.3;}
   if(t===190){const w=RS.seal;S.Z=S.Z.filter(z=>z.k!=='wall');RN.shatter(S,w.x,w.y,74,BL,20);RS.seal=null;fx.star(w.x,w.y,150,BL,'#fff');launch(v,-9,-16);boom(1,v.x,v.y-60,BL,1.3,36);}}}};
 const within=(t,a,b)=>t>=a&&t<b;
 const orig=fx.events;fx.events=function(E){for(const e of E)if(e.t==='hit'&&e.s===0&&sc)sc.hit(FF.state,e,hits++);return orig.call(fx,E);};
 function begin(n){sc=D[n];t=0;hits=0;RS.marks=[];RS.ring=RS.seal=null;RS.sh=[];FF.start({players:1,bots:1,level:'idle',seed:5,p1:sc.a,botKinds:[sc.v],training:1});const S=FF.state,[a,v]=S.F;fx.xrs={};a.x=-sc.gap/2-20;v.x=a.x+sc.gap;a.face=1;v.face=-1;S.F.forEach(f=>{f.shield=0;f.name='';});const s=sc;sc=null;S.tick=300;FF.run(40,[0]);sc=s;v.isBot=false;for(let i=0;i<60;i++)__raf(performance.now());return sc.len;}
 function chip(c,t){let k=null;for(const q of sc.key)if(t>=q[0])k=q;if(!k||t-k[0]>34)return;c.save();c.font='700 44px "Barlow Condensed","Arial Narrow",sans-serif';const w=c.measureText(k[1]).width+40;c.fillStyle='#07060c';c.fillRect(44,50,w,64);c.fillStyle=t-k[0]<6?'#ff2a4a':'#f2e9d8';c.fillRect(44,44,w,60);c.fillStyle='#0b0910';c.textBaseline='middle';c.fillText(k[1],64,76);c.restore();}
 function go(n,k){const out=[],cv=document.querySelector('canvas');for(let i=0;i<k;i++){const S=FF.state;sc.at(S,t);S.F[0].frenzy=0;S.F[1].hp=Math.max(S.F[1].hp,30);FF.run(1,[sc.inp(t),0]);__raf(performance.now());if(t%2===0){const q=document.createElement('canvas');q.width=1280;q.height=720;const c=q.getContext('2d'),z=n==='full'?1:.68,w=cv.width,h=cv.height;c.imageSmoothingQuality='high';c.drawImage(cv,w*.17,h*.13,w*z,h*z,0,0,1280,720);chip(c,t);out.push(q.toDataURL('image/jpeg',.88));}t++;}return out;}
 return{begin,go};})();
