const fs=require('fs');let t=fs.readFileSync('/home/user/lucid/forge/games/fatal-frenzy/toy/v0.2/index.html','utf8');let i=t.indexOf('const SPRD=')+11,d=0,q=null,j=i;
for(;;j++){const c=t[j];if(q){if(c===q)q=null;continue;}if(c==="'"||c==='"'){q=c;continue;}if(c==='{')d++;if(c==='}'&&--d===0)break;}
const D=eval('('+t.slice(i,j+1)+')');const o=JSON.parse(fs.readFileSync('spr.json'));
for(const k in D){if(k=='rock')continue;const d=D[k];o[k]={src:d.src,fw:d.fw,fh:d.fh,ax:d.ax,foot:d.foot,fr:d.fr};console.log(k,d.fw,d.fh,d.ax,d.sc,JSON.stringify(d.foot).slice(0,60),Object.keys(d.fr).join(' '))}
fs.writeFileSync('spr.json',JSON.stringify(o));console.log(fs.statSync('spr.json').size)
