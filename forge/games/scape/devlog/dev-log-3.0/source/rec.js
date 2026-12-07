// Dev Log 3.0 clip recorder: true in-game speed (fixed 32 ms clock step = 30 fps), HUD hidden.
// node rec.js <name>  -> clips/<name>/f0000.jpg... + meta.json
const fs=require('fs');const {open}=require('./lib.js');const C=require('./clips3.js');
(async()=>{const name=process.argv[2],c=C[name];const dir=`clips/${name}`;fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
const {b,p}=await open(c.vw||1920,c.vh||1080);let f=0,rec=false;const held=new Set();const M={hero:[],scene:[],hour:[]};
const set=async ks=>{for(const k of [...held]) if(!ks.includes(k)){await p.keyboard.up(k);held.delete(k);} for(const k of ks) if(!held.has(k)){await p.keyboard.down(k);held.add(k);}};
const tick=async()=>{await p.clock.runFor(32);if(rec){const s=await p.evaluate(()=>[__scape.hero.x,__scape.hero.y,__scape.scene,+__scape.hour.toFixed(2)]);M.hero.push([s[0],s[1]]);M.scene.push(s[2]);M.hour.push(s[3]);
 await p.screenshot({path:`${dir}/f${String(f++).padStart(4,'0')}.jpg`,type:'jpeg',quality:94});}};
const a={p,rec:v=>{rec=v},ev:(fn,x)=>p.evaluate(fn,x),skip:async s=>p.clock.runFor(s*1000),
 wait:async s=>{await set([]);for(let i=0;i<Math.round(s*30);i++)await tick();},
 hold:async(ks,s)=>{await set(ks);for(let i=0;i<Math.round(s*30);i++)await tick();await set([]);}};
await c.go(a);fs.writeFileSync(dir+'/meta.json',JSON.stringify({...M,fps:30,ext:'jpg',vw:c.vw||1920,vh:c.vh||1080}));console.log(name,f,'frames');await b.close();})();
