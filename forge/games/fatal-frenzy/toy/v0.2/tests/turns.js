// Does the fight go anywhere? Reads feel.js output and finds the longest stretch with no turning point
// (a frenzy, a guard broken, a finisher, a life lost). Effects don't count: look.js can pass while the fight stands still.
// node turns.js <feel-*.json> [more files]   Fails a group when the median match has a stretch over LIMIT seconds (default 20) in its first 90 s.
const fs=require('fs'),LIMIT=+(process.env.LIMIT||20),CAP=+(process.env.CAP||90);let bad=0;
const med=a=>{a=[...a].sort((x,y)=>x-y);const n=a.length;return n%2?a[n>>1]:(a[n/2-1]+a[n/2])/2;};
const gap=(m,end)=>{const x=[0,...m.big.filter(b=>['frenzy','break','finisher','ko'].includes(b[1])).map(b=>b[0]/60).filter(t=>t<=end),end];return Math.max(...x.slice(1).map((t,i)=>t-x[i]));};
if(process.argv.length<3){console.error('node turns.js <feel-*.json>');process.exit(1);}
for(const f of process.argv.slice(2)){const by={},D=JSON.parse(fs.readFileSync(f));if(!Array.isArray(D)||!D[0]||!D[0].big){console.log('SKIP '+f+' (no matches in it)');continue;}for(const m of D)(by[m.R.level]=by[m.R.level]||[]).push(m);
 for(const l in by){const M=by[l],early=med(M.map(m=>gap(m,Math.min(CAP,m.R.sec)))),whole=med(M.map(m=>gap(m,m.R.sec))),ok=early<=LIMIT;if(!ok)bad++;
  console.log(`${ok?'PASS':'FAIL'} ${f} ${l} n${M.length}: longest flat stretch, first ${CAP} s ${early.toFixed(0)} s, whole match ${whole.toFixed(0)} s`);}}
process.exit(bad?1:0);
