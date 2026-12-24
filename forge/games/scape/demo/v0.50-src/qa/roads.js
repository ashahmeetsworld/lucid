// walks every road on paper: can he stand along it? prints stretches that are blocked
const {chromium}=require('playwright');(async()=>{const [,,B,O,SH]=process.argv;const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720}});await p.goto('file://'+B);await p.waitForFunction('window.__scape&&window.__slot',null,{timeout:60000});const E=s=>p.evaluate(s=>window.__slot.ev(s),s),w=ms=>p.waitForTimeout(ms);
await E(`localStorage.setItem(SAVE_KEY,JUMP27.find(j=>j[1]==='Ep 1 · Day 2 · the first haven')[2]);0`);await p.reload();await p.waitForFunction('window.__scape&&window.__slot',null,{timeout:60000});await p.keyboard.press('Enter');await w(500);if(await E('TITLE'))await E('loadGame();0');await w(1200);await E('scene="wild";hour=9;0');
if(!SH)for(const id of await E('Object.keys(V15_ROADS)')){const pts=await E(`JSON.stringify(WL_ROADS.find(r=>r.id===${JSON.stringify(id)}).pts)`).then(JSON.parse);let out=[];
 for(let i=0;i<pts.length-1;i++){const [ax,ay]=pts[i],[bx,by]=pts[i+1],L=Math.hypot(bx-ax,by-ay),n=Math.ceil(L/24);for(let k=0;k<=n;k++){const x=ax+(bx-ax)*k/n|0,y=ay+(by-ay)*k/n|0;
 if(k%5===0){await E(`hero.x=${x};hero.y=${y};0`);}
 out.push([x,y]);}}
 // connected? flood in a 60px corridor round the road
 const r=await E(`(()=>{const P=${JSON.stringify(out)};const near=(x,y,i)=>{for(let k=Math.max(0,i-6);k<Math.min(P.length,i+7);k++)if(Math.hypot(P[k][0]-x,P[k][1]-y)<46)return true;return false;};const bad=[];
 const snap=q=>{for(let r=0;r<=20;r+=4)for(let a=0;a<8;a++){const x=q[0]+Math.cos(a*.785)*r,y=q[1]+Math.sin(a*.785)*r;if(free(x,y))return [x,y];}return null;};
 let s=null,si=0;for(let i=0;i<P.length;i+=2){const t=snap(P[i]);if(!t){continue;}if(!s){s=t;si=i;continue;}
  const Q=[[Math.round(s[0]/4),Math.round(s[1]/4)]],seen=new Set([Q[0].join()]);let ok=false;const T=[Math.round(t[0]/4),Math.round(t[1]/4)];const near2=(x,y)=>{for(let k=si;k<=i;k++)if(Math.hypot(P[k][0]-x,P[k][1]-y)<56)return true;return false;};
  for(let h=0;h<Q.length&&!ok;h++){const [a,c]=Q[h];if(Math.abs(a-T[0])<2&&Math.abs(c-T[1])<2){ok=true;break;}for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=a+dx,ny=c+dy,k=nx+','+ny;if(seen.has(k)||!near2(nx*4,ny*4)||!(free(nx*4,ny*4)&&free(nx*4+2,ny*4)&&free(nx*4-2,ny*4)))continue;seen.add(k);Q.push([nx,ny]);}}
  if(!ok)bad.push([P[si],P[i]]);s=t;si=i;}return JSON.stringify(bad);})()`);
 console.log(id,r);}
if(SH){const [x,y]=SH.split(',').map(Number);await E(`hero.x=${x};hero.y=${y};hour=9;fit();snapCam();0`);await w(900);await p.screenshot({path:O});}
await b.close();})();
