/* Fatal Frenzy · main menu, "Held breath" · v1.1 (draft). Drawing only: it never touches the fight, the menu logic or the settings.
   HB.draw(ctx,{cw,ch,dpr,i,calm,first,gear:[x,y,size]}) paints the title and returns four outlines in screen pixels: Brawl, Campaign, Tutorial, settings.
   It reads the game's own SPR and FT, so a redrawn or new fighter turns up here by itself. Painted 450 lines high, then scaled up in hard pixels. */
const HB=(()=>{let W=800;const H=450,RED='#e0162b',INK='#07060c',CREAM='#f2e8d5',WORDS=['BRAWL','CAMPAIGN','TUTORIAL'];
const lerp=(a,b,k)=>a+(b-a)*k,clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingEnabled=false;return{c,x};};
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const M={i:0,t:0,h:[0,0,0],pulse:0,last:0,first:null};
/* ---- our own lettering: cut from stone, heavy, chamfered. [width, outline, holes...] on a 100-high grid ---- */
const G={B:[76,[0,0,58,0,72,12,72,38,62,48,76,58,76,88,62,100,0,100],[26,20,46,20,46,39,26,39],[26,60,49,60,49,80,26,80]],
R:[80,[0,0,60,0,74,14,74,46,62,58,80,100,50,100,37,62,27,62,27,100,0,100],[27,21,48,21,48,42,27,42]],
A:[84,[24,0,58,0,84,100,55,100,51,82,31,82,27,100,-2,100],[41,22,48,62,34,62]],
W:[106,[0,0,27,0,34,60,43,18,62,18,72,60,79,0,106,0,92,100,61,100,53,60,45,100,14,100]],
L:[62,[0,0,27,0,27,77,62,77,55,100,0,100]],
C:[70,[14,0,70,0,63,23,27,23,27,77,70,77,61,100,14,100,0,86,0,14]],
M:[104,[0,100,8,0,35,0,52,42,69,0,96,0,104,100,76,100,73,48,59,82,45,82,31,48,28,100]],
P:[74,[0,0,60,0,74,14,74,52,60,66,27,66,27,100,0,100],[27,21,48,21,48,45,27,45]],
I:[27,[0,0,27,0,27,100,0,100]],
G:[74,[14,0,72,0,65,23,27,23,27,77,48,77,48,62,37,62,42,42,74,42,74,100,14,100,0,86,0,14]],
N:[78,[0,0,26,0,51,46,51,0,78,0,78,100,52,100,27,54,27,100,0,100]],
T:[74,[4,0,76,0,69,23,51,23,51,100,24,100,24,23,-2,23]],
U:[75,[0,0,27,0,27,77,48,77,48,0,75,0,75,86,61,100,14,100,0,86]],
O:[76,[14,0,62,0,76,14,76,86,62,100,14,100,0,86,0,14],[27,23,49,23,49,77,27,77]],
F:[62,[0,0,68,0,61,23,27,23,27,42,56,42,50,63,27,63,27,100,0,100]],
E:[62,[0,0,66,0,59,22,27,22,27,40,54,40,49,60,27,60,27,78,66,78,59,100,0,100]],
Z:[74,[6,0,74,0,74,22,36,77,74,77,67,100,0,100,0,78,38,23,-1,23]],
Y:[76,[-3,0,26,0,39,34,52,0,80,0,53,62,53,100,25,100,25,62]],
S:[72,[14,0,70,0,63,22,27,22,27,38,58,38,72,50,72,86,58,100,0,100,7,78,45,78,45,60,14,60,0,48,0,14]],' ':[34]};
const GP={};for(const k in G){const p=new Path2D();G[k].slice(1).forEach(a=>{p.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)p.lineTo(a[i],a[i+1]);p.closePath();});GP[k]=p;}
const GAP=9,wordW=(s,sx)=>[...s].reduce((n,c)=>n+(G[c][0]+GAP)*sx,-GAP*sx);
/* fill or stroke a word; h is letter height, sx how wide each unit runs */
function word(x,s,px,py,h,sx,fill,lean=0,stroke=0){let q=px;const sy=h/100;x.fillStyle=fill;x.strokeStyle=fill;x.lineJoin='miter';for(const c of s){if(G[c].length>1){x.save();x.transform(sx,0,-lean*sy,sy,q+lean*h,py);if(stroke){x.lineWidth=stroke;x.stroke(GP[c]);}x.fill(GP[c],'evenodd');x.restore();}q+=(G[c][0]+GAP)*sx;}}
/* ---- psychic paint: one shader, hard bands of colour with a prism edge. Made only when this menu is first drawn ---- */
let glc=null,gl=null,U={};
function initGL(){
glc=document.createElement('canvas');glc.width=W/2;glc.height=H/2;gl=glc.getContext('webgl',{antialias:false});
const FS=`precision highp float;uniform vec2 c;uniform float t,sc,st,an,rad,ink,seed;uniform vec3 p0,p1,p2,p3,p4;
float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.55+n(p*2.03+7.1)*.28+n(p*4.1+3.3)*.17;}
vec3 hue(float k){return clamp(abs(mod(k*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);}
void main(){vec2 f=vec2(floor(gl_FragCoord.x)*2.+1.,449.-floor(gl_FragCoord.y)*2.);vec2 q=(f-c)/450.;float r=length(q),a=atan(q.y,q.x);
 vec2 u;if(rad>.5){vec2 d=vec2(cos(a),sin(a));u=vec2(log(r+.02)*1.3-t*.55,0.)+d*3.2;u.y+=sin(a*3.)*.6;}
 else{float s=sin(an),o=cos(an);u=vec2(q.x*o-q.y*s,q.x*s+q.y*o);u=vec2(u.x*st-t*.3,u.y);}
 u=u*sc+seed;vec2 w=vec2(fb(u+t*.07),fb(u+vec2(5.2,1.3)-t*.05));float v=fb(u+w*2.3);v=smoothstep(.22,.78,v);
 if(rad>.5)v=mix(v,1.,smoothstep(.34,.02,r)*.9);
 float b=v*7.,i=floor(b),e=fract(b);vec3 k=i<1.?p0:i<2.?p1:i<3.?p2:i<4.?p1:i<5.?p3:i<6.?p2:p4;
 if(e<.13&&i>0.){k=mix(k,hue(fract(v*2.1+u.x*.12+t*.05)),.8);}
 float g=fb(u*vec2(.7,2.4)+9.+w);if(g<ink)k=vec3(.027,.024,.047);else if(g<ink+.018)k=p4;
 gl_FragColor=vec4(k,1.);}`;
U={};if(gl){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o;},P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(P,'a'),2,gl.FLOAT,false,0,0);for(const k of['c','t','sc','st','an','rad','ink','seed','p0','p1','p2','p3','p4'])U[k]=gl.getUniformLocation(P,k);}
}
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255);
function paint(o){if(!gl){const m=mk(W,H);m.x.fillStyle=o.pal[2];m.x.fillRect(0,0,W,H);return m.c;}if(glc.width!==W/2)glc.width=W/2;o=Object.assign({cx:400,cy:225,sc:2.2,st:.35,an:-.12,rad:0,ink:.2,seed:0},o);gl.viewport(0,0,W/2,H/2);gl.uniform2f(U.c,o.cx,o.cy);for(const k of['t','sc','st','an','rad','ink','seed'])gl.uniform1f(U[k],o[k]);o.pal.forEach((c,i)=>gl.uniform3fv(U['p'+i],hex(c)));gl.drawArrays(gl.TRIANGLES,0,3);return glc;}
const PAL={red:['#2a0410','#7d0a1e','#e0162b','#ff5a3a','#fff0d8'],blood:['#1a040b','#5c0716','#c10f24','#f0283c','#ff9a5a'],abyss:['#101050','#2b2ac8','#1fb6ff','#5dffb0','#f4fff0'],violet:['#160a3a','#4a1fa8','#9a4bff','#ff5ad0','#7a2fe0'],prism:['#1a0f5c','#3a2be0','#2ec8ff','#ff4fb8','#fffbe8']};
/* a jagged line from left to right, always the same for the same seed */
const JC={};function jag(seed,n=26,amp=1){const k=seed+'/'+n;if(!JC[k]){const r=rng(seed*7919+13),a=[];for(let i=0;i<=n;i++)a.push([(i+(i&&i<n?(r()-.5)*.8:0))/n,(r()-.5)*2]);JC[k]=a;}return JC[k].map(p=>[p[0],p[1]*amp]);}
const poly=(x,p)=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.closePath();};
const line=(x,p,c,w)=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.strokeStyle=c;x.lineWidth=w;x.lineJoin='bevel';x.stroke();};
/* the shared signature: a word split along a fault, light showing through the split */
function split(x,s,px,py,h,sx,lean,col,shadow,open,light,seed){const ww=wordW(s,sx)+h*lean+24,j=jag(seed,Math.max(9,s.length*3),h*.13),pts=j.map(p=>[px-12+p[0]*ww,py+h*(.56-.12*p[0])+p[1]]);
  const half=(up,dx,dy)=>{x.save();x.translate(dx,dy);x.beginPath();pts.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));const e=up?py-40:py+h+40;x.lineTo(px+ww,e);x.lineTo(px-30,e);x.closePath();x.clip();if(shadow)word(x,s,px+h*.05,py+h*.055,h,sx,shadow,lean);word(x,s,px,py,h,sx,col,lean);x.restore();};
  if(open>.4&&light){x.save();word(x,s,px,py,h,sx,light,lean);x.restore();}
  half(true,open*.5,-open*.55);half(false,-open*.5,open*.55);}
function logo(x,px,py,h,o={}){split(x,'FATAL',px,py,h,h/100*.92,.2,o.a||CREAM,o.sh||null,h*.05,o.light||'#7cf7ff',3);split(x,'FRENZY',px-h*.02,py+h*1.1,h,h/100*.92,.2,o.b||RED,o.sh||null,h*.05,o.light||'#7cf7ff',5);}
function glow(x,px,py,r,c,a){x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,c);g.addColorStop(1,c+'00');x.globalAlpha=a;x.fillStyle=g;x.fillRect(px-r,py-r,r*2,r*2);x.restore();}
function burst(x,px,py,r0,r1,n,col,seed,t){const r=rng(seed*131+7);x.fillStyle=col;for(let i=0;i<n;i++){const a=(i+r()*.8)/n*6.2832+t*.05,l=r1*(.45+r()*.75),w=(.015+r()*.05);x.beginPath();x.moveTo(px+Math.cos(a-w)*r0,py+Math.sin(a-w)*r0);x.lineTo(px+Math.cos(a)*l,py+Math.sin(a)*l);x.lineTo(px+Math.cos(a+w)*r0,py+Math.sin(a+w)*r0);x.fill();}}

const stoneC={};function stone(i){if(stoneC[i])return stoneC[i];const m=mk(1100,H),x=m.x,r=rng(91+i*17),b=[['#17070d','#26101a','#3a1722'],['#0b1024','#141c3c','#1f2b58'],['#130b24','#1f1438','#301f55']][i];x.fillStyle=b[0];x.fillRect(0,0,1100,H);
  for(let k=0;k<90;k++){const px=r()*1100,py=r()*H,w=30+r()*130,h=10+r()*46;poly(x,[[px,py],[px+w*.6,py-h*.5],[px+w,py+h*.1],[px+w*.5,py+h*.7]]);x.fillStyle=b[r()<.5?1:0];x.fill();line(x,[[px,py],[px+w*.6,py-h*.5],[px+w,py+h*.1]],b[2],1);}
  for(let k=0;k<1400;k++){x.fillStyle=b[r()*3|0];x.fillRect(r()*1100|0,r()*H|0,2,1);}return stoneC[i]=m.c;}
const shardOf=(cx,cy,a,l,w0,w1,seed)=>{const j=jag(seed,6,1),ca=Math.cos(a),sa=Math.sin(a),P=[];const pt=(u,v)=>P.push([cx+ca*u-sa*v,cy+sa*u+ca*v]);pt(l,-w1);j.forEach(q=>pt(lerp(l*.9,80,q[0]),-lerp(w1,w0,q[0])+q[1]*5));pt(58,0);j.slice().reverse().forEach(q=>pt(lerp(l*.94,86,q[0]),lerp(w1,w0,q[0])+q[1]*6));pt(l*1.02,w1*.4);return P;};
/* ---- fighters: only the four frames this menu shows, two people in memory at a time ---- */
const FR=['idle0','idle1','wind','slash'],CACHE={};
function x2(img){const w=img.width,h=img.height,s=new Uint32Array(img.getContext('2d').getImageData(0,0,w,h).data.buffer),b=mk(w*2,h*2),id=b.x.createImageData(w*2,h*2),o=new Uint32Array(id.data.buffer),g=(x,y)=>x<0||y<0||x>=w||y>=h?0:s[y*w+x];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const P=s[y*w+x],A=g(x,y-1),B=g(x+1,y),C=g(x-1,y),D=g(x,y+1),q=y*4*w+x*2;o[q]=C===A&&C!==D&&A!==B?A:P;o[q+1]=A===B&&A!==C&&B!==D?B:P;o[q+w*2]=D===C&&D!==B&&C!==A?C:P;o[q+w*2+1]=B===D&&B!==A&&D!==C?D:P;}b.x.putImageData(id,0,0);return b.c;}
const tint=(img,c)=>{const m=mk(img.width,img.height);m.x.drawImage(img,0,0);m.x.globalCompositeOperation='source-in';m.x.fillStyle=c;m.x.fillRect(0,0,img.width,img.height);return m.c;};
/* built one frame at a time so getting the next fighter ready never costs a visible hitch */
function prep(k){let c=CACHE[k];if(c&&c.ok)return c;const s=SPR[k];if(!s||!s.ok)return null;if(!c)c=CACHE[k]={n:0,f:[]};
  const n=s.fr[FR[c.n]]??0,m=document.createElement('canvas');m.width=s.fw+2;m.height=s.fh+2;const y=m.getContext('2d',{willReadFrequently:true});y.imageSmoothingEnabled=false;y.drawImage(s.img,n*s.fw,0,s.fw,s.fh,1,1,s.fw,s.fh);
  const b=x2(x2(m));c.f.push({img:b,rim:tint(b,FT[k].col),white:tint(b,'#ffffff'),ink:tint(b,INK),foot:(s.foot[n]??s.fh)+1});c.ax=s.ax+1;if(++c.n===FR.length)c.ok=1;return c;}
function person(x,k,fr,px,py,rim){const c=CACHE[k];if(!c||!c.ok)return;const f=c.f[FR.indexOf(fr)],d=(im,a,b)=>x.drawImage(im,-c.ax*4+a,-f.foot*4+b);x.save();x.translate(px,py);x.scale(-1,1);for(const[a,b]of[[-7,0],[7,0],[0,-7],[0,7]])d(f.ink,a,b);for(const[a,b]of[[-2,0],[2,0],[0,-2],[0,2]])d(rim?f.rim:f.white,a,b);d(f.img,0,0);x.restore();}
/* ---- the approved city, relit in one colour ---- */
const city=new Image();const cityC={};function cityIn(c){if(!city.complete||!city.naturalWidth)return null;if(cityC[c])return cityC[c];const m=mk(city.naturalWidth,city.naturalHeight),x=m.x;x.drawImage(city,0,0);x.globalCompositeOperation='color';x.fillStyle=c;x.fillRect(0,0,m.c.width,m.c.height);return cityC[c]=m.c;}
const idle=t=>((t*1.7)%1)<.5?'idle0':'idle1';
let back=null;
function cast(first){const a=Object.keys(SPR).filter(k=>k!=='rock'&&SPR[k].ok&&FT[k]);const i=a.indexOf(first);return i>0?a.slice(i).concat(a.slice(0,i)):a;}
function scene(x,o){const t=M.t,cx=W-204,cy=206,CY=7,beat=Math.floor(t/CY),ph=(t%CY)/CY,calm=o.calm,list=cast(o.first||M.first),n=list.length;M.first=M.first||o.first;if(!n){x.fillStyle=INK;x.fillRect(0,0,W,H);return[];}
  const who=list[beat%n],next=list[(beat+1)%n];prep(who);if(CACHE[who]&&CACHE[who].ok&&ph>.2&&ph<.6)prep(next);for(const k in CACHE)if(k!==who&&k!==next&&k!==list[(beat+n-1)%n])delete CACHE[k];
  const quiet=ph>.62&&ph<.72&&M.pulse<.1,er=ph>=.72?Math.exp(-(ph-.72)*9)*(calm?.3:1):0,held=ph>.62&&ph<.72,rest=ph<.62?clamp(1-ph*3):0,amp=clamp(Math.max(ph<.62?.34:0,er*1.1,rest*.35,M.pulse*(calm?.35:.9)));
  const sel=Math.min(2,M.i),col=FT[who].col,off=M.i>2?.55:1,pal=[['#23051a','#8a0a2a','#e0162b',col,'#fff6e0'],['#0a1650','#2440e0','#1fc0ff',col,'#f4fff8'],['#1c0a4a','#5a24c8','#b066ff',col,'#fff0ff']][sel];
  x.fillStyle=INK;x.fillRect(0,0,W,H);
  /* the city it all happens in, lit from below by whatever is going on */
  const ci=cityIn(['#ff2a44','#2f7bff','#9a4bff'][sel]);if(ci){x.globalAlpha=(.42+amp*.3)*off;const cw_=Math.max(850,W+50);x.drawImage(ci,-25,-40-(cw_-850)*.28,cw_,cw_*.5625);x.globalAlpha=1;}const vg=x.createLinearGradient(0,0,0,H);vg.addColorStop(0,'rgba(7,6,12,.55)');vg.addColorStop(.55,'rgba(7,6,12,.1)');vg.addColorStop(.8,'rgba(7,6,12,.75)');vg.addColorStop(1,INK);x.fillStyle=vg;x.fillRect(0,0,W,H);
  /* the rupture: a torn star, almost shut while the breath is held */
  const R=quiet?34:60+amp*420,tear=(rr,seed,w)=>{const m=30,r=rng(seed*37+5),p=[];for(let i=0;i<m;i++){const a=i/m*6.2832,sp=i%2?.42:1,big=Math.pow(Math.abs(Math.cos(a-.62)),7);p.push([cx+Math.cos(a)*rr*sp*(.55+r()*.5+big*w),cy+Math.sin(a)*rr*sp*(.5+r()*.45+big*w)]);}return p;};
  const P=paint({t:t*.5+(calm?0:er*.6),pal,sc:1.5,rad:1,cx,cy,ink:lerp(.46,.24,amp),seed:sel*7}),T1=tear(R,3,2.2);x.save();poly(x,T1);x.clip();x.drawImage(P,0,0,W,H);x.restore();line(x,[...T1,T1[0]],pal[4],1);
  glow(x,cx,cy,120+amp*170,pal[2],quiet?.25:.45+amp*.3);if(amp>.45&&!calm)burst(x,cx,cy,70,520*amp,13,INK,8+(t*10|0),0);
  poly(x,tear(quiet?30:84+amp*70,9,.4));x.fillStyle=quiet?'#1b1420':pal[4];x.fill();
  /* broken glass hanging in the air */
  const r=rng(55);for(let k=0;k<46;k++){const a=r()*6.2832,d=(100+r()*330)*(1+er*.35+M.pulse*.12),s=3+r()*17,ro=r()*6+t*(r()-.5)*.6,px=cx+Math.cos(a)*d,py=cy+Math.sin(a)*d*.72;x.save();x.translate(px,py);x.rotate(ro);poly(x,[[-s,s*.3],[s*.2,-s*.8],[s,s*.1],[0,s*.6]]);x.fillStyle=k%5===0?pal[(k%3)+2]:'#0c0a16';x.fill();line(x,[[-s,s*.3],[s*.2,-s*.8],[s,s*.1]],k%5===0?'#fff':pal[2],1);x.restore();}
  /* the ledge they stand on, with their light lying across it */
  const L=[[cx-144,H],[cx-104,378],[cx-54,360],[cx+44,356],[cx+110,370],[cx+164,382],[W,392],[W,H]];poly(x,L);x.fillStyle=INK;x.fill();line(x,L.slice(0,7),col,1.5);
  person(x,who,held?'wind':er>.35*(calm?.3:1)||M.pulse>.35?'slash':idle(t*.5),cx,360,held);
  /* three shards of black glass, all pointing at them */
  const l0=cx+4,lean=600/Math.max(430,l0),spec=[.24,-.02,-.3].map(v=>[Math.PI+v*lean,v*lean]),HB_=[],fit=Math.min(1.08,(l0-130)/420);
  for(const i of[0,1,2].sort((a,b)=>M.h[a]-M.h[b])){const on=M.h[i],a=spec[i][0],l=l0+on*20,sh=shardOf(cx,cy,a,l,20+on*8,46+on*22,80+i);HB_[i]=sh;
    x.save();poly(x,sh);x.fillStyle='#0b0914';x.fill();x.clip();if(on>.02){x.globalAlpha=on;x.drawImage(paint({t:t*.9,pal:PAL[['blood','abyss','violet'][i]],sc:2.8,st:.22,an:-spec[i][1],ink:.3,seed:30+i,cx,cy}),0,0,W,H);x.globalAlpha=1;}else{x.globalAlpha=.5;x.drawImage(stone(i),0,0);x.globalAlpha=1;}x.restore();
    line(x,[...sh,sh[0]],on>.4?'#fff':'#5a5488',on>.4?2:1);
    x.save();x.translate(cx,cy);x.rotate(spec[i][1]);const hh=(lerp(38,74,on)+M.pulse*on*(calm?3:8))*fit,sx=hh/100*[1.2,.79,.94][i],ww=wordW(WORDS[i],sx),lx=-l+[62,46,60][i];
    split(x,WORDS[i],lx,-hh/2,hh,sx,-.18,on>.4?CREAM:'#8a85a0',on>.4?INK:null,on*(i===1?1.2:3+er*7+M.pulse*6)+.4,on>.4?'#fff':null,90+i);
    if(i===1){/* visible, but locked, and it says so */const q=lerp(10,12,on)*fit,w=wordW('SOON',q/100),fg=on>.4?CREAM:'#9a94a8',bg=on>.4?RED:'#3a1220';x.translate(lx+ww+hh*.22,-hh*.5+2);x.rotate(-.08);poly(x,[[-q*.6,-q*.45],[w+q*2.3,-q*.65],[w+q*2.05,q*1.45],[-q*.75,q*1.55]]);x.fillStyle=bg;x.fill();word(x,'SOON',0,0,q,q/100,fg,.1);const kx=w+q*.6;x.strokeStyle=x.fillStyle=fg;x.lineWidth=Math.max(1.5,q*.18);x.strokeRect(kx+q*.26,-q*.1,q*.5,q*.6);x.fillRect(kx,q*.35,q*1.02,q*.7);x.fillStyle=bg;x.fillRect(kx+q*.42,q*.55,q*.18,q*.32);}x.restore();}
  logo(x,W-134,382,21);return HB_;}
function draw(ctx,o){if(!glc&&!M.dead)try{initGL();glc.addEventListener('webglcontextlost',e=>{e.preventDefault();glc=gl=null;});}catch(e){gl=null;glc=null;M.dead=1;}
  const now=performance.now()/1000,gap=now-M.last;M.last=now;if(gap>.6){M.h=[0,0,0];M.pulse=.8;}const dt=o.dt!=null?o.dt:Math.min(.05,gap);
  if(o.i!==M.i){M.i=o.i;M.pulse=1;}M.t+=dt;for(let i=0;i<3;i++)M.h[i]+=((i===M.i?1:0)-M.h[i])*(1-Math.exp(-dt*12));M.pulse*=Math.exp(-dt*4);
  const asp=clamp(o.cw/o.ch,1.3,2.5);W=Math.round(H*asp/2)*2;if(!back||back.c.width!==W)back=mk(W,H);const x=back.x;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';
  const polys=scene(x,o),z=Math.min(o.cw/W,o.ch/H),ox=(o.cw-W*z)/2,oy=(o.ch-H*z)/2,out=polys.map(p=>p.map(q=>[ox+q[0]*z,oy+q[1]*z]));
  /* the gear sits where the game keeps it */
  const[gx,gy,g]=o.gear,hot=M.i===3,px=(gx+g/2-ox)/z,py=(gy+g/2-oy)/z,s=g/z*.36;x.save();x.translate(px,py);x.rotate(hot?M.t:0);x.fillStyle=hot?RED:CREAM;x.beginPath();for(let k=0;k<32;k++){const a=k/32*6.2832,q=((k>>1)%2)?s*.68:s;x.lineTo(Math.cos(a)*q,Math.sin(a)*q);}x.closePath();x.moveTo(s*.34,0);x.arc(0,0,s*.34,0,6.3,true);x.fill('evenodd');x.restore();
  if(hot){const h=16,w=wordW('SETTINGS',h/100*.94);word(x,'SETTINGS',px-s-14-w+1.5,py-h/2+1.5,h,h/100*.94,INK,.16,4);word(x,'SETTINGS',px-s-14-w,py-h/2,h,h/100*.94,CREAM,.16);}
  ctx.setTransform(o.dpr,0,0,o.dpr,0,0);ctx.imageSmoothingEnabled=false;ctx.fillStyle=INK;ctx.fillRect(0,0,o.cw,o.ch);ctx.drawImage(back.c,ox,oy,W*z,H*z);
  out.push([[gx,gy],[gx+g,gy],[gx+g,gy+g],[gx,gy+g]]);return out;}
return{draw,M,city};})();
