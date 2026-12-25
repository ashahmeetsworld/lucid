/* ---------- the three main arenas (render only, no effect on the fight) · art/arenas-v1.0 ----------
   Built by art/arenas-v1.0/src/pack.py. Don't edit by hand: change the source and pack again.
   Reads S, cam, MAIN, PLATS. Each arena has the same hooks as AR: back, rainBack, rainFront, floor, plats, tower, pit, plus name().
   1 art pixel = 4 world units. Hard shapes are drawn unsmoothed; light is drawn smooth and added on top. */
const ARENA_ART=(()=>{
  const PX=4,IM={};
  const im=k=>{let i=IM[k];if(!i){i=IM[k]=new Image();i.src='data:image/png;base64,'+ART[k];}return i;};
  const ok=i=>i.complete&&i.naturalWidth>0;
  const snap=v=>Math.round(v*sc*dpr)/(sc*dpr);                    // whole screen pixels, so slow layers never shimmer
  const put=(k,x,y,a)=>{const i=im(k);if(!ok(i))return;if(a!=null){if(a<=0.01)return;ctx.globalAlpha=a;}{const X=snap(x),Y=snap(y);ctx.drawImage(i,X,Y,snap(x+i.naturalWidth*PX)-X,snap(y+i.naturalHeight*PX)-Y);}if(a!=null)ctx.globalAlpha=1;};
  const glow=(k,x,y,a)=>{if(a<=0.01)return;ctx.globalCompositeOperation='lighter';ctx.imageSmoothingEnabled=true;put(k,x,y,Math.min(1,a));ctx.imageSmoothingEnabled=false;ctx.globalCompositeOperation='source-over';};
  const mix=(a,b,k)=>a.map((v,i)=>Math.round(v+(b[i]-v)*k));
  const HOT=[[255,60,70],[255,110,80],[210,20,80]];
  /* the psychic light: soft pools of colour that drift through each other, tinted red as the fight heats up. Small canvas, redrawn 15 times a second */
  const GW=160,GH=64;let gc,gg,tc,tg,gT=-99,gId='';
  function pools(t,hb,cols,id){
    if(!gc){gc=document.createElement('canvas');tc=document.createElement('canvas');for(const c of[gc,tc]){c.width=GW;c.height=GH;}gg=gc.getContext('2d');tg=tc.getContext('2d');}
    if(id===gId&&t>=gT&&t-gT<4)return gc;gT=t;gId=id;const n=im('mist');gg.clearRect(0,0,GW,GH);if(!ok(n))return gc;gg.globalCompositeOperation='lighter';
    cols.forEach((c,i)=>{const o=((t*(0.05+i*0.022)*(i%2?-1:1)+i*61)%GW+GW)%GW,br=0.72+0.28*Math.sin(t*0.011+i*1.9);
      tg.globalCompositeOperation='copy';tg.drawImage(n,o,0);tg.globalCompositeOperation='source-over';tg.drawImage(n,o-GW,0);
      tg.globalCompositeOperation='source-in';tg.fillStyle='rgb('+mix(c,HOT[i%3],hb*0.75)+')';tg.fillRect(0,0,GW,GH);gg.globalAlpha=(c[3]||1)*br;gg.drawImage(tc,0,0);});
    gg.globalAlpha=1;gg.globalCompositeOperation='destination-in';const m=gg.createLinearGradient(0,0,0,GH);m.addColorStop(0,'rgba(0,0,0,0)');m.addColorStop(0.45,'rgba(0,0,0,0.42)');m.addColorStop(1,'rgba(0,0,0,1)');gg.fillStyle=m;gg.fillRect(0,0,GW,GH);
    gg.globalCompositeOperation='source-over';return gc;}
  /* light is soft, so it's gathered on a small canvas and laid over the picture in one go (b = the only part of the world it touches). Anything drawn inside light() with T lands there */
  let T=ctx,LC=null,LX=null;
  function light(f,b){const W=320,H=208;if(!LC){LC=document.createElement('canvas');LC.width=W;LC.height=H;LX=LC.getContext('2d');}
    const w=cam.w*1.14,h=w*H/W,x=cam.x-w/2,y=cam.y-h/2,k=W/w;LX.setTransform(1,0,0,1,0,0);LX.globalCompositeOperation='source-over';LX.globalAlpha=1;LX.clearRect(0,0,W,H);LX.setTransform(k,0,0,k,-x*k,-y*k);
    T=LX;try{f();}finally{T=ctx;}ctx.save();ctx.globalCompositeOperation='lighter';ctx.imageSmoothingEnabled=true;if(b){const x0=Math.max(x,b[0]),y0=Math.max(y,b[1]),x1=Math.min(x+w,b[2]),y1=Math.min(y+h,b[3]);if(x1>x0&&y1>y0)ctx.drawImage(LC,(x0-x)*k,(y0-y)*k,(x1-x0)*k,(y1-y0)*k,x0,y0,x1-x0,y1-y0);}else ctx.drawImage(LC,x,y,w,h);ctx.restore();}
  function pool(c,x,y,w,h,a){T.save();T.globalCompositeOperation='lighter';T.imageSmoothingEnabled=true;T.globalAlpha=a;T.drawImage(c,x,y,w,h);T.restore();}
  function shaft(x,y,ang,len,w0,w1,rgb,a){ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(0,0,0,-len);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(0.55,'rgba('+rgb+','+a*0.35+')');g.addColorStop(1,'rgba('+rgb+',0)');ctx.fillStyle=g;
    for(const k of[1,0.86,0.72,0.58,0.44,0.3,0.16]){ctx.globalAlpha=0.2;ctx.beginPath();ctx.moveTo(-w0*k,0);ctx.lineTo(w0*k,0);ctx.lineTo(w1*k,-len);ctx.lineTo(-w1*k,-len);ctx.closePath();ctx.fill();}ctx.restore();}
  function lamp(x,y,r,rgb,a){T.save();T.globalCompositeOperation='lighter';const g=T.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(0.4,'rgba('+rgb+','+a*0.3+')');g.addColorStop(1,'rgba('+rgb+',0)');T.fillStyle=g;T.fillRect(x-r,y-r,2*r,2*r);T.restore();}
  /* one floor in its three states. st: 0 whole / cracked from 50, 1 giving way */
  function slab(id,nm,x,y,c,st,t,tick,flip){if(flip){ctx.save();ctx.translate(2*x+META[id][nm].w*PX,0);ctx.scale(-1,1);slab(id,nm,x,y,c,st,t,tick);ctx.restore();return;}const M=META[id][nm],brk=st===1,crk=brk||c>=50,k=clamp(c/100,0,1);
    put(id+'_'+nm+(brk?'_broken':crk?'_cracked':'_whole'),x,y-M.top*PX);
    if(brk){const bl=0.55+0.45*Math.sin(tick*(0.18+0.3*(1-t/300)));glow(id+'_'+nm+'_g2',x,y-M.top*PX,0.45+0.55*bl);}
    else if(crk)glow(id+'_'+nm+'_g1',x,y-M.top*PX,(0.35+0.6*k)*(0.86+0.14*Math.sin(tick*0.05+y)));}
  /* pieces of a floor that has just gone */
  const fv=i=>(i>>1)&1?'floorb':'floor'; // two crack patterns, each also mirrored, so no two floors near each other match
  let bits=[],seen=null,seenS=null;
  function fell(id,nm,x,y,flip){const M=META[id][nm];M.boxes.forEach((b,i)=>bits.push({k:id+'_'+nm+'_bits',b,f:flip,x:x+(flip?M.w-b[4]-b[2]:b[4])*PX,y:y-M.top*PX+b[5]*PX,vx:(flip?-1:1)*(b[4]+b[2]/2-M.w/2)*0.012+Math.sin(i*2.4)*0.6,vy:-1.2-((i*7)%5)*0.5,r:0,vr:Math.sin(i*3.1)*0.012,d:(i*5)%9}));if(bits.length>60)bits.splice(0,bits.length-60);}
  let bT=0;function fall(tick){const n=clamp(tick-bT,0,4);bT=tick;if(!bits.length)return;
    for(const p of bits){for(let i=0;i<n;i++){if(p.d>0){p.d--;continue;}p.vy+=0.42;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;}
      const i=im(p.k),b=p.b;if(!ok(i))continue;ctx.save();ctx.translate(p.x+b[2]*PX/2,p.y+b[3]*PX/2);ctx.rotate(p.r);if(p.f)ctx.scale(-1,1);ctx.drawImage(i,b[0],b[1],b[2],b[3],-b[2]*PX/2,-b[3]*PX/2,b[2]*PX,b[3]*PX);ctx.restore();}
    bits=bits.filter(p=>p.y<cam.y+1800);}
  /* watch the floor list: anything that leaves it falls */
  function watch(id){const T=S.tw;if(seenS!==S||!seen){seen=new Map();seenS=S;bits=[];}if(!T)return;const live=T.fl.filter(f=>f.st!==2),now=new Set(live.map(f=>f.id));
    for(const[i,f]of seen)if(!now.has(i)){fell(id,f.main?'main':fv(i),f.main?-800:-520,f.y,!f.main&&i%2);seen.delete(i);}for(const f of live)if(!seen.has(f.id))seen.set(f.id,{y:f.y,main:f.main,b:S.tick});}
  const heatOf=h=>clamp((h-0.45)/0.45,0,1);
  let vg=null,vgW=0;
  function edges(){screenXf();if(!vg||vgW!==cw){const e=cw*0.14,l=ctx.createLinearGradient(0,0,e,0);l.addColorStop(0,'rgba(2,1,12,0.6)');l.addColorStop(1,'rgba(2,1,12,0)');const r=ctx.createLinearGradient(cw,0,cw-e,0);r.addColorStop(0,'rgba(2,1,12,0.6)');r.addColorStop(1,'rgba(2,1,12,0)');vg=[l,r,e];vgW=cw;}
    ctx.fillStyle=vg[0];ctx.fillRect(0,0,vg[2],ch);ctx.fillStyle=vg[1];ctx.fillRect(cw-vg[2],0,vg[2],ch);}
  const pf=(k,ox,oy,px,py,dx,dy)=>put(k,cam.x*px-ox*PX+(dx||0),(cam.y+150)*py-oy*PX+(dy||0)); // slow layer: ox,oy = the art pixel that sits at world 0,0 when a match starts
