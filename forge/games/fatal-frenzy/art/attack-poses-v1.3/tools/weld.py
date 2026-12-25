# weld.py <toy.html in> <toy.html out> [on|off]: adds the poses to a toy build behind TUNE.poses. Drawing only: the fight never reads any of it.
import sys, os, json
HERE = os.path.dirname(os.path.abspath(__file__)); a, b = sys.argv[1:3]; on = (sys.argv[3:] or ['off'])[0] == 'on'
t = open(a).read(); P = open(os.path.join(HERE, '..', 'out', 'poses.json')).read(); MV = json.load(open(os.path.join(HERE, 'moves.json')))
def rep(old, new):
    global t; assert t.count(old) == 1, (t.count(old), old); t = t.replace(old, new)
if '/*POSES>*/' in t: i = t.index('/*POSES>*/'); t = t[:i] + '/*POSES_HERE*/' + t[t.index('/*<POSES*/') + 10:]
else:
    rep('const sprOk=k=>', '/*POSES_HERE*/\nconst sprOk=k=>')
    rep("if(f.st==='atk'){const m=MOVES[f.mv],fr=SPR[f.kind].fr;", "if(f.st==='atk'){const m=MOVES[f.mv],fr=SPR[f.kind].fr;{const p=poseOf(f.kind,f.mv,f.mf);if(p)return p;}")
    rep("const A=P.swing*(m.cls==='heavy'?1.7:m.sp?1.3:1)", "const A=P.swing*(poseOf(f.kind,f.mv,f.mf)?0.35:1)*(m.cls==='heavy'?1.7:m.sp?1.3:1)")
    rep("sprBlit(sp,sp.glow,g.mf<m.su?sp.fr.wind:sp.fr.slash,", "sprBlit(sp,sp.glow,sp.fr[poseOf(f.kind,g.mv,g.mf)||(g.mf<m.su?'wind':'slash')],")
    rep('const TUNE={', 'const TUNE={poses:0,')
if 'const h=holdPose(f)' not in t:   # also reaches builds that already have v1.0
    rep("if(f.st==='dash'||f.st==='roll'||f.st==='adodge')return'blink';", "if(f.st==='dash'||f.st==='roll'||f.st==='adodge')return'blink';{const h=holdPose(f);if(h)return h;}")
if 'posePlay(f)' not in t: rep('{const p=poseOf(f.kind,f.mv,f.mf);if(p)return p;}', '{const p=posePlay(f);if(p)return p;}')
if 'const d=dashPose(f)' not in t:   # v1.3: also reaches builds that already have v1.0 to v1.2
    rep("if(f.st==='dash'||f.st==='roll'||f.st==='adodge')return'blink';", "{const d=dashPose(f);if(d)return d;}if(f.st==='dash'||f.st==='roll'||f.st==='adodge')return'blink';")
if 'const h=hurtPose(f)' not in t: rep("if(f.st==='stun'||f.st==='crack')return'hurt';", "{const h=hurtPose(f);if(h)return h;}if(f.st==='stun'||f.st==='crack')return'hurt';")
t = t.replace('TUNE={poses:1,', 'TUNE={poses:0,')
if on: t = t.replace('TUNE={poses:0,', 'TUNE={poses:1,')
js = '''/*POSES>*/
/* attack poses v1.3 (art/attack-poses-v1.3, holds v1.0's to v1.2's too): each fighter's own wind-up, strike and recovery. Joined onto the fighter's sheet once both have loaded, so every tint, rim and x-ray works on them.
   POSEMV: move -> [prefix, or its own wind-up/strike/after/second strike frames; ticks the strike is held after the active frames; ticks between the two strike frames (3)]. TUNE.poses = 1 on, 0 the old frames. */
const POSED=%s;
const POSEMV=%s;
function poseOf(k,mv,mf){const q=TUNE.poses&&POSEMV[mv],fr=q&&SPR[k]&&SPR[k].fr;if(!fr)return null;const p=q[0],w=typeof p!=='string',F=w?p:[p+'w',p+'s',p+'r',p+'t'];if(fr[F[0]]==null||fr[F[1]]==null)return null;const m=MOVES[mv];return posePick(fr,F,F[3],m,mf,q[1],q[2]);}
function posePick(fr,F,T,m,mf,hold,gap){const e=m.su+m.ac;return mf<m.su?F[0]:mf<e+hold?(T&&fr[T]!=null&&Math.min((mf-m.su)/(gap||3)|0,Math.max(1,((m.ac+hold)/(gap||3)|0)-1))%%2?T:F[1]):mf<e+(m.re||8)*0.85?F[2]:'idle1';}
/* in the air a finished move falls into the jump drawing, never into standing; AIRHIT remembers it so the landing gets its own drawing too */
const AIRHIT={};function posePlay(f){const p=poseOf(f.kind,f.mv,f.mf);if(!p||f.ground)return p;AIRHIT[f.slot]={S,t:S?S.tick:0};return p==='idle1'?'jump':p;}
function landPose(f){const a=AIRHIT[f.slot];return a&&a.S===S&&f.ground&&Math.abs(f.vx)<2&&S.tick-a.t>=0&&S.tick-a.t<7&&SPR[f.kind].fr.ar!=null?'ar':null;}
/* moments that aren't a move of their own: remembered from the fight's events, for drawing only. PEV: slot -> what happened, and when */
const PEV={};function poseEv(E){for(const e of E){const n=e.t==='wallsmash'||e.t==='hexself'||(e.t==='jerk'&&!e.off)?e.t:e.t==='hit'&&e.mv==='g_clutch'?'throw':null;if(e.t==='hit'&&e.v!=null)delete PEV[e.v];if(n)PEV[e.s]={n,S,t:S.tick,mv:S.F[e.s].st==='atk'?S.F[e.s].mv:null};}}
setTimeout(()=>{const ev0=fx.events.bind(fx);fx.events=function(E){ev0(E);if(TUNE.poses)poseEv(E);};},0);
function poseAge(f,n){const p=PEV[f.slot];if(!p||p.n!==n||p.S!==S)return 1e9;const a=S.tick-p.t;return a<0?1e9:a;}
/* the Grappler keeps hold (arms round you, the headbutt drawn for 9 ticks after each one lands) and turns his whole back into the throw. The Warden goes through his own wall. The Hexer winds a curse up on herself, takes it, and staggers with it */
function holdPose(f){if(!TUNE.poses||!S||!SPR[f.kind])return null;const fr=SPR[f.kind].fr;
  if(f.kind==='ward'&&f.st==='atk'&&fr.xs!=null&&MOVES[f.mv].cls==='heavy'&&!MOVES[f.mv].sp&&poseAge(f,'wallsmash')<60&&PEV[f.slot].mv===f.mv)return posePick(fr,['xw','xs','xr'],null,MOVES[f.mv],f.mf,6);
  if(f.st!=='idle')return null;
  if(f.hold!=null&&fr.ck!=null){const t=S.F[f.hold];return t&&t.held&&S.tick-t.held.bT<9?'bs':'ck';}
  if(f.kind==='grap'&&fr.xs!=null){const a=poseAge(f,'throw');if(a<11)return'xs';if(a<20&&Math.abs(f.vx)<1)return'xr';}
  if(f.kind==='hex'&&fr.xk!=null&&f.ground){if(poseAge(f,'hexself')<18)return'xs';if((f.spH|0)>8)return'xw';if(f.hexSelf>0&&Math.abs(f.vx)<1)return'xk';}
  return landPose(f);}
/* each fighter's own dash, roll (R0) and air dodge (V0) */
function dashPose(f){const n={dash:'D0',roll:'R0',adodge:'V0'}[f.st];return TUNE.poses&&n&&SPR[f.kind]&&SPR[f.kind].fr&&SPR[f.kind].fr[n]!=null?n:null;}
/* you ran, and the Anchor came with you, on the end of his own chain */
function hurtPose(f){return TUNE.poses&&S&&f.kind==='anch'&&f.st==='stun'&&SPR.anch.fr.xs!=null&&poseAge(f,'jerk')<26?'xs':null;}
function poseJoin(k){const P=POSED[k],s=SPR[k];if(!P||!P.img||!s||!s.ok||s.posed)return;const N=s.foot.length,L=Math.max(s.ax,P.ax),U=Math.max(P.foot,...s.foot),R=Math.max(s.fw-s.ax,P.fw-P.ax),D=Math.max(P.fh-P.foot,...s.foot.map(v=>s.fh-v)),fw=L+R,fh=U+D,M=Object.keys(P.fr).length,c=document.createElement('canvas');c.width=fw*(N+M);c.height=fh;const x=c.getContext('2d');
  const base=Math.max(...s.foot);for(let i=0;i<N;i++)x.drawImage(s.img,i*s.fw,0,s.fw,s.fh,i*fw+L-s.ax,U-base,s.fw,s.fh);for(let i=0;i<M;i++)x.drawImage(P.img,i*P.fw,0,P.fw,P.fh,(N+i)*fw+L-P.ax,U-P.foot,P.fw,P.fh);
  const X=XB[k];if(X){const sh=(a,dx,dy)=>a.map((v,i)=>v+(i%%2?dy:dx));X.fr=X.fr.slice(0,N).map(a=>sh(a,L-s.ax,U-base));while(X.fr.length<N)X.fr.push(null);for(const a of P.xb)X.fr.push(sh(a,L-P.ax,U-P.foot));}
  const fr=Object.assign({},s.fr);for(const n in P.fr)fr[n]=N+P.fr[n];
  SPR[k]=Object.assign({},s,{fw,fh,ax:L,foot:s.foot.map(v=>v+U-base).concat(Array(M).fill(U)),fr,img:c,white:tintC(c,'#ffffff'),ink:tintC(c,INK),glow:tintC(c,FT[k].col),hot:tintC(c,'#e8ffff'),posed:1});for(const o of[_tints,_tintRs,_xrT])for(const q in o)if(q.startsWith(k))delete o[q];}
for(const k in POSED){const i=new Image();i.onload=()=>{POSED[k].img=i;const go=()=>SPR[k]&&SPR[k].ok?poseJoin(k):setTimeout(go,20);go();};i.src=POSED[k].src;}
/*<POSES*/''' % (P, json.dumps(MV))
t = t.replace('/*POSES_HERE*/', js); open(b, 'w').write(t); print('welded', b, 'poses', 'ON' if on else 'off')
