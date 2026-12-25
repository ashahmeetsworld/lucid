  /* SPLITS · a night market on a street strung between two towers. The street crumbles from the middle in steps of 80; stalls go with it, awnings and sign hang from the towers and stay */
  const splits={name:()=>'Night market',C:[[90,120,255],[190,80,255],[90,220,255],[255,90,190,0.65],[255,190,110,0.35]],
    ST:[[-690,3],[-505,1],[-318,0],[-118,2],[118,4],[312,3],[498,0],[688,1]],
    back(heat,tick){const hb=heatOf(heat),c=this.gcNow=mix([130,170,255],[255,90,90],hb),P=pools(tick,hb,this.C,'m');AR_GC(c);
      pf('splits_far',320,236,.86,.86);
      light(()=>{pool(P,cam.x*.8-1500,(cam.y+150)*.8+150,3000,640,0.5);core(cam.x*.8,(cam.y+150)*.8+760,1250,c,0.9);this.strings(tick,true);});
      {const h=1200,y0=(cam.y+150)*.12-600;for(const k of[-1,0,1]){const y=y0+k*h;put('splits_sideL',-790-1200,y);put('splits_sideR',790,y);const f=0.55+0.08*Math.sin(tick*0.04);glow('splits_sideL_g',-790-1200,y,f);glow('splits_sideR_g',790,y,f*0.95);}}
      this.strings(tick);},
    /* bulbs on wires between the towers, swaying; and the cables that carry the awnings and the sign */
    strings(t,soft){const g=S&&S.gapR||0,L=[[-800,-330,800,-300,150,[255,190,110],26],[-800,-560,800,-600,190,[255,110,180],30],[-800,-820,800,-760,170,[90,225,215],30]];
      if(!soft)ctx.fillStyle='#46389a';if(!soft)for(const[x,y]of[[-512,-190],[-268,-190],[268,-190],[512,-190],[-116,-360],[116,-360]])ctx.fillRect(snap(x-2),y-1400,4,1396);
      for(const[x0,y0,x1,y1,sag,c,n]of L){const w=Math.sin(t*0.013+y0)*10;if(!soft)for(let i=0;i<=n*4;i++){const u=i/(n*4),x=x0+(x1-x0)*u,y=y0+(y1-y0)*u+4*sag*u*(1-u)+w*u*(1-u)*2;ctx.fillStyle='#120a26';ctx.fillRect(snap(x),snap(y),15,PX);
          if(i%4===2){const b=0.75+0.25*Math.sin(t*0.05+i*1.7);ctx.fillStyle='rgb('+mix([30,16,40],c,0.75*b)+')';ctx.fillRect(snap(x),snap(y+4),8,8);}}
        if(soft){T.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const u=(i+0.5)/5,x=x0+(x1-x0)*u,y=y0+(y1-y0)*u+4*sag*u*(1-u);const gr=T.createRadialGradient(x,y,0,x,y,190);gr.addColorStop(0,'rgba('+c+',0.1)');gr.addColorStop(1,'rgba('+c+',0)');T.fillStyle=gr;T.fillRect(x-190,y-190,380,380);}}}},
    rainBack(){},rainFront(){edges();},floor(){},tower(){},pit(){},
    /* clip to one side of a torn edge. sd -1 = the street left of x, 1 = right of x */
    side(x,sd,far){const J=META.splits.jag,y0=-32;ctx.beginPath();ctx.moveTo(far,y0);ctx.lineTo(x,y0);let y=0;ctx.lineTo(x,0);for(let j=0;j<J.length;j++){const q=x-sd*J[(sd>0?j:(j*7+3)%J.length)]*PX*(j<2?0:1);ctx.lineTo(q,y);y+=PX;ctx.lineTo(q,y);}ctx.lineTo(far,y);ctx.closePath();},
    tear(x,sd,a,t,n,wide,lip){const J=META.splits.jag,c=this.gcNow||[130,170,255];ctx.save();const m=Math.min(J.length,n==null?J.length:n);
      for(let j=0;j<m;j++){const q=x-sd*J[(sd>0?j:(j*7+3)%J.length)]*PX*(j<2?0:1);if(j>14&&this.air(q+sd*8))if(j*PX>this.arch(q+sd*8))break;
        ctx.globalAlpha=a;ctx.fillStyle=wide&&(j>>2)%3===1?'#ff6bd0':'#5fc8ff';ctx.fillRect(snap(sd>0?q:q-8),j*PX,8,PX);ctx.fillStyle='#f0fbff';ctx.fillRect(snap(sd>0?q:q-4),j*PX,4,PX);}
      ctx.globalCompositeOperation='lighter';if(lip!=null){this.side(lip,sd,sd>0?1000:-1000);ctx.clip();}this.under(x-92,x+92);for(let y=10;y<Math.min(m*PX,250);y+=60){const f=a*(1-y/300)*0.5,g=ctx.createRadialGradient(x,y,0,x,y,90);g.addColorStop(0,'rgba('+c+','+f+')');g.addColorStop(1,'rgba('+c+',0)');ctx.fillStyle=g;ctx.fillRect(x-90,Math.max(4,y-90),180,y+90-Math.max(4,y-90));}ctx.restore();},
    /* keep glow on the stone: down to the curve of the arch, never out in open air */
    under(a,b){ctx.beginPath();ctx.moveTo(a,4);ctx.lineTo(b,4);for(let q=b;q>a;q-=8)ctx.lineTo(q,this.arch(q));ctx.lineTo(a,this.arch(a));ctx.closePath();ctx.clip();},
    air(){return true;},arch(x){const u=((x+800)%400+400)%400/4-50;return 4*(Math.abs(u)>=44?76:78-56*Math.sqrt(Math.max(0,1-(u/44)**2)));}, // where the arch leaves only air
    plats(){PLATS.forEach((p,i)=>{if(p.y>-300){const sw=0;put('splits_awning',p.x0+sw,p.y-32);const t=S?S.tick:0;lamp((p.x0+p.x1)/2,p.y+66,190,[255,130,110],0.2+0.02*Math.sin(t*0.06+i));}
        else{put('splits_sign',p.x0,p.y-32);glow('splits_sign_g',p.x0,p.y-32,0.6+0.1*Math.sin((S?S.tick:0)*0.05));}});},
    split(S){const t=S.tick,P=S.sp,g=S.gapR||0,k=clamp(P.c/100,0,1),warn=P.st===1,nx=Math.min(g+80,560),M=META.splits.street,go=g<560;
      if(this.sS!==S){this.sS=S;this.g=g;bits=[];}
      if(g>this.g){for(const sd of[-1,1])for(let a=this.g;a<g;a+=40){const x=sd>0?a:-a-40;bits.push({k:'splits_chunk',b:[(x+800)/PX,0,10,M.h],x,y:-32,vx:sd*(0.3+(a%80)/60),vy:-1-(a%80)/60,r:0,vr:sd*0.012,d:((g-a)/40-1)*7});}
        for(const[x,n]of this.ST)if(Math.abs(x)-50<g&&Math.abs(x)-50>=this.g)bits.push({k:'splits_stall'+n,b:[0,0,44,36],x:x-88,y:-144,vx:-Math.sign(x)*1.3,vy:-2,r:0,vr:-Math.sign(x)*0.03,d:4});this.g=g;}
      const jit=warn?((t>>1)&1?PX:0)*(0.4+(1-P.t/180))>2?PX:0:0;
      // stalls first, standing on the street
      for(const[x,n]of this.ST){if(Math.abs(x)-50<g)continue;const sh=warn&&Math.abs(x)-60<nx?jit:0;put('splits_stall'+n,x-88,-144+sh*0.5);lamp(x,-84,130,n===1?[80,220,200]:n===3?[150,120,255]:[255,150,90],0.16);}
      const draw=(a,b,dy)=>{const sx=(a+800)/PX,w=(b-a)/PX,i=im('splits_street');if(ok(i)&&w>0){const X=snap(a);ctx.drawImage(i,sx,0,w,M.h,X,snap(-32+dy),snap(b)-X,M.h*PX);}};
      const piece=(a,b,x,sd,dy)=>{ctx.save();if(x!=null){this.side(x,sd,sd>0?1000:-1000);ctx.clip();}draw(a,b,dy);ctx.restore();};
      const over=24; // stone may stick out past the lip, below the walking line
      if(warn){ // last warning: the piece hangs, tilted, its walking edge flashing
        const u=clamp(1-P.t/180,0,1),dy=4+u*10,a=0.02+u*0.05;piece(-800,-nx+over,-nx,-1,0);piece(nx-over,800,nx,1,0);
        for(const sd of[-1,1]){ctx.save();ctx.translate(sd*nx,0);ctx.rotate(-sd*a);ctx.translate(-sd*nx,dy+jit);const lo=sd>0?g:-nx,hi=sd>0?nx:-g;piece(g>0&&sd>0?lo-over:lo,g>0&&sd<0?hi+over:hi,g>0?sd*g:null,sd,0);
          ctx.globalAlpha=0.55+0.45*Math.sin(t*0.4);ctx.fillStyle='#ffd0f0';ctx.fillRect(lo,0,hi-lo,PX);ctx.fillStyle='#ff6bd0';ctx.fillRect(lo,PX,hi-lo,PX);ctx.restore();}}
      else if(g>0){piece(-800,-g+over,-g,-1,0);piece(g-over,800,g,1,0);}else draw(-800,800,0);
      if(go){ // the step that goes next: cracked from 50, open and sagging when it's about to drop
        const n=Math.round(META.splits.jag.length*clamp(k*1.25,0,1)),bl=warn?0.65+0.35*Math.sin(t*0.4):0.35+0.6*k;
        if(k>0.02||warn)for(const sd of[-1,1])this.tear(sd*nx,sd,warn?bl:bl*(k>=0.5?1:0.75),t,warn?999:n,warn,g>0?sd*g:null);
        if(g===0&&k>0.25)this.tear(0,1,(k-0.25)*0.9,t,warn?999:Math.round(n*0.8),warn);
        if(k>=0.5||warn){ctx.save();ctx.globalCompositeOperation='lighter';const c=this.gcNow,a=(warn?0.42*bl:0.12+0.16*k);for(const sd of g>0?[-1,1]:[1]){const x0=g>0?(sd>0?g:-nx):-nx,x1=g>0?(sd>0?nx:-g):nx;const gr=ctx.createLinearGradient(0,4,0,130);gr.addColorStop(0,'rgba('+c+','+a+')');gr.addColorStop(1,'rgba('+c+',0)');ctx.fillStyle=gr;ctx.save();if(g>0){this.side(sd*g,sd,sd>0?1000:-1000);ctx.clip();}this.under(x0-30,x1+30);ctx.fillRect(x0-(g>0&&sd>0?30:0),4,x1-x0+(g>0?30:0),126);ctx.restore();}ctx.restore();}
        if(warn)for(let i=0;i<22;i++){const u=((t*(1.8+(i%4)*0.4)+i*31)%110)/110,sd=i%2?1:-1,x=sd*(g+((i*397)%80));ctx.globalAlpha=1-u;ctx.fillStyle=i%3?'#8a7ae0':'#f0fbff';ctx.fillRect(snap(x),snap(70+u*u*380),i%4?4:8,i%4?4:8);}ctx.globalAlpha=1;}
      if(g>0){for(const sd of[-1,1])this.tear(sd*g,sd,0.85,t,null,false,sd*g);
        // light coming up through the split, wider as it opens. It stays below the walking line
        ctx.save();ctx.globalCompositeOperation='lighter';ctx.beginPath();ctx.rect(-1600,6,3200,1400);ctx.clip();ctx.translate(0,560);ctx.scale((g+120)/560,1);const gr=ctx.createRadialGradient(0,0,0,0,0,560);gr.addColorStop(0,'rgba(170,215,255,0.5)');gr.addColorStop(0.5,'rgba('+this.gcNow+',0.24)');gr.addColorStop(1,'rgba('+this.gcNow+',0)');ctx.fillStyle=gr;ctx.fillRect(-560,-560,1120,1120);ctx.restore();}
      fall(t);}};
