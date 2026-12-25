const {chromium}=require('playwright');(async()=>{const [,,OLD,NEW,O]=process.argv;const b=await chromium.launch(),c=await b.newContext({viewport:{width:1280,height:720}}),p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(e.message.slice(0,200)));
const E=s=>p.evaluate(s=>window.__slot.ev(s),s),w=ms=>p.waitForTimeout(ms),R=()=>p.waitForFunction('window.__scape&&window.__scape.wlReady&&window.__slot',null,{timeout:90000}),st=async t=>console.log(t,await E(`scene+' '+Math.round(hero.x)+','+Math.round(hero.y)+' near='+((interactNear()||{}).label||'-')+' talk='+!!(talk.on||convo)`));
const go=async()=>{await p.keyboard.press('Enter');await w(600);if(await E('TITLE'))await E('loadGame();0');await w(1500)};
// a save made inside the old hall, standing where a pot now blocks
await p.goto('file://'+OLD);await R();await E(`localStorage.setItem(SAVE_KEY,JUMP27.find(j=>j[1]==='Ep 4 · The cracks')[2]);0`);await p.reload();await R();await go();await E(`cut=null;convo=null;scene='hall17';hero.x=104;hero.y=96;snapCam();saveGame();0`);const sv=await E('localStorage.getItem(SAVE_KEY)');console.log('old save',sv.length,JSON.parse(sv).scene);
await p.goto('file://'+NEW);await R();await E(`localStorage.setItem(SAVE_KEY,${JSON.stringify(sv)});0`);await p.reload();await R();await go();await st('old save opens in');
const tap=async(k,ms)=>{await p.keyboard.down(k);await w(ms);await p.keyboard.up(k);await w(120)};
const clr=async()=>{for(let i=0;i<14&&await E('!!(talk.on||convo)');i++){await p.keyboard.press('Enter');await w(450)}};
await clr();await tap('ArrowDown',400);await st('stepped off pot');
// walk by keys toward a point
const to=async(x,y,n=40)=>{for(let i=0;i<n;i++){const [hx,hy,s]=await E('[hero.x,hero.y,scene]');if(Math.abs(hx-x)<5&&Math.abs(hy-y)<5)break;const k=Math.abs(hx-x)>=5&&(i%2||Math.abs(hy-y)<5)?(hx<x?'ArrowRight':'ArrowLeft'):(hy<y?'ArrowDown':'ArrowUp');await tap(k,110)}};
await to(160,120);await st('runner');await to(150,78);await st('wall');await p.keyboard.press('Enter');await w(900);await st('looked');await p.screenshot({path:O+'/h-wall.png'});await clr();
await to(250,80);await st('board');await p.keyboard.press('Enter');await w(900);await st('read');await p.screenshot({path:O+'/h-board.png'});await clr();
for(const [x,y] of [[66,104],[232,104],[104,97],[206,97],[36,140],[254,149],[66,86],[66,120]]){await E(`hero.x=160;hero.y=130;0`);await to(x,y,60);console.log('try',x,y,await E('[Math.round(hero.x),Math.round(hero.y)]+""'))}
await p.screenshot({path:O+'/h-pew.png'});
await E('hero.x=250;hero.y=118;0');await to(287,116);await st('stair');await p.keyboard.press('Enter');await w(1800);await st('up');await clr();await to(160,160,60);await tap('ArrowDown',900);await w(1500);await st('back');await clr();
await E('chNight=()=>1;0');await w(400);await p.screenshot({path:O+'/h-night.png'});await E('chNight=()=>.6;0');await w(400);await p.screenshot({path:O+'/h-dusk.png'});
await E('hero.x=160;hero.y=150;0');await tap('ArrowDown',1200);await w(1800);await st('out');console.log('errors',er);await b.close()})();
