/* Fatal Frenzy content style kit v1.0 (26 Dec 2026). Two styles, Skyline and Fault Line, drawn with the main menu's own code.
   Started as a copy of ../main-menu-v1.0/src/menu.js. That file belongs to the menu; change this one for content.
   Everything is drawn at half size and doubled in hard pixels. Every moving part is a function of the loop's phase, so loops close exactly. */
const RED='#e0162b',INK='#07060c',CREAM='#f2e8d5',TAU=Math.PI*2;let W=960,H=540;
const lerp=(a,b,k)=>a+(b-a)*k,clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);const x=c.getContext('2d');x.imageSmoothingEnabled=false;return{c,x};};
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
/* ---- the lettering. [width, outline, more outlines or holes...] on a 100-high grid ---- */
const G={B:[76,[0,0,58,0,72,12,72,38,62,48,76,58,76,88,62,100,0,100],[26,20,46,20,46,39,26,39],[26,60,49,60,49,80,26,80]],
R:[80,[0,0,60,0,74,14,74,46,62,58,80,100,50,100,37,62,27,62,27,100,0,100],[27,21,48,21,48,42,27,42]],
A:[84,[24,0,58,0,84,100,55,100,51,82,31,82,27,100,-2,100],[41,22,48,62,34,62]],
W:[106,[0,0,27,0,34,60,43,18,62,18,72,60,79,0,106,0,92,100,61,100,53,60,45,100,14,100]],
L:[62,[0,0,27,0,27,77,62,77,55,100,0,100]],
C:[70,[14,0,70,0,63,23,27,23,27,77,70,77,61,100,14,100,0,86,0,14]],
M:[104,[0,100,8,0,35,0,52,42,69,0,96,0,104,100,76,100,73,48,59,82,45,82,31,48,28,100]],
P:[74,[0,0,60,0,74,14,74,52,60,66,27,66,27,100,0,100],[27,21,48,21,48,45,27,45]],
I:[27,[0,0,27,0,27,100,0,100]],
G:[74,[14,0,72,0,65,23,27,23,27,77,48,77,48,67,35,67,40,46,74,46,74,100,14,100,0,86,0,14]],
N:[78,[0,0,26,0,51,46,51,0,78,0,78,100,52,100,27,54,27,100,0,100]],
T:[74,[4,0,76,0,69,23,51,23,51,100,24,100,24,23,-2,23]],
U:[75,[0,0,27,0,27,77,48,77,48,0,75,0,75,86,61,100,14,100,0,86]],
O:[76,[14,0,62,0,76,14,76,86,62,100,14,100,0,86,0,14],[27,23,49,23,49,77,27,77]],
F:[62,[0,0,68,0,61,23,27,23,27,42,56,42,50,63,27,63,27,100,0,100]],
E:[62,[0,0,66,0,59,22,27,22,27,40,54,40,49,60,27,60,27,78,66,78,59,100,0,100]],
Z:[74,[6,0,74,0,74,22,36,77,74,77,67,100,0,100,0,78,38,23,-1,23]],
Y:[76,[-3,0,26,0,39,34,52,0,80,0,53,62,53,100,25,100,25,62]],
S:[72,[14,0,70,0,63,22,27,22,27,38,58,38,72,50,72,86,58,100,0,100,7,78,45,78,45,60,14,60,0,48,0,14]],' ':[34],
/* drawn for the kit, same cut: 27-wide stems, clipped corners, one angled end */
D:[76,[0,0,60,0,76,16,76,84,60,100,0,100],[27,23,49,23,49,77,27,77]],
H:[78,[0,0,27,0,27,38,51,38,51,0,78,0,78,100,51,100,51,61,27,61,27,100,0,100]],
J:[66,[39,0,66,0,66,86,52,100,14,100,0,86,0,62,26,62,26,77,39,77]],
K:[80,[0,0,27,0,27,37,50,0,81,0,53,45,83,100,52,100,34,65,27,75,27,100,0,100]],
Q:[86,[14,0,62,0,76,14,76,74,88,88,72,106,60,100,14,100,0,86,0,14],[27,23,49,23,49,77,27,77]],
V:[80,[-3,0,26,0,40,60,54,0,83,0,54,100,26,100]],
X:[80,[-3,0,28,0,40,27,52,0,83,0,55,49,83,100,52,100,40,73,28,100,-3,100,25,49]],
0:[70,[14,0,56,0,70,14,70,86,56,100,14,100,0,86,0,14],[27,23,43,23,43,48,27,56],[27,64,43,56,43,77,27,77]],
1:[44,[18,0,44,0,44,100,17,100,17,32,0,32,0,16]],
2:[70,[12,0,56,0,70,14,70,46,34,77,72,77,65,100,0,100,0,70,43,38,43,23,27,23,27,34,0,34,0,12]],
3:[70,[6,0,58,0,70,12,70,41,62,49,70,58,70,87,57,100,0,100,7,78,43,78,43,60,18,60,18,40,43,40,43,22,-1,22]],
4:[76,[30,0,62,0,62,55,76,55,76,77,62,77,62,100,35,100,35,77,0,77,0,56],[35,30,35,55,24,55]],
5:[70,[0,0,69,0,62,22,27,22,27,37,56,37,70,51,70,86,56,100,0,100,7,78,43,78,43,58,0,58]],
6:[72,[14,0,66,0,59,22,27,22,27,38,58,38,72,52,72,86,58,100,14,100,0,86,0,14],[27,59,45,59,45,79,27,79]],
7:[66,[0,0,70,0,70,24,42,100,12,100,39,23,-5,23]],
8:[72,[12,0,60,0,72,12,72,39,64,49,72,59,72,88,60,100,12,100,0,88,0,59,8,49,0,39,0,12],[27,20,45,20,45,39,27,39],[27,60,45,60,45,80,27,80]],
9:[72,[58,100,6,100,13,78,45,78,45,62,14,62,0,48,0,14,14,0,58,0,72,14,72,86],[45,41,27,41,27,21,45,21]],
'-':[44,[3,39,47,39,41,61,-3,61]],'—':[84,[3,39,87,39,81,61,-3,61]],
'.':[27,[0,74,27,74,27,100,0,100]],',':[27,[0,74,27,74,27,102,12,120,0,120,6,100,0,100]],"'":[25,[0,0,26,0,17,34,3,34]],
':':[27,[0,22,27,22,27,46,0,46],[0,74,27,74,27,98,0,98]],
'!':[28,[0,0,29,0,24,66,5,66],[1,76,28,76,28,100,1,100]],
'?':[68,[12,0,54,0,68,14,68,42,46,58,46,66,20,66,20,46,41,34,41,23,27,23,27,34,0,34,0,12],[20,76,47,76,47,100,20,100]],
'/':[52,[30,0,58,0,24,100,-4,100]],'+':[70,[22,14,48,14,48,38,70,38,70,62,48,62,48,86,22,86,22,62,0,62,0,38,22,38]],
'%':[92,[64,0,86,0,28,100,6,100],[0,0,34,0,34,44,0,44],[58,56,92,56,92,100,58,100],[12,13,22,13,22,31,12,31],[70,69,80,69,80,87,70,87]],
'#':[88,[22,0,42,0,38,24,50,24,54,0,74,0,70,24,88,24,85,44,67,44,65,56,83,56,80,76,62,76,58,100,38,100,42,76,30,76,26,100,6,100,10,76,-4,76,-1,56,13,56,15,44,-1,44,2,24,18,24],[35,44,33,56,45,56,47,44]],
'&':[86,[12,0,48,0,60,12,60,34,46,49,56,60,62,50,86,50,72,78,88,100,58,100,52,92,44,100,12,100,0,88,0,60,10,49,0,38,0,12],[25,20,36,20,36,32,28,40,25,36],[25,65,30,62,42,78,38,81,25,81]]};
const GP={};for(const k in G){const p=new Path2D();G[k].slice(1).forEach(a=>{p.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)p.lineTo(a[i],a[i+1]);p.closePath();});GP[k]=p;}
const GAP=9,KERN={};for(const p of['AT','TA','AV','VA','AY','YA','LT','LY','LV','AW','WA'])KERN[p]=-13;
/* how far to move after letter i, with open pairs like A T pulled together */
const adv=(s,i)=>G[s[i]][0]+GAP+(KERN[s[i]+s[i+1]]||0),wordW=(s,sx)=>[...s].reduce((n,c,i)=>n+adv(s,i)*sx,-GAP*sx);
/* fill or stroke a word; h is letter height, sx how wide each unit runs */
function word(x,s,px,py,h,sx,fill,lean=0,stroke=0){let q=px,i=0;const sy=h/100;x.fillStyle=fill;x.strokeStyle=fill;x.lineJoin='miter';for(const c of s){if(G[c].length>1){x.save();x.transform(sx,0,-lean*sy,sy,q+lean*h,py);if(stroke){x.lineWidth=stroke;x.stroke(GP[c]);}x.fill(GP[c],'evenodd');x.restore();}q+=adv(s,i++)*sx;}}
/* ---- psychic paint: the menu's shader. Its noise repeats along the flow, so after one loop it lands exactly where it began ---- */
const glc=document.createElement('canvas');const gl=glc.getContext('webgl',{preserveDrawingBuffer:true,antialias:false});
const FS=`precision highp float;uniform vec2 c;uniform float ph,P,sc,st,an,ink,seed,hh;uniform vec3 p0,p1,p2,p3,p4;
float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float n(vec2 p,float w){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mod(i.x,w),b=mod(i.x+1.,w);return mix(mix(h(vec2(a,i.y)),h(vec2(b,i.y)),f.x),mix(h(vec2(a,i.y+1.)),h(vec2(b,i.y+1.)),f.x),f.y);}
float fb(vec2 p,float w){return n(p,w)*.55+n(p*2.+7.1,w*2.)*.28+n(p*4.+3.3,w*4.)*.17;}
vec3 hue(float k){return clamp(abs(mod(k*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);}
void main(){vec2 f=vec2(gl_FragCoord.x,hh-gl_FragCoord.y);f=floor(f/2.)*2.+1.;vec2 q=(f-c)/450.;float s=sin(an),o=cos(an);
 vec2 u=vec2(q.x*o-q.y*s,q.x*s+q.y*o);u=vec2(u.x*st,u.y)*sc+seed;float ux=u.x;u.x-=ph*P;
 vec2 d=.16*vec2(cos(ph*6.28318),sin(ph*6.28318)),w=vec2(fb(u+d,P),fb(u+vec2(5.2,1.3)-d,P));float v=smoothstep(.22,.78,fb(u+w*2.3,P));
 float b=v*7.,i=floor(b),e=fract(b);vec3 k=i<1.?p0:i<2.?p1:i<3.?p2:i<4.?p1:i<5.?p3:i<6.?p2:p4;
 if(e<.13&&i>0.)k=mix(k,hue(fract(v*2.1+ux*.12+ph)),.8);
 float g=fb(u*vec2(2./3.,2.4)+9.+w,P*2./3.);if(g<ink)k=vec3(.027,.024,.047);else if(g<ink+.018)k=p4;
 gl_FragColor=vec4(k,1.);}`;
const U={};if(gl){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o;},p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(p,'a'),2,gl.FLOAT,false,0,0);for(const k of['c','ph','P','sc','st','an','ink','seed','hh','p0','p1','p2','p3','p4'])U[k]=gl.getUniformLocation(p,k);}
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255),rgb=v=>'#'+v.map(n=>Math.round(clamp(n)*255).toString(16).padStart(2,'0')).join(''),mix=(a,b,k)=>rgb(hex(a).map((v,i)=>lerp(v,hex(b)[i],k)));
/* o.ph runs 0 to 1 over the loop. The colour travels at the menu's speed whatever the loop length (T is a multiple of 4 seconds) */
function paint(o){o=Object.assign({cx:W/2,cy:H/2,sc:2.2,st:.35,an:-.12,ink:.2,seed:0,T:4},o);if(!gl)throw Error('This browser has no WebGL, which the paint needs');if(glc.width!==W||glc.height!==H){glc.width=W;glc.height=H;}gl.viewport(0,0,W,H);gl.uniform2f(U.c,o.cx,o.cy);gl.uniform1f(U.hh,H);gl.uniform1f(U.P,Math.max(3,Math.round(o.T/4)*3));for(const k of['ph','sc','st','an','ink','seed'])gl.uniform1f(U[k],o[k]);o.pal.forEach((c,i)=>gl.uniform3fv(U['p'+i],hex(c)));gl.drawArrays(gl.TRIANGLES,0,3);return glc;}
const PAL={blood:['#1a040b','#5c0716','#c10f24','#f0283c','#ff9a5a'],abyss:['#101050','#2b2ac8','#1fb6ff','#5dffb0','#f4fff0'],violet:['#160a3a','#4a1fa8','#9a4bff','#ff5ad0','#7a2fe0'],prism:['#1a0f5c','#3a2be0','#2ec8ff','#ff4fb8','#fffbe8']};
const palOf=c=>[mix(c,'#07060c',.86),mix(c,'#0a0620',.55),mix(c,'#07060c',.12),mix(c,'#ffffff',.3),'#fffbe8'];
/* ---- the approved fighters and the approved city ---- */
const S={};let city=null,mark=null;let cityC={};function cityIn(c){if(cityC[c])return cityC[c];const m=mk(city.width,city.height),x=m.x;x.drawImage(city,0,0);x.globalCompositeOperation='color';x.fillStyle=c;x.fillRect(0,0,m.c.width,m.c.height);return cityC[c]=m.c;}
function tint(img,col){const m=mk(img.width,img.height);m.x.drawImage(img,0,0);m.x.globalCompositeOperation='source-in';m.x.fillStyle=col;m.x.fillRect(0,0,img.width,img.height);return m.c;}
const load=s=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>j(Error('picture failed to load'));i.src=s;});
/* close up, the same approved pixels with their corners rounded once (scale2x), so a big fighter isn't all blocks */
function x2(img){const w=img.width,h=img.height,a=mk(w,h);a.x.drawImage(img,0,0);const s=new Uint32Array(a.x.getImageData(0,0,w,h).data.buffer),b=mk(w*2,h*2),id=b.x.createImageData(w*2,h*2),o=new Uint32Array(id.data.buffer),g=(x,y)=>x<0||y<0||x>=w||y>=h?0:s[y*w+x];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const P=s[y*w+x],A=g(x,y-1),B=g(x+1,y),C=g(x-1,y),D=g(x,y+1),q=y*4*w+x*2;o[q]=C===A&&C!==D&&A!==B?A:P;o[q+1]=A===B&&A!==C&&B!==D?B:P;o[q+w*2]=D===C&&D!==B&&C!==A?C:P;o[q+w*2+1]=B===D&&B!==A&&D!==C?D:P;}b.x.putImageData(id,0,0);return b.c;}
function fighter(x,k,fr,px,py,z,face=1,o={}){const s=S[k],n=s.fr[fr]??0,G=z>=2,q=G?4:1,v=G?s.big:s,d=(im,a,b)=>x.drawImage(im,n*s.fw*q,0,s.fw*q,s.fh*q,-s.ax*z+a,-s.foot[n]*z+b,s.fw*z,s.fh*z);x.save();x.translate(Math.round(px),Math.round(py));x.scale(face,1);if(o.rim){const g=o.rim===1?v.glow:o.rim==='w'?v.white:tintOf(k,o.rim,G),w=o.rw||z;for(const[a,b]of[[-w,0],[w,0],[0,-w],[0,w]])d(g,a,b);}d(o.sil?(o.sil===1?v.ink:tintOf(k,o.sil,G)):v.img,0,0);x.restore();}
const tc={};const tintOf=(k,c,G)=>tc[k+c+G]||(tc[k+c+G]=tint(G?S[k].big.img:S[k].img,c));
/* a jagged line from left to right, always the same for the same seed */
const JC={};function jag(seed,n=26,amp=1){const k=seed+'/'+n;if(!JC[k]){const r=rng(seed*7919+13),a=[];for(let i=0;i<=n;i++)a.push([(i+(i&&i<n?(r()-.5)*.8:0))/n,(r()-.5)*2]);JC[k]=a;}return JC[k].map(p=>[p[0],p[1]*amp]);}
const poly=(x,p)=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.closePath();};
const line=(x,p,c,w)=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.strokeStyle=c;x.lineWidth=w;x.lineJoin='bevel';x.stroke();};
function glow(x,px,py,r,c,a){x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,c);g.addColorStop(1,c+'00');x.globalAlpha=a;x.fillStyle=g;x.fillRect(px-r,py-r,r*2,r*2);x.restore();}
function burst(x,px,py,r0,r1,n,col,seed,t){const r=rng(seed*131+7);x.fillStyle=col;for(let i=0;i<n;i++){const a=(i+r()*.8)/n*6.2832+t*.05,l=r1*(.45+r()*.75),w=(.015+r()*.05);x.beginPath();x.moveTo(px+Math.cos(a-w)*r0,py+Math.sin(a-w)*r0);x.lineTo(px+Math.cos(a)*l,py+Math.sin(a)*l);x.lineTo(px+Math.cos(a+w)*r0,py+Math.sin(a+w)*r0);x.fill();}}

async function init({spr,cityUrl,logoUrl}){for(const k in spr){const d=spr[k],img=await load(d.src);S[k]={...d.m,col:d.col,img,glow:tint(img,d.col),ink:tint(img,INK),white:tint(img,'#ffffff')};const b=x2(x2(img));S[k].big={img:b,glow:tint(b,d.col),ink:tint(b,INK),white:tint(b,'#ffffff')};}city=await load(cityUrl);mark=await load(logoUrl);}
const SIZES={post:[540,675],story:[540,960],wide:[960,540]};
let cache={};function setSize(w,h){if(W!==w||H!==h||!cache.ok){W=w;H=h;cache={ok:1};}}
const memo=(k,f)=>cache[k]||(cache[k]=f());
const wave=(ph,n=1,o=0)=>Math.sin(ph*TAU*n+o);
/* how the word splits along its fault, with light in the gap */
function split(x,s,px,py,h,sx,lean,col,shadow,open,light,seed){const ww=wordW(s,sx)+h*lean+24,j=jag(seed,Math.max(9,s.length*3),h*.13),pts=j.map(p=>[px-12+p[0]*ww,py+h*(.56-.12*p[0])+p[1]]);
  const half=(up,dx,dy)=>{x.save();x.translate(dx,dy);x.beginPath();pts.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));const e=up?py-h*.5:py+h*1.5;x.lineTo(px+ww+20,e);x.lineTo(px-h*.6,e);x.closePath();x.clip();if(shadow)word(x,s,px+h*.05,py+h*.055,h,sx,shadow,lean);word(x,s,px,py,h,sx,col,lean);x.restore();};
  if(open>.4&&light)word(x,s,px,py,h,sx,light,lean);half(true,open*.5,-open*.55);half(false,-open*.5,open*.55);}
/* psychic flame along a floor; n tongues across the frame */
function flames(x,seed,n,floor,tall,ph,T){const j=jag(seed,n,1),q=rng(seed*53+1);x.beginPath();x.moveTo(-10,H+80);x.lineTo(-10,floor(0));for(let i=0;i<n;i++){const a=j[i][0],b=j[i+1][0],m=(a+b)/2,v=.25+q()*q()*1.1,c=Math.max(1,Math.round((2.2+q()*2)*T/TAU)),w=1+wave(ph,c,i*2.1)*.22,h=tall(m)*v*w,tx=m*W+(q()-.25)*26+wave(ph,Math.max(1,Math.round(2*T/TAU)),i)*5+h*.16,ty=floor(m)-h,ax=a*W,bx=b*W,d=tall(m)*.1;
  x.quadraticCurveTo(lerp(ax,bx,.42),floor(a)-d-h*.18,tx,ty);x.quadraticCurveTo(lerp(ax,bx,.62)+h*.05,floor(b)-d-h*.3,bx,floor(b)-d);}x.lineTo(W+10,floor(1));x.lineTo(W+10,H+80);x.closePath();}
/* ---- fitting a title: try every way of breaking the lines and keep the one that fills the most ---- */
function clean(s){s=String(s||'').toUpperCase().replace(/[‘’`]/g,"'").replace(/–/g,'—').replace(/\s+/g,' ').trim();const bad=[...new Set([...s].filter(c=>!G[c]&&c!=='|'))];if(bad.length)throw Error('No letter drawn for: '+bad.join(' ')+'. The kit has A to Z, 0 to 9 and - — . , \' : ! ? / + % # &');return s;}
function fit(title,w,h,rMin,rMax,gap,maxLines,lean){title=clean(title);if(!title)throw Error('Type a title first');const forced=title.includes('|'),ws=title.split(forced?'|':' ').map(s=>s.trim()).filter(Boolean),opts=[];
  if(forced)opts.push(ws);else for(let m=0;m<1<<Math.min(ws.length-1,10);m++){const L=[[ws[0]]];for(let i=1;i<ws.length;i++)(m>>(i-1))&1?L.push([ws[i]]):L[L.length-1].push(ws[i]);if(L.length<=maxLines)opts.push(L.map(l=>l.join(' ')));}
  let best=null;for(const L of opts){const hh=(h-gap*(L.length-1))/L.length,widest=Math.max(...L.map(s=>wordW(s,1)));let sx=Math.min((w-lean*hh)/widest,hh/100*rMax),lh=Math.min(hh,sx*100/rMin);const area=L.reduce((n,s)=>n+wordW(s,sx)*lh,0)*(1-.04*L.length);if(!best||area>best.area)best={area,L,h:lh,rMax};}
  /* shorter lines run wider, up to the limit of the cut, so the block squares off */
  best.sx=best.L.map(s=>Math.min((w-lean*best.h)/wordW(s,1),best.h/100*rMax));best.w=best.L.map((s,i)=>wordW(s,best.sx[i]));best.H=best.h*best.L.length+gap*(best.L.length-1);
  best.small=best.h<44;return best;}
function kick(x,s,px,py,h,col=CREAM,right){s=clean(s);if(!s)return;let sx=h/100*1.04;const max=W*.86;if(wordW(s,sx)>max)sx=max/wordW(s,1);word(x,s,right?px-wordW(s,sx):px,py,h,sx,col,.16);}
/* where each size puts things. Story keeps its words clear of the bars phones lay over the top and bottom */
const LAY={post:{logo:[34,26,150],sky:{top:.24,base:.77},fault:{a:.185,b:.845}},story:{logo:[34,140,180],sky:{top:.34,base:.735},fault:{a:.265,b:.8}},wide:{logo:[40,24,150],sky:{top:.2,base:.8},fault:{a:.2,b:.825}}};
const sizeOf=()=>W>H?'wide':H/W>1.5?'story':'post';

/* ================= SKYLINE: the word is the city ================= */
function sky(){return memo('sky',()=>{const m=mk(W,H),x=m.x,r=rng(5),cs=['#0c0830','#130d45','#1a1360','#241c80','#3029a0','#3b45c4','#3f6fdc','#49a4ea'],B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],id=x.createImageData(W,H),HZ=H*.92;for(let y=0;y<H;y++)for(let i=0;i<W;i++){const px=i>>1,py=y>>1,v=Math.pow(Math.min(1,y/HZ),1.15)*(cs.length-1),k=Math.min(cs.length-1,Math.floor(v+(B4[(py%4)*4+px%4]+.5)/16)),c=cs[k],o=(y*W+i)*4;id.data[o]=parseInt(c.slice(1,3),16);id.data[o+1]=parseInt(c.slice(3,5),16);id.data[o+2]=parseInt(c.slice(5,7),16);id.data[o+3]=255;}x.putImageData(id,0,0);for(let i=0;i<W*H/3000;i++){x.fillStyle=r()<.2?'#fff':'#8f8bff';x.fillRect((r()*W|0)&~1,(r()*H*.45|0)&~1,2,2);}return m.c;});}
const farC={};function far(k){if(farC[k])return farC[k];const m=mk(1000,300),x=m.x,r=rng(31+k*9);let px=-10;const col=['#1d1a66','#14113f'][k];while(px<1000){const w=24+r()*44|0,h=90+r()*150|0;x.fillStyle=col;x.fillRect(px,300-h,w,h);x.fillRect(px+w*.2|0,300-h-14,w*.6|0,14);x.fillRect(px+w*.38|0,300-h-30,w*.24|0,30);x.fillRect(px+w*.5-1|0,300-h-48,2,20);for(let y=300-h+6;y<290;y+=7)for(let q=px+4;q<px+w-4;q+=6)if(r()<.1){x.fillStyle=r()<.6?'#ffb74a':'#7fe8ff';x.fillRect(q,y,2,3);}px+=w+r()*10|0;}return farC[k]=m.c;}
function farRow(x,k,ox,y){for(let q=ox;q<W;q+=990)x.drawImage(far(k),q,y);}
function beam(x,bx,by,a,w,al,len){x.save();x.globalCompositeOperation='lighter';x.translate(bx,by);x.rotate(a);const g=x.createLinearGradient(0,0,0,-len);g.addColorStop(0,`rgba(150,190,255,${al})`);g.addColorStop(1,'rgba(150,190,255,0)');x.fillStyle=g;poly(x,[[-3,0],[3,0],[w,-len],[-w,-len]]);x.fill();x.restore();}
function moon(x,mx,my,R){glow(x,mx,my,R*3.6,'#6a5cff',.6);x.drawImage(memo('moon'+R,()=>{const m=mk(R*2,R*2),q=m.x;q.fillStyle='#8f8be6';q.beginPath();q.arc(R,R,R,0,7);q.fill();q.globalCompositeOperation='source-atop';q.fillStyle='#726dd0';const s=78/R;for(let y=-R;y<R;y+=4)for(let i=-R;i<R;i+=4){const a=i*s,b=y*s,v=(a+b)*.006+.25+Math.sin(a*.05+b*.03)*.16+Math.sin(b*.07-a*.02)*.14;if(v>((((i+R)>>2)+((y+R)>>2))&1?.45:.62))q.fillRect(i+R,y+R,4,4);}return m.c;}),mx-R|0,my-R|0);}
const TOWER={red:{face:'#e0162b',side:'#5c0716',hi:'#ff8a6a',lit:'255,214,140',glow:'#ff7a3a'},blue:{face:'#2a4be8',side:'#101c70',hi:'#8fe6ff',lit:'170,255,230',glow:'#2ee6ff'},violet:{face:'#a03cf5',side:'#3a1078',hi:'#ffa0f0',lit:'255,200,250',glow:'#e05aff'}};
/* flat tops a spire or a pair of feet can stand on, per letter, as x on the 100 grid */
const TOPS={A:[28],B:[2,40],C:[24,44],D:[2,38],E:[2,44],F:[2,46],G:[24,44],H:[2,54],I:[4],J:[42],K:[2,56],L:[4],M:[10,72],N:[2,54],O:[26],P:[2,40],Q:[26],R:[2,42],S:[24,44],T:[26],U:[2,51],V:[2,57],W:[2,80],X:[2,56],Y:[2,55],Z:[22,50],0:[24],1:[20],2:[24],3:[24],4:[36],5:[4,42],6:[24],7:[4,42],8:[26],9:[26]};
/* how far a fighter's feet reach either side of where they stand, read off the drawing */
const feetC={};function feet(k){if(feetC[k])return feetC[k];const f=S[k],m=mk(f.fw,f.fh),n=f.fr.idle0;m.x.drawImage(f.img,-n*f.fw,0);const d=m.x.getImageData(0,f.foot[n]-5,f.fw,5).data;let a=1e3,b=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>99){const q=i/4%f.fw;a=Math.min(a,q);b=Math.max(b,q);}return feetC[k]=[a-f.ax,b-f.ax+1];}
/* one line of the title as a row of towers. decks are ledges for fighters, bare is roof that keeps no spire */
function row(s,h,sx,colour,decks=[],bare=[],spires=true){const key='row'+[s,h|0,sx.toFixed(3),colour,decks,bare,spires].join('/');return memo(key,()=>{const C=TOWER[colour],ww=Math.ceil(wordW(s,sx)),P=34,oy=60,m=mk(ww+P*2,h+oy+12),x=m.x,r=rng(400+s.length*77+s.charCodeAt(0)),f=mk(ww+P*2,h+oy+12),tops=[];let q=P,li=0;
  for(const c of s){for(const a of TOPS[c]||[]){const w=20*sx,bx=q+a*sx+1,tall=a%5?.75:1;tops.push(bx+w/2-P);if(spires&&!bare.some(b=>bx+w/2-P>b[0]-6&&bx+w/2-P<b[1]+6)){x.fillStyle=C.face;x.fillRect(bx+w*.1|0,oy-7,w*.8|0,8);x.fillRect(bx+w*.25|0,oy-16*tall|0,w*.5|0,17);x.fillRect(bx+w*.4|0,oy-28*tall|0,Math.max(2,w*.2)|0,28);x.fillRect(bx+w*.5|0,oy-46*tall|0,2,30);}}q+=adv(s,li)*sx;li++;}
  const body=mk(m.c.width,m.c.height);for(let d=11;d>0;d--){body.x.save();body.x.translate(d,-d*.35);word(body.x,s,P,oy,h,sx,d>9?C.hi:C.side);body.x.restore();}
  word(f.x,s,P,oy,h,sx,C.face);f.x.globalCompositeOperation='source-atop';const gr=f.x.createLinearGradient(0,oy,0,oy+h);gr.addColorStop(0,'rgba(7,6,12,.12)');gr.addColorStop(.45,'rgba(7,6,12,0)');gr.addColorStop(1,`rgba(${C.lit},.95)`);f.x.fillStyle=gr;f.x.fillRect(0,0,m.c.width,m.c.height);
  for(let i=P;i<ww+P;i+=10){f.x.fillStyle='rgba(7,6,12,.16)';f.x.fillRect(i,oy,1,h);}
  for(let y=oy+6;y<oy+h-4;y+=8)for(let i=P+3;i<ww+P;i+=5){const v=r();if(v<.36){f.x.fillStyle=v<.3?'#fff0c8':'#ffd05a';f.x.fillRect(i|0,y,2,4);}else if(v<.8){f.x.fillStyle='rgba(7,6,12,.38)';f.x.fillRect(i|0,y,2,4);}}
  body.x.drawImage(f.c,0,0);const e=mk(m.c.width,m.c.height);word(e.x,s,P,oy,h,sx,C.hi);e.x.globalCompositeOperation='destination-out';word(e.x,s,P+1.6,oy+1.2,h,sx,'#000');body.x.drawImage(e.c,0,0);x.drawImage(body.c,0,0);for(const[a,b]of decks){const l=P+a|0,w=b-a|0;x.fillStyle=C.side;x.fillRect(l+5,oy+3,w,6);x.fillStyle=C.face;x.fillRect(l,oy-1,w,7);x.fillStyle=C.hi;x.fillRect(l,oy-2,w,2);}
  return{c:m.c,w:m.c.width,h:oy+h,oy,P,ww,tops};});}
/* worm's eye: the further up, the narrower */
/* pick rooftops spread along the line, never two fighters on one, and clear the roof between the two who trade blows */
function stand(probe,crew,zf,lo){const got=[];crew.forEach((_,k)=>{const want=crew.length===1?probe.ww*.62:probe.ww*lerp(lo,.92,k/(crew.length-1));let bi=-1,bd=1e9;probe.tops.forEach((t,j)=>{const d=Math.abs(t-want);if(!got.includes(j)&&d<bd){bd=d;bi=j;}});if(bi>=0)got.push(bi);});
  const n=got.length,face=k=>k<crew.length/2&&k!==crew.length-1?1:-1,reach=k=>{const f=feet(crew[k]);return face(k)>0?f:[-f[1],-f[0]];},spot=got.map((g,k)=>{const f=reach(k);return clamp(probe.tops[g]-(f[0]+f[1])/2*zf,-f[0]*zf-4,probe.ww-f[1]*zf+4);}),decks=spot.map((p,k)=>{const f=reach(k);return[p+f[0]*zf-3|0,p+f[1]*zf+3|0];}),bare=decks.slice();if(n>1)bare.push([decks[n-2][0],decks[n-1][1]]);return[spot,decks,bare];}
const VK=.00085;function lean(x,R,dx,base,vpx){for(let y=0;y<R.h;y+=2){const q=1-(R.h-y)*VK;x.drawImage(R.c,0,y,R.w,2,vpx+(dx-vpx)*q,base-(R.h-y),R.w*q,2.8);}}
function skyBack(x,ph,T,base,opts={}){x.drawImage(sky(),0,0);const z=sizeOf(),mr=z==='wide'?92:z==='story'?104:92,mx=W*(z==='wide'?.82:.74),my=z==='wide'?H*.25:z==='story'?H*.25:H*.17;moon(x,mx,my,mr);
  const L=Math.max(520,base);beam(x,W*.18,base,-.33+wave(ph)*.1,40,.4,L);beam(x,W*.54,base,.18+wave(ph,1,2)*.1,34,.3,L);beam(x,W*.92,base,-.12+wave(ph,1,4)*.1,36,.35,L);farRow(x,0,-40,base-232);farRow(x,1,-110,base-176);}
function street(x,y0,y1,k,dim){poly(x,[[0,y0],[W,y0-W*.045],[W,H],[0,H]]);const g=x.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'#0a0820');g.addColorStop(1,'#241c80');x.fillStyle=g;x.fill();x.save();x.clip();farRow(x,0,-330+k*130,y1-232);farRow(x,1,-60-k*130,y1-184);x.fillStyle=`rgba(8,6,26,${dim})`;x.fillRect(0,y0-60,W,H);x.restore();}
const SL=.045;/* the streets climb to the right by this much */
function fire(x,seed,base,hh,ph,T,pal=PAL.abyss){x.save();flames(x,seed,Math.round(30*W/800),u=>base+4-u*W*SL,()=>hh*1.5,ph,T);x.clip();x.drawImage(paint({ph,T,pal,sc:2.6,st:.5,an:1.5,ink:.18,seed:3+seed%60*9}),0,0);x.restore();}
function edgeLine(x,seed,base,below=true){const E=jag(seed,Math.round(24*W/800),2.5).map(q=>[q[0]*W,base+3-q[0]*W*SL+q[1]]);poly(x,[...E,[W,base-W*SL+17],[0,base+18]]);x.fillStyle=INK;x.fill();line(x,E,'#fff',2);return E;}
function embers(x,ph,T){const r=rng(12);for(let k=0;k<W*H/5000;k++){const n=Math.max(1,Math.round((.05+r()*.1)*T)),p=(ph*n+r())%1,px=(r()*W+wave(ph,1,k)*8)|0,s=k%5?2:3;x.fillStyle=['#7cf7ff','#5dffb0','#ff6bd6','#ffd36b'][k%4];x.globalAlpha=1-p;x.fillRect(px&~1,(H-p*H*.95)&~1,s,s);}x.globalAlpha=1;}
/* the drop below the last street: the city goes on down, and the abyss lights it from the bottom */
function drop(x,base,ph,T){street(x,base,H+60,1,.25);const g=x.createLinearGradient(0,base,0,H);g.addColorStop(0,'rgba(7,6,12,.7)');g.addColorStop(.5,'rgba(7,6,12,.1)');g.addColorStop(1,'rgba(46,200,255,.5)');poly(x,[[0,base],[W,base-W*SL],[W,H],[0,H]]);x.fillStyle=g;x.fill();fire(x,75,H+W*SL*.4+4,(H-base)*.55,ph,T);}
function skyline(o){const z=sizeOf(),L=LAY[z].sky,T=o.T,m=W*.065,gap=z==='wide'?18:26,crew=o.who,zf=z==='wide'?1.25:1.4,head=crew.length?66*zf:46,base=H*L.base,topY=H*L.top,av=base-topY-(crew.length&&z!=='wide'?head*.55:0)-W*SL*.5;
  /* perspective pulls the tops in, so the block is allowed a little over the margins */
  const F=fit(o.title,W-m*1.6,av,.36,.86,gap+(o.title.includes('|')?0:0),3,0),vp=W/2,left=z==='wide'?m*.8:null;
  return{F,draw(x,ph){skyBack(x,ph,T,base-F.H*.18);let y=base-F.H;
    F.L.forEach((s,i)=>{const h=F.h,b=y+h,lx=left??(W-F.w[i])/2,first=i===0;if(i)street(x,y-gap-2,b,i,.45);fire(x,(W<H?64:60)+i,b,z==='wide'?70:64,ph,T);
      /* pick rooftops spread along the first line, never two fighters on one */
      let taken=[],spot=[],decks=[],bare=[];if(first&&crew.length){const probe=row(s,h,F.sx[i],o.colour),lg=LAY[z].logo,under=o.logo&&y-66*zf<lg[1]+lg[2]*.55,lo=under?clamp((lg[0]+lg[2]+50-lx)/probe.ww,.08,.6):.1;[spot,decks,bare]=stand(probe,crew,zf,lo);taken=spot;}
      const R=row(s,h,F.sx[i],o.colour,decks,bare,first);x.save();x.transform(1,-SL,0,1,0,lx*SL+3);lean(x,R,lx-R.P,b,vp);glow(x,lx+R.ww*.45,b,190,TOWER[o.colour].glow,.33);
      if(first)crew.slice(0,taken.length).forEach((k,j)=>{const q=1-h*VK,px=vp+(lx+spot[j]-vp)*q,pair=crew.length>1&&j>=crew.length-2,last=j===crew.length-1,beat=((ph*Math.round(T/2))%1),act=pair&&beat>.42&&beat<.66;
        let dy=0,dx=0,fr=idleAt(ph,T,j*.23);if(pair){const reach=vp+(lx+spot[last?j-1:j+1]-vp)*q-px;if(last&&beat>.3&&beat<.8){const a=clamp((beat-.3)/.18)*clamp((.8-beat)/.18);dx=(reach+50*zf)*a;dy=-Math.sin(a*Math.PI*.5)*20;fr=act?'slash':'jump';}else if(!last&&beat>.45&&beat<.75)fr='block';}
        if(last&&act)burst(x,px+dx-26*zf,b-h-30*zf+dy,4,46,16,'#fff',3+(beat*30|0),0);fighter(x,k,fr,px+dx,b-h+2+dy,zf,j<crew.length/2&&!last?1:-1,{rim:1,rw:1});});
      x.restore();edgeLine(x,70+i,b);y+=h+gap;});
    drop(x,base+16,ph,T);edgeLine(x,79,base);
    embers(x,ph,T);if(o.kicker)kick(x,o.kicker,m,z==='story'?base+64:z==='post'?base+44:base+34,z==='wide'?26:z==='story'?30:27);}};}
const idleAt=(ph,T,o=0)=>((ph*Math.round(1.6*T)+o*4)%1)<.5?'idle0':'idle1';

/* ================= FAULT LINE: the frame cracks and the colour comes through ================= */
const stoneC={};function stone(i){if(stoneC[i])return stoneC[i];const m=mk(800,450),x=m.x,r=rng(91+i*17),b=[['#17070d','#26101a','#3a1722'],['#0b1024','#141c3c','#1f2b58'],['#130b24','#1f1438','#301f55']][i];x.fillStyle=b[0];x.fillRect(0,0,800,450);
  for(let k=0;k<90;k++){const px=r()*800,py=r()*450,w=30+r()*130,h=10+r()*46;poly(x,[[px,py],[px+w*.6,py-h*.5],[px+w,py+h*.1],[px+w*.5,py+h*.7]]);x.fillStyle=b[r()<.5?1:0];x.fill();line(x,[[px,py],[px+w*.6,py-h*.5],[px+w,py+h*.1]],b[2],1);}
  for(let k=0;k<1400;k++){x.fillStyle=b[r()*3|0];x.fillRect(r()*800|0,r()*450|0,2,1);}return stoneC[i]=m.c;}
const HEAT={red:{pal:PAL.blood,tint:'#ff1a34',mul:'#d0525c',line:'#ffd9b0',split:'#ffd05a'},blue:{pal:PAL.abyss,tint:null,mul:'#6f86c8',line:'#c8f4ff',split:'#7cf7ff'},violet:{pal:PAL.violet,tint:'#8a3cff',mul:'#8d6ad0',line:'#e6b8ff',split:'#ff8be8'}};
const heatOf=c=>HEAT[c]||{pal:palOf(c),tint:c,mul:mix(c,'#8a86a0',.5),line:mix(c,'#ffffff',.6),split:mix(c,'#ffffff',.35)};
const STRIKE=.4;/* the hit lands here in the loop, and stills are taken just after it */
const beats=ph=>{const d=ph-STRIKE,hit=d>=0?Math.exp(-d*9):0,near=clamp(1-Math.abs(d+.05)/.12),after=d>=0&&d<.32;return{hit,near,after,wind:d<0&&d>-.14};};
const seam=(k,yy,ph,amp=7)=>{const s=H>W?W*.1:W*.0775;return jag(40+k,Math.round(30*W/800),amp).map(p=>[p[0]*W,yy+s*(.5-p[0])+p[1]]);};
/* cover-fit a picture inside a box */
function cover(x,im,bx,by,bw,bh,ox=0){const w=im.width||im.videoWidth,h=im.height||im.videoHeight,k=Math.max(bw/w,bh/h);x.drawImage(im,bx+(bw-w*k)/2+ox,by+(bh-h*k)/2,w*k,h*k);}
/* one lit slab: the city in one colour, or a real capture, with paint coming up out of the crack below */
function slab(x,shape,box,heat,floor,peak,tall,ph,T,o={}){x.save();poly(x,shape);x.clip();if(o.capture){x.imageSmoothingEnabled=true;cover(x,o.capture,box[0],box[1],box[2],box[3]);x.imageSmoothingEnabled=false;}else{cover(x,heat.tint?cityIn(heat.tint):city,box[0]-14,box[1]-10,box[2]+28,box[3]+20,wave(ph)*6);x.globalCompositeOperation='multiply';x.fillStyle=heat.mul;x.fillRect(0,0,W,H);x.globalCompositeOperation='source-over';}
  const fl=()=>flames(x,o.seed||120,Math.round(21*W/800)+2,floor,u=>Math.max(.14,1.15-Math.abs(u*W-peak)/(W*.42)*.9)*tall,ph,T);x.save();fl();x.clip();x.drawImage(paint({ph,T,pal:heat.pal,sc:2.6,st:.6,an:1.45,ink:.24,seed:11+(o.seed||0)%40}),0,0);x.restore();fl();x.strokeStyle=heat.line;x.lineWidth=1.5;x.stroke();x.restore();}
function chips(x,line0,ph,T){const r=rng(77);for(let k=0;k<Math.round(30*W/800);k++){const n=Math.max(1,Math.round((.12+r()*.25)*T)),p=(ph*n+r())%1,u=r(),yy=line0(u)-p*80,px=u*W,s=(1-p)*(2+r()*6);poly(x,[[px,yy],[px+s,yy-s*.6],[px+s*1.4,yy+s*.5],[px+s*.3,yy+s]]);x.fillStyle=k%4?INK:'#dffcff';x.fill();}}
const at=(E,px)=>{for(let i=1;i<E.length;i++)if(px<=E[i][0]){const a=E[i-1],b=E[i];return lerp(a[1],b[1],(px-a[0])/(b[0]-a[0]||1));}return E[E.length-1][1];};
function rock(x,shape,i,oy,dim){x.save();poly(x,shape);x.clip();for(let y=oy;y<H;y+=440)for(let q=0;q<W;q+=790)x.drawImage(stone(i),q,y);x.fillStyle=`rgba(5,4,10,${dim})`;x.fillRect(0,0,W,H);x.restore();}
/* the small line, set midway down the dark slab under the crack */
function under(x,s,px,E0,E1){const h=W>H?26:sizeOf()==='story'?30:28,k=W>H?.0775:.1,q=px+W*.12,y=(at(E0,q)+Math.min(H-4,at(E1,q)))/2;x.save();x.translate(px,y+(q-px)*k);x.transform(1,-k,0,1,0,0);kick(x,s,0,-h/2,h);x.restore();}
function titleBlock(x,F,o,cx,y,ph,B,heat,gap,align){const sk=H>W?.1:.0775;F.L.forEach((s,i)=>{const lx=align==='left'?cx:cx-(F.w[i]+F.h*.16)/2,mid=y+F.h/2;x.save();x.translate(cx,mid);x.transform(1,-sk,0,1,0,0);x.translate(-cx,-mid);split(x,s,lx,y,F.h,F.sx[i],.16,CREAM,INK,F.h*.04*(1+wave(ph,2)*.14)+B.hit*F.h*.075,heat.split,20+i+s.length);x.restore();y+=F.h+gap;});}
function clash(x,cx,cy,k,B,ph,T){const s=(ph*T*7|0),a=.3+B.hit*.7;burst(x,cx,cy,30*k,215*k*a,20,INK,9+s,0);burst(x,cx,cy,14*k,130*k*a,22,CREAM,5+s,0);burst(x,cx,cy,8*k,74*k*a,14,'#fff',2+s,0);}
function fault(o){const z=sizeOf(),L=LAY[z].fault,T=o.T,m=W*.065,wide=z==='wide',heat=heatOf(o.colour),ya=H*L.a,yb=H*L.b,av=yb-ya,duel=o.who.length>1,gap=wide?28:16,m2=wide?W*.05:m;
  if(o.versus)return versus(o,ya,yb);
  const slope=(H>W?W*.1:W*.0775),pic=!!o.capture;
  let F,tx,ty,fx,fy,fz;
  if(wide&&!pic){F=fit(o.title,W*(o.who.length?.56:.88),av*.8,.7,1.1,gap,3,.16);tx=m2;ty=ya+(av-F.H)/2+6;fx=W*.775;fy=yb-W*.035;fz=duel?3:5;}
  else if(wide){F=fit(o.title,W*.8,av*.36,.74,1.1,gap,2,.16);tx=m2;ty=yb-F.H-34;fx=W*.8;fy=yb-14;fz=3;}
  else{F=fit(o.title,W-m*1.9,av*(pic?.36:.4),.74,1.1,gap+6,3,.16);tx=W/2;ty=yb-F.H-W*.085;fx=W*.52;fy=ty+F.h*.2;fz=duel?(z==='story'?4:3.5):z==='story'?6:5;}
  return{F,draw(x,ph){const B=beats(ph),T_=T,br=1+wave(ph,Math.max(1,Math.round(T/4)))*.25,g=(wide?9:9)*br+B.hit*15;x.drawImage(paint({ph,T,pal:PAL.prism,sc:3.2,st:.3,an:-.08,ink:.12,seed:4}),0,0);
    const A0=seam(0,ya-g*.6,ph),A1=seam(1,ya+g*.6,ph),B0=seam(2,yb-g*.6,ph),B1=seam(3,yb+g*.6,ph),C0=seam(4,H*1.0-(wide?10:z==='story'?56:14),ph);
    rock(x,[[0,0],[W,0],...A0.slice().reverse()],1,-60,.66);line(x,A0,'#e8fbff',1.5);
    const shape=[...A1,...B0.slice().reverse()],cxH=duel?fx:fx+(wide?-10:20),im=o.capture&&o.capture(ph);
    slab(x,shape,[0,ya-slope/2-8,W,av+slope+16],heat,u=>at(B0,u*W)-3,pic?W*.5:fx,pic?av*.16:av*(wide?.62:.5),ph,T,{seed:120,capture:im});
    if(!pic&&!wide){const gr=x.createLinearGradient(0,ty-30,0,yb);gr.addColorStop(0,'rgba(7,6,20,0)');gr.addColorStop(1,'rgba(7,6,20,.15)');x.save();poly(x,shape);x.clip();x.fillStyle=gr;x.fillRect(0,0,W,H);x.restore();}
    if(wide&&!pic){const gr=x.createLinearGradient(0,0,W*.54,0);gr.addColorStop(0,'rgba(7,6,20,.75)');gr.addColorStop(1,'rgba(7,6,20,0)');x.save();poly(x,shape);x.clip();x.fillStyle=gr;x.fillRect(0,0,W,H);x.restore();}
    line(x,A1,'#ffffff',2);
    /* whoever is in it is cut off by the crack below and free to break out of the top */
    x.save();poly(x,[[0,-20],[W,-20],...B0.slice().reverse()]);x.clip();
    if(duel){const[a,b]=o.who,push=(B.hit*.6+wave(ph,Math.max(1,Math.round(T/2)))*.4)*5,half=39*fz,ax=fx-half*.78-push,bx=fx+half*.98+push,ft=q=>wide?fy:ty+4-(q-tx)*.1,cy=ft(fx)-(wide?34:41)*fz;clash(x,fx,cy,fz/2.5,B,ph,T);
      fighter(x,a,B.after||B.near?'slash':B.wind?'wind':'slash',ax,ft(ax+22*fz),fz,1,{rim:S[a].col==='#ff2a4a'?'#ff5a6a':1,rw:2});fighter(x,b,B.wind?'wind':S[b].fr.hcut!=null?'hcut':'slash',bx,wide?fy-10:ft(bx)-4*fz,fz,-1,{rim:1,rw:2});}
    else if(o.who.length){const k=o.who[0],shown=ph>=STRIKE&&ph<.9,fr=B.wind?'wind':ph>=STRIKE&&ph<STRIKE+.22?'slash':idleAt(ph,T);if(shown){const cy=fy-36*fz;burst(x,fx,cy,30,W*.62*(.35+B.hit*.65),24,INK,9+(ph*T*5|0),0);burst(x,fx,cy,20,W*.4*(.3+B.hit*.7),20,mix(S[k].col,'#ffffff',.5),5+(ph*T*5|0),0);}
      const f=wide?-1:1;fighter(x,k,fr,fx,fy,fz,f,{sil:1,rim:INK,rw:7});fighter(x,k,fr,fx,fy,fz,f,shown?{rim:'w',rw:2}:{sil:'#050308',rim:S[k].col,rw:2});}
    x.restore();line(x,B0,'#ffffff',2);
    titleBlock(x,F,o,tx,ty,ph,B,heat,wide?gap:gap+6,wide?'left':'centre');
    rock(x,[...B1,...C0.slice().reverse()],0,H*.6|0,.45);line(x,B1,'#e8fbff',1.5);line(x,C0,'#8fa6d8',1);chips(x,u=>at(A0,u*W),ph,T);
    if(o.kicker)under(x,o.kicker,m2,B1,C0);}};}
/* a match-up: one crack between two fighters, each side burning in that fighter's own colour */
function versus(o,ya,yb){const z=sizeOf(),wide=z==='wide',T=o.T,[a,b]=o.who,ca=S[a].col,cb=S[b].col,ha=heatOf(ca),hb=heatOf(cb),F=fit(o.title||'VS',W*(wide?.25:.34),(wide?H*.32:H*.15),.74,1.1,10,2,.16),av=yb-ya;
  const wall=(k,off)=>{const n=Math.round((wide?H:W*1.1)/34);return jag(90+k,n,8).map(p=>wide?[lerp(W*.6,W*.4,p[0])+off+p[1],lerp(ya-40,yb+40,p[0])]:[lerp(-4,W+4,p[0]),lerp(ya+av*.5+W*.17,ya+av*.5-W*.17,p[0])+off+p[1]]);};
  return{F,draw(x,ph){const B=beats(ph),br=1+wave(ph,Math.max(1,Math.round(T/4)))*.25,g=10*br+B.hit*18;x.drawImage(paint({ph,T,pal:PAL.prism,sc:3.2,st:.3,an:wide?1.2:-.3,ink:.12,seed:4}),0,0);
    const A0=seam(0,ya-5*br,ph),A1=seam(1,ya+5*br,ph),B0=seam(2,yb-5*br,ph),B1=seam(3,yb+5*br,ph),C0=seam(4,H-(wide?10:z==='story'?56:14),ph),M0=wall(0,-g),M1=wall(1,g);
    const inside=()=>{poly(x,[...A1,...B0.slice().reverse()]);x.clip();},sa=wide?[[-20,ya-60],...M0,[-20,yb+60]]:[[0,0],[W,0],...M0.slice().reverse()],sb=wide?[[W+20,ya-60],...M1,[W+20,yb+60]]:[...M1,[W,H],[0,H]],fz=wide?4:z==='story'?4:3;
    x.save();inside();
    slab(x,sa,wide?[0,ya-40,W*.62,av+80]:[0,ya-40,W,av*.5+W*.17+60],ha,wide?u=>at(B0,u*W)-3:u=>at(M0,u*W)-3,wide?W*.25:W*.3,av*(wide?.5:.26),ph,T,{seed:120});
    slab(x,sb,wide?[W*.38,ya-40,W*.62,av+80]:[0,ya+av*.5-W*.17-20,W,av*.5+W*.17+60],hb,u=>at(B0,u*W)-3,wide?W*.75:W*.68,av*(wide?.5:.26),ph,T,{seed:131});x.restore();
    const push=B.hit*16,one=(k,px,py,f,clip)=>{x.save();poly(x,clip);x.clip();const fr=B.wind?'wind':B.after?'slash':idleAt(ph,T,f*.1);const s=(ph*T*6|0);if(B.after)burst(x,px+f*26*fz,py-34*fz,20,W*.34*(.3+B.hit*.7),18,mix(S[k].col,'#ffffff',.55),5+s,0);fighter(x,k,fr,px,py,fz,f,{sil:1,rim:INK,rw:7});fighter(x,k,fr,px,py,fz,f,{rim:'w',rw:2});x.restore();};
    if(wide){one(a,W*.23+push,yb-W*.02,1,[[0,-20],...M0.map((p,i)=>i?p:[p[0],-20]),...B0.slice().reverse().filter(p=>p[0]<M0[M0.length-1][0])]);one(b,W*.78-push,yb-W*.045,-1,[[W,-20],...M1.map((p,i)=>i?p:[p[0],-20]),...B0.filter(p=>p[0]>M1[M1.length-1][0])]);}
    line(x,M0,'#fff',2);line(x,M1,'#fff',2);
    /* on tall shapes both stand in front of the crack, so no foot sinks into it */
    if(!wide){const front=[[0,-20],[W,-20],...B0.slice().reverse()];one(a,W*.2+push,at(M0,W*.25)+fz,1,front);one(b,W*.75-push,yb-W*.02,-1,front);}
    rock(x,[[0,0],[W,0],...A0.slice().reverse()],1,-60,.66);line(x,A0,'#e8fbff',1.5);line(x,A1,'#fff',2);line(x,B0,'#fff',2);rock(x,[...B1,...C0.slice().reverse()],0,H*.6|0,.45);line(x,B1,'#e8fbff',1.5);line(x,C0,'#8fa6d8',1);chips(x,u=>at(A0,u*W),ph,T);
    titleBlock(x,F,o,wide?W*.5:W*.25,wide?(ya+yb)/2-F.H/2:ya+av*.5+W*.085+26,ph,B,{split:'#ffd05a'},10,'centre');
    if(o.kicker)under(x,o.kicker,W*.06,B1,C0);}};}

/* ================= the one way in =================
   scene({style:'skyline'|'fault', title, kicker, size:'post'|'story'|'wide', colour:'red'|'blue'|'violet', who:['ass','grap'], versus:true, capture:ph=>picture, logo:true, seconds})
   returns {W,H,T,still,draw(ctx,ph)} at half size, plus finish(ctx) which lays his logo over the doubled picture, untouched */
function scene(o){o={style:'skyline',size:'post',colour:'red',who:[],kicker:'',title:'',logo:true,...o};if(!SIZES[o.size])throw Error('Size is post, story or wide');if(!HEAT[o.colour])throw Error('Colour is red, blue or violet');for(const k of o.who)if(!S[k])throw Error('No fighter called '+k+'. Use: '+Object.keys(S).join(', '));if(o.versus&&o.who.length!==2)throw Error('A match-up needs two fighters');if(o.style==='fault'&&!o.versus)o.who=o.who.slice(0,2);if(o.style==='skyline')o.who=o.who.slice(0,4);
  setSize(...SIZES[o.size]);o.T=o.seconds||(o.style==='skyline'?8:4);if(o.T%4)throw Error('Loops run 4, 8 or 12 seconds');const w=W,h=H,sc=o.style==='skyline'?skyline(o):fault(o);if(sc.F.small&&!o.versus)sc.warn='That title is long for this size, so the letters come out small. Shorter reads better.';
  return{W:w,H:h,T:o.T,warn:sc.warn,still:o.still??(o.style==='skyline'?.135:STRIKE+.02),draw(x,ph){setSize(w,h);x.save();x.imageSmoothingEnabled=false;x.clearRect(0,0,w,h);if(o.style==='fault'){const k=beats(ph).hit,n=ph*T60(o.T)|0;if(k>.05&&o.shake!==false){x.translate(w/2+Math.sin(n*2.4)*5*k,h/2+Math.cos(n*3.1)*4*k);x.scale(1+.026*k,1+.026*k);x.translate(-w/2,-h/2);}}sc.draw(x,ph);x.restore();},
    finish(x){if(!o.logo)return;const[lx,ly,lw]=LAY[o.size].logo,k=2;x.save();x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(mark,lx*k,ly*k,lw*k,lw*k*mark.height/mark.width);x.restore();}};}
const T60=T=>T*30;
/* ---- loose pieces for decks and pages, all on clear ground, at half size like everything else ---- */
const piece={
  /* a word in Fault Line lettering; the same height gives matching words */
  word(s,o={}){setSize(960,540);s=clean(s);const h=o.h||200,sx=h/100*(o.wide||1.02),w=wordW(s,sx)+h*.3,k=.0775,rise=w*k,m=mk(w+30,h*1.25+rise),x=m.x;x.translate(12,h*.1+rise);x.transform(1,-k,0,1,0,0);split(x,s,0,0,h,sx,.16,CREAM,INK,h*.045,(HEAT[o.colour]||HEAT.red).split,o.seed||20+s.length);return m.c;},
  /* a word as lit towers, with or without the crew on the roof */
  towers(s,o={}){setSize(960,540);const h=o.h||330,F={sx:890/wordW(clean(s),1)},sc=(o.who||[]),probe=row(s,h,F.sx,o.colour||'red'),[spot,decks,bare]=sc.length?stand(probe,sc,1.25,.1):[[],[],[]],R=row(s,h,F.sx,o.colour||'red',decks,bare),m=mk(960,h+140),x=m.x,b=h+134;x.transform(1,-SL,0,1,0,0);lean(x,R,30-R.P,b,480);sc.forEach((k,j)=>{const q=1-h*VK;fighter(x,k,j%2?'block':'idle0',480+(30+spot[j]-480)*q,b-h+2,1.25,j<sc.length/2&&j!==sc.length-1?1:-1,{rim:1,rw:1});});return m.c;},
  /* a crack on its own: paint between two white hairlines */
  seam(n,o={}){setSize(960,540);const flat=o.flat,E=(k,off)=>jag(140+k,36,6).map(p=>[p[0]*W,60+(flat?0:W*.0775*(.5-p[0])+20)+off+p[1]]),a=E(n*2,-(o.gap||9)),b=E(n*2+1,o.gap||9),m=mk(W,flat?120:170),x=m.x;x.save();poly(x,[...a,...b.slice().reverse()]);x.clip();x.drawImage(paint({ph:.1,T:4,pal:PAL.prism,sc:3.2,st:.3,an:flat?0:-.08,ink:.12,seed:[4,31,14][n],cy:60}),0,0);x.restore();line(x,a,'#e8fbff',1.5);line(x,b,'#ffffff',2);return m.c;},
  backdrop(){setSize(960,540);const m=mk(W,H),x=m.x;skyBack(x,.12,8,H*.93);const g=x.createLinearGradient(0,H*.7,0,H);g.addColorStop(0,'rgba(7,6,12,0)');g.addColorStop(1,'rgba(7,6,12,.55)');x.fillStyle=g;x.fillRect(0,0,W,H);return m.c;},
  street(){setSize(960,540);const m=mk(W,270),x=m.x;fire(x,60,190,84,.12,8);edgeLine(x,70,190);const E=jag(70,29,2.5).map(q=>[q[0]*W,193-q[0]*W*SL+q[1]]);x.save();poly(x,[...E,[W,270],[0,270]]);x.fillStyle=INK;x.fill();x.restore();line(x,E,'#fff',2);return m.c;}};

window.Kit={init,scene,piece,SIZES,PAL,TOWER,HEAT,fighters:S,G};
