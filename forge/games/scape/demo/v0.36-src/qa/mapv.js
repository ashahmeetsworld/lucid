// overview of the valley with folk + interactables: node mapv.js page x0 y0 x1 y1 out
const {chromium} = require('playwright'); (async () => { const [,, pg, x0, y0, x1, y1, out] = process.argv; const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 960, height: 540}});
 await p.goto('file://' + pg, {waitUntil: 'domcontentloaded', timeout: 180000}); await p.waitForFunction(() => window.__scape && window.__scape.wlReady && window.__slot, null, {timeout: 180000});
 const E = s => p.evaluate(s => __slot.ev(s), s);
 console.log(await E(`FOLK.filter(f=>f.scene==='wild'||f.sc==='wild').filter(f=>f.x>${x0}&&f.x<${x1}&&f.y>${y0}&&f.y<${y1}).map(f=>f.id+' '+(f.x|0)+','+(f.y|0)+' '+(f.when?!!f.when():1)).join('\\n')`));
 console.log(await E(`INTERACT.wild.map(q=>{try{return [(typeof q.label==='function'?q.label():q.label),(typeof q.x==='function'?q.x():q.x)|0,(typeof q.y==='function'?q.y():q.y)|0,q.when?!!q.when():1]}catch(e){return ['err',0,0]}}).filter(q=>q[1]>${x0}&&q[1]<${x1}&&q[2]>${y0}&&q[2]<${y1}).map(q=>q.join(' ')).join('\\n')`));
 console.log(await E(`JSON.stringify([J2, MONO, Object.keys(FOLK[0])])`)); 
 const b64 = await E(`(() => { const x0=${x0},y0=${y0},w=${x1}-${x0},h=${y1}-${y0},k=.5; const c=document.createElement('canvas'); c.width=w*k;c.height=h*k; const q=c.getContext('2d'); q.imageSmoothingEnabled=false; return typeof wlChunk+' '+typeof WL_CHUNK+' '+typeof wlGround; })()`); console.log(b64);
 await b.close(); })();
