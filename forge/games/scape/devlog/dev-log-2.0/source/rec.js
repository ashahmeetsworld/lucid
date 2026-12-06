// node rec.js <page> <seconds> -> out/<page>.mp4
const {chromium}=require('playwright');const fs=require('fs');const {execSync}=require('child_process');
(async()=>{const [pg,sec]=[process.argv[2],+process.argv[3]];const d=`fr/${pg}`;fs.rmSync(d,{recursive:true,force:true});fs.mkdirSync(d,{recursive:true});fs.mkdirSync('out',{recursive:true});
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
await p.goto('file://'+__dirname+`/${pg}.html`);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
const L=+(process.argv[4]||0);const N=Math.round(sec*30)+L;
for(let i=0;i<N;i++){await p.evaluate(t=>window.setT(t),i/30);await p.screenshot({path:`${d}/f${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:92});}
await b.close();
if(L){execSync(`python3 loopfix.py ${d} ${N-L} ${L}`);}
execSync(`ffmpeg -y -loglevel error -framerate 30 -i ${d}/${L?'o':'f'}%04d.jpg -c:v libx264 -pix_fmt yuv420p -crf 18 -preset slow -movflags +faststart out/${pg}.mp4`);
console.log(pg,N);})();
