// Real-speed clip recorder v2: whole map in view (fixed game camera), hero path recorded for a smooth pan later.
// node clip2.js <name>   -> clips/<name>/fNNNN.png + meta.json {clock[], hero[[x,y]], scene[], k, vw, vh}
const {chromium}=require('playwright');const fs=require('fs');
const C=require('./clips2.js');
const BOT=()=>{const kind='decent';const D = __scape, K = D.keys, hero = D.hero, dt = 1 / 60;
    if (false) { if (TUNE.enc) Object.assign(D.ENCOUNTERS.spiritWood, TUNE.enc); if (TUNE.kinds) for (const k in TUNE.kinds) Object.assign(D.ENCOUNTERS.spiritWood.kinds[k], TUNE.kinds[k]); if (TUNE.sk) for (const k in TUNE.sk) Object.assign(D.SPIRIT_KINDS[k], TUNE.sk[k]); }
    
    for (const k in K) K[k] = false;
    let t = 0, pressT = 0, holdUntil = 0, slipUntil = 0, react = 0, nextTap = 0, heavyPlan = null, firstDeath = -1, heartsMin = D.HMAX, lost = 0, prevH = D.hearts;
    const slipUsed = {}, plans = [], seen = {}; let exits = 0; let resetUntil = 0, resetPlanned = false, lastH = D.HMAX;
    const setMove = (vx, vy) => { K.left = vx < -.35; K.right = vx > .35; K.up = vy < -.35; K.down = vy > .35; };
    function bot() {
      t += dt; K.punch = false;
      const sp = D.spirits().filter(s => s.state !== 'calm');
      if (D.hearts < prevH) lost += prevH - D.hearts; prevH = D.hearts;
      if (D.scene === 'circle' && !D.pending) { exits++; D.setScene('dungeon', 220, 220, 1); t += 2; }   // backed up the stair by mistake: walk back down (2s)
      if (hero.down > 0 || D.scene !== 'dungeon') { setMove(0, 0); K.slip = false; return; }
      if (!sp.length) { setMove(0, 0); return; }
      const dist = s => Math.hypot(s.x - hero.x, s.y - hero.y);
      if (kind === 'masher') {
        const s = sp.sort((a, b) => dist(a) - dist(b))[0], d = dist(s);
        if (d > 18) setMove((s.x - hero.x) / d, (s.y - hero.y) / d); else setMove(0, 0);
        if (t >= nextTap) { K.punch = true; nextTap = t + .1; }
        return;
      }
      // ---- decent player ----
      for (const s of sp) seen[s.i] = (s.openK > .55 || s.state === 'dazed' || D.slip.on) ? (seen[s.i] || 0) + dt : 0;
      const open = s => seen[s.i] > .3;                     // a person notices the glow soften a beat late
      // 1) danger, read like a person: a wind-up is SEEN after a reaction delay, and the dodge is timed by feel
      //    (error -0.2..+0.12s around the launch, ~20% fumbled); a shot is noticed late-ish when it gets close
      for (const s of sp) if (s.state === 'windup' && D.atkTok === s && !s.botPlan) {
        const seenAt = t + .2 + Math.random() * .15, launch = t + s.t, at = Math.max(seenAt, launch - .05 + (Math.random() * .32 - .2));
        s.botPlan = {at, miss: Math.random() < .2, s}; plans.push(s.botPlan); }
      for (const s of sp) if (s.state !== 'windup') s.botPlan = null;
      for (const o of D.shots) { const d = Math.hypot(o.x - hero.x, o.y - hero.y), cl = (o.vx * (hero.x - o.x) + o.vy * (hero.y - o.y)) > 0;
        if (cl && d < 30 && !o.botSeen) { o.botSeen = true; plans.push({at: t + .16 + Math.random() * .18, miss: Math.random() < .25, shot: o}); } }
      for (let i = plans.length - 1; i >= 0; i--) { const pl = plans[i]; if (t < pl.at) continue; plans.splice(i, 1);
        if (pl.miss || hero.dodge) continue;
        const o = pl.shot, src = pl.s, vx = o ? o.vx : src.x - hero.x, vy = o ? o.vy : src.y - hero.y, m = Math.hypot(vx, vy) || 1, side = Math.random() < .5 ? 1 : -1;
        setMove(-vy / m * side + (o ? 0 : vx / m * .6), vx / m * side + (o ? 0 : vy / m * .6)); D.startDodge(); }
      if (hero.dodge) { // dash-strike out of the dodge if something is dazed / open and near
        const s = sp.filter(s => s.state === 'dazed' || open(s)).sort((a, b) => dist(a) - dist(b))[0];
        if (s && dist(s) < 44 && hero.dodge.t > .12 && Math.random() < .5) K.punch = true; return; }
      // 2) heavy in progress
      if (heavyPlan) { K.punch = t < heavyPlan; if (t >= heavyPlan) heavyPlan = null; setMove(0, 0); return; }
      // 3) pick a target: dazed > open > nearest
      sp.sort((a, b) => (b.state === 'dazed') - (a.state === 'dazed') || open(b) - open(a) || dist(a) - dist(b));
      const s = sp[0], d = dist(s), ux = (s.x - hero.x) / d, uy = (s.y - hero.y) / d;
      // slip once per spirit: when the target is guarded and close and the meter is full
      if (!slipUsed[s.i] && !open(s) && d < 40 && D.slip.meter > .8 && s.state !== 'windup') { slipUsed[s.i] = true; slipUntil = t + 1.6; }
      K.slip = t < slipUntil;
      // a cautious player: after a finisher (or a hit taken) step back out and reset for a moment
      if (hero.move === 'kick' && hero.punch > .9 && !resetPlanned) { resetUntil = t + 1 + Math.random() * .8; resetPlanned = true; }
      if (hero.move !== 'kick') resetPlanned = false;
      if (D.hearts < lastH) resetUntil = t + .8 + Math.random() * .6; lastH = D.hearts;
      if (t < resetUntil && s.state !== 'dazed') { const want = 46; if (d < want) setMove(-ux, -uy); else setMove(-uy * .6, ux * .6); return; }
      if (open(s)) {
        if (d > 20) { setMove(ux, uy); K.run = d > 50; }
        else { setMove(0, 0); if (t >= nextTap) { K.punch = true; nextTap = t + .2 + Math.random() * .14; } }
      } else {
        // guarded: hold mid range; sometimes go in for a heavy break
        if (d < 26 && Math.random() < .012 && !hero.punch && hero.charge == null) { heavyPlan = t + .6; return; }
        if (d < 24 && Math.random() < .006 && t >= nextTap) { K.punch = true; nextTap = t + .25; return; }      // misreads the glow now and then: it rages
        const want = 40; if (d < want - 6) setMove(-ux, -uy); else if (d > want + 10) setMove(ux, uy); else setMove(-uy * .7, ux * .7);
      }
    }

 window.__preStep=bot; if(!window.__wrapped){window.__wrapped=1;const o=window.requestAnimationFrame;window.requestAnimationFrame=cb=>o(ts=>{try{window.__preStep&&window.__preStep()}catch(e){console.log('BOTERR '+e.message)}cb(ts)});}};
const BOT2=()=>{const kind='decent';const D = __scape, K = D.keys, hero = D.hero, dt = 1 / 60;
    if (false) { if (TUNE.enc) Object.assign(D.ENCOUNTERS.spiritWood, TUNE.enc); if (TUNE.kinds) for (const k in TUNE.kinds) Object.assign(D.ENCOUNTERS.spiritWood.kinds[k], TUNE.kinds[k]); if (TUNE.sk) for (const k in TUNE.sk) Object.assign(D.SPIRIT_KINDS[k], TUNE.sk[k]); }
    
    for (const k in K) K[k] = false;
    let t = 0, pressT = 0, holdUntil = 0, slipUntil = 0, react = 0, nextTap = 0, heavyPlan = null, firstDeath = -1, heartsMin = D.HMAX, lost = 0, prevH = D.hearts;
    const slipUsed = {}, plans = [], seen = {}; let exits = 0; let resetUntil = 0, resetPlanned = false, lastH = D.HMAX;
    const setMove = (vx, vy) => { K.left = vx < -.35; K.right = vx > .35; K.up = vy < -.35; K.down = vy > .35; };
    function bot() {
      t += dt; K.punch = false;
      const sp = D.spirits().filter(s => s.state !== 'calm');
      if (D.hearts < prevH) lost += prevH - D.hearts; prevH = D.hearts;
      if (D.scene === 'circle' && !D.pending) { exits++; D.setScene('dungeon', 220, 220, 1); t += 2; }   // backed up the stair by mistake: walk back down (2s)
      if (hero.down > 0 || D.scene !== 'dungeon') { setMove(0, 0); K.slip = false; return; }
      if (!sp.length) { setMove(0, 0); return; }
      const dist = s => Math.hypot(s.x - hero.x, s.y - hero.y);
      if (kind === 'masher') {
        const s = sp.sort((a, b) => dist(a) - dist(b))[0], d = dist(s);
        if (d > 18) setMove((s.x - hero.x) / d, (s.y - hero.y) / d); else setMove(0, 0);
        if (t >= nextTap) { K.punch = true; nextTap = t + .1; }
        return;
      }
      // ---- decent player ----
      for (const s of sp) seen[s.i] = (s.openK > .55 || s.state === 'dazed' || D.slip.on) ? (seen[s.i] || 0) + dt : 0;
      const open = s => seen[s.i] > .3;                     // a person notices the glow soften a beat late
      // 1) danger, read like a person: a wind-up is SEEN after a reaction delay, and the dodge is timed by feel
      //    (error -0.2..+0.12s around the launch, ~20% fumbled); a shot is noticed late-ish when it gets close
      for (const s of sp) if (s.state === 'windup' && D.atkTok === s && !s.botPlan) {
        const seenAt = t + .2 + Math.random() * .15, launch = t + s.t, at = Math.max(seenAt, launch - .05 + (Math.random() * .32 - .2));
        s.botPlan = {at, miss: Math.random() < .2, s}; plans.push(s.botPlan); }
      for (const s of sp) if (s.state !== 'windup') s.botPlan = null;
      for (const o of D.shots) { const d = Math.hypot(o.x - hero.x, o.y - hero.y), cl = (o.vx * (hero.x - o.x) + o.vy * (hero.y - o.y)) > 0;
        if (cl && d < 30 && !o.botSeen) { o.botSeen = true; plans.push({at: t + .16 + Math.random() * .18, miss: Math.random() < .25, shot: o}); } }
      for (let i = plans.length - 1; i >= 0; i--) { const pl = plans[i]; if (t < pl.at) continue; plans.splice(i, 1);
        if (pl.miss || hero.dodge) continue;
        const o = pl.shot, src = pl.s, vx = o ? o.vx : src.x - hero.x, vy = o ? o.vy : src.y - hero.y, m = Math.hypot(vx, vy) || 1, side = Math.random() < .5 ? 1 : -1;
        setMove(-vy / m * side + (o ? 0 : vx / m * .6), vx / m * side + (o ? 0 : vy / m * .6)); D.startDodge(); }
      if (hero.dodge) { // dash-strike out of the dodge if something is dazed / open and near
        const s = sp.filter(s => s.state === 'dazed' || open(s)).sort((a, b) => dist(a) - dist(b))[0];
        if (s && dist(s) < 44 && hero.dodge.t > .12 && Math.random() < .5) K.punch = true; return; }
      // 2) heavy in progress
      if (heavyPlan) { K.punch = t < heavyPlan; if (t >= heavyPlan) heavyPlan = null; setMove(0, 0); return; }
      // 3) pick a target: dazed > open > nearest
      sp.sort((a, b) => (b.state === 'dazed') - (a.state === 'dazed') || open(b) - open(a) || dist(a) - dist(b));
      const s = sp[0], d = dist(s), ux = (s.x - hero.x) / d, uy = (s.y - hero.y) / d;
      // slip once per spirit: when the target is guarded and close and the meter is full
      if (!slipUsed[s.i] && !open(s) && d < 40 && D.slip.meter > .8 && s.state !== 'windup') { slipUsed[s.i] = true; slipUntil = t + 1.6; }
      K.slip = t < slipUntil;
      // a cautious player: after a finisher (or a hit taken) step back out and reset for a moment
      if (hero.move === 'kick' && hero.punch > .9 && !resetPlanned) { resetUntil = t + 1 + Math.random() * .8; resetPlanned = true; }
      if (hero.move !== 'kick') resetPlanned = false;
      if (D.hearts < lastH) resetUntil = t + .8 + Math.random() * .6; lastH = D.hearts;
      if (t < resetUntil && s.state !== 'dazed') { const want = 46; if (d < want) setMove(-ux, -uy); else setMove(-uy * .6, ux * .6); return; }
      if (open(s)) {
        if (d > 20) { setMove(ux, uy); K.run = d > 50; }
        else { setMove(0, 0); if (t >= nextTap) { K.punch = true; nextTap = t + .2 + Math.random() * .14; } }
      } else {
        // guarded: hold mid range; sometimes go in for a heavy break
        if (d < 26 && Math.random() < .09 && !hero.punch && hero.charge == null) { heavyPlan = t + .6; return; }
        if (d < 24 && Math.random() < .006 && t >= nextTap) { K.punch = true; nextTap = t + .25; return; }      // misreads the glow now and then: it rages
        const want = 40; if (d < want - 6) setMove(-ux, -uy); else if (d > want + 10) setMove(ux, uy); else setMove(-uy * .7, ux * .7);
      }
    }

 window.__preStep=bot; if(!window.__wrapped){window.__wrapped=1;const o=window.requestAnimationFrame;window.requestAnimationFrame=cb=>o(ts=>{try{window.__preStep&&window.__preStep()}catch(e){console.log('BOTERR '+e.message)}cb(ts)});}};

(async()=>{
const name=process.argv[2];const c=C[name];
const dir=`clips/${name}`;fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
const b=await chromium.launch();const p=await b.newPage({viewport:{width:c.vw||960,height:c.vh||600}});
await p.addInitScript(k=>{window.__K=k;const o=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>o(ts=>{try{window.__preStep&&window.__preStep()}catch(e){console.log('BOTERR',e.message)}cb(ts)});},c.k||2);
p.on('console',m=>{if(m.text().startsWith('BOTERR'))console.log(m.text())});
await p.clock.install({time:0});
await p.goto('file://'+__dirname+'/game.html');
await p.clock.runFor(400);
await p.evaluate(()=>document.body.classList.add('noclock'));
await p.keyboard.press('KeyZ');
const M={clock:[],hero:[],scene:[],cam:[]};let f=0,rec=false,each=null;const held=new Set();
const set=async ks=>{for(const k of [...held]) if(!ks.includes(k)){await p.keyboard.up(k);held.delete(k);} for(const k of ks) if(!held.has(k)){await p.keyboard.down(k);held.add(k);}};
const tick=async()=>{ if(each&&rec) await each(f); await p.clock.runFor(32);
  if(rec){const s=await p.evaluate(()=>[document.querySelector('#clock').textContent+'|'+document.querySelector('#phase').textContent,__scape.hero.x,__scape.hero.y,__scape.scene,__scape.cam.x,__scape.cam.y,__scape.chickens.map(c=>c.state||c.st||'').join(','),(()=>{const D=__scape,h=D.hero;if(D.scene!=='dungeon')return null;return {mv:h.move||'',pu:+(h.punch||0).toFixed(2),ch:h.charge==null?null:+h.charge.toFixed(2),dg:h.dodge?1:0,sl:D.slip.on?1:0,hp:D.hearts,orb:D.orbCount,sp:D.spirits().map(s=>[s.kind,s.state,+(s.openK||0).toFixed(2),s.steps,Math.round(s.x),Math.round(s.y)])}})()]);
   M.clock.push(s[0]);M.hero.push([s[1],s[2]]);M.scene.push(s[3]);M.cam.push([s[4],s[5]]);(M.ch=M.ch||[]).push(s[6]);(M.fx=M.fx||[]).push(s[7]);
   await p.screenshot(c.fmt==='jpg'?{path:`${dir}/f${String(f++).padStart(4,'0')}.jpg`,type:'jpeg',quality:94}:{path:`${dir}/f${String(f++).padStart(4,'0')}.png`});}};
const hero=()=>p.evaluate(()=>[__scape.hero.x,__scape.hero.y]);
const api={p,
 rec:v=>{rec=v},
 each:fn=>{each=fn},
 wait:async sec=>{await set([]);for(let i=0;i<Math.round(sec*30);i++) await tick();},
 hold:async(ks,sec)=>{await set(ks);for(let i=0;i<Math.round(sec*30);i++) await tick();await set([]);},
 tap:async(k,sec=.2)=>{if(!rec&&!each){await p.keyboard.press(k);return;}await p.keyboard.down(k);await tick();await tick();await p.keyboard.up(k);for(let i=2;i<Math.round(sec*30);i++) await tick();},
 // walk like a player toward a point (8-way), stop within r
 goTo:async(tx,ty,r=3,max=6)=>{let still=0,pv=null,lastBin=null;for(let i=0;i<max*30;i++){let [x,y]=typeof tx==='function'?await tx():[tx,ty];const [hx,hy]=await hero();const dx=x-hx,dy=y-hy;if(Math.hypot(dx,dy)<r)break;if(pv&&Math.hypot(hx-pv[0],hy-pv[1])<.05){if(++still>8){console.log('STUCK',hx,hy);break;}}else still=0;pv=[hx,hy];
   const want=Math.atan2(dy,dx);let bin=Math.round(want/(Math.PI/4));
   if(lastBin!==null){const diff=Math.abs(((want-lastBin*Math.PI/4)+3*Math.PI)%(2*Math.PI)-Math.PI);if(diff<Math.PI/4*0.9)bin=lastBin;}
   lastBin=bin;const b=((bin%8)+8)%8;const KS={0:['KeyD'],1:['KeyD','KeyS'],2:['KeyS'],3:['KeyS','KeyA'],4:['KeyA'],5:['KeyA','KeyW'],6:['KeyW'],7:['KeyW','KeyD']};
   await set(KS[b]);await tick();}await set([]);},

 nav:async(tx,ty,r=4,max=10,cl=5)=>{const pts=await p.evaluate(([tx,ty,cl])=>{const F=__scape.free,h=__scape.hero,S=3,c3=Math.min(3,cl);
   const key=(x,y)=>x+','+y;const sx=Math.round(h.x/S),sy=Math.round(h.y/S),gx=Math.round(tx/S),gy=Math.round(ty/S);
   const q=[[sx,sy]],prev={};prev[key(sx,sy)]=null;let found=null,best=[sx,sy],bd=1e9;
   while(q.length){const [x,y]=q.shift();const dd=Math.hypot(x-gx,y-gy);if(dd<bd){bd=dd;best=[x,y];}if(Math.abs(x-gx)<=1&&Math.abs(y-gy)<=1){found=[x,y];break;}
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const nx=x+dx,ny=y+dy,k=key(nx,ny);if(k in prev)continue;
     if(nx<2||ny<2||nx>200||ny>200)continue;if(!F(nx*S,ny*S)||!F(nx*S+cl,ny*S)||!F(nx*S-cl,ny*S)||!F(nx*S,ny*S+c3)||!F(nx*S,ny*S-c3)||!F(nx*S+cl-1,ny*S+c3)||!F(nx*S-cl+1,ny*S+c3)||!F(nx*S+cl-1,ny*S-c3)||!F(nx*S-cl+1,ny*S-c3))continue;prev[k]=[x,y];q.push([nx,ny]);}}
   if(!found)found=best;const path=[];let cur=found;while(cur){path.unshift([cur[0]*S,cur[1]*S]);cur=prev[key(cur[0],cur[1])];}
   const los=(a,b)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2);for(let i=0;i<=n;i++){const x=a[0]+(b[0]-a[0])*i/n,y=a[1]+(b[1]-a[1])*i/n;if(!F(x,y)||!F(x+cl,y)||!F(x-cl,y)||!F(x,y+c3)||!F(x,y-c3))return false;}return true;};
   const out=[path[0]];let i=0;while(i<path.length-1){let j=path.length-1;while(j>i+1&&!los(path[i],path[j]))j--;out.push(path[j]);i=j;}
   if(Math.hypot(found[0]-gx,found[1]-gy)<=1.5)out.push([tx,ty]);return out.slice(1);},[tx,ty,cl]);
  if(!pts){console.log('NOPATH');return;} for(const [x,y] of pts) await api.goTo(x,y,r,max);},
 bot:()=>p.evaluate(BOT),bot2:()=>p.evaluate(BOT2),
 ev:(fn,a)=>p.evaluate(fn,a),
 skip:async sec=>{await p.clock.runFor(sec*1000)}};
await c.go(api);
M.k=c.mk||c.k||2;M.ext=c.fmt||'png';M.vw=c.vw||960;M.vh=c.vh||600;
fs.writeFileSync(dir+'/meta.json',JSON.stringify(M));const ok=c.ok?c.ok(M):true;console.log(name,f,'frames',ok?'OK':'BAD');await b.close();process.exit(ok?0:3);})();
