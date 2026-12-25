// node film_moves.js build.html out.jpg [space,low,fwd,up,air,sig, and v1.3's e13,q13,a13,d13] [strikes.json] : real in-game frames of every direction on Space, every air hit and each fighter's signatures, one frame per pose, effects included. The json also holds the old drawing of the same tick, for before_after_moves.py.
const {chromium}=require('playwright');const [file,out,want,js]=process.argv.slice(2);const W=(want||'low,fwd,up,air,sig').split(',');const K=['echo','rush','ass','grap','ward','anch','boun','hex'];
(async()=>{const b=await chromium.launch();const rows=await Promise.all(K.map(async k=>{const p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log(k,'ERROR',e.message));await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});await p.goto('file://'+file);await p.waitForTimeout(900);
 const r=await p.evaluate(([k,W])=>{const B=FF.B,cv=document.querySelector('canvas'),fr=[];let S,f,t,seen;
  const start=(tx,air)=>{FF.start({players:2,bots:0,seed:3,p1:k,p2:'boun',arena:'hall'});S=FF.state;f=S.F[0];t=S.F[1];FF.run(400,[0,0]);f.x=-160;t.x=tx;f.face=1;t.face=-1;FF.run(40,[0,0]);f.x=-160;t.x=tx;if(air){f.y-=170;f.vy=-3;f.ground=false;FF.run(1,[0,0]);}seen={};};
  const shot=(tag,rival)=>{const n=FF.sprFrame(f);if(/^(idle|run|jump|block|hurt|blink)\d?$/.test(n)&&FF.__skip!==0)return;const s=tag+' '+(f.mv||'')+' '+n;seen[s]=(seen[s]||0)+1;if(seen[s]!==2)return;const u=[0,1].map(old=>{const was=FF.tune.poses;if(old)FF.tune.poses=0;const c=FF.dbg.ctx;c.setTransform(1,0,0,1,0,0);c.fillStyle='#39417e';c.fillRect(0,0,cv.width,cv.height);c.save();c.translate(520,560);c.scale(1.7,1.7);c.translate(-f.x,-f.y);if(rival)FF.dbg.drawSprite(t,false);FF.dbg.drawSprite(f,false);c.restore();const q=document.createElement('canvas');q.width=300;q.height=236;q.getContext('2d').drawImage(cv,250,150,630,496,0,0,300,236);FF.tune.poses=was;return q.toDataURL('image/jpeg',.9);});fr.push([s,u[0],u[1]]);};
  const go=(tag,n,ins,rival)=>{for(let i=0;i<n;i++){FF.run(1,[ins(i)|0,0]);shot(tag,rival);}};
  const press=btn=>i=>i<2?btn:0,near=k==='hex'?700:-90,dirs={low:B.DOWN,fwd:B.R,up:B.JUMP};
  /* the first Space string into the heavy, at arm's length from a rival who isn't drawn */
  if(W.includes('space')){start(k==='hex'?110:k==='anch'?60:-95);const n=[];let end=0,h=0;for(let i=0;i<260&&!(end&&i>end+40);i++){const mv=f.st==='atk'?f.mv:'';if(mv&&n[n.length-1]!==mv)n.push(mv);if(f.hold!=null)h++;const m=mv&&FF.MOVES[mv];if((m&&m.cls==='heavy')||h>3)end=end||i;
    const at=i%5===0,b=end?0:k==='anch'?(at?(n.length>1?B.HEAVY:B.LIGHT):0):k==='hex'&&n.length===1&&i<40?(i===0?B.LIGHT:0):at?(n.length<3?B.LIGHT:!mv||f.mf>m.su+1?B.HEAVY:0):0;FF.run(1,[b,0]);shot('space');}
    if(k==='grap'||k==='anch'){start(700);go('space',50,press(B.HEAVY));}}
  for(const d in dirs)if(W.includes(d)){start(700);if(dirs[d]!==B.JUMP)FF.run(1,[dirs[d],0]);go(d,45,press(B.LIGHT|dirs[d]));}
  /* v1.3: E and Q on every direction (the first E is the after-a-low-Space one for the Assassin), E in the air, the dash and what comes out of it */
  if(W.includes('e13')){for(const [d,btn] of [['E down',B.DOWN],['E fwd',B.R],['E up',B.JUMP]]){start(700);if(btn!==B.JUMP)FF.run(1,[btn,0]);go(d,50,press(B.HEAVY|btn));}
   if(k==='ass')for(const [d,btn] of [['low Space, E',B.DOWN],['fwd Space, E',B.R]]){start(-85);let e=0;FF.run(1,[btn,0]);go(d,60,i=>i<2?B.LIGHT|btn:f.mv==='a_stake'||f.mv==='a_pass'?0:i%4===0?B.HEAVY:0);}}
  if(W.includes('q13'))for(const [d,btn] of [['Q',0],['Q down',B.DOWN],['Q fwd',B.R],['Q up',B.JUMP]]){start(700);if(btn&&btn!==B.JUMP)FF.run(1,[btn,0]);go(d,50,press(B.SPECIAL|btn));}
  if(W.includes('a13'))for(const [d,btn] of [['air E',0],['air E up',B.JUMP],['air E down',B.DOWN]]){start(700,1);if(btn&&btn!==B.JUMP)FF.run(1,[btn,0]);go(d,40,press(B.HEAVY|btn));}
  if(W.includes('d13')){start(700);go('dash',14,i=>i<2?B.DASH|B.R:B.R);start(700);FF.run(6,[B.BLOCK,0]);go('roll',16,i=>i<3?B.BLOCK|B.R:0);start(700,1);go('air dodge',14,i=>i<3?B.BLOCK|B.R:0);if(k==='ass'){start(700);go('dash, Space',30,i=>i<2?B.DASH|B.R:i%3===0&&f.mv!=='a_dashx'?B.LIGHT:0);}}
  if(W.includes('air')){for(const [d,btn] of [['air',0],['air fwd',B.R],['air up',B.JUMP],['air down',B.DOWN]]){start(700,1);if(btn&&btn!==B.JUMP)FF.run(1,[btn,0]);go(d,38,k==='ass'&&d==='air'?i=>i%4===0?B.LIGHT:0:press(B.LIGHT|btn));}}
  if(W.includes('sig')){
   if(k==='echo'){start(700);go('Q',30,press(B.SPECIAL));}
   if(k==='rush'||k==='boun'){start(700);go('Q',70,press(B.SPECIAL));}
   if(k==='ass'){start(-95);let e=0;go('cut, E',90,i=>{if(f.mv==='a_c2'||f.mv==='a_c3')e=1;return e?(i%4===0?B.HEAVY:0):i%5===0?B.LIGHT:0;});}
   if(k==='grap'){start(-95);let h=0;go('throw',170,i=>{if(f.hold!=null)h++;return h>14?(i%4===0&&f.hold!=null?B.HEAVY:0):i%5===0&&!h?B.LIGHT:0;},1);start(-95);h=0;let bt=0;go('magnet',220,i=>{if(f.hold!=null)h++;if(h>30&&f.hold!=null)return i%4===0?B.SPECIAL:0;return i%5===0&&(f.hold==null?!h:h<30)?B.LIGHT:0;},1);}
   if(k==='ward'){start(700);FF.run(3,[B.SPECIAL,0]);FF.run(50,[0,0]);go('wall, E',60,press(B.HEAVY));}
   if(k==='anch'){for(const [tag,btn] of [['ride',B.HEAVY],['drag',B.SPECIAL]]){start(60);let hk=0;for(let i=0;i<150;i++){if(f.leash)hk++;if(hk>6&&btn===B.HEAVY){t.st='idle';t.stun=0;t.vx=9;t.vy=0;}FF.run(1,[hk?(hk>9&&hk<40&&i%4===0?btn:0):i%5===0?B.LIGHT:0,0]);if(hk>8)shot(tag,1);}}
    start(0);let hk=0,go1=0;for(let i=0;i<140;i++){if(f.leash)hk++;const run=hk&&f.st!=='atk'&&t.st!=='stun';if(run&&!go1){go1=1;t.x=f.x+70;}FF.run(1,[!hk&&i%5===0?B.LIGHT:0,run?B.R|(i%6<2?B.DASH:0):0]);if(go1)shot('they dash',1);}}   // a dash away on a tight chain pulls him off his feet
   if(k==='hex'){start(700);go('hold Space',150,i=>i<70?B.LIGHT:0);}
  }
  return fr;},[k,W]);await p.close();return [k,r];}));
const C=Math.min(12,Math.max(...rows.map(r=>r[1].length)));let h=0;const html=rows.map(([k,r])=>{h+=236*Math.ceil(r.length/C)+6;return '<div style="display:flex;flex-wrap:wrap;margin-bottom:6px">'+r.map(([s,u])=>'<div style="position:relative;height:236px"><img src="'+u+'"><span style="position:absolute;left:8px;top:6px">'+s+'</span></div>').join('')+'</div>';}).join('');
const q=await b.newPage({viewport:{width:300*C,height:h}});await q.setContent('<body style="margin:0;background:#0b0b12;font:bold 14px sans-serif;color:#fff">'+html+'</body>');await q.waitForTimeout(200);await q.screenshot({path:out,type:'jpeg',quality:86});
if(js)require('fs').writeFileSync(js,JSON.stringify(Object.fromEntries(rows)));console.log(rows.map(([k,r])=>k+': '+r.map(x=>x[0]).join(' | ')).join('\n'));await b.close();})();
