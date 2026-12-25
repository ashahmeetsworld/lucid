const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const E=s=>p.evaluate(s=>__slot.ev(s),s);const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2],{waitUntil:'domcontentloaded',timeout:180000});await p.waitForFunction(()=>window.__scape&&window.__scape.wlReady&&window.__slot,null,{timeout:180000});
await p.waitForTimeout(15000);
console.log(await E(`(()=>{const out=[];const keys=[...WL_CDAY.keys()].slice(0,6);for(const k of keys){const [i,j]=k.split(',').map(Number);const a=WL_CDAY.get(k).data,bb=wlChunkDay(i,j).data;let df=0;for(let q=0;q<a.length;q++)if(a[q]!==bb[q])df++;
const n1=n18Night(WL_CDAY.get(k),i,j).data;const g=WL_GEN_NIGHT(WL_CDAY.get(k),i,j);WL_DL=1e15;let r;while(!(r=g.next()).done);let dn=0;for(let q=0;q<n1.length;q++)if(n1[q]!==r.value.data[q])dn++;out.push(k+' dayDiff '+df+' nightDiff '+dn);}
return 'lagfix '+window.__lagfix+' painted '+WL_CDAY.size+' | '+out.join(' | ')})()`));console.log('errors',errs.slice(0,3));await b.close();})();
