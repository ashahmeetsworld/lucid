// sample the haven's east edge colours (what the old code read back every frame) for the whole height at several night levels
const L=require('./perf-lib.js'),fs=require('fs');(async()=>{const {b,p,E}=await L.open(process.argv[2]);await E('localStorage.setItem(SAVE_KEY,JUMP27[15][2]);loadGame();0');await p.waitForTimeout(1500);
await E('step=()=>{};0');await p.waitForTimeout(200);
const r=await E(`(()=>{const H_=WL_HOLES.haven,ex=H_.x+H_.w;const hs=[];for(let h=18.6;h<20.5;h+=.02){const [a,b,t]=mixAt(h);hs.push([h,NIGHTNESS[a]*(1-t)+NIGHTNESS[b]*t])}
const pick=n=>hs.reduce((a,b)=>Math.abs(b[1]-n)<Math.abs(a[1]-n)?b:a)[0];const out={ns:[]};const rnd=Math.random;Math.random=()=>.5;
const w0=n18HavenEdge;let grab=null;n18HavenEdge=function(n,cx,cy){const sx=ex-cx,y0=Math.max(0,H_.y-cy),y1=Math.min(H,H_.y+H_.h-cy);const id=g.getImageData(sx-10,y0,20,y1-y0).data;for(let wy=y0+cy;wy+4<=y1+cy;wy++){if((wy-H_.y)%4)continue;const l=[0,0,0],r=[0,0,0];for(let y=wy-cy-y0;y<wy-cy-y0+4;y++)for(let x=0;x<8;x++)for(let i=0;i<3;i++){l[i]+=id[(y*20+x)*4+i];r[i]+=id[(y*20+11+x)*4+i]}const k=(wy-H_.y)/4;if(!grab[k])grab[k]=[l.map(v=>v/32),r.map(v=>v/32)]}};
const hx=hero.x,hy=hero.y;for(const n of [.3,.45,.6,.8,1]){hour=pick(n);if(n===1)hour=21;grab=[];const [a,b,t]=mixAt(hour);const N=NIGHTNESS[a]*(1-t)+NIGHTNESS[b]*t;hero.x=2600;hero.y=2700;for(const p_ of party){p_.x=2600;p_.y=2700}for(let y=H_.y-40;y<H_.y+H_.h;y+=200){cam.x=ex-240;cam.y=y;draw(null,false);}out.ns.push([+N.toFixed(3),grab.map(q=>q.flat().map(Math.round))]);}
Math.random=rnd;return JSON.stringify(out)})()`);
fs.writeFileSync('edge.json',r);const o=JSON.parse(r);for(const [n,g] of o.ns)console.log(n,g.length,g.filter(x=>!x).length,JSON.stringify(g[60]),JSON.stringify(g[100]));await b.close()})()
