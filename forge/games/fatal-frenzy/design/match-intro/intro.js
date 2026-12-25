/* ================= Match intro: every match opens in the Fault Line look (his calls, 26 Dec 2026) =================
   His split: a 1v1 opens as FAULT LINE (one cracked frame, both fighters colliding in it, a huge VS). Three and four fighters open as the MATCH-UP (one band each in their own colour, a crack and a VS between them).
   Lives inside FL and uses the menu's own drawing. FL.intro(ctx,o) paints one frame of it; o.t is seconds since it began.
   o = {t, short, who:[{k,name,col,tag}], cw, ch, dpr, calm, shake}. It ends by tearing open, and the arena shows through where nothing is drawn.
   FL.introTimes(n, short) gives the beats: {on:[...], hit, tear, end}. It never touches the fight. */
const introTimes=(n,short)=>{const s=short?.07:n>2?.17:.22,a=short?.02:n>2?.03:.16,on=[];for(let i=0;i<n;i++)on.push(a+i*s);const hit=on[n-1]+(short?.2:.42),tear=hit+(short?.3:.74);return{on,hit,tear,end:tear+.36};};
const palFor={};const heat=c=>palFor[c]||(palFor[c]=(()=>{const m=(a,b,k)=>'#'+hex(a).map((v,i)=>Math.round(clamp(lerp(v,hex(b)[i],k))*255).toString(16).padStart(2,'0')).join('');return{pal:[m(c,'#07060c',.86),m(c,'#0a0620',.55),m(c,'#07060c',.12),m(c,'#ffffff',.3),'#fffbe8'],mul:m(c,'#8a86a0',.5),line:m(c,'#ffffff',.6),pale:m(c,'#ffffff',.5)};})());
const POSES=['idle0','idle1','wind','slash','hcut'];
/* the big pictures are made once, one fighter a frame, while the screen is still dark. Returns true when they are all ready */
function introWarm(who){for(const q of who){if(!SPR[q.k]||!SPR[q.k].ok)return false;const p=pic(q.k,'slash');if(p.big)continue;for(const f of POSES){if(SPR[q.k].fr&&SPR[q.k].fr[f]==null)continue;const g=pic(q.k,f);g[4];dye(g,4,'#ffffff');dye(g,4,INK);}cityIn(q.col);p.big=1;return false;}return true;}
const at=(E,v,a=0,b=1)=>{for(let i=1;i<E.length;i++)if(v<=E[i][a]){const p=E[i-1],q=E[i];return lerp(p[b],q[b],(v-p[a])/(q[a]-p[a]||1));}return E[E.length-1][b];};
const back1=k=>{k=clamp(k)-1;return 1+2.2*k*k*k+1.2*k*k;};
const e2=k=>1-Math.pow(1-clamp(k),3);
/* a few fighters carry something wide (a twin, a chain), so their feet are nudged to keep the whole picture in frame. In sprite pixels, away from the way they face */
const NUDGE={echo:11,anch:5};
let intC=null,intD=null;
function intro(ctx,o){if(!glc&&!dead)try{initGL();if(!gl)dead=1;}catch(e){gl=null;dead=1;}
  const W0=W,asp=clamp(o.cw/o.ch,1.3,2.5);W=Math.round(H*asp/4)*4;if(!intC||intC.c.width!==W){intC=mk(W,H);intD=mk(W,H);}
  const x=intC.x,n=o.who.length,T=introTimes(n,o.short),t=o.t,tk=clamp((t-T.tear)/(T.end-T.tear)),B={t,T,tk,hit:t>=T.hit?Math.exp(-(t-T.hit)*8):0,go:tk*tk*(1.6-.6*tk),beat:o.calm?0:t*7|0,say:i=>clamp((t-T.on[i])/(o.short?.1:.17))};
  x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);
  (n===2?duel:bands)(x,o,B);
  if(t<T.hit+.05&&t>=T.hit&&!o.calm){x.fillStyle='rgba(255,250,235,.55)';x.fillRect(0,0,W,H);}
  const zz=Math.max(o.cw/W,o.ch/H),j=o.shake&&!o.calm?B.hit*7+Math.max(0,...T.on.map(a=>t>=a?Math.exp(-(t-a)*16):0))*4:0,m=zz*(1+j*.004),jx=Math.sin(t*140)*j,jy=Math.cos(t*173)*j*.8;
  ctx.save();ctx.setTransform(o.dpr,0,0,o.dpr,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.imageSmoothingEnabled=false;if(!B.go){ctx.fillStyle=INK;ctx.fillRect(0,0,o.cw,o.ch);}ctx.translate(o.cw/2,o.ch/2);ctx.scale(m,m);ctx.drawImage(intC.c,-W/2+jx,-H/2+jy);ctx.restore();W=W0;}

/* the long cracks across the screen: rock outside, paint in the crack, the lit picture inside */
const slope=()=>Math.min(.0775,62/W);
const longCrack=(k,yy)=>jag(60+k,Math.round(W/30),6).map(p=>[p[0]*W,yy+W*slope()*(.5-p[0])+p[1]]);
const prism=(t,an)=>paint({t:t*.9+3,pal:PAL.prism,sc:3.2,st:.3,an,ink:.12,seed:4});
function slabOf(x,E,up,dy,dim){x.save();x.translate(0,dy);poly(x,up?[[0,-80],[W,-80],...E.slice().reverse()]:[...E,[W,H+90],[0,H+90]]);x.save();x.clip();for(let q=0;q<W;q+=790)x.drawImage(stone(up?1:0),q,up?-200:H-300);x.fillStyle=`rgba(5,4,10,${dim})`;x.fillRect(0,-80,W,H+170);x.restore();line(x,E,'#e8fbff',2);x.restore();}
function nameOn(x,q,px,E,h,room,k,a){const s=q.name.toUpperCase().replace(/[^A-Z0-9 ]/g,'');let sx=h/100*1.02;if(wordW(s,sx)>room)sx=room/wordW(s,1);const w=wordW(s,sx),nx=clamp(px-w/2,14,W-w-18);x.save();x.globalAlpha=clamp(k*2)*a;x.translate(nx,Math.min(at(E,nx+w/2)+11+w*slope()/2,H-h-9)+(1-e2(k))*60);x.transform(1,-slope(),0,1,0,0);word(x,s,0,0,h,sx,q.tag?q.col:CREAM,.16);x.restore();}
function flagOn(x,q,px,fy,th,k){if(!q.tag||k<=0)return;const tw=wordW(q.tag,th/100),fx=clamp(px-tw/2,16,W-tw-20);x.save();x.translate(fx,Math.max(14,fy-th-20)-(1-e2(k))*30);x.rotate(-.05);poly(x,[[-9,-7],[tw+13,-9],[tw+9,th+7],[tw/2+8,th+7],[tw/2,th+17],[tw/2-8,th+7],[-13,th+8]]);x.fillStyle=q.col;x.fill();x.strokeStyle=INK;x.lineWidth=2;x.stroke();word(x,q.tag,0,0,th,th/100,INK,.1);x.restore();}
const tops={},headOf=(k,z)=>{if(tops[k]==null){const g=pic(k,'idle0'),d=g[1].getContext('2d').getImageData(0,0,g.w,g.h).data;let y=0;while(y<g.h){let hit=0;for(let q=0;q<g.w;q++)if(d[(y*g.w+q)*4+3]>60)hit++;if(hit>1)break;y++;}tops[k]=g.foot-y;}return tops[k]*z;};

/* ---- 1v1: Fault Line. The rock splits, both fighters come in from the sides and collide, VS slams down, then the whole frame snaps in two ---- */
function duel(x,o,B){const{t,T,hit,go,beat,say}=B,[a,b]=o.who,op=e2((t-.02)/.26),mid=H*.5,g=8*(1+Math.sin(t*3)*.2)+hit*12,ya=lerp(mid,62,op),yb=lerp(mid+4,H-74,op),z=3.55*clamp(W/800,.72,1.15),fx=W*.68,fy=yb-W*slope()*.2+4,lit=t>=T.hit;
  const A0=longCrack(0,ya-g*.6),A1=longCrack(2,ya+g*.6),B0=longCrack(1,yb-g*.6),B1=longCrack(3,yb+g*.6),shape=[...A1,...B0.slice().reverse()];
  x.drawImage(prism(t,-.08),0,0,W,H);slabOf(x,A0,true,0,.62);slabOf(x,B1,false,0,.5);
  x.save();poly(x,shape);x.clip();x.fillStyle=INK;x.fillRect(0,0,W,H);const im=cityIn('#ff1a34'),cw_=Math.max(840,W+40);if(im)x.drawImage(im,-20+Math.sin(t*.8)*6,-24,cw_,cw_*.5625);x.globalCompositeOperation='multiply';x.fillStyle='#d0525c';x.fillRect(0,0,W,H);x.globalCompositeOperation='source-over';
  const fl=()=>flames(x,120,Math.round(21*W/800)+2,u=>at(B0,u*W)-2,u=>Math.max(.14,1.15-Math.abs(u*W-fx)/(W*.42)*.9)*150*op*(1+hit*.4),t);x.save();fl();x.clip();x.drawImage(paint({t:t*1.1,pal:heat('#ff2a3c').pal,sc:2.6,st:.6,an:1.45,ink:.24,seed:11}),0,0,W,H);x.restore();fl();x.strokeStyle='#ffd9b0';x.lineWidth=1.5;x.stroke();
  const gr=x.createLinearGradient(0,0,W*.54,0);gr.addColorStop(0,'rgba(7,6,20,.75)');gr.addColorStop(1,'rgba(7,6,20,0)');x.fillStyle=gr;x.fillRect(0,0,W,H);x.restore();line(x,A1,'#ffffff',2);
  /* they are cut off by the crack below and free to break out of the top */
  const ph=t-T.hit,part=lit?hit*5+Math.sin(t*9)*1.2:0,reach=39*z,cy=fy-35*z;
  x.save();poly(x,[[0,-20],[W,-20],...B0.slice().reverse()]);x.clip();
  if(lit){const k=z/2.5,q=.34+hit*.66;burst(x,fx,cy,30*k,215*k*q,20,INK,9+beat,0);burst(x,fx,cy,14*k,130*k*q,22,CREAM,5+beat,0);burst(x,fx,cy,8*k,74*k*q,14,'#ffffff',2+beat,0);}
  const spot=i=>{const s=i?1:-1,k=say(i),q=o.who[i],wide=(NUDGE[q.k]||0)*z*.35;return[fx+s*(reach*(i?.98:.8)+(lit?part:z*9*(1-clamp((ph+.05)/.05)))+(1-back1(k))*W*.45-(i?wide:0)),fy-(i?W*slope()*.3:0)];};
  for(const i of[0,1]){if(say(i)<=0)continue;const q=o.who[i],[px,py]=spot(i),f=i?-1:1,hc=i&&SPR[q.k].fr&&SPR[q.k].fr.hcut!=null,pose=lit?(hc?'hcut':'slash'):ph>-.13?'wind':((t*2+i*.3)%1)<.5?'idle0':'idle1';
    fighter(x,q.k,pose,px,py,z,f,{sil:INK,rim:INK,rw:6});fighter(x,q.k,pose,px,py,z,f,lit?{rim:q.col==='#ff2a4a'?'#ff8a94':q.col,rw:2.5}:{sil:'#07050b',rim:q.col,rw:2.5});}
  x.restore();line(x,B0,'#ffffff',2);
  for(const i of[0,1]){const q=o.who[i],[px]=spot(i),k=say(i);if(k<=0)continue;const nx=fx+(i?1:-1)*reach*.86;nameOn(x,q,nx,B1,28,W*.25,k,1);flagOn(x,q,px,fy-headOf(q.k,z)-(i?14:4),18,clamp((t-T.on[i]-.12)/.12));}
  /* the huge VS, left, as in the title maker */
  const v=clamp((t-T.hit+.07)/.1);if(v>0){const big=1+(1-v)*1.2,av=yb-ya;let h=av*.8;let sx=h/100*1.05;const room=W*.37;if(wordW('VS',sx)>room){sx=room/wordW('VS',1);h=Math.min(h,sx*100*1.12);}const w=wordW('VS',sx);x.save();x.globalAlpha=clamp(v*2.5);x.translate(W*.055+w/2,(at(A1,W*.24)+at(B0,W*.24))/2);x.transform(1,-slope(),0,1,0,0);x.scale(big,big);split(x,'VS',-w/2,-h/2,h,sx,.16,CREAM,INK,h*.04+hit*h*.075,'#ffd05a',22);x.restore();}
  /* the frame snaps in two along one last crack and the arena is behind it */
  if(go>0){const d=intD.x;d.setTransform(1,0,0,1,0,0);d.clearRect(0,0,W,H);d.drawImage(intC.c,0,0);x.clearRect(0,0,W,H);const K=jag(97,26,9).map(p=>[lerp(-14,W+14,p[0]),lerp(H*.7,H*.3,p[0])+p[1]]),pr=prism(t,-.45);
    for(const s of[-1,1]){x.save();x.translate(-s*go*30,s*go*H*1.05);const far=K.map(p=>[p[0],p[1]+s*9]);poly(x,s<0?[[-60,-60],[W+60,-60],...K.slice().reverse()]:[...K,[W+60,H+60],[-60,H+60]]);x.save();x.clip();x.drawImage(intD.c,0,0);poly(x,[...K,...far.slice().reverse()]);x.clip();x.drawImage(pr,0,0,W,H);x.restore();line(x,far,'#ffffff',2);line(x,K,'#ffffff',2);x.restore();}}}

/* ---- three and four: the Match-up. Bands crack in one by one, everyone strikes, then the bands tear away ---- */
function bands(x,o,B){const{t,T,hit,go,tk,beat,say}=B,n=o.who.length,ya=52,yb=H-74,g=5*(1+Math.sin(t*3)*.2),open=t>=T.on[0];
  const A0=longCrack(0,ya-g*.7),A1=longCrack(2,ya+g*.7),B0=longCrack(1,yb-g*.7),B1=longCrack(3,yb+g*.7);
  const wall=k=>{if(k===0)return[[-60,H+40],[-60,-40]];if(k===n)return[[W+60,H+40],[W+60,-40]];const c=W*k/n,d=n===3?W*.085:W*.06;return jag(90+k,14,8).map(p=>[lerp(c-d,c+d,p[0])+p[1],lerp(H+30,-30,p[0])]);};
  const squeeze=clamp(1-Math.abs(t-T.tear+.05)/.09),gap=(4.5*(1+Math.sin(t*3)*.2)+hit*9)*(1-squeeze*.8)+go*6,off=(E,q)=>E.map(p=>[p[0]+q,p[1]]),grow=i=>e2(say(i)),area=(i,q)=>{const L=off(wall(i),i?q:0),R=off(wall(i+1),i<n-1?-q:0),k=grow(i);if(k>=1)return[...L,...R.reverse()];const M=jag(90+i+(i<n-1?1:0),14,8).map(p=>{const y=lerp(H+30,-30,p[0]),a=at(L.slice().reverse(),y,1,0),b=at(R.slice().reverse(),y,1,0);return[lerp(i?a:Math.min(a,-30),b,k)+p[1]*(1-k),y];});return[...L,...M.reverse()];};
  const dir=i=>i%2?1:-1,shift=i=>dir(i)*go*H*1.15,z=(n===3?3.15:2.9)*clamp(W/800,.7,1),face=i=>n===3&&i===1?1:i<n/2?1:-1;
  const spot=i=>{const u=(i+.5)/n,px=W*u+(u<.5?-1:1)*W*.01+face(i)*(NUDGE[o.who[i].k]||0)*z*.5;return[px,at(B0,px)+3];};
  if(!go){x.drawImage(stone(1),0,0,Math.max(800,W),Math.max(800,W)*.5625);x.fillStyle='rgba(5,4,10,.66)';x.fillRect(0,0,W,H);}
  const pr=prism(t,1.25),inBand=(i,E0,E1)=>{x.translate(0,shift(i));poly(x,[...E0,...E1.slice().reverse()]);x.clip();};
  for(let i=0;i<n;i++)if(say(i)>0){x.save();inBand(i,A0,B1);poly(x,area(i,-gap*(grow(i)<1?1.6:.15)));x.clip();x.translate(0,-shift(i));x.drawImage(pr,0,0,W,H);x.restore();}
  for(let i=0;i<n;i++){const k=say(i);if(k<=0)continue;const q=o.who[i],h=heat(q.col),A=area(i,gap),[px,py]=spot(i),im=cityIn(q.col);
    x.save();inBand(i,A1,B0);poly(x,A);x.save();x.clip();
    x.fillStyle=INK;x.fillRect(0,-40,W,H+80);const cw_=Math.max(832,W+32);if(im)x.drawImage(im,-14+(px-W/2)*.12,-20,cw_,cw_*.5625);x.globalCompositeOperation='multiply';x.fillStyle=h.mul;x.fillRect(0,-40,W,H+80);x.globalCompositeOperation='source-over';
    const wd=W/n*.85,fire=()=>flames(x,120+i*7,Math.round(W/36),u=>at(B0,u*W)-1,u=>Math.max(.12,1.15-Math.abs(u*W-px)/wd*.9)*120*(1+hit*.5),t);
    x.save();fire();x.clip();x.drawImage(paint({t:t*1.1,pal:h.pal,sc:2.6,st:.6,an:1.45,ink:.24,seed:11+i*12}),0,0,W,H);x.restore();fire();x.strokeStyle=h.line;x.lineWidth=1.5;x.stroke();
    if(t>=T.hit&&!go)burst(x,px+face(i)*24*z,py-34*z,24,W*.3*(.35+hit*.65),20,h.pale,5+beat+i,0);
    /* each band flashes in its own colour as it lands */
    const fk=1-clamp((t-T.on[i])/.22);if(fk>0){x.globalAlpha=fk*(o.calm?.25:.6);x.fillStyle=h.pale;x.fillRect(0,-40,W,H+80);x.globalAlpha=1;}
    x.restore();line(x,A.concat([A[0]]),'#ffffff',2);x.restore();
    x.save();x.translate(0,shift(i));poly(x,area(i,gap*.2));x.clip();line(x,A1,'#ffffff',2);line(x,B0,'#ffffff',2);x.restore();}
  slabOf(x,A0,true,-go*150,.66);slabOf(x,B1,false,go*150,.62);
  /* the fighters stand in front of the cracks. A dark shape on arrival, lit on the strike */
  for(let i=0;i<n;i++){const k=say(i);if(k<=0)continue;const q=o.who[i],[px,py]=spot(i),f=face(i),lit=t>=T.hit,ph=t-T.hit,pose=ph>-.13&&ph<0?'wind':ph>=0&&ph<.5?'slash':((t*2+i*.3)%1)<.5?'idle0':'idle1',push=lit?hit*14:0;
    x.save();if(k<1){poly(x,area(i,gap));x.clip();}x.translate(f*push-(1-back1(k))*W*.12,shift(i));fighter(x,q.k,pose,px,py,z,f,{sil:INK,rim:INK,rw:6});fighter(x,q.k,pose,px,py,z,f,lit?{rim:'#ffffff',rw:2}:{sil:'#07050b',rim:q.col,rw:2.5});x.restore();}
  for(let i=0;i<n;i++){const k=say(i);if(k<=0||tk>.8)continue;const q=o.who[i],[px,py]=spot(i),np=W*(i+.5)/n;nameOn(x,q,np,B1,n===3?26:22,W/n*.84,k,clamp(1-tk*7));x.save();x.translate(0,shift(i));flagOn(x,q,px,py-headOf(q.k,z)-4,n===3?17:15,clamp((t-T.on[i]-.12)/.12));x.restore();}
  /* a VS lands on every crack */
  const v=clamp((t-T.hit+.07)/.1);if(v>0&&go<1){const big=1+(1-v)*.8,y0=H*(n===3?.262:.25);for(let k=1;k<n;k++){const vh=(n===3?68:56)*clamp(W/800,.75,1),sx=vh/100*1.04,w=wordW('VS',sx),cx=at(wall(k).slice().reverse(),y0,1,0);x.save();x.globalAlpha=clamp(v*2.5);x.translate(cx,y0-go*H*.9);x.transform(1,-.09,0,1,0,0);x.scale(big,big);split(x,'VS',-w/2-vh*.08,-vh/2,vh,sx,.16,CREAM,INK,vh*.045+hit*vh*.09+go*vh*.8,'#ffd05a',30+k);x.restore();}}}
