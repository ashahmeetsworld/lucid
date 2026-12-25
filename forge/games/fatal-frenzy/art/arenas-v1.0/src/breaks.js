  /* BREAKS · a skyscraper still being built, near the top of the city */
  const breaks={name:()=>'Skyscraper',C:[[70,170,255],[110,90,255],[90,235,255],[255,90,205,0.5],[255,205,110,0.28]],
    back(heat,tick){const hb=heatOf(heat),fl=S&&S.tw?S.tw.fl:null,ys=fl?fl.map(f=>f.y):[0,-200,-400],top=Math.min(...ys),low=Math.max(...ys),gone=S?floorGone(S):false,P=pools(tick,hb,this.C,'b');
      if(S&&S.tw)watch('breaks');
      pf('breaks_sky',320,300,.95,.95);
      for(const[x,y,a,s,w]of[[-620,330,-0.12,0.0031,150],[1010,340,-0.3,0.0037,150]])shaft(cam.x*.84+x,(cam.y+150)*.82+y,a+Math.sin(tick*s+x)*0.3,2300,14,w,[150,190,255],0.36);
      pf('breaks_far',318,214,.85,.82);
      pool(P,cam.x*.8-1500,(cam.y+150)*.8-230,3000,820,0.5);
      pf('breaks_mid',360,280,.62,.62);
      const cy=(cam.y+150)*.3+(top+400)*.7;                      // the cranes climb with the building
      put('breaks_crane',cam.x*.4-1240,cy-960);{const i=im('breaks_crane');if(ok(i)){ctx.save();ctx.translate(snap(cam.x*.4+1290),0);ctx.scale(-1,1);ctx.drawImage(i,0,snap(cy-820),i.naturalWidth*PX,i.naturalHeight*PX);ctx.restore();}}
      const vis=y=>y-250<cam.y+cam.w*.4&&y>cam.y-cam.w*.4;
      light(()=>{pool(P,cam.x*.6-1700,(cam.y+150)*.62-90,3400,760,0.8);
      core(0+cam.x*.55,Math.max(low+420,520),1500,this.gcNow||[110,205,255],1);
        lamp(cam.x*.4-1240+90*PX,cy-960+72*PX,150,[255,180,80],0.3);
        for(let y=low;y>=top+1;y-=200)if(vis(y))lamp(((y/200)%3+3)%3===1?152:-160,y-200+46,170,[255,190,100],0.2+0.03*Math.sin(tick*0.07+y));
        if(fl)for(const f of fl)if(f.st!==2&&vis(f.y))air(0,f.y,f.main?820:560,[74,96,215],0.36);
        pool(P,-2000+cam.x*.2,Math.max(low+200,330),4000,520,0.8);});
      // the tower: a storey of steel behind every floor, columns waiting on top, two wrecked storeys hanging below
      if(gone||!fl)for(let k=1;k<=4;k++){const y=low+k*200;if(vis(y))put('breaks_storey3',-632,y-200);}
      else put('breaks_under',-840,150);
      for(let y=low;y>=top+1;y-=200){if(!vis(y))continue;const v=((y/200)%3+3)%3;put('breaks_storey'+v,-632,y-200);}
      put('breaks_crown',-632,top-176);
      {const w=fl?fl.reduce((m,f)=>f.st===1?Math.max(m,1-f.t/300):m,0):0,hx=cam.x*.4-250+Math.sin(tick*0.012)*16,hy=cy-960+68*PX;this.w=(this.w||0)+(w-(this.w||0))*0.05;const y=Math.min(hy+60+this.w*90,top-250); // the next piece of floor hangs from the crane and comes down as one gives way
        ctx.fillStyle='#0d0a26';ctx.fillRect(snap(hx-4),hy,8,Math.max(0,y-hy+4));put('breaks_hook',hx-160,y);}
      this.gcNow=mix([110,205,255],[255,90,90],hb);AR_GC(this.gcNow);},
    rainBack(){},rainFront(){edges();},
    floor(){const f=S&&S.tw?S.tw.fl.find(q=>q.main):null;slab('breaks','main',-800,0,f?f.c:0,f?f.st:0,f?f.t:0,S?S.tick:0);},
    plats(){PLATS.forEach(p=>{if(p.fid!=null){const f=S.tw&&S.tw.fl.find(q=>q.id===p.fid);if(f){const s=seen&&seen.get(f.id),k=s?clamp((S.tick-s.b)/18,0,1):1;slab('breaks',fv(f.id),-520,f.y-(1-k)*(1-k)*160,f.c,f.st,f.t,S.tick,f.id%2);}}else put('breaks_beam',p.x0,p.y-8*PX);});},
    tower(S){const t=S.tick,T=S.tw,low=Math.max(...T.fl.map(f=>f.y)),lo=T.fl.find(f=>f.y===low),gone=floorGone(S),k=clamp(lo.c/100,0,1);
      climb('breaks',low+(gone?60:150),gone?low+800:low+560,k,t,[-512,-300,304,504]);dust(T,t);
      if(gone){if(this.gS!==S){this.gS=S;this.gT=t;}deep(this,abOf(S),t,clamp((t-this.gT)/90,0,1));}fall(t);},
    pit(){}};
