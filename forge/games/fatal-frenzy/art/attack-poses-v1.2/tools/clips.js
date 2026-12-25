// node clips.js build.html outdir [fighter,fighter] [stills] : one short clip per fighter from the real game, camera and effects included: first Space string into the heavy, at full speed, then again at half speed.
// The Grappler's string ends in a hold, so his is butt, butt, throw. The Anchor's heavy comes off the hook, so his is hook, yank, swing. With "stills" it saves a contact sheet instead of a film.
const {chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs');const [file,dir,only,stills]=process.argv.slice(2);const K=(only||'echo,rush,ass,grap,ward,anch,boun,hex').split(',');fs.mkdirSync(dir,{recursive:true});
const NAME={echo:'ECHO',rush:'RUSHDOWN',ass:'ASSASSIN',grap:'GRAPPLER',ward:'WARDEN',anch:'ANCHOR',boun:'BOUNCER',hex:'HEXER'};
(async()=>{const b=await chromium.launch();const one=async k=>{const p=await b.newPage({viewport:{width:2560,height:1440}});p.on('pageerror',e=>console.log(k,'ERROR',e.message));await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});await p.goto('file://'+file);await p.waitForTimeout(1200);
 const r=await p.evaluate(([k,label])=>{const B=FF.B,riv=k==='boun'?'ward':'boun';FF.start({players:2,bots:0,seed:3,p1:k,p2:riv,arena:'hall'});const S=FF.state,f=S.F[0],t=S.F[1],cv=document.querySelector('canvas');FF.run(400,[0,0]);
  const last={c1n:0},fr=[],log=[];let now=performance.now()+1e5;__raf(now);
  const KEY={L:'ArrowLeft'};
  const pose=()=>{f.x=-120;t.x=k==='hex'?110:k==='anch'?40:-55;f.vx=t.vx=0;f.face=1;t.face=-1;};
  const out=document.createElement('canvas');out.width=1280;out.height=720;const o=out.getContext('2d');
  let cx=null,cy=0;/* half the game's width, following the fighter, so the drawings are big enough to judge */
  const grab=(tag)=>{const q=cv.width/1280,a=FF.w2s(f.x+(k==='hex'?115:60),f.y-70),z=FF.w2s(0,0),W=cv.width/2,H=cv.height/2,X=a.x!=null?a.x:a[0],Y=a.y!=null?a.y:a[1];cx=cx==null?X:cx+(X-cx)*.12;cy=cx===X?Y:cy+(Y-cy)*.12;o.imageSmoothingEnabled=true;o.drawImage(cv,Math.max(0,Math.min(cv.width-W,cx-W/2)),Math.max(0,Math.min(cv.height-H,cy-H*.6)),W,H,0,0,1280,720);o.font='800 26px sans-serif';o.fillStyle='#fff';o.shadowColor='#000';o.shadowBlur=6;o.fillText(label,40,690);o.font='600 20px sans-serif';o.fillStyle='#b9bdd8';o.fillText(tag,40+o.measureText(label).width*1.45,690);o.shadowBlur=0;return out.toDataURL('image/jpeg',.9);};
  window.__clip={start(){FF.run(150,[0,0]);t.hp=f.hp=100;t.st='idle';for(let j=0;j<90;j++){pose();FF.run(1,[0,0]);now+=.01;__raf(now);}pose();cx=null;this.i=0;this.h=0;this.n=[];this.done=0;},
   step(tag){const i=this.i++;let b0=0;const mv=f.st==='atk'?f.mv:'';if(mv&&this.n[this.n.length-1]!==mv)this.n.push(mv);if(f.hold!=null)this.h++;
    const heavy=mv&&FF.MOVES[mv].cls==='heavy';if(heavy||(this.h&&f.hold==null))this.done=this.done||i;
    if(i>24&&!this.done){const n=this.n.length,at=i%5===0;if(k==='grap')b0=at?(this.h>46?B.HEAVY:B.LIGHT):0;else if(k==='anch')b0=at?(n>1?B.HEAVY:B.LIGHT):0;else{const m=mv&&FF.MOVES[mv];b0=at?(n<3?B.LIGHT:m&&f.mf>m.su+1||!mv?B.HEAVY:0):0;}if(k==='hex'&&n===1&&i<60)b0=i===30?B.LIGHT:0;}
    FF.run(1,[b0,0]);now+=.01;__raf(now);return [grab(tag),!!this.done&&i>this.done+62||i>330,FF.sprFrame(f)];}};
  return 1;},[k,NAME[k]]);
 const film=async(tag)=>{await p.evaluate(()=>__clip.start());const A=[];for(;;){const B=await p.evaluate(([tag])=>{const o=[];for(let i=0;i<20;i++){const s=__clip.step(tag);o.push([s[0],s[2]]);if(s[1]){o.end=1;return {o,end:1};}}return {o};},[tag]);A.push(...B.o);if(B.end)break;}return A;};
 const A=await film('Space, Space, Space, E');const seq=await p.evaluate(()=>__clip.n.join(' > '));
 if(stills){const C=await b.newPage({viewport:{width:1600,height:900}});let l='',S=[];A.forEach(([u,s],i)=>{if(s!==l){l=s;S.push(A[Math.min(i+1,A.length-1)][0]);}});await C.setContent('<body style="margin:0;display:flex;flex-wrap:wrap;background:#000">'+S.slice(0,25).map(u=>'<img width=320 src="'+u+'">').join(''));await C.waitForTimeout(200);await C.screenshot({path:dir+'/'+k+'-stills.jpg',type:'jpeg',quality:85});await C.close();}
 else{const H=await film('half speed');const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','60','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','slow','-crf',k==='grap'?'23':'20','-pix_fmt','yuv420p','-movflags','+faststart',dir+'/'+k+'.mp4']);ff.stderr.on('data',d=>console.log(k,String(d)));const put=u=>new Promise(r=>ff.stdin.write(Buffer.from(u.split(',')[1],'base64'),r));for(const [u] of A)await put(u);for(const [u] of H){await put(u);await put(u);}ff.stdin.end();await new Promise(r=>ff.on('close',r));}
 console.log(k,A.length,'frames',seq);await p.close();};
 for(let i=0;i<K.length;i+=4)await Promise.all(K.slice(i,i+4).map(one));await b.close();})();
