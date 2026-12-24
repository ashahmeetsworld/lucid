const {chromium}=require('playwright'),fs=require('fs');const D='/home/user/lucid/forge/games/scape/art/folk/';(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720}}),errs=[];p.on('pageerror',e=>errs.push(e.message));
const E=s=>p.evaluate(s=>window.__slot.ev(s),s),W=t=>p.waitForTimeout(t),F='file:///root/w/index.html',R=()=>p.waitForFunction('window.__scape&&window.__scape.wlReady&&window.__slot',null,{timeout:120000});
await p.goto(F);await R();const js=JSON.parse(await E("JSON.stringify(JUMP27.filter(q=>/Ep 5/.test(q[1])).map(q=>q[1]))"));console.log(js);
await E(`localStorage.setItem(SAVE_KEY,JUMP27.find(q=>q[1]===${JSON.stringify(process.argv[2]||js[js.length-1])})[2]);0`);await p.reload();await R();await p.keyboard.press('Enter');await W(500);if(await E('TITLE'))await E('loadGame();0');await W(2000);
await E(`window.eval(${JSON.stringify('0')});0`);
const src=fs.readFileSync(D+'folk-draw.js','utf8').replace(/^const /gm,'var ').replace('function folkKit(','window.folkKit = function folkKit(');
await E('('+`()=>{${src}
 const I=new Image();I.src='data:image/png;base64,${fs.readFileSync(D+'guards.png').toString('base64')}';
 const d0=drawFolk;drawFolk=function(f,a,b,t){const row=f===KIND37?1:G37.findIndex(q=>q.f===f)>=0?[0,2,0][G37.findIndex(q=>q.f===f)]:-1;if(row<0)return d0(f,a,b,t);const st=Math.floor(anim*5)%2;let c=27+st;if(f===KIND37){const l=e37().looked;c=P51.shut>=1?30:P51.shut>.2?29:26;if(window.FC)c=window.FC;}return folkKit(I,c,row,f,a,b,t,f.face>0);};}`+')();0');
await W(500);console.log(await E('JSON.stringify([hero.x,hero.y,scene,hour,e37(),night5()])'));
await E('e37().night=1;e37().run=2;e37().got=1;hour=21.4;hero.x=1600;hero.y=2790;snapCam();0');await W(1200);await p.screenshot({path:'/root/w/g_a.png'});
await E('kind37();0');for(const [i,w] of [1500,2400,1000,900].entries()){await W(w);await p.screenshot({path:`/root/w/g_${i}.png`});}
console.log(errs);await b.close();})().catch(e=>{console.log(e.message.slice(0,600));process.exit(1)});
