// toy 0.2.4: combo routes (Space strings change with direction and timing), heavies that look and land heavy, two distinct fighters, roster. Run: node routes.js
const {chromium}=require('playwright');
const res=[];const ok=(n,p,i)=>{res.push(p);console.log((p?'PASS ':'FAIL ')+n+'  '+JSON.stringify(i));};
const A1=process.env.OLDSETS?'a_c1':'a_c1n'; // v0.2.61 new sets open with her dash cut
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(process.env.FF_URL||'file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(500);
 const run=fn=>p.evaluate(fn=>new Function('FF','B',fn)(FF,FF.B),fn);
 const setup=k=>"FF.start({players:2,bots:0,seed:4,p1:'"+k+"',p2:'ass'});FF.run(150);const S=FF.state,a=S.F[0],t=S.F[1];a.x=-200;t.x=-130;a.face=1;t.face=-1;const P=(bits,n)=>FF.run(n,[bits,0]);"+
   "const mv=[];const W=n=>{for(let i=0;i<n;i++){P(0,1);if(a.mv&&mv[mv.length-1]!==a.mv)mv.push(a.mv);}};const T=(bits,n)=>{P(bits,1);if(a.mv&&mv[mv.length-1]!==a.mv)mv.push(a.mv);W(n);};";
 let r=await run(setup('ass')+"for(let i=0;i<4;i++)T(B.LIGHT,9);W(30);return{mv,hp:t.hp};");
 ok('Assassin: Space x4 = four different hits (cut, backhand, whirl, rising needle)',JSON.stringify(r.mv)==='["'+A1+'","a_c2","a_c3","a_c4"]',r);
 r=await run(setup('ass')+"T(B.LIGHT,9);T(B.LIGHT|B.DOWN,9);T(B.LIGHT,9);W(30);return{mv};");
 ok('Assassin: Space, ↓Space, Space = cut, low sweep, whirl',JSON.stringify(r.mv)==='["'+A1+'","'+(process.env.OLDSETS?'a_clow':'a_clown')+'","a_c3"]',r);
 r=await run(setup('ass')+"T(B.LIGHT,9);T(B.LIGHT|B.R,9);T(B.LIGHT,9);W(30);return{mv};");
 ok('Assassin: Space, →Space, Space = cut, lunge, rising needle',JSON.stringify(r.mv)==='["'+A1+'","a_clunge","a_c4"]',r);
 r=await run(setup('ass')+"T(B.LIGHT,14);T(B.LIGHT,9);W(30);return{mv};");
 ok('Assassin: Space, pause a beat, Space = cut then the late pierce',JSON.stringify(r.mv)==='["'+A1+'","a_cdel"]',r);
 r=await run(setup('ass')+"T(B.LIGHT,9);T(B.LIGHT|B.DOWN,9);T(B.HEAVY,30);return{mv};");
 ok('Assassin: Space ↓Space E = sweep into the stake',r.mv.includes('a_stake'),r);
 r=await run(setup('ass')+"T(B.LIGHT,9);T(B.LIGHT|B.R,9);T(B.HEAVY,30);return{mv,face:a.face};");
 ok('Assassin: Space →Space E = pass straight through them and turn',r.mv.includes('a_pass')&&r.face===-1,r);
 r=await run(setup('ass')+"a.ground=false;a.y=-200;t.ground=false;t.y=-200;T(B.LIGHT,8);T(B.LIGHT,8);T(B.LIGHT,8);return{mv};");
 ok('Assassin: air Space x3 = her own air string',JSON.stringify(r.mv.slice(0,3))==='["a_ac1","a_ac2","a_ac3"]',r);
 r=await run(setup('ass')+"T(B.HEAVY,4);const fr0=a.mv;W(40);return{mv,fr0,hp:t.hp,su:FF.MOVES.a_hcleave.su,lsu:FF.MOVES.a_c1.su};");
 ok('Assassin heavy is her own slow cleave (not the light hit)',r.fr0==='a_hcleave'&&r.su>=4*r.lsu&&r.hp<100,r);
 r=await run(setup('ass')+"T(B.HEAVY,4);const f1=FF.sprFrame(a);W(12);const f2=FF.sprFrame(a);return{f1,f2};");
 ok('Assassin heavy has its own wind-up and cleave frames',r.f1==='hwind'&&r.f2==='hcut',r);
 r=await run(setup('rush')+"T(B.LIGHT,3);for(let i=0;i<20;i++)T(B.LIGHT,2);const during=a.mv,hits=a.hits;W(40);return{mv,during,hits,hp:t.hp,dx:Math.abs(t.x-a.x)};");
 ok('Rushdown: mash Space = a sword flurry that keeps going, then bursts',(r.mv[0]==='r_c1'||r.mv[0]==='r_c1n')&&r.mv.includes('r_jabs')&&r.mv.includes('r_jabend')&&r.during==='r_jabs',r);
 r=await run(setup('rush')+"T(B.LIGHT,3);T(B.LIGHT,40);return{mv};");
 ok('Rushdown: stop pressing and the flurry stops early into the burst',r.mv.includes('r_jabend'),r);
 r=await run(setup('rush')+"T(B.HEAVY,6);W(30);return{mv,hits:a.hits,su:FF.MOVES.r_hspin.su};");
 ok('Rushdown heavy = fast multi-hit spin (quick start, several hits)',r.mv[0]==='r_hspin'&&r.su<=7&&r.hits>=3,r);
 r=await run(setup('ass')+"const A=[];for(let i=0;i<6;i++){T(B.LIGHT,9);}W(30);const ass=mv.slice();"+
   "FF.start({players:2,bots:0,seed:4,p1:'rush',p2:'ass'});FF.run(150);const S2=FF.state,b=S2.F[0];b.x=-200;S2.F[1].x=-130;const m2=[];for(let i=0;i<60;i++){FF.run(1,[i%3===0?B.LIGHT:0,0]);if(b.mv&&m2[m2.length-1]!==b.mv)m2.push(b.mv);}return{ass,rush:m2};");
 ok('spamming Space feels different per fighter (no shared moves)',r.ass.every(m=>!r.rush.includes(m))&&r.rush.length>0,r);
 r=await run("const RO=FF.roster();return{roster:RO.map(x=>x&&x.k),empty:RO.filter(x=>!x).length};");
 ok('select: eight fighters and one slot waiting for the new Twister (rocket rider out, 0.2.31)',r.roster.filter(Boolean).length===8&&r.empty===1&&!r.roster.includes('rock'),r);
 r=await run("FF.start({players:1,bots:3,level:'hard',seed:21,p1:'ass'});FF.run(60*60);return Object.assign(FF.replayCheck(),{kinds:FF.state.F.map(f=>f.kind)});");
 ok('soak: Assassin vs 3 hard bots 60 s, replay identical',r.same,r);
 ok('no page errors',errs.length===0,errs.slice(0,3));
 console.log(res.filter(Boolean).length+'/'+res.length+' passed');await b.close();})();
