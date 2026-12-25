/* ================= Match setup, drawn with the menu's own code (his ask, 26 Dec 2026): fighters in Fault line, then the arena in Skyline. Drawing only, the choices live in the toy ================= */
Object.assign(G,{D:[76,[0,0,60,0,76,16,76,84,60,100,0,100],[27,23,49,23,49,77,27,77]],
H:[78,[0,0,27,0,27,38,51,38,51,0,78,0,78,100,51,100,51,61,27,61,27,100,0,100]],
J:[66,[39,0,66,0,66,86,52,100,14,100,0,86,0,62,26,62,26,77,39,77]],
K:[80,[0,0,27,0,27,37,50,0,81,0,53,45,83,100,52,100,34,65,27,75,27,100,0,100]],
Q:[86,[14,0,62,0,76,14,76,74,88,88,72,106,60,100,14,100,0,86,0,14],[27,23,49,23,49,77,27,77]],
V:[80,[-3,0,26,0,40,60,54,0,83,0,54,100,26,100]],
X:[80,[-3,0,28,0,40,27,52,0,83,0,55,49,83,100,52,100,40,73,28,100,-3,100,25,49]],
'?':[68,[12,0,54,0,68,14,68,42,46,58,46,66,20,66,20,46,41,34,41,23,27,23,27,34,0,34,0,12],[20,76,47,76,47,100,20,100]]});
for(const k of'DHJKQVX?'){const p=new Path2D();G[k].slice(1).forEach(a=>{p.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)p.lineTo(a[i],a[i+1]);p.closePath();});GP[k]=p;}
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mixC=(a,b,k)=>'#'+hx(a).map((v,i)=>Math.round(lerp(v,hx(b)[i],k)).toString(16).padStart(2,'0')).join(''),palC={},palOf=c=>palC[c]||(palC[c]=[mixC(c,INK,.86),mixC(c,'#0a0620',.55),mixC(c,INK,.12),mixC(c,'#ffffff',.3),'#fffbe8']);
/* one frame of a setup screen: steps the clock, paints 450 lines, scales up, then sets the small text sharp on top. Outlines come back in screen pixels */
let FL_SH=[],TXT=[],setAt=0;const say=(s,x,y,h,c,al='left')=>TXT.push([s,x,y,h,c,al]);
function screen(ctx,o,scene){try{if(!glc&&!dead){initGL();if(!gl)dead=1;}}catch(e){gl=null;dead=1;}
  const now=performance.now()/1000,gap=now-setAt;setAt=now;const dt=Math.min(.05,gap);o.fresh=gap>.4;o.dt=dt;o.ease=o.fresh?1:1-Math.exp(-dt*11);o.k=o.calm?.35:1;M.t+=dt;M.pulse*=Math.exp(-dt*4);M.hit=Math.max(0,M.hit-dt*1.5);M.shake*=Math.exp(-dt*9);TXT=[];
  W=Math.round(H*clamp(o.cw/o.ch,1.3,2.5)/4)*4;if(!back||back.c.width!==W)back=mk(W,H);const x=back.x;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';
  const r=scene(x,o),z=Math.min(o.cw/W,o.ch/H),ox=(o.cw-W*z)/2,oy=(o.ch-H*z)/2,j=o.shake?M.shake:0,jx=(Math.random()-.5)*12*j*z,jy=(Math.random()-.5)*8*j*z;
  ctx.setTransform(o.dpr,0,0,o.dpr,0,0);ctx.imageSmoothingEnabled=false;ctx.fillStyle=INK;ctx.fillRect(0,0,o.cw,o.ch);ctx.drawImage(back.c,ox+jx,oy+jy,W*z,H*z);
  for(const[s,a,b,h,c,al]of TXT)o.text(s,ox+jx+a*z,oy+jy+b*z,h*z,c,al);
  const map=P=>P&&P.map(q=>[ox+q[0]*z,oy+q[1]*z]);FL_SH=FL_SH.map(q=>q.px?q:{...q,px:q.p.map(v=>[ox+v[0]*z,oy+v[1]*z])});for(const k in r)r[k]=Array.isArray(r[k][0]&&r[k][0][0])?r[k].map(map):map(r[k]);return r;}
const quad=(a,b,y0,y1,sk)=>[[a+sk,y0],[b+sk,y0],[b,y1],[a,y1]],inside=(x,P,f)=>{x.save();poly(x,P);x.clip();f();x.restore();};
const fitW=(s,w,h)=>Math.min(h/100*.98,w/wordW(s,1));
/* the red shard that takes you on */
function goShard(x,o,px,py,w,h){const p=o.hot?1:0,b=o.ready?1+Math.sin(M.t*5)*.02:1,cx=px+w/2,cy=py+h/2,P=[[px+14,py+3],[px+w*.52,py-3],[px+w+6,py],[px+w-10,py+h*.55],[px+w-6,py+h],[px+w*.4,py+h+4],[px-8,py+h-2],[px+4,py+h*.45]].map(q=>[cx+(q[0]-cx)*b*(1+p*.03),cy+(q[1]-cy)*b*(1+p*.06)]);
  if(p){x.save();poly(x,P.map(q=>[cx+(q[0]-cx)*1.045,cy+(q[1]-cy)*1.2]));x.clip();x.drawImage(paint({t:M.t,pal:PAL.prism,sc:3.2,st:.3,an:-.08,ink:.02,seed:4}),0,0,W,H);x.restore();}
  poly(x,P);x.fillStyle=o.ready?RED:'#2a2430';x.fill();const hh=h*.56,sx=fitW(o.label,w-(o.arrow?76:44),hh),ww=wordW(o.label,sx);word(x,o.label,cx-ww/2-(o.arrow?13:0),cy-hh/2,hh,sx,o.ready?CREAM:'#8d8794',.16);
  if(o.arrow){const ax=cx+ww/2+4+Math.sin(M.t*5)*2;poly(x,[[ax,cy-7],[ax+11,cy],[ax,cy+7]]);x.fillStyle=o.ready?CREAM:'#8d8794';x.fill();}return P;}

/* ---- 1. fighters: the street tears open and everyone in the match is standing in it ---- */
/* a small solid tag */
const backTag=(x,o,px)=>{const w='BACK'.length*6.1+12;chip(x,'BACK',px,20,o.backHot,1);return[[px-4,12],[px+w+8,12],[px+w+8,42],[px-4,42]];};
function chip(x,s,px,py,hot,on){const w=s.length*6.1+12,P=[[px+3,py],[px+w+3,py],[px+w,py+14],[px,py+14]];poly(x,P);x.fillStyle=hot?RED:'rgba(7,6,16,.86)';x.fill();line(x,[...P,P[0]],hot?'#ffffff':on?'#cfc8d6':'#7d768e',hot?2:1);say(s,px+w/2+1.5,py+10.3,8.2,hot?CREAM:'#d9d2de','center');}
const A1={w:[],tile:[],who:[],at:[]};
function fightersScene(x,o){const t=M.t,fit=Math.min(1,W/800),sl=36,N=o.slots.length,Y=[60,267,376],edge=(k,yy,amp)=>jag(60+k,30,amp).map(p=>[p[0]*W,yy+sl*(1-p[0])-sl*.62+p[1]]),yAt=(u,k)=>Y[k]+sl*(1-u)-sl*.62;
  x.drawImage(paint({t:t*.8,pal:PAL.prism,sc:3.2,st:.3,an:-.08,ink:.06,seed:4}),0,0,W,H);
  const g=4+M.pulse*5+M.hit*7,E=[edge(0,Y[0]-g,6),edge(1,Y[0]+g,6),edge(2,Y[1]-g,6),edge(3,Y[1]+g,5),edge(4,Y[2]-2,4),edge(5,Y[2]+2,4)];
  /* black rock, top and bottom */
  for(const P of[[[0,0],[W,0],...E[0].slice().reverse()],[...E[5],[W,H],[0,H]]])inside(x,P,()=>{x.drawImage(stone(1),0,-200);x.drawImage(stone(1),0,120);x.fillStyle='rgba(5,4,10,.74)';x.fillRect(0,0,W,H);});
  line(x,E[0],'#e8fbff',1.5);line(x,E[5],'#8fa6d8',1);
  word(x,o.title,22,17,21,.2*Math.max(.8,fit),CREAM,.18);
  const bk=backTag(x,o,34+wordW(o.title,.2*Math.max(.8,fit)));
  /* the line-up: one shard each */
  for(let i=0;i<N;i++){const s=o.slots[i],want=(s.on?1.9:1)*(i===0&&!s.on?1.15:1);A1.w[i]=A1.w[i]==null||o.fresh?want:lerp(A1.w[i],want,o.ease);const id=s.k||'?';if(A1.who[i]!==id){if(A1.who[i]!=null&&!o.fresh&&i===o.active)M.pulse=Math.max(M.pulse,.55);A1.who[i]=id;A1.at[i]=t;}}
  A1.w.length=N;const tot=A1.w.reduce((a,b)=>a+b,0),band=[...E[1],...E[2].slice().reverse()],SH=[],CX=[];let q=0;x.save();poly(x,band);x.clip();
  for(let i=0;i<N;i++){const s=o.slots[i],w=A1.w[i]/tot*W,x0=q,x1=q+w;q+=w;const cut=(k,xx,d)=>k===0||k===N?[[xx+(k?90:-90),-20],[xx+(k?90:-90),H]]:jag(80+k,9,7).map(p=>[xx+34-68*p[0]+p[1]+d,Y[0]-34+p[0]*(Y[1]-Y[0]+68)]);
    const foc=s.on&&o.row===2,gp=(s.on?4:2)+M.pulse*3*(s.on?1:.4),P=[...cut(i,x0,gp),...cut(i+1,x1,-gp).reverse()],cx=(x0+x1)/2,u=cx/W,fl=yAt(u,1)-g,col=s.k?s.col:'#8a86b8',on=s.on?1:0;SH.push(quad(x0,x1,yAt(u,0),yAt(u,1),30));CX.push([x0,x1,cx,fl]);
    x.save();poly(x,P);x.clip();const im=cityIn(s.k?col:'#3b3a8c')||null;x.fillStyle='#0b0918';x.fillRect(0,0,W,H);if(im){x.drawImage(im,cx-416+Math.sin(t*.2+i)*8,Y[0]-62,832,468);x.globalCompositeOperation='multiply';x.fillStyle=s.k?mixC(col,'#ffffff',.25):'#8d8ad0';x.fillRect(0,0,W,H);x.globalCompositeOperation='source-over';}
    if(s.k){const hh=(on?150:96)*(1+M.pulse*.35*on);const f=()=>flames(x,130+i,Math.max(9,W/38|0),v=>yAt(v,1)+4,v=>Math.max(.1,1.1-Math.abs(v*W-cx)/(w*.62))*hh,t);
      x.save();f();x.clip();x.drawImage(paint({t:t*.9,pal:palOf(col),sc:2.6,st:.6,an:1.45,ink:.22,seed:11+i*7}),0,0,W,H);x.restore();f();x.strokeStyle=mixC(col,'#ffffff',.6);x.lineWidth=1.5;x.stroke();}
    if(!on){x.fillStyle='rgba(7,6,16,.36)';x.fillRect(0,0,W,H);}
    const gr=x.createLinearGradient(0,Y[1]-110,0,Y[1]+10);gr.addColorStop(0,'rgba(7,6,16,0)');gr.addColorStop(1,'rgba(7,6,16,.62)');x.fillStyle=gr;x.fillRect(0,0,W,H);
    /* who stands in it */
    const face=i===0?1:-1,age=t-A1.at[i],z=(N>2?(on?2.45:1.85):on?2.7:2.35)*fit,px=cx+(i===0?w*(on||N===2?.13:.03):N===2?w*.05:0),pop=Math.exp(-age*7)*14*o.k;
    if(s.k){if(age<.5)burst(x,px,fl-62*z*.6,22,150*(1-age*.8),16,mixC(col,'#ffffff',.7),9+i,0);const pose=age<.13?'wind':age<.42?'slash':idle(t*.9,i*.3);fighter(x,s.k,pose,px,fl+6-pop,z,face,{rim:1,rw:2});}
    else{const h=on?(N>2?92:86):74,sx=h/100,ww=wordW('?',sx);const lift=on?(N>2?68:84):48;word(x,'?',px-ww/2+3,fl-h-lift+3,h,sx,INK,.12);word(x,'?',px-ww/2,fl-h-lift+Math.sin(t*2+i)*2,h,sx,CREAM,.12);}
    if(!on){const nh=(N>3?15:N>2?18:24)*Math.max(.8,fit)+17;poly(x,[[x0-40,yAt((x0-40)/W,1)-nh],[x1+40,yAt((x1+40)/W,1)-nh],[x1+40,H],[x0-40,H]]);x.fillStyle='rgba(7,6,16,.8)';x.fill();}
    if(foc){const b=5+Math.sin(t*6)*1.2;line(x,[...P,P[0]],CREAM,b);line(x,E[1],CREAM,b*1.6);line(x,E[2],CREAM,b*1.6);}
    x.restore();}
  /* names, broken by the same split */
  for(let i=0;i<N;i++){const s=o.slots[i],[x0,x1,cx,fl]=CX[i],w=x1-x0,on=s.on,nm=s.k?s.name:'SURPRISE ME',h=(on?(N>2?30:38):(N>3?15:N>2?18:24))*Math.max(.8,fit),sx=fitW(nm,w-42,h),ww=wordW(nm,sx),lx=Math.max(x0+4,i===0?16:x0+12);
    x.save();x.translate(lx,fl);x.transform(1,-sl/W,0,1,0,0);split(x,nm,0,-h-9,h,sx,.16,on?CREAM:'#e6dfe6',INK,on?1.6+M.pulse*4:.6,on&&s.k?mixC(s.col,'#ffffff',.35):null,30+i);x.restore();
    const ty=yAt((x0+40)/W,0)+g+17;const tx=Math.max(x0+38,20);say(s.tag,tx,ty,10,CREAM);if(s.sub)s.sub.forEach((l,j)=>say(l,tx,ty+12+j*10.5,8.2,j?'#d9d2de':CREAM));if(s.ready)say('READY',tx+24,ty,8,CREAM);
    if(s.change)chip(x,'CHANGE',tx,ty+(s.sub?s.sub.length*10.5+16:7),s.focus,on);}
  FL_SH=o.slots.map((s,i)=>({k:s.k,col:s.k?s.col:null,p:SH[i]}));
  x.restore();line(x,E[1],'#ffffff',2);line(x,E[2],'#ffffff',2);
  /* the roster on the street below */
  const T9=o.tiles,n=T9.length,TP=[];const rb=[...E[3],...E[4].slice().reverse()];
  inside(x,rb,()=>{x.drawImage(stone(2),0,120);x.fillStyle='rgba(7,6,14,.5)';x.fillRect(0,0,W,H);for(let i=0;i<n;i++){const a=o.cur===i&&o.row===0,want=a?1.55:1;A1.tile[i]=A1.tile[i]==null||o.fresh?want:lerp(A1.tile[i],want,o.ease);}A1.tile.length=n;
    const sum=A1.tile.reduce((a,b)=>a+b,0);let p=-10;for(let i=0;i<n;i++){const d=T9[i],w=A1.tile[i]/sum*(W+0),a=p,b=p+w;p+=w;const u=(a+b)/2/W,hot=o.cur===i&&o.row===0,two=o.cur2===i,mine=o.mine===i,P=quad(a+1.5,b-1.5,yAt(u,1)-20,yAt(u,2)+20,20),fl=yAt(u,2)-24,cx=(a+b)/2+8;TP.push(quad(a,b,yAt(u,1)+g,yAt(u,2)-3,20));
      inside(x,P,()=>{if(d.k){x.fillStyle=mixC(d.col,INK,hot?.45:mine?.62:.84);x.fillRect(0,0,W,H);if(hot){flames(x,150+i,34,()=>fl+25,v=>Math.abs(v*W-cx)<w*.75?74:12,t);x.save();x.clip();x.drawImage(paint({t:t*.9,pal:palOf(d.col),sc:2.8,st:.6,an:1.45,ink:.16,seed:21+i}),0,0,W,H);x.restore();}
          fighter(x,d.k,hot?idle(t*1.3):'idle0',cx,fl+2,(hot?1.35:1.08)*fit,1,hot||mine?{rim:1,rw:hot?1.5:1}:{sil:'#07060c',rim:mixC(d.col,INK,.25),rw:1});}
        else if(d.q){x.fillStyle=hot?'#3a2be0':'#15122c';x.fillRect(0,0,W,H);const h=hot?52:42;word(x,'?',cx-wordW('?',h/100)/2,fl-h-6,h,h/100,hot?CREAM:'#a8a1cc',.12);}
        else{x.fillStyle='#0c0a14';x.fillRect(0,0,W,H);word(x,'?',cx-11,fl-42,34,.34,'#26222f',.12);}
        x.fillStyle='rgba(7,6,12,.82)';x.fillRect(a-30,fl+4,w+60,40);});
      line(x,[P[1],P[2]],hot?'#ffffff':'#2f2a44',1.2);if(hot)line(x,[P[0],P[3]],'#ffffff',1.2);if(two)line(x,[...P,P[0]],o.col2,2.5);
      const fs=Math.min(8.4,(w-13)/Math.max(5,d.name.length)*1.3),nx=Math.max(cx-7,8+d.name.length*fs*.36);say(d.name,nx,fl+13.2,fs,d.k||d.q?(hot?CREAM:'#a8a1b4'):'#4a4456','center');let tq=a+24;(d.tags||[]).forEach(([s,c])=>{const tw=s.length*5.4+8,ty=yAt(a/W,1)+g+7;poly(x,[[tq+2,ty],[tq+tw+2,ty],[tq+tw,ty+12],[tq,ty+12]]);x.fillStyle=c;x.fill();say(s,tq+tw/2+1,ty+9,7.6,INK,'center');tq+=tw+3;});}});
  line(x,E[3],'#cfe0ff',1.5);line(x,E[4],'#8fa6d8',1);
  /* everything you can set, all in view */
  const CP=[];let cx=22*fit;const ch=21*fit,cy=yAt(.12,2)+29;let lastG=null;for(const c of o.chips){if(c.g!==lastG){if(lastG!=null)cx+=14*fit;say(c.g,cx+3,cy-4.5,8*Math.max(.85,fit),'#cfc8d6');lastG=c.g;}const w=(16+c.label.length*7.2)*fit,P=[[cx+5,cy],[cx+w+5,cy],[cx+w,cy+ch],[cx,cy+ch]];CP.push(P);
    poly(x,P);x.fillStyle=c.on?CREAM:'#1c1828';x.fill();if(c.hot)line(x,[...P,P[0],P[1]],c.on?RED:'#ffffff',2.5);say(c.label,cx+w/2+2.5,cy+ch*.7,9.4*fit,c.on?INK:'#b8b0c4','center');cx+=w+4*fit;}
  if(o.note)say(o.note,cx+10*fit,cy+ch*.7,9.2*fit,'#ff8a8a');
  const gw=178*fit,go=goShard(x,{...o.go,arrow:1},W-gw-20,H-54,gw,36);
  if(o.hint)say(o.hint,W-18,21,9,'#d9d2de','right');return{slots:SH,tiles:TP,chips:CP,go,back:bk};}

/* ---- 2. arena: every arena is a building in the city, and the match is already waiting on the roof ---- */
const A2={w:[],on:[]},PLACE={};let twC={};
const TOPS={A:[28],B:[2,40],C:[24,44],D:[2,38],E:[2,44],F:[2,46],G:[24,44],H:[2,54],I:[4],J:[42],K:[2,56],L:[4],M:[10,72],N:[2,54],O:[26],P:[2,40],Q:[26],R:[2,42],S:[24,44],T:[26],U:[2,51],V:[2,57],W:[2,80],X:[2,56],Y:[2,55],Z:[22,50]};
const TINT=[{face:'#2a4be8',side:'#101c70',hi:'#8fe6ff',lit:'170,255,230',glow:'#2ee6ff'},{face:'#7a35e0',side:'#2f1068',hi:'#ffa0f0',lit:'255,200,250',glow:'#e05aff'},{face:'#e0162b',side:'#5c0716',hi:'#ff8a6a',lit:'255,214,140',glow:'#ff7a3a'},{face:'#d42a9c',side:'#560a48',hi:'#ffb0e6',lit:'255,226,150',glow:'#ff5ad0'}];
function towers(s,c){const key=s+c;if(twC[key])return twC[key];const C=TINT[c%4],h=150,sx=.92,ww=Math.ceil(wordW(s,sx)),P=30,oy=44,m=mk(ww+P*2,h+oy+4),x=m.x,r=rng(400+s.length*77),f=mk(m.c.width,m.c.height);let q=P;
  for(const l of s){for(const a of TOPS[l]||[]){const w=18*sx,bx=q+a*sx+1,k=a%5?.75:1;x.fillStyle=C.face;x.fillRect(bx+w*.1|0,oy-6,w*.8|0,7);x.fillRect(bx+w*.25|0,oy-13*k|0,w*.5|0,14);x.fillRect(bx+w*.42|0,oy-30*k|0,2,28);}q+=(G[l][0]+GAP)*sx;}
  for(let d=9;d>0;d--){x.save();x.translate(d,-d*.35);word(x,s,P,oy,h,sx,d>7?C.hi:C.side);x.restore();}
  word(f.x,s,P,oy,h,sx,C.face);f.x.globalCompositeOperation='source-atop';const gr=f.x.createLinearGradient(0,oy,0,oy+h);gr.addColorStop(0,'rgba(7,6,12,.1)');gr.addColorStop(.45,'rgba(7,6,12,0)');gr.addColorStop(1,`rgba(${C.lit},.95)`);f.x.fillStyle=gr;f.x.fillRect(0,0,m.c.width,m.c.height);
  for(let y=oy+6;y<oy+h-4;y+=8)for(let i=P+3;i<ww+P;i+=5){const v=r();if(v<.34){f.x.fillStyle=v<.28?'#fff0c8':'#ffd05a';f.x.fillRect(i|0,y,2,4);}else if(v<.75){f.x.fillStyle='rgba(7,6,12,.36)';f.x.fillRect(i|0,y,2,4);}}
  x.drawImage(f.c,0,0);const e=mk(m.c.width,m.c.height);word(e.x,s,P,oy,h,sx,C.hi);e.x.globalCompositeOperation='destination-out';word(e.x,s,P+1.6,oy+1.2,h,sx,'#000');x.drawImage(e.c,0,0);return twC[key]={c:m.c,w:m.c.width,h:m.c.height,oy,P,ww};}
function arenaScene(x,o){const t=M.t,fit=Math.min(1,W/800),n=o.places.length,sl=30,base=330,yAt=u=>base+sl*(.5-u);x.drawImage(sky(),0,0);
  const mx=W*.79,my=92;glow(x,mx,my,240,'#6a5cff',.55);x.fillStyle='#8f8be6';x.beginPath();x.arc(mx,my,62,0,7);x.fill();inside(x,[[mx-70,my-70],[mx+70,my-70],[mx+70,my+70],[mx-70,my+70]],()=>{x.beginPath();x.arc(mx,my,62,0,7);x.clip();x.fillStyle='#726dd0';for(let y=-72;y<72;y+=4)for(let q=-72;q<72;q+=4)if((q+y)*.007+.25+Math.sin(q*.05+y*.03)*.16+Math.sin(y*.07-q*.02)*.14>(((q>>2)+(y>>2))&1?.45:.62))x.fillRect(mx+q|0,my+y|0,4,4);});
  beam(x,W*.2,340,-.3+Math.sin(t*.3)*.18,34,.35);beam(x,W*.6,340,.2+Math.sin(t*.23+2)*.2,28,.25);x.drawImage(far(0),-60,66);x.drawImage(far(1),-150,112);
  /* abyss light rising behind the buildings */
  x.save();flames(x,64,30,u=>yAt(u)+4,u=>70+M.pulse*40,t);x.clip();x.drawImage(paint({t:t*.9,pal:PAL.abyss,sc:2.6,st:.5,an:1.5,ink:.18,seed:5}),0,0,W,H);x.restore();
  const r=rng(12);for(let k=0;k<50;k++){const sp=.05+r()*.1,ph=(t*sp+r())%1,px=r()*W+Math.sin(t+k)*8;x.fillStyle=['#7cf7ff','#5dffb0','#ff6bd6','#ffd36b'][k%4];x.globalAlpha=1-ph;x.fillRect(px&~1,(H-ph*H*.8)&~1,2,2);}x.globalAlpha=1;
  for(let i=0;i<n;i++){const on=i===o.cur?1:0;A2.on[i]=A2.on[i]==null||o.fresh?on:lerp(A2.on[i],on,o.ease);}A2.on.length=n;
  const gapX=13*fit,mar=26*fit,small=Math.min(118*fit,(W-mar*2)/(n+1.6)),room=W-mar*2-gapX*(n-1),big=Math.min(400,room-small*(n-1)),extra=(room-big-small*(n-1))/n,BP=[];let q=mar;const sum=A2.on.reduce((a,b)=>a+b,0)||1;
  for(let i=0;i<n;i++){const d=o.places[i],on=A2.on[i],w=small+extra+(big-small)*on/Math.max(1,sum),h=lerp(112+((i*37)%3)*16,212,on),x0=q,x1=q+w;q+=w+gapX;const u=(x0+x1)/2/W,b=yAt(u),top=b-h,C=TINT[i%4];
    x.save();x.transform(1,-sl/W,0,1,0,sl/W*(x0+x1)/2);/* the building */
    x.fillStyle='#0a0820';x.fillRect(x0+9,top-4,w,h+4);x.fillStyle=mixC(C.side,INK,.5-.4*on);x.fillRect(x0+4,top-2,w,h+2);x.fillStyle=mixC(C.face,INK,.68-.36*on);x.fillRect(x0,top,w,h);
    const rx=[.08,.9],rf=mixC(C.face,INK,.72-.72*on);x.fillStyle=rf;for(const r of rx){const c=x0+w*r|0;x.fillRect(c-9,top-7,18,8);x.fillRect(c-5,top-14,10,8);x.fillRect(c-1,top-32,2,20);}x.fillRect(x0-2,top-2,w+4,4);
    /* its lit window: the real arena */
    const im=PLACE[d.k],m=5,vw=Math.round(w-m*2),vh=Math.round(h-m-9);if(im&&im.naturalWidth){const iw=im.naturalWidth,ih=im.naturalHeight,k=Math.max(1,vw/iw,vh/ih),sw=vw/k,sh=vh/k;x.drawImage(im,Math.round((iw-sw)/2),Math.round((ih-sh)*lerp(.72,.5,on)),sw,sh,Math.round(x0+m),Math.round(top+m),vw,vh);}else{x.fillStyle='#17123c';x.fillRect(x0+m,top+m,vw,vh);x.drawImage(far(1),200+i*150,40,vw,vh,x0+m,top+m,vw,vh);}
    if(on<.98){x.globalAlpha=.26*(1-on);x.fillStyle='#120e3c';x.fillRect(x0+m,top+m,vw,vh);x.globalAlpha=1;}
    if(on>.3){x.strokeStyle=C.hi;x.globalAlpha=on;x.lineWidth=2;x.strokeRect(x0,top,w,h);x.globalAlpha=1;}
    /* the people you picked, on the roof */
    if(on>.6){const c=o.crew,m2=c.length;c.forEach((f,j)=>{const u2=m2===2?[.34,.66][j]:.2+.6*j/(m2-1||1),jump=Math.max(0,(1-(on-.6)/.4))*26,fx=x0+w*u2;if(f.k)fighter(x,f.k,idle(t,j*.3),fx,top-1-jump,1,j===0?1:-1,{rim:1,rw:1});else{word(x,'?',fx-11,top-40-jump,34,.32,INK,.12);word(x,'?',fx-12,top-42-jump,34,.32,'#d8d2ee',.12);}});}
    x.restore();const y=v=>yAt(v/W);BP.push([[x0,y(x0)-h-(on>.5?50:12)],[x1,y(x1)-h-(on>.5?50:12)],[x1,y(x1)],[x0,y(x0)]]);
    if(on<.5){const fs=Math.min(8.8,(w-14)/d.name.length*1.5);x.save();x.globalAlpha=1-on*2;poly(x,[[x0+m,y(x0)-25],[x1-m,y(x1)-25],[x1-m,y(x1)-8],[x0+m,y(x0)-8]]);x.fillStyle='rgba(9,7,28,.86)';x.fill();x.restore();say(d.name,(x0+x1)/2,b-12.5,fs,'#d6d0f4','center');}}
  /* the street, and the chosen name standing on the next one down */
  const E=jag(70,24,2.5).map(p=>[p[0]*W,yAt(p[0])+3+p[1]]),y2=H-20,E2=jag(71,24,2.2).map(p=>[p[0]*W,y2+sl*(.5-p[0])*.5+p[1]]);
  poly(x,[...E,[W,H],[0,H]]);x.save();x.clip();const gd=x.createLinearGradient(0,base,0,H);gd.addColorStop(0,'#07060c');gd.addColorStop(1,'#151046');x.fillStyle=gd;x.fillRect(0,0,W,H);
  x.save();flames(x,66,30,u=>y2+sl*(.5-u)*.5+4,()=>34+M.pulse*30,t);x.clip();x.drawImage(paint({t:t*1.1,pal:PAL.abyss,sc:2.6,st:.5,an:1.5,ink:.18,seed:12}),0,0,W,H);x.restore();x.restore();line(x,E,'#cfe0ff',1.5);
  const d=o.places[o.cur],R=towers(d.name,o.cur),z=Math.min(.47,(W*.5)/R.ww)*fit,th=(R.h-R.oy)*z;x.save();x.transform(1,-.03,0,1,0,1);const lx=36*fit;x.globalAlpha=1;for(let y=0;y<R.h;y+=2){const up=(R.h-y)*z,k=1-up*.0006;x.drawImage(R.c,0,y,R.w,2,lx-R.P*z*k+up*.12,y2+7-up,R.w*z*k,2*z+.8);}x.restore();
  if(d.tag){const px=lx+R.ww*z+20,py=y2-th*.86-px*.03;x.save();x.translate(px,py);x.rotate(-.08);const w=wordW(d.tag,.11);poly(x,[[-7,-5],[w+9,-7],[w+6,17],[-9,18]]);x.fillStyle=RED;x.fill();word(x,d.tag,0,0,11,.11,CREAM,.1);x.restore();}
  poly(x,[...E2,[W,H],[0,H]]);x.fillStyle=INK;x.fill();line(x,E2,'#ffffff',2);
  word(x,o.title,22,17,21,.2*Math.max(.8,fit),CREAM,.18);if(o.hint){const hw=o.hint.length*4.7+14;poly(x,[[W-hw-14,9],[W-6,9],[W-10,27],[W-hw-18,27]]);x.fillStyle='#0b0924';x.fill();say(o.hint,W-18,21,9,'#d9d2de','right');}
  const bk=backTag(x,o,34+wordW(o.title,.2*Math.max(.8,fit)));
  const gw=190*fit,go=goShard(x,o.go,W-gw-22,H-83,gw,46);say(o.rules,W-gw-44,H-51,9.6,CREAM,'right');say(o.line,W-gw-44,H-65,9.6,'#d9d2de','right');return{places:BP,go,back:bk};}
