/* Runes v2 study. Same drawing as the toy 0.2.1 circles, but they belong to a fighter, sit BEHIND the body, and go out before the x-ray. Render only. */
window.RN=(()=>{const st={marks:[],ring:null,seal:null,sh:[]};
 const srand=s=>()=>{s=Math.sin(s*127.1+311.7)*43758.5453;s-=Math.floor(s);return s;};
 function glyph(c,x,y,r,col,seed,a,lit){const q=srand(seed*0.137+1.3);for(const[lw,al,cc]of[[9,.28,col],[3,1,lit?'#fff1ea':col]]){c.globalAlpha=a*al*(lit?1:.45);c.strokeStyle=cc;c.lineWidth=lw;c.beginPath();c.arc(x,y,r,0,7);c.stroke();
   c.beginPath();c.moveTo(x-r*.35,y-r*.6);c.lineTo(x+r*(q()-.5)*.9,y+r*.6);c.moveTo(x-r*.5,y+r*(q()-.5)*.6);c.lineTo(x+r*.5,y+r*(q()-.5)*.8);c.moveTo(x+r*.35,y-r*.6);c.lineTo(x+r*(q()-.5)*.5,y);c.stroke();}
   if(lit){c.globalAlpha=a*.35;c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill();}}
 function circle(c,r,col,rot,seed,n,lit,a,gr){c.save();c.rotate(rot);for(const[lw,al]of[[10,.28],[3.2,1]]){c.strokeStyle=lw>5?col:'#fff1ea';c.globalAlpha=a*al;c.lineWidth=lw;c.beginPath();c.arc(0,0,r,0,7);c.stroke();c.beginPath();c.arc(0,0,r*.82,0,7);c.stroke();
   c.beginPath();for(let i=0;i<=7;i++){const q=i*Math.PI*6/7-Math.PI/2;c[i?'lineTo':'moveTo'](Math.cos(q)*r*.82,Math.sin(q)*r*.82);}c.stroke();}c.restore();
   for(let i=0;i<n;i++){const q=i*6.283/n-rot-1.57;glyph(c,Math.cos(q)*r*1.38,Math.sin(q)*r*1.38,gr||r*.23,col,seed+i,a,i<lit);}}
 function under(c,S,fx){const T=S.tick;c.save();c.globalCompositeOperation='lighter';
  for(const m of st.marks){const f=S.F[m.v],k=Math.min(1,(T-m.t)/6),x=f.x+m.x,y=f.y-60+m.y;c.save();c.translate(x,y);c.scale(1.6-.6*k,1.6-.6*k);glyph(c,0,0,21,m.c,m.s,k*(.85+.15*Math.sin(T*.2+m.s)),true);c.globalAlpha=k*.9;c.strokeStyle='#fff';c.lineWidth=2.5;c.rotate(m.a);c.beginPath();c.moveTo(-34*k,0);c.lineTo(34*k,0);c.stroke();c.restore();}
  if(st.ring){const g=st.ring,f=S.F[g.v],k=Math.min(1,(T-g.t)/12),up=g.up?Math.min(1,(T-g.up)/11):0,e=up*up*(3-2*up);c.save();c.translate(f.x,(g.up?f.y:Math.min(0,f.y+0))-e*58);c.scale(1,.27+.73*e);circle(c,(112-22*e)*(.5+.5*k),g.c,T*(.02+.1*up),7,6,Math.min(6,1+Math.floor((T-g.t)/14)),k,g.up?null:null);c.restore();}
  if(st.seal){const g=st.seal,k=Math.min(1,(T-g.t)/12),hh=176*k;c.globalCompositeOperation='source-over';c.globalAlpha=1;c.fillStyle='#07060c';c.fillRect(g.x-21,-hh-4,42,hh+4);const G=c.createLinearGradient(g.x-17,0,g.x+17,0);G.addColorStop(0,'#cfe4ff');G.addColorStop(.25,'#4a8aff');G.addColorStop(1,'#16306e');c.fillStyle=G;c.fillRect(g.x-17,-hh,34,hh);if(g.lit>1){c.strokeStyle='#fff';c.lineWidth=2.5;c.beginPath();c.moveTo(g.x-17,-130);c.lineTo(g.x-2,-108);c.lineTo(g.x-9,-84);c.lineTo(g.x+8,-56);if(g.lit>2){c.lineTo(g.x-4,-30);c.lineTo(g.x+6,0);}c.stroke();}c.globalCompositeOperation='lighter';c.save();c.translate(g.x,g.y);c.scale(.8,1);circle(c,74*(.6+.4*k),g.c,g.lit>=g.n?T*.05:0,21,g.n,g.lit,k*(.65+.35*g.lit/g.n),19);c.restore();}
  for(const p of st.sh){const u=(T-p.t)/p.l;if(u<0||u>1)continue;c.globalAlpha=1-u;c.strokeStyle=u<.3?'#fff':p.c;c.lineWidth=5*(1-u)+1;const d=p.r+eo(u)*p.d,x=p.x+Math.cos(p.a)*d,y=p.y+Math.sin(p.a)*d;c.beginPath();c.arc(x,y,16,p.a+u*6,p.a+u*6+1.5);c.stroke();}
  c.restore();}
 const eo=x=>1-(1-x)**3;
 function shatter(S,x,y,r,c,n){for(let i=0;i<n;i++)st.sh.push({x,y,r,c,a:i*6.283/n,d:90+70*((i*7)%5)/5,l:20+(i%4)*3,t:S.tick});}
 return{st,under,shatter};})();
