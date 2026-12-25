/* Fatal Frenzy · main menus · v1.2. Three looks of one menu: Fault line (his pick, 26 Dec 2026, the default), Skyline, and the one between them. Drawing only: it never touches the fight, the menu logic or the settings.
   FL.draw(ctx,{cw,ch,dpr,i,style,calm,shake,gear:[x,y,size]}) paints the title and returns five outlines in screen pixels: Brawl, Campaign, Tutorial, settings, menu look. FL.N is how many looks there are. FL.slam() is the knock on the locked entry.
   It reads the game's own SPR and FT. Painted 450 lines high, then scaled up in hard pixels; the logo goes on top at full screen sharpness. */
const FL=(()=>{let W=800;const H=450,RED='#e0162b',INK='#07060c',CREAM='#f2e8d5',WORDS=['BRAWL','CAMPAIGN','TUTORIAL'];
const lerp=(a,b,k)=>a+(b-a)*k,clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingEnabled=false;return{c,x};};
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const M={i:0,t:0,h:[1,0,0],pulse:0,hit:0,shake:0,last:0,top:null,warm:0};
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
function paint(o){if(!gl)return flat(o);if(glc.width!==W/2)glc.width=W/2;o=Object.assign({cx:400,cy:225,sc:2.2,st:.35,an:-.12,rad:0,ink:.2,seed:0},o);gl.viewport(0,0,W/2,H/2);gl.uniform2f(U.c,o.cx,o.cy);for(const k of['t','sc','st','an','rad','ink','seed'])gl.uniform1f(U[k],o[k]);o.pal.forEach((c,i)=>gl.uniform3fv(U['p'+i],hex(c)));gl.drawArrays(gl.TRIANGLES,0,3);return glc;}
const PAL={red:['#2a0410','#7d0a1e','#e0162b','#ff5a3a','#fff0d8'],blood:['#1a040b','#5c0716','#c10f24','#f0283c','#ff9a5a'],abyss:['#101050','#2b2ac8','#1fb6ff','#5dffb0','#f4fff0'],violet:['#160a3a','#4a1fa8','#9a4bff','#ff5ad0','#7a2fe0'],prism:['#1a0f5c','#3a2be0','#2ec8ff','#ff4fb8','#fffbe8']};
/* no WebGL on this machine: the same colours as still, torn blocks */
const flatC={};function flat(o){const k=o.pal[2]+W;if(flatC[k])return flatC[k];const m=mk(W/2,H/2),r=rng(9);for(let i=0;i<260;i++){const px=r()*W/2,py=r()*H/2,w=20+r()*70,h=4+r()*16;poly(m.x,[[px,py],[px+w*.5,py-h],[px+w,py],[px+w*.5,py+h]]);m.x.fillStyle=o.pal[r()*5|0];m.x.fill();}return flatC[k]=m.c;}
/* a jagged line from left to right, always the same for the same seed */
const JC={};function jag(seed,n=26,amp=1){const k=seed+'/'+n;if(!JC[k]){const r=rng(seed*7919+13),a=[];for(let i=0;i<=n;i++)a.push([(i+(i&&i<n?(r()-.5)*.8:0))/n,(r()-.5)*2]);JC[k]=a;}return JC[k].map(p=>[p[0],p[1]*amp]);}
const poly=(x,p)=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.closePath();};
const line=(x,p,c,w)=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.strokeStyle=c;x.lineWidth=w;x.lineJoin='bevel';x.stroke();};
/* the shared signature: a word split along a fault, light showing through the split */
function split(x,s,px,py,h,sx,lean,col,shadow,open,light,seed){const ww=wordW(s,sx)+h*lean+24,j=jag(seed,Math.max(9,s.length*3),h*.13),pts=j.map(p=>[px-12+p[0]*ww,py+h*(.56-.12*p[0])+p[1]]);
  const half=(up,dx,dy)=>{x.save();x.translate(dx,dy);x.beginPath();pts.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));const e=up?py-40:py+h+40;x.lineTo(px+ww,e);x.lineTo(px-30,e);x.closePath();x.clip();if(shadow)word(x,s,px+h*.05,py+h*.055,h,sx,shadow,lean);word(x,s,px,py,h,sx,col,lean);x.restore();};
  if(open>.4&&light){x.save();word(x,s,px,py,h,sx,light,lean);x.restore();}
  half(true,open*.5,-open*.55);half(false,-open*.5,open*.55);}
function soon(x,px,py,h,rot,bg=RED,fg=CREAM){x.save();x.translate(px,py);x.rotate(rot);const w=wordW('SOON',h/100);poly(x,[[-h*.6,-h*.45],[w+h*.75,-h*.6],[w+h*.5,h*1.45],[-h*.75,h*1.55]]);x.fillStyle=bg;x.fill();word(x,'SOON',0,0,h,h/100,fg,.1);x.restore();}
function burst(x,px,py,r0,r1,n,col,seed,t){const r=rng(seed*131+7);x.fillStyle=col;for(let i=0;i<n;i++){const a=(i+r()*.8)/n*6.2832+t*.05,l=r1*(.45+r()*.75),w=(.015+r()*.05);x.beginPath();x.moveTo(px+Math.cos(a-w)*r0,py+Math.sin(a-w)*r0);x.lineTo(px+Math.cos(a)*l,py+Math.sin(a)*l);x.lineTo(px+Math.cos(a+w)*r0,py+Math.sin(a+w)*r0);x.fill();}}

const stoneC={};function stone(i){if(stoneC[i])return stoneC[i];const m=mk(1100,H),x=m.x,r=rng(91+i*17),b=[['#17070d','#26101a','#3a1722'],['#0b1024','#141c3c','#1f2b58'],['#130b24','#1f1438','#301f55']][i];x.fillStyle=b[0];x.fillRect(0,0,1100,H);
  for(let k=0;k<90;k++){const px=r()*1100,py=r()*H,w=30+r()*130,h=10+r()*46;poly(x,[[px,py],[px+w*.6,py-h*.5],[px+w,py+h*.1],[px+w*.5,py+h*.7]]);x.fillStyle=b[r()<.5?1:0];x.fill();line(x,[[px,py],[px+w*.6,py-h*.5],[px+w,py+h*.1]],b[2],1);}
  for(let k=0;k<1400;k++){x.fillStyle=b[r()*3|0];x.fillRect(r()*1100|0,r()*H|0,2,1);}return stoneC[i]=m.c;}
/* psychic flame: curved tongues with sharp leaning tips. floor(u) is the ground, tall(u) the height, u runs 0 to 1 */
function flames(x,seed,n,floor,tall,t){const j=jag(seed,n,1),q=rng(seed*53+1);x.beginPath();x.moveTo(-10,H+80);x.lineTo(-10,floor(0));for(let i=0;i<n;i++){const a=j[i][0],b=j[i+1][0],m=(a+b)/2,v=.25+q()*q()*1.1,w=1+Math.sin(t*(2.2+q()*2)+i*2.1)*.22,h=tall(m)*v*w,tx=m*W+(q()-.25)*26+Math.sin(t*2+i)*5+h*.16,ty=floor(m)-h,ax=a*W,bx=b*W,d=tall(m)*.1;
  x.quadraticCurveTo(lerp(ax,bx,.42),floor(a)-d-h*.18,tx,ty);x.quadraticCurveTo(lerp(ax,bx,.62)+h*.05,floor(b)-d-h*.3,bx,floor(b)-d);}x.lineTo(W+10,floor(1));x.lineTo(W+10,H+80);x.closePath();}
/* ---- the approved fighters, from the game's own pictures. Close up, the corners are rounded (scale2x, twice). Only the frames this menu shows ---- */
const PF={};function x2(img){const w=img.width,h=img.height,s=new Uint32Array(img.getContext('2d').getImageData(0,0,w,h).data.buffer),b=mk(w*2,h*2),id=b.x.createImageData(w*2,h*2),o=new Uint32Array(id.data.buffer),g=(x,y)=>x<0||y<0||x>=w||y>=h?0:s[y*w+x];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const P=s[y*w+x],A=g(x,y-1),B=g(x+1,y),C=g(x-1,y),D=g(x,y+1),q=y*4*w+x*2;o[q]=C===A&&C!==D&&A!==B?A:P;o[q+1]=A===B&&A!==C&&B!==D?B:P;o[q+w*2]=D===C&&D!==B&&C!==A?C:P;o[q+w*2+1]=B===D&&B!==A&&D!==C?D:P;}b.x.putImageData(id,0,0);return b.c;}
function pic(k,fr){const key=k+fr;if(PF[key])return PF[key];const s=SPR[k];if(!s||!s.ok)return null;const n=s.fr[fr]??0,m=document.createElement('canvas');m.width=s.fw;m.height=s.fh;const y=m.getContext('2d',{willReadFrequently:true});y.drawImage(s.img,n*s.fw,0,s.fw,s.fh,0,0,s.fw,s.fh);return PF[key]={1:m,get 4(){delete this[4];return this[4]=x2(x2(m));},t:{},w:s.fw,h:s.fh,ax:s.ax,foot:s.foot[n]??s.foot[0]};}
function dye(p,q,c){const k=q+c;if(p.t[k])return p.t[k];const s=p[q],m=mk(s.width,s.height);m.x.drawImage(s,0,0);m.x.globalCompositeOperation='source-in';m.x.fillStyle=c;m.x.fillRect(0,0,s.width,s.height);return p.t[k]=m.c;}
function fighter(x,k,fr,px,py,z,face=1,o={}){const p=pic(k,fr);if(!p)return;const q=z>=1.6?4:1,d=(im,a,b)=>x.drawImage(im,-p.ax*z+a,-p.foot*z+b,p.w*z,p.h*z);x.save();x.translate(Math.round(px),Math.round(py));x.scale(face,1);if(o.rim){const g=dye(p,q,o.rim===1?FT[k].col:o.rim),w=o.rw||z;for(const[a,b]of[[-w,0],[w,0],[0,-w],[0,w]])d(g,a,b);}d(o.sil?dye(p,q,o.sil):p[q],0,0);x.restore();}
const WARM=[['grap','slash'],['ass','hcut'],['anch','idle0'],['anch','idle1'],['rush','idle0'],['rush','wind'],['rush','slash'],['rush','blink']];
const city=new Image(),logo=new Image();const cityC={};/* the approved city, relit in one colour */function cityIn(c){if(!city.naturalWidth)return null;if(cityC[c])return cityC[c];const m=mk(city.naturalWidth,city.naturalHeight),x=m.x;x.drawImage(city,0,0);x.globalCompositeOperation='color';x.fillStyle=c;x.fillRect(0,0,m.c.width,m.c.height);return cityC[c]=m.c;}
const idle=(t,o=0)=>((t*1.7+o)%1)<.5?'idle0':'idle1';
function faultLine(x,o){const t=M.t,sl=62,fit=Math.min(1,W/800),X=v=>W<800?v*fit:W-800+v/* narrow windows shrink the whole picture, wide ones push the fighters right */,sel=Math.min(2,M.i);x.drawImage(paint({t:t*.8,pal:PAL.prism,sc:3.2,st:.3,an:-.08,ink:.12,seed:4}),0,0,W,H);
  const top=84,av=H-6-top,wt=M.h.map(v=>.26+v*.24),tot=wt[0]+wt[1]+wt[2];let y=top;const HIT=[],bands=[];
  for(let i=0;i<3;i++){const h=av*wt[i]/tot;bands.push([y,y+h]);y+=h;}
  /* black rock above the first split carries the name */
  const edge=(k,yy,amp)=>jag(40+k,30,amp).map(p=>[p[0]*W,yy+sl*(1-p[0])-sl*.62+p[1]]);
  const breathe=1+Math.sin(t*1.6)*.25;
  const g=k=>{const a=k>0?M.h[k-1]:0,b=k<3?M.h[k]:0;return 3.5+(Math.max(a,b)*6)*breathe+M.pulse*7*Math.max(a,b)+M.hit*10*Math.max(a,b);};
  const topE=edge(0,bands[0][0]-g(0),7);poly(x,[[0,0],[W,0],...topE.slice().reverse()]);x.save();x.clip();x.drawImage(stone(1),0,-200);x.fillStyle='rgba(5,4,10,.72)';x.fillRect(0,0,W,140);x.restore();line(x,topE,'#e8fbff',1.5);
  for(let i=0;i<3;i++){const[a,b]=bands[i],on=M.h[i],E1=edge(i,a+g(i),7),E2=edge(i+1,b-g(i+1),7),shape=[...E1,...E2.slice().reverse()],mid=(a+b)/2,h=b-a;
    HIT.push([i,shape]);x.save();poly(x,shape);x.clip();x.drawImage(stone(i),0,i*30);
    if(on>.02){x.globalAlpha=clamp(on*1.2);
      const im=i===1?(city.naturalWidth?city:null):cityIn(i?'#8a3cff':'#ff1a34');const cw_=Math.max(832,W+32);if(im)x.drawImage(im,-14+Math.sin(t*.2)*8,mid-262*cw_/832,cw_,cw_*.5625);if(i!==1){x.globalCompositeOperation='multiply';x.fillStyle=i?'#8d6ad0':'#d0525c';x.fillRect(0,0,W,H);x.globalCompositeOperation='source-over';}
      /* paint comes up out of the split, highest where the action is */
      if(i!==1){const fx=X(i?620:630),fl=()=>flames(x,120+i,21,u=>b+sl*(1-u)-sl*.62-4,u=>Math.max(.14,1.15-Math.abs(u*W-fx)/(i?230:210)*.9)*h*1.5,t);
        x.save();fl();x.clip();x.drawImage(paint({t:t*.9,pal:i?PAL.violet:PAL.blood,sc:2.6,st:.6,an:1.45,ink:.24,seed:11+i*12}),0,0,W,H);x.restore();fl();x.strokeStyle=i?'#e6b8ff':'#ffd9b0';x.lineWidth=1.5;x.stroke();}
      const gr=x.createLinearGradient(0,0,430,0);gr.addColorStop(0,'rgba(7,6,20,.75)');gr.addColorStop(1,'rgba(7,6,20,0)');x.fillStyle=gr;x.fillRect(0,0,W,H);
      x.globalAlpha=1;}
    x.fillStyle=`rgba(7,6,12,${.34*(1-on)})`;x.fillRect(0,0,W,H);
    /* the word, broken by the same split */
    const hh=(lerp(42,88,on)+M.pulse*on*8*o.k)*fit,sx=hh/100*(i===1?.8:i?.88:1.06),ww=wordW(WORDS[i],sx),lx=44,ly=mid-hh/2;
    x.save();x.translate(lx,mid);x.transform(1,-sl/W,0,1,0,0);x.translate(-lx,-mid+sl*.34);
    split(x,WORDS[i],lx,ly,hh,sx,.16,on>.4?CREAM:'#8d8794',on>.4?INK:'#05040a',on*(3.6+M.pulse*6+M.hit*14)+.5,on>.4?['#ffd05a','#7cf7ff','#ff8be8'][i]:null,20+i);
    if(i===1)soon(x,lx+ww+hh*.38,ly-hh*.02,lerp(11,18,on)*fit,-.1,on>.4?RED:'#4a1420',on>.4?CREAM:'#a09aa6');x.restore();x.restore();
    line(x,E1,on>.4?'#ffffff':'#8fa6d8',on>.4?2:1);
    /* who is in it: cut off at the split below, free to break out of the top */
    const by=b-sl*.36;x.save();poly(x,[[0,-20],[W,-20],...E2.slice().reverse()]);x.clip();const lit=on>.3,z=lerp(1.5,2.5,on)*fit;
    if(i===0){const cx=X(628),cy=mid-24,lung=clamp(Math.sin(t*2.2)*2,-1,1)*4;
      if(lit){burst(x,cx,cy,30*fit,(215*on+M.pulse*60)*fit,20,INK,9+(o.calm?0:t*6|0),0);burst(x,cx,cy,14*fit,130*on*fit,22,CREAM,5+(o.calm?0:t*7|0),0);burst(x,cx,cy,8*fit,74*on*fit,14,'#fff',2+(o.calm?0:t*9|0),0);}
      fighter(x,'grap','slash',cx-84*fit-lung,by+24,z,1,lit?{rim:'#ff5a6a',rw:2}:{sil:'#050308',rim:'#7a2036',rw:1});fighter(x,'ass','hcut',cx+112*fit+lung,by+6,z,-1,lit?{rim:1,rw:2}:{sil:'#050308',rim:'#7a2036',rw:1});}
    if(i===1)fighter(x,'anch',idle(t*.4),X(728),by+22,z,-1,lit?{rim:'#99ffff',rw:1.5}:{sil:'#04060f',rim:'#2f6a94',rw:1});
    if(i===2){const seq=['idle0','wind','slash','blink'],n=(t*3|0)%6;
      if(lit)seq.forEach((f,k)=>{if(k<3)fighter(x,'rush',f,X(540+k*52),by+14,z,1,{sil:['#2c1470','#4f27b8','#7a45ea'][k]});});
      fighter(x,'rush',lit?seq[Math.min(3,n)]:'idle0',X(712),by+14,z,1,lit?{rim:1,rw:2}:{sil:'#07040f',rim:'#64409c',rw:1});}
    x.restore();line(x,E2,on>.4?'#ffffff':'#8fa6d8',on>.4?2:1);
  }
  /* chips of street thrown up out of the open split */
  const r=rng(77);for(let k=0;k<34;k++){const sp=.12+r()*.25,ph=(t*sp+r())%1,px=r()*W,yy=bands[sel][0]+sl*(1-px/W)-sl*.45-ph*70,s=(1-ph)*(2+r()*6);poly(x,[[px,yy],[px+s,yy-s*.6],[px+s*1.4,yy+s*.5],[px+s*.3,yy+s]]);x.fillStyle=k%4?INK:'#dffcff';x.fill();}
  M.top=topE;M.logo=[10,7,94];return HIT.map(h=>h[1]);
}

/* ================= Skyline: every entry is a row of towers, the chosen one lit from the street up ================= */
function glow(x,px,py,r,c,a){x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,c);g.addColorStop(1,c+'00');x.globalAlpha=a;x.fillStyle=g;x.fillRect(px-r,py-r,r*2,r*2);x.restore();}
const SW=1128;let skyC=null;function sky(){if(skyC)return skyC.c;skyC=mk(SW,H);const x=skyC.x,r=rng(5);const cs=['#0c0830','#130d45','#1a1360','#241c80','#3029a0','#3b45c4','#3f6fdc','#49a4ea'];const B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
  const id=x.createImageData(SW,H);for(let y=0;y<H;y++)for(let i=0;i<SW;i++){const px=i>>1,py=y>>1,v=Math.pow(y/H,1.15)*(cs.length-1),k=Math.min(cs.length-1,Math.floor(v+(B4[(py%4)*4+px%4]+.5)/16)),c=cs[k],o=(y*SW+i)*4;id.data[o]=parseInt(c.slice(1,3),16);id.data[o+1]=parseInt(c.slice(3,5),16);id.data[o+2]=parseInt(c.slice(5,7),16);id.data[o+3]=255;}x.putImageData(id,0,0);
  for(let i=0;i<120;i++){x.fillStyle=r()<.2?'#fff':'#8f8bff';x.fillRect(r()*400*2|0,r()*200|0,2,2);}
  for(let i=0;i<48;i++){x.fillStyle='#8f8bff';x.fillRect(800+r()*328|0,r()*200|0,2,2);}return skyC.c;}
const farC={};function far(k){if(farC[k])return farC[k];const m=mk(1500,300),x=m.x,r=rng(31+k*9);let px=-10;const col=['#1d1a66','#14113f'][k];while(px<1500){const w=24+r()*44|0,h=90+r()*150|0;x.fillStyle=col;x.fillRect(px,300-h,w,h);x.fillRect(px+w*.2|0,300-h-14,w*.6|0,14);x.fillRect(px+w*.38|0,300-h-30,w*.24|0,30);x.fillRect(px+w*.5-1|0,300-h-48,2,20);for(let y=300-h+6;y<290;y+=7)for(let q=px+4;q<px+w-4;q+=6)if(r()<.1){x.fillStyle=r()<.6?'#ffb74a':'#7fe8ff';x.fillRect(q,y,2,3);}px+=w+r()*10|0;}return farC[k]=m.c;}
/* build one word as a row of towers, once lit and once dark */
const rowC={};function row(i,lit){const key=i+'/'+lit;if(rowC[key])return rowC[key];const s=WORDS[i],h=200,sx=[1.38,.86,.9][i],ww=Math.ceil(wordW(s,sx)),P=34,m=mk(ww+P*2,h+70),x=m.x,oy=56,r=rng(400+i*77),f=mk(ww+P*2,h+70);
  const face=lit?['#e0162b','#2a4be8','#7a35e0'][i]:'#6d68d2',side=lit?['#5c0716','#101c70','#2f1068'][i]:'#0c0a26',hi=lit?['#ff8a6a','#8fe6ff','#ffa0f0'][i]:'#8f8cf0';
  const spires=(cx,col)=>{let q=P;for(const c of s){const st={B:[2,40],R:[2,42],A:[28,54],W:[2,86],L:[4],C:[24],M:[10,72],P:[2,40],I:[4],G:[24],N:[2,54],T:[26],U:[2,51],O:[26]}[c]||[4];for(const a of st){const w=20*sx,bx=q+a*sx+1;cx.fillStyle=col;const tall=a%5?.75:1;cx.fillRect(bx+w*.1|0,oy-7,w*.8|0,8);cx.fillRect(bx+w*.25|0,oy-16*tall,w*.5|0,17);cx.fillRect(bx+w*.4|0,oy-28*tall,Math.max(2,w*.2)|0,28);cx.fillRect(bx+w*.5|0,oy-46*tall,1.5,30);}q+=(G[c][0]+GAP)*sx;}};
  for(let d=11;d>0;d--){x.save();x.translate(d,-d*.35);word(x,s,P,oy,h,sx,d>9?hi:side);x.restore();}
  spires(x,lit?face:side);word(f.x,s,P,oy,h,sx,face);f.x.globalCompositeOperation='source-atop';
  const gr=f.x.createLinearGradient(0,oy,0,oy+h);if(lit){gr.addColorStop(0,'rgba(7,6,12,.12)');gr.addColorStop(.45,'rgba(7,6,12,0)');gr.addColorStop(1,['rgba(255,214,140,.95)','rgba(170,255,230,.95)','rgba(255,200,250,.95)'][i]);}else{gr.addColorStop(0,'rgba(7,6,12,0)');gr.addColorStop(1,'rgba(90,170,245,.5)');}f.x.fillStyle=gr;f.x.fillRect(0,0,m.c.width,m.c.height);
  /* ribs and windows */
  for(let q=P;q<ww+P;q+=10){f.x.fillStyle=lit?'rgba(7,6,12,.16)':'rgba(7,6,12,.05)';f.x.fillRect(q,oy,1,h);}
  for(let y=oy+6;y<oy+h-4;y+=8)for(let q=P+3;q<ww+P;q+=5){const v=r();if(v<(lit?.36:.035)){f.x.fillStyle=lit?(v<.3?'#fff0c8':'#ffd05a'):(v<.08?'#ffb74a':'#7fe8ff');f.x.fillRect(q|0,y,2,4);}else if(lit&&v<.8){f.x.fillStyle='rgba(7,6,12,.38)';f.x.fillRect(q|0,y,2,4);}}
  x.drawImage(f.c,0,0);/* rim light on the left edge of every tower */
  const e=mk(m.c.width,m.c.height);word(e.x,s,P,oy,h,sx,lit?hi:'#b9b6ff');e.x.globalCompositeOperation='destination-out';word(e.x,s,P+1.6,oy+1.2,h,sx,'#000');x.drawImage(e.c,0,0);
  return rowC[key]={c:m.c,w:m.c.width,h:m.c.height,oy,P,ww};}
/* worm's eye: the further up, the narrower */
function lean(x,R,dx,base,z,vpx,k,a=1){x.globalAlpha=a;const n=R.h,sh=2;for(let y=0;y<n;y+=sh){const up=(n-y)*z,q=1-up*k,ww=R.w*z*q,l=vpx+(dx-vpx)*q;x.drawImage(R.c,0,y,R.w,sh,l,base-up,ww,sh*z+.8);}x.globalAlpha=1;}
function beam(x,bx,by,a,w,al){x.save();x.globalCompositeOperation='lighter';x.translate(bx,by);x.rotate(a);const g=x.createLinearGradient(0,0,0,-520);g.addColorStop(0,`rgba(150,190,255,${al})`);g.addColorStop(1,'rgba(150,190,255,0)');x.fillStyle=g;poly(x,[[-3,0],[3,0],[w,-520],[-w,-520]]);x.fill();x.restore();}
function skyline(x,o){const t=M.t,fit=Math.min(1,W/800),X=v=>W<800?v*fit:W-800+v,vp=430*fit,HIT=[],cam=M.h[1]*10+M.h[2]*20;x.drawImage(sky(),0,0);
  /* one great light */
  const mx=X(648),my=118-cam*.3;glow(x,mx,my,280,'#6a5cff',.6);x.fillStyle='#8f8be6';x.beginPath();x.arc(mx,my,78,0,7);x.fill();
  x.save();x.beginPath();x.arc(mx,my,78,0,7);x.clip();x.fillStyle='#726dd0';for(let y=-92;y<96;y+=4)for(let q=-92;q<96;q+=4){const v=(q+y)*.006+.25+Math.sin(q*.05+y*.03)*.16+Math.sin(y*.07-q*.02)*.14;if(v>(((q>>2)+(y>>2))&1?.45:.62))x.fillRect(mx+q|0,my+y|0,4,4);}x.restore();
  beam(x,150,330,-.35+Math.sin(t*.3)*.18,34,.4);beam(x,420,330,.18+Math.sin(t*.23+2)*.2,28,.3);beam(x,X(720),330,-.12+Math.sin(t*.27+4)*.2,30,.35);
  x.drawImage(far(0),-40,60-cam*.5);x.drawImage(far(1),-110,118-cam*.8);
  let base=78;const k=.00085;
  for(let i=0;i<3;i++){const on=M.h[i],z=lerp(.38,.8,on)*fit,lx=[40,46,52][i]*fit,R=row(i,on>.5),th=(R.h-R.oy)*z;base+=th+(i?20:0);
    if(i){/* the next street down has its own buildings, so nothing shows through */const y0=base-th-18;poly(x,[[0,y0],[W,y0-36],[W,H],[0,H]]);const g=x.createLinearGradient(0,y0,0,base);g.addColorStop(0,'#0a0820');g.addColorStop(1,'#241c80');x.fillStyle=g;x.fill();x.save();x.clip();x.drawImage(far(0),-330+i*170,base-232+on*-10);x.drawImage(far(1),-60-i*130,base-184+on*-16);x.fillStyle=`rgba(8,6,26,${.3+.42*(1-on)})`;x.fillRect(0,y0-40,W,H);x.restore();}
    /* abyss light rising out of the street */
    const hh=lerp(18,74,on)+M.pulse*on*40+Math.sin(t*1.7+i)*3;
    x.save();flames(x,60+i,30,u=>base+4-u*34,()=>hh*1.5,t);x.clip();x.drawImage(paint({t:t*(.5+on*.8),pal:PAL.abyss,sc:2.6,st:.5,an:1.5,ink:.18,seed:3+i*9}),0,0,W,H);if(on<.98){x.fillStyle=`rgba(16,12,60,${.55*(1-on)})`;x.fillRect(0,0,W,H);}x.restore();
    x.save();x.transform(1,-.045,0,1,0,lx*.045+3);lean(x,R,lx-R.P*z,base,z,vp,k);
    if(on>.3)glow(x,lx+R.ww*z*.45,base,190,['#ff7a3a','#2ee6ff','#e05aff'][i],.35*on);
    /* fighters on the roofs, at the size of people */
    const roof=(u,kk,fr,face,o={})=>{const q=1-th*k,px=vp+(lx+R.ww*z*u-vp)*q;fighter(x,kk,fr,px,base-th+1+(o.dy||0),1,face,{rim:1,rw:1,...o});};
    if(on>.55){if(i===0){const jump=(t*.9)%2,a=clamp(jump),ar=-Math.sin(a*3.14)*24;roof(.29,'rush',idle(t),1);roof(.42,'ward',idle(t,.3),1);roof(lerp(.93,.68,a),'ass',jump<1?'hcut':'low',-1,{dy:ar});roof(.55,'grap',jump>.8&&jump<1.3?'hurt':'block',1);if(jump>.85&&jump<1.2)burst(x,lx+R.ww*z*.6,base-th-34,5,64,18,'#fff',3+(o.calm?0:t*20|0),0);}
      if(i===1)roof(.9,'hex',idle(t*.5),-1);
      if(i===2){roof(.62,'boun',idle(t),1);roof(.86,'echo',(t%1.4)<.7?'wind':'slash',-1);}}
    x.restore();HIT.push([i,[[0,base-th-8],[W,base-th-44],[W,base-26],[0,base+10]]]);
    if(i===1)soon(x,(lx+R.ww*z)*.96+14,base-th*.8-(lx+R.ww*z)*.045,lerp(9,16,on),-.08,on>.5?RED:'#5a1630',on>.5?CREAM:'#c0b8d4');
    const E=jag(70+i,24,2.5).map(q=>[q[0]*W,base+3-q[0]*34+q[1]]);poly(x,[...E,[W,base-20],[W,base-18],[0,base+18]]);x.fillStyle=INK;x.fill();line(x,E,on>.5?'#fff':'#6fd0ff',on>.5?2:1);
    if(i===2){poly(x,[...E,[W,H],[0,H]]);x.fillStyle=INK;x.fill();line(x,E,on>.5?'#fff':'#6fd0ff',on>.5?2:1);}}
  /* embers of paint drifting up through the city */
  const r=rng(12);for(let k=0;k<70;k++){const sp=.05+r()*.1,ph=(t*sp+r())%1,px=(r()*W+Math.sin(t+k)*8)|0;x.fillStyle=['#7cf7ff','#5dffb0','#ff6bd6','#ffd36b'][k%4];x.globalAlpha=1-ph;const s=k%5?2:3;x.fillRect(px&~1,(H-ph*H*.95)&~1,s,s);}x.globalAlpha=1;
  /* the logo stands on the first roof like a sign: the roof line hides its cut foot */
  M.top=[0,1].map(u=>{const y=79-u*W*.045+3;return[u*W,y];});M.logo=[24*fit,82-76*fit,76*fit];
  return HIT.map(h=>h[1]);
}


/* ================= Between them: the splits of Fault line are the glowing streets, and the words are the blocks standing on them. The chosen street breaks its own block in two ================= */
const SEAM=['#3a2be0','#5a4bff','#2ec8ff','#ff4fb8','#fffbe8'],HOT=['#ff4fb8','#2ec8ff','#fffbe8','#ffd36b','#fffbe8'];let cutC=null;/* a word filled with live paint, for the light inside its break */
function cityFault(x,o){const t=M.t,sl=62,fit=Math.min(1,W/800),X=v=>W<800?v*fit:W-800+v,vp=400*fit,cam=M.h[1]*8+M.h[2]*16,HIT=[],bands=[],SK=sl/W;
  x.drawImage(paint({t:t*.8,pal:SEAM,sc:3.2,st:.3,an:-.08,ink:.05,seed:4}),0,0,W,H);
  const top=84,av=H-20-top,wt=M.h.map(v=>.25+v*.3),tot=wt[0]+wt[1]+wt[2];let y=top;for(let i=0;i<3;i++){const h=av*wt[i]/tot;bands.push([y,y+h]);y+=h;}
  const edge=(k,yy,amp)=>jag(40+k,30,amp).map(p=>[p[0]*W,yy+sl*(1-p[0])-sl*.62+p[1]]),breathe=1+Math.sin(t*1.6)*.25;
  const g=k=>{const a=k>0?M.h[k-1]:0,b=k<3?M.h[k]:0,m=Math.max(a,b);return 3+m*4.5*breathe+M.pulse*6*m+M.hit*9*m;};
  /* open night above the first street */
  const topE=edge(0,bands[0][0]-g(0),7);x.save();poly(x,[[0,0],[W,0],...topE.slice().reverse()]);x.clip();x.drawImage(sky(),0,0);x.drawImage(far(0),-140,-6-cam*.4);x.fillStyle='rgba(8,6,26,.34)';x.fillRect(0,0,W,150);x.restore();line(x,topE,'#e8fbff',1.5);
  const LIGHT=['#ff3a4a','#5a8cff','#b05aff'];
  for(let i=0;i<3;i++){const[a,b]=bands[i],on=M.h[i],lit=on>.35,mx=X([640,590,610][i]),R0=[74,62,74][i]*fit,E1=edge(i,a+g(i),7),E2=edge(i+1,b-g(i+1),7),shape=[...E1,...E2.slice().reverse()],h=b-a,floor=b-g(i+1)-sl*.62+sl;/* street height at the left edge */
    HIT.push([i,shape]);x.save();poly(x,shape);x.clip();
    x.drawImage(sky(),0,a-150);
    if(on>.02){x.globalAlpha=clamp(on*1.3);const my=a+h*.44;glow(x,mx,my,230*fit,LIGHT[i],.55);x.fillStyle=['#ff8a72','#a9c4ff','#d9a0ff'][i];x.beginPath();x.arc(mx,my,R0,0,7);x.fill();
      x.save();x.beginPath();x.arc(mx,my,R0,0,7);x.clip();x.fillStyle=['#e8503f','#7f9df0','#b574f0'][i];for(let v=-80;v<84;v+=4)for(let q=-80;q<84;q+=4)if((q+v)*.006+.25+Math.sin(q*.05+v*.03)*.16+Math.sin(v*.07-q*.02)*.14>(((q>>2)+(v>>2))&1?.45:.62))x.fillRect(mx+q|0,my+v|0,4,4);x.restore();x.globalAlpha=1;}
    /* the city behind, standing on the same slant */
    x.save();x.transform(1,-SK,0,1,0,0);const towers=dy=>{x.drawImage(far(0),[-292,-180,-30][i]-cam,floor-[176,168,182][i]+16*(1-on)+dy);x.drawImage(far(1),-60-i*130-cam*1.6,floor-128+22*(1-on)+dy*.45);};
      /* low roofs in front of the moon, so nothing cuts it */
      const l=mx-R0*1.12,q=mx+R0*1.12;for(const[a0,b0,dy]of[[-9,l,0],[l,q,84],[q,W+9,0]]){x.save();x.beginPath();x.rect(a0,-60,b0-a0,H+200);x.clip();towers(dy);x.restore();}x.restore();
    x.fillStyle=`rgba(8,6,26,${.66*(1-on)})`;x.fillRect(0,0,W,H);
    /* light of the abyss climbing out of the street */
    {const fx=X([640,1200,640][i]),fl=()=>flames(x,120+i,23,u=>floor-u*sl+4,u=>Math.max(.22,1.05-Math.abs(u*W-fx)/(230*fit)*.85)*h*lerp(.3,1.05,on)*(1+M.pulse*on*.3),t);
      x.save();fl();x.clip();x.drawImage(paint({t:t*(.5+on*.5),pal:[PAL.blood,PAL.abyss,PAL.violet][i],sc:2.6,st:.6,an:1.45,ink:.2,seed:11+i*12}),0,0,W,H);if(on<.98){x.fillStyle=`rgba(10,8,34,${.6*(1-on)})`;x.fillRect(0,0,W,H);}x.restore();if(lit){fl();x.strokeStyle=['#ffd9b0','#c8fbff','#e6b8ff'][i];x.lineWidth=1.5;x.stroke();}}
    x.restore();
    /* the block. It may stand taller than its street, so only the street below cuts it */
    const R=row(i,on>.5),z=lerp(.265,[.64,.66,.66][i],on)*fit,zx=lerp(1.3,[.98,1.1,1.1][i],on),wy=floor-3,th=(R.h-R.oy)*z,lx=(40+i*5)*fit;
    const block=(x)=>{x.save();x.transform(zx,-SK*zx,0,1,lx-lx*zx,0);lean(x,R,lx-R.P*z,wy,z,vp,.0009);x.restore();};
    x.save();poly(x,[[0,-40],[W,-40],...E2.slice().reverse()]);x.clip();
    const ww=R.ww*z*zx,gap=on*(5+M.pulse*6+M.hit*14),J=jag(20+i,15,th*.1).map(p=>[lx-20+p[0]*(ww+60),wy-SK*(lx+p[0]*ww)-th*(.36+.2*p[0])+p[1]]);
    if(on<.12)block(x);else{
      {/* the street's own paint, seen only through the break in the letters */
        if(!cutC||cutC.c.width!==W)cutC=mk(W,H);const q=cutC.x;q.globalCompositeOperation='source-over';q.clearRect(0,0,W,H);block(q);q.globalCompositeOperation='source-in';q.drawImage(paint({t:t*1.2,pal:HOT,sc:4.2,st:.4,an:-.1,ink:.02,seed:40+i}),0,0,W,H);x.drawImage(cutC.c,0,0);}
      const half=(up,dx,dy)=>{x.save();x.translate(dx,dy);const e=up?-60:H+60;poly(x,[...J,[W+80,J[15][1]],[W+80,e],[-60,e],[-60,J[0][1]]]);x.clip();block(x);x.restore();};
      half(true,gap*.5,-gap*.75);half(false,-gap*.5,gap*.75);
}
    x.restore();
    if(i===1)soon(x,lx+ww*.93+lerp(20,56,on)*fit,wy-SK*(lx+ww)-th*.93-lerp(2,12,on),lerp(10,16,on)*fit,-.1,on>.4?RED:'#5a1630',on>.4?CREAM:'#c0b8d4');
    line(x,E1,lit?'#ffffff':'#8fa6d8',lit?2:1);
    /* who is out tonight, big against the light */
    const by=b-sl*.36,fz=lerp(1.2,2.3,on)*fit;x.save();poly(x,[[0,-20],[W,-20],...E2.slice().reverse()]);x.clip();
    if(i===0){const cx=X(640),cy=(a+b)/2-14,lung=clamp(Math.sin(t*2.2)*2,-1,1)*4;
      if(lit){burst(x,cx,cy,28*fit,(180*on+M.pulse*60)*fit,18,INK,9+(o.calm?0:t*6|0),0);burst(x,cx,cy,12*fit,110*on*fit,20,CREAM,5+(o.calm?0:t*7|0),0);burst(x,cx,cy,8*fit,64*on*fit,14,'#fff',2+(o.calm?0:t*9|0),0);}
      fighter(x,'grap','slash',cx-78*fit-lung,by+20,fz,1,lit?{rim:'#ff5a6a',rw:2}:{sil:'#050310',rim:'#5a4bb0',rw:1});fighter(x,'ass','hcut',cx+104*fit+lung,by+4,fz,-1,lit?{rim:1,rw:2}:{sil:'#050310',rim:'#5a4bb0',rw:1});}
    if(i===1)fighter(x,'anch',idle(t*.4),X(690),by+20,fz,-1,lit?{rim:'#99ffff',rw:1.5}:{sil:'#04060f',rim:'#3f5ab8',rw:1});
    if(i===2){const seq=['idle0','wind','slash','blink'],n=(t*3|0)%6;if(lit)seq.forEach((f,k)=>{if(k<3)fighter(x,'rush',f,X(532+k*46),by+12,fz,1,{sil:['#2c1470','#4f27b8','#7a45ea'][k]});});
      fighter(x,'rush',lit?seq[Math.min(3,n)]:'idle0',X(682),by+12,fz,1,lit?{rim:1,rw:2}:{sil:'#07040f',rim:'#64409c',rw:1});}
    x.restore();line(x,E2,lit?'#ffffff':'#8fa6d8',lit?2:1);}
  /* windows and street thrown up out of the open split */
  const r=rng(77),sel=Math.min(2,M.i);for(let k=0;k<44;k++){const sp=.1+r()*.22,ph=(t*sp+r())%1,px=r()*W,yy=bands[sel][1]+sl*(1-px/W)-sl*.45-ph*120,s=(1-ph)*(2+r()*5);if(k%3){x.fillStyle=['#7cf7ff','#ff6bd6','#ffd36b'][k%3];x.globalAlpha=1-ph;x.fillRect(px&~1,yy&~1,2,k%2?4:2);x.globalAlpha=1;}else{poly(x,[[px,yy],[px+s,yy-s*.6],[px+s*1.4,yy+s*.5],[px+s*.3,yy+s]]);x.fillStyle=INK;x.fill();}}
  M.top=topE;/* the logo rides on the street: only its cut foot is ever hidden */{const E=edge(0,84-3-M.h[0]*4.5,7).filter(p=>p[0]>15&&p[0]<70).map(p=>p[1]);M.logo=[10,Math.min(...E)+3-88,88];}return HIT.map(h=>h[1]);}

const LOOKS=[faultLine,skyline,cityFault];
let back=null,dead=0;
function draw(ctx,o){if(!glc&&!dead)try{initGL();if(!gl)dead=1;glc.addEventListener('webglcontextlost',e=>{e.preventDefault();glc=gl=null;});}catch(e){gl=null;dead=1;}
  const now=performance.now()/1000,gap=now-M.last;M.last=now;if(gap>.6){M.i=o.i;M.h=[0,1,2].map(k=>k===o.i?1:0);M.pulse=.6;M.hit=0;}const dt=o.dt!=null?o.dt:Math.min(.05,gap);o.k=o.calm?.35:1;
  if(M.warm<WARM.length&&SPR[WARM[M.warm][0]]&&SPR[WARM[M.warm][0]].ok)pic(...WARM[M.warm++])?.[4];
  if(o.i!==M.i){M.i=o.i;M.pulse=1;}M.t+=dt;for(let i=0;i<3;i++)M.h[i]+=((i===M.i?1:0)-M.h[i])*(1-Math.exp(-dt*9));M.pulse*=Math.exp(-dt*4);M.hit=Math.max(0,M.hit-dt*1.5);M.shake*=Math.exp(-dt*9);
  const asp=clamp(o.cw/o.ch,1.3,2.5);W=Math.round(H*asp/4)*4;if(!back||back.c.width!==W)back=mk(W,H);const x=back.x;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';
  const polys=LOOKS[M.look=(o.style|0)%LOOKS.length](x,o),z=Math.min(o.cw/W,o.ch/H),ox=(o.cw-W*z)/2,oy=(o.ch-H*z)/2,out=polys.map(p=>p.map(q=>[ox+q[0]*z,oy+q[1]*z]));
  const j=o.shake?M.shake:0,jx=(Math.random()-.5)*14*j*z,jy=(Math.random()-.5)*10*j*z;
  ctx.setTransform(o.dpr,0,0,o.dpr,0,0);ctx.imageSmoothingEnabled=false;ctx.fillStyle=INK;ctx.fillRect(0,0,o.cw,o.ch);ctx.drawImage(back.c,ox+jx,oy+jy,W*z,H*z);
  /* the real logo, untouched. It stands behind the first split, or the first roof, which hides the foot that the picture file cuts off flat */
  if(logo.naturalWidth){const[lx,ly,lhh]=M.logo,lh=lhh*z,lw=lh*logo.naturalWidth/logo.naturalHeight;ctx.save();ctx.beginPath();ctx.moveTo(ox-20,oy-20);ctx.lineTo(ox+W*z,oy-20);for(let i=M.top.length-1;i>=0;i--)ctx.lineTo(ox+jx+M.top[i][0]*z,oy+jy+(M.top[i][1]-.6)*z);ctx.closePath();ctx.clip();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(logo,ox+jx+lx*z,oy+jy+ly*z,lw,lh);ctx.restore();ctx.imageSmoothingEnabled=false;}
  const[gx,gy,g]=o.gear;{/* the gear sits where the game keeps it, also over the black bars of a tall window */
  const hot=M.i===3,px=(gx+g/2-ox)/z,py=(gy+g/2-oy)/z-3,s=Math.min(10.5,g/z*.4);const x=ctx;x.save();x.translate(ox,oy);x.scale(z,z);x.save();x.translate(px,py);x.rotate(hot?M.t:0);x.fillStyle=hot?RED:CREAM;x.beginPath();for(let k=0;k<32;k++){const a=k/32*6.2832,q=((k>>1)%2)?s*.68:s;x.lineTo(Math.cos(a)*q,Math.sin(a)*q);}x.closePath();x.moveTo(s*.34,0);x.arc(0,0,s*.34,0,6.3,true);x.fill('evenodd');x.restore();
  /* the small button that changes the look: three slanted bars, the lit one is showing */
  if(LOOKS.length>1){const on=M.i===4,bx=px-g/z*1.05;for(let k=0;k<LOOKS.length;k++){const w=s*1.5,yy=py-s*.72+k*s*1.44/(LOOKS.length-1),lit=k===M.look;poly(x,[[bx-w/2,yy+2.6],[bx+w/2,yy-.6],[bx+w/2,yy+(lit?-4.4:-2.4)],[bx-w/2,yy+(lit?-1.2:.8)]]);x.fillStyle=lit?(on?RED:CREAM):on?CREAM:'#6f6a7e';x.fill();}}
  if(hot){const h=15;word(x,'SETTINGS',px-s-14-(LOOKS.length>1?g/z*1.05:0)-wordW('SETTINGS',h/100*.94),py-h/2,h,h/100*.94,CREAM,.16);}x.restore();}
  out.push([[gx,gy],[gx+g,gy],[gx+g,gy+g],[gx,gy+g]]);if(LOOKS.length>1){const q=gx-g*1.05;out.push([[q,gy],[q+g,gy],[q+g,gy+g],[q,gy+g]]);}return out;}
return{draw,M,N:LOOKS.length,city,logo,slam(){M.hit=1;M.shake=1;M.pulse=1;}};})();
