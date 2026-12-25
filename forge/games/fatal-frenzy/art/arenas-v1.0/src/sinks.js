  /* SINKS · a grand old hotel halfway down, sliding into the light. S.sink = how far (world units); the city outside stays still, so it climbs past the windows */
  const sinks={name:()=>'Hotel',C:[[70,190,255],[120,90,255],[110,240,255],[255,100,200,0.5],[255,200,120,0.3]],
    back(heat,tick){const hb=heatOf(heat),sk=(S&&S.sink)||0,fl=S&&S.tw?S.tw.fl:null,pit=700-sk,P=pools(tick,hb,this.C,'s'),c=this.gcNow=mix([110,205,255],[255,90,90],hb),live=fl?fl.filter(f=>f.st!==2):[],low=live.length?Math.max(...live.map(f=>f.y)):0;AR_GC(c);
      if(S&&S.tw)watch('sinks');
      // slow layer that also slides up as the building goes down
      const Y=p=>(cam.y+150+sk)*p-sk,vis=(y,h)=>y+h>cam.y-cam.w*.4&&y<cam.y+cam.w*.4;
      put('sinks_far',cam.x*.86-1280,Y(.86)-1560);put('sinks_mid',cam.x*.68-1120,Y(.68)-1240);
      {const y0=Y(.45),h=150*PX;for(let k=Math.floor((cam.y-cam.w*.4-y0)/h);k<=Math.ceil((cam.y+cam.w*.4-y0)/h);k++){put('sinks_wallL',cam.x*.45-900-1080,y0+k*h);put('sinks_wallR',cam.x*.45+920,y0+k*h+88);}}
      light(()=>{core(cam.x*.8,Y(.84)+800,1300,c,0.95);T.save();T.globalCompositeOperation='lighter';const g=T.createLinearGradient(0,pit-900,0,pit);g.addColorStop(0,'rgba('+c+',0)');g.addColorStop(1,'rgba('+c+',0.4)');T.fillStyle=g;T.fillRect(-2600,pit-900,5200,1500);T.restore();});
      // the building: rooms behind every floor, the letters on the roof, the front of the lower storeys still on
      if(vis(150,600))put('sinks_facade',-660,152);
      for(let n=0;n<5;n++){const y=-n*200;if(!vis(y-200,200)||y-200>pit+200)continue;put('sinks_room'+n,-580,y-200);
}
      if(vis(-1384,400)){put('sinks_roof',-600,-1000-84*PX-12);glow('sinks_roof_g',-600,-1000-84*PX-12,0.75+0.12*Math.sin(tick*0.05)+(Math.sin(tick*0.31)>0.985?-0.5:0));}
      if(vis(-880,520)){put('sinks_blade',-712,-880);glow('sinks_blade_g',-712-48,-880-48,0.7+0.1*Math.sin(tick*0.043));}
      // chandeliers lean further as the building goes
      const lean=clamp(sk/1300,0,1)*0.3;const Q=[];for(const[x,n,s]of[[-300,1,1],[270,1,0.8],[0,2,1.1],[-250,3,.8],[330,4,.8],[-30,4,1]]){const y=-n*200+68;if(fl&&!live.some(f=>Math.abs(f.y+n*200)<9))continue;if(!vis(y,160))continue;const i=im('sinks_chand');if(!ok(i))break;ctx.save();ctx.translate(x,y-4);ctx.rotate(lean+Math.sin(tick*0.021+x)*0.05);ctx.fillStyle='#6e4c2c';ctx.fillRect(-2,-22,4,30);ctx.drawImage(i,-20*PX*s*.42,0,40*PX*s*.42,40*PX*s*.42);ctx.restore();Q.push([x-lean*70,y+30*s]);}
      // light from below on the rooms closest to it
      light(()=>{for(let n=0;n<5;n++){const y=-n*200;if(!vis(y-200,200)||y-200>pit+200)continue;
        META.sinks.lamps[n].forEach(([lx,ly],i)=>{const f=(n*7+i*3)%11===4?(Math.sin(tick*0.9)+Math.sin(tick*0.37)>0.9?0.15:1):1,cut=y-120>pit?0:1;lamp(-580+lx*PX,y-200+ly*PX,170,[255,150,90],0.24*f*cut);});}
        for(const[x,y]of Q)lamp(x,y,110,[255,180,100],0.16);
        if(fl)for(const f of live)if(vis(f.y-200,200))air(0,f.y,f.main?640:540,[92,104,205],0.42);
        T.save();T.globalCompositeOperation='lighter';const t=pit-460,g=T.createLinearGradient(0,t,0,pit+200);g.addColorStop(0,'rgba(60,70,255,0)');g.addColorStop(0.7,'rgba('+c+',0.13)');g.addColorStop(1,'rgba('+c+',0)');T.fillStyle=g;const t0=Math.max(t,-1000);if(pit+200>t0)T.fillRect(-580,t0,1160,pit+200-t0);T.restore();},[-740,-1100,740,3000]);},
    rainBack(){},rainFront(){this.fog();edges();},
    floor(){const f=S&&S.tw?S.tw.fl.find(q=>q.main):null;if(f&&f.st===2)return;slab('sinks','main',-800,0,f?f.c:0,f?f.st:0,f?f.t:0,S?S.tick:0);},
    plats(){PLATS.forEach(p=>{const f=p.fid!=null&&S.tw&&S.tw.fl.find(q=>q.id===p.fid);if(f&&f.st!==2)slab('sinks',fv(f.id),-520,f.y,f.c,f.st,f.t,S.tick,f.id%2);});},
    tower(S){const t=S.tick,T=S.tw,pit=700-(S.sink||0);const L=T?T.fl.filter(f=>f.st!==2):[];if(L.length){const lo=L.reduce((a,b)=>a.y>b.y?a:b),low=lo.y;climb('sinks',low+(lo.main?130:60),Math.max(low+260,pit+60),clamp(Math.max(lo.c/100,1-(pit-low)/500),0,1),t,[-540,-250,260,520]);dust(T,t);}
      this.light(pit,t);fall(t);},
    pit(){},
    /* the light swallows the building: a soft bank of glow, never a waterline */
    light(y,t){const c=this.gcNow||[110,205,255],P=pools(t,0,this.C,'s');if(y>cam.y+cam.w*.45)return;ctx.save();const b=ctx.createLinearGradient(0,y-110,0,y+520);b.addColorStop(0,'rgba(30,60,190,0)');b.addColorStop(0.3,'rgba(40,96,225,0.55)');b.addColorStop(0.7,'rgba(70,170,250,0.92)');b.addColorStop(1,'rgba(150,232,255,1)');ctx.fillStyle=b;ctx.fillRect(-2600,y-110,5200,2300);ctx.restore();
      light(()=>{pool(P,-2600,y-330,5200,800,0.55);pool(P,-3400+((t*0.6)%800),y-190,5200,520,0.55);},[-9999,y-330,9999,9999]);},
    fog(){}};
