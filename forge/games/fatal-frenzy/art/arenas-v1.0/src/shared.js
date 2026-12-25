  const AR_GC=c=>{if(typeof AR!=='undefined'&&AR.setGc)AR.setGc(c);};
  /* light hanging in the air just above a floor, so dark fighters always stand against something a step lighter. Behind them, never over them */
  const AIR={};
  function air(x,y,hw,rgb,a){let c=AIR[rgb];if(!c){c=AIR[rgb]=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d'),g=q.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba('+rgb+',1)');g.addColorStop(0.55,'rgba('+rgb+',0.72)');g.addColorStop(1,'rgba('+rgb+',0)');q.fillStyle=g;q.fillRect(0,0,64,64);}
    ctx.save();ctx.globalCompositeOperation='lighter';ctx.imageSmoothingEnabled=true;ctx.globalAlpha=a;ctx.drawImage(c,0,3,64,45,x-hw*1.15,y-190,hw*2.3,190);ctx.restore();}
  /* cracks climbing from the deep up to the floor that goes next */
  function climb(id,yTop,yBot,k,t,xs){if(k<=0.02)return;const h=(yBot-yTop)*Math.min(1,0.25+k),i=im('vein'),g=im('vein_g');if(!ok(i)||!ok(g))return;
    xs.forEach((x,n)=>{ctx.save();ctx.beginPath();ctx.rect(x-90,Math.max(yTop,yBot-h*(1-0.12*(n%3))),180,h+40);ctx.clip();for(let y=yBot-200,j=n;y>yTop-200;y-=200,j++){const sx=(j%3)*24;
      ctx.globalAlpha=0.3+0.4*k;ctx.drawImage(i,sx,0,24,50,snap(x-48),snap(y),96,200);ctx.globalCompositeOperation='lighter';ctx.imageSmoothingEnabled=true;ctx.globalAlpha=(0.35+0.5*k)*(0.8+0.2*Math.sin(t*0.07-j));ctx.drawImage(g,sx,0,24,50,x-48,y,96,200);ctx.globalCompositeOperation='source-over';ctx.imageSmoothingEnabled=false;}ctx.restore();});}
  /* the light itself, far below: soft pools of colour getting brighter with depth */
  function deep(A,y,t,a){const P=pools(t,0,A.C,'d'),c=A.gcNow||[110,205,255];pool(P,-2600,y-330,5200,900,a);ctx.save();ctx.globalAlpha=a;ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(0,y-160,0,y+520);g.addColorStop(0,'rgba('+c+',0)');g.addColorStop(0.45,'rgba('+c+',0.3)');g.addColorStop(1,'rgba(190,240,255,0.6)');ctx.fillStyle=g;ctx.fillRect(-2600,y-160,5200,1300);ctx.restore();}
  /* the heart of the light: hot in the middle, low down, fading as it climbs */
  function core(x,y,r,c,a){ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(225,250,255,'+0.85*a+')');g.addColorStop(0.14,'rgba('+c+','+0.62*a+')');g.addColorStop(0.42,'rgba('+mix(c,[80,70,255],0.6)+','+0.24*a+')');g.addColorStop(1,'rgba(60,40,200,0)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.restore();}
  /* grit shaking loose from a floor that's giving way */
  function dust(T,t){for(const f of T.fl){if(f.st!==1)continue;const w=f.main?780:500,d=f.main?170:80;for(let i=0;i<34;i++){const u=((t*(1.6+(i%5)*0.35)+i*47)%130)/130,x=-w+((i*397+f.id*131)%1000)/1000*2*w,s=i%4?PX:PX*2;ctx.globalAlpha=1-u;ctx.fillStyle=i%3?'#6a74d8':'#eaffff';ctx.fillRect(snap(x),snap(f.y+d*0.5+u*u*330),s,s);}}ctx.globalAlpha=1;}
