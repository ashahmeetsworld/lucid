// toy 0.2.3: the Rushdown's kit. Run: node rush.js
const {chromium}=require('playwright');
const res=[];const ok=(n,p,i)=>{res.push(p);console.log((p?'PASS ':'FAIL ')+n+'  '+JSON.stringify(i));};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(process.env.FF_URL||'file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(500);await p.evaluate(()=>{FF.rules.legacy=1;FF.rules.walls=0;}); /* 0.2.13: these check move data under the old rules; tests/rules.js checks his 18 Dec rules */
 const run=fn=>p.evaluate(fn=>new Function('FF','B',fn)(FF,FF.B),fn);
 const setup="FF.start({players:2,bots:0,seed:4,p1:'rush',p2:'ass'});FF.run(150);const S=FF.state,a=S.F[0],t=S.F[1];a.x=-200;t.x=-120;a.face=1;t.face=-1;const P=(bits,n)=>FF.run(n,[bits,0]);";
 let r=await run(setup+"const h0=t.hp;P(B.SPECIAL,1);P(0,50);return{dmg:h0-t.hp,hits:a.hits};");
 ok('Q = tornado: many small hits',r.hits>=3,r);
 r=await run(setup+"t.x=600;const y0=a.y;P(B.SPECIAL,1);P(0,8);for(let i=0;i<4;i++){P(B.JUMP,1);P(0,3);}return{climb:y0-a.y};");
 ok('tornado: tap jump to climb',r.climb>40,r);
 r=await run(setup+"t.x=600;let j=0;for(let i=0;i<6;i++){P(B.JUMP,1);P(0,10);}return{jumps:a.jumps};");
 ok('three jumps (0.2.15: everyone has 3; the glide belongs to Rushdown alone)',r.jumps===3,r);
 r=await run(setup+"t.x=600;a.y=-500;a.ground=false;a.jumps=4;a.vy=6;P(B.JUMP,20);const g=a.vy;P(0,10);return{glideVy:g,fallVy:a.vy};");
 ok('glide: hold jump with no jumps left and she floats',r.glideVy<=1.6&&r.fallVy>5,r);
 r=await run(setup+"t.x=600;let n=0;P(B.LIGHT,1);while(a.st==='atk'&&n<60){P(0,1);n++;}"+
   "FF.start({players:2,bots:0,seed:4,p1:'ass',p2:'rush'});FF.run(150);const S2=FF.state,a2=S2.F[0];S2.F[1].x=600;let m=0;FF.run(1,[B.LIGHT,0]);while(a2.st==='atk'&&m<60){FF.run(1,[0,0]);m++;}return{rush:n,ass:m};");
 ok('safe pressure: her jab recovers faster than a standard one',r.rush<r.ass,r);
 r=await run(setup+"t.x=-20;const h0=t.hp;P(B.SPECIAL|B.R,1);P(0,40);return{dmg:h0-t.hp};");
 ok('→ + Q = drill rush hits',r.dmg>0,r);
 r=await run(setup+"t.x=600;P(B.SPECIAL|B.JUMP,1);P(0,30);const gl=a.glide;P(B.JUMP,10);return{glide:gl,gliding:a.gliding};");
 ok('↑ + Q = loop, then she can glide straight out of it',r.glide===1&&r.gliding===1,r);
 r=await run("FF.start({players:1,bots:3,level:'hard',seed:12,p1:'rush'});FF.run(90*60);return Object.assign(FF.replayCheck(),{kinds:FF.state.F.map(f=>f.kind)});");
 ok('soak: Rushdown vs 3 hard bots 90 s, replay identical',r.same,r);
 ok('no page errors',errs.length===0,errs.slice(0,3));
 console.log(res.filter(Boolean).length+'/'+res.length+' passed');await b.close();})();
