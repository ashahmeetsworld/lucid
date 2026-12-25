/* Pixel stage for the moving demos. Logical size 300 x 140, drawn at 2x. Every demo is a pure function of time, so it can loop, pause or be stepped. */
const W=300,H=140,FY=122;
const COL={rush:'#b6ff3a',grap:'#ff2a4a',ass:'#3ae8ff',anch:'#2affc0',boun:'#ffd23a',ward:'#4a8aff',hex:'#9a6aff',echo:'#ff3ad0',spot:'#ff7a2a'};
const IMG={},TINT={};
function loadSprites(){return Promise.all(Object.keys(SPR).map(k=>new Promise(r=>{const i=new Image();i.onload=()=>{IMG[k]=i;r();};i.onerror=r;i.src=SPR[k].src;})));}
function tinted(k,col,a){const id=k+col+a;if(TINT[id])return TINT[id];const i=IMG[k],c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d');x.drawImage(i,0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=a;x.fillStyle=col;x.fillRect(0,0,c.width,c.height);return TINT[id]=c;}
const cl=x=>x<0?0:x>1?1:x,P=(t,a,b)=>cl((t-a)/(b-a)),eo=x=>1-(1-x)**3,ei=x=>x*x*x,lerp=(a,b,x)=>a+(b-a)*x;
/* keyframes: K(t,[0,10],[1,50],[1.4,80,'in']) */
function K(t,...k){if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<k[i][0]){const x=P(t,k[i-1][0],k[i][0]);return lerp(k[i-1][1],k[i][1],k[i][2]==='in'?ei(x):k[i][2]==='lin'?x:eo(x));}return k[k.length-1][1];}
const rnd=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s);};
let BG=null;
function makeBG(){BG=document.createElement('canvas');BG.width=W*2;BG.height=H*2;const c=BG.getContext('2d');c.scale(2,2);
  let g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0c0a1c');g.addColorStop(1,'#1c1c48');c.fillStyle=g;c.fillRect(0,0,W,H);
  g=c.createRadialGradient(150,118,6,150,96,120);g.addColorStop(0,'#5a48d8cc');g.addColorStop(.5,'#3a2f9a66');g.addColorStop(1,'#0c0a1c00');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.strokeStyle='#0c0a1c';c.lineWidth=2;for(let i=-6;i<=6;i++){c.beginPath();c.moveTo(150+i*7,H);c.lineTo(150+i*26,0);c.stroke();}
  for(const r of[34,62,92]){c.beginPath();c.arc(150,118,r,Math.PI,0);c.stroke();}
  c.fillStyle='#08070f';for(const x of[0,276]){c.fillRect(x,0,24,H);}c.fillStyle='#12111f';for(const x of[4,12,20,280,288,296])c.fillRect(x,0,2,H);}
class Stage{
  constructor(cv){this.cv=cv;cv.width=W*2;cv.height=H*2;this.c=cv.getContext('2d');this.c.imageSmoothingEnabled=false;}
  begin(edge){const c=this.c;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.drawImage(BG,0,0);const s=this.sh||0;this.sh=0;this.n=(this.n||0)+1;c.setTransform(2,0,0,2,Math.round((rnd(this.n)-.5)*s*2)*2,Math.round((rnd(this.n+9)-.5)*s*2)*2);c.imageSmoothingEnabled=false;
    const e=edge||W+20;c.fillStyle='#07060c';c.fillRect(-10,FY,e+10,30);c.fillStyle='#6a5cff';c.fillRect(-10,FY,e+10,1);
    if(edge){const g=c.createLinearGradient(0,H,0,FY-30);g.addColorStop(0,'#5fe8ffaa');g.addColorStop(1,'#5fe8ff00');c.fillStyle=g;c.fillRect(e,FY-30,W-e+10,60);}}
  sp(k,f,x,o={}){const S=SPR[k],i=o.tint?tinted(k,o.tint,o.ta??.55):IMG[k];if(!i)return;const c=this.c,n=S.fr[f]??0,ft=S.foot[n]??S.foot[0],y=(o.y??0);c.save();c.globalAlpha=o.a??1;c.translate(Math.round(x),Math.round(FY-y));if(o.rot){c.translate(0,-30);c.rotate(o.rot);c.translate(0,30);}const z=o.z||1;c.scale((o.flip?-1:1)*z,(o.up?-1:1)*z);c.drawImage(i,n*S.fw,0,S.fw,S.fh,-S.ax,-ft,S.fw,S.fh);c.restore();}
  rival(f,x,o={}){this.sp(o.k||'boun',f,x,{tint:'#a9a4bd',ta:.42,flip:true,...o});}
  glow(fn,a=1){const c=this.c;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=a;fn(c);c.restore();}
  /* the big hit: white core, spiky star in the fighter's colour, ring, speed lines and flung sparks */
  hit(t,t0,x,y,col,z=1){const p=(t-t0)/(.34+.12*z);if(p<0||p>1)return;const c=this.c,q=eo(p),r=(10+22*q)*z;if(p<.35)this.sh=Math.max(this.sh||0,3*z*(1-p));
    c.save();c.translate(x,y);if(p<.6){c.fillStyle='#07060c';star(c,r*1.25,t0*9,11);c.fillStyle=col;star(c,r*1.05,t0*9,11);c.fillStyle='#fff';star(c,r*.6*(1-p),t0*7,9);}
    c.globalCompositeOperation='lighter';c.globalAlpha=1-p;c.strokeStyle=col;c.lineWidth=4*(1-p)*z;c.beginPath();c.arc(0,0,r*1.5,0,7);c.stroke();
    for(let i=0;i<14*z;i++){const a=rnd(i+t0*31)*6.283,d=(14+46*rnd(i*3+t0))*q*z;c.fillStyle=i%3?col:'#fff';c.fillRect(Math.cos(a)*d-1,Math.sin(a)*d+18*p*p-1,2,2);}
    if(p<.3){c.globalAlpha=.8;c.lineWidth=1.5;c.strokeStyle='#fff';for(let i=0;i<12;i++){const a=i*.5236+t0;c.beginPath();c.moveTo(Math.cos(a)*r*1.5,Math.sin(a)*r*1.5);c.lineTo(Math.cos(a)*(r*1.5+30*z),Math.sin(a)*(r*1.5+30*z));c.stroke();}}
    c.restore();}
  /* a crescent swing */
  cut(t,t0,x,y,r,col,flip,tilt=0){const p=(t-t0)/.2;if(p<0||p>1)return;const c=this.c;c.save();c.translate(x,y);c.scale(flip?-1:1,1);c.rotate(tilt);const a0=-1.5+eo(p)*1.1,a1=a0+1.7*(1-p*.5);for(const[k,w,s]of[[0,0,col],[1,3,'#fff4e0']]){c.fillStyle=s;c.beginPath();c.arc(0,0,r-w,a0,a1);c.arc(-r*.32,0,(r-w)*(.98-.1*k),a1*.94,a0*.94,true);c.fill();}c.restore();}
  chain(x1,y1,x2,y2,col='#2affc0',sag=0){const c=this.c,n=Math.max(2,Math.round(Math.hypot(x2-x1,y2-y1)/5));for(let i=0;i<=n;i++){const u=i/n,x=lerp(x1,x2,u),y=lerp(y1,y2,u)+Math.sin(u*3.14)*sag;c.fillStyle='#07060c';c.fillRect(x-2,y-2,5,4);c.fillStyle=i%2?'#c8e8e0':col;c.fillRect(x-1,y-1,3,2);}}
  hook(x,y,col='#2affc0',z=1){const c=this.c;c.save();c.translate(x,y);c.scale(z,z);c.strokeStyle='#07060c';c.lineWidth=6;const d=()=>{c.beginPath();c.moveTo(0,-9);c.lineTo(0,7);c.moveTo(-8,1);c.quadraticCurveTo(-7,9,0,9);c.quadraticCurveTo(7,9,8,1);c.stroke();};d();c.strokeStyle='#5f7a78';c.lineWidth=3;d();c.strokeStyle=col;c.lineWidth=1;d();c.restore();}
  streak(x1,x2,y,col,a=1){this.glow(c=>{for(let i=0;i<9;i++){const yy=y-50+i*6.5,o=rnd(i+x1)*20;c.fillStyle=i%2?col:'#fff';c.globalAlpha=a*(.25+.5*rnd(i*3));c.fillRect(Math.min(x1,x2)+o,yy,Math.max(4,Math.abs(x2-x1)-o),1.5);}});}
  ring(x,y,r,col,a=1,w=2){this.glow(c=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(x,y,Math.max(.1,r),0,7);c.stroke();},a);}
  slit(x,y,h,open,rot=0){const c=this.c;if(open<=0)return;c.save();c.translate(x,y);c.rotate(rot);for(const[k,s]of[[1.5,'#7a2408'],[1.15,'#ff7a2a'],[.65,'#fff0dc']]){c.fillStyle=s;c.beginPath();c.ellipse(0,0,h*.22*k*open,h*(.8+.2*k)*Math.min(1,open*1.4),0,0,7);c.fill();}c.restore();this.glow(g=>{const r=g.createRadialGradient(x,y,2,x,y,h*1.4);r.addColorStop(0,'#ff7a2a88');r.addColorStop(1,'#ff7a2a00');g.fillStyle=r;g.fillRect(x-h*1.5,y-h*1.5,h*3,h*3);},open);}
  aura(x,y,col,t,r=26){this.glow(c=>{const g=c.createRadialGradient(x,y,2,x,y,r);g.addColorStop(0,col+'88');g.addColorStop(1,col+'00');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.fillStyle=col;for(let i=0;i<7;i++){const u=(t*.8+i/7)%1;c.globalAlpha=1-u;c.fillRect(x+Math.sin(i*2.4+t*2)*16,y+24-u*56,2,3);}});}
  key(t,keys){const c=this.c;c.setTransform(2,0,0,2,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';let last=null;for(const k of keys)if(t>=k[0])last=k;if(!last)return;const d=t-last[0];if(d>.75)return;const s=last[1];c.font='700 13px "Barlow Condensed",sans-serif';const w=c.measureText(s).width+16,y=9+(d<.1?2:0);c.globalAlpha=cl((.75-d)/.15);c.fillStyle='#07060c';c.fillRect(30,11,w,20);c.fillStyle=d<.1?'#ff2a4a':'#f2e9d8';c.fillRect(30,y,w,18);c.fillStyle='#0b0910';c.textBaseline='middle';c.fillText(s,38,y+10);c.globalAlpha=1;}
}
function star(c,r,s,n){c.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n+s,q=i%2?r*.42:r*(.75+.5*rnd(i+s));c.lineTo(Math.cos(a)*q,Math.sin(a)*q);}c.fill();}
const idle=t=>(t*2.2%1)<.5?'idle0':'idle1',run=t=>(t*9%1)<.5?'run0':'run1';
