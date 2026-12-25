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
t = t.replace('TUNE={poses:1,', 'TUNE={poses:0,')
if on: t = t.replace('TUNE={poses:0,', 'TUNE={poses:1,')
js = '''/*POSES>*/
/* attack poses v1.1 (art/attack-poses-v1.1, holds v1.0's too): each fighter's own wind-up, strike and recovery. Joined onto the fighter's sheet once both have loaded, so every tint, rim and x-ray works on them.
   POSEMV: move -> [prefix, ticks the strike is held after the active frames, ticks between the two strike frames (3)]. TUNE.poses = 1 on, 0 the old frames. */
const POSED=%s;
const POSEMV=%s;
function poseOf(k,mv,mf){const q=TUNE.poses&&POSEMV[mv];if(!q||!SPR[k]||SPR[k].fr[q[0]+'w']==null)return null;const m=MOVES[mv],a=m.su+m.ac+q[1];return mf<m.su?q[0]+'w':mf<a?q[0]+(SPR[k].fr[q[0]+'t']!=null&&mf>=m.su&&((mf-m.su)/(q[2]||3)|0)%%2?'t':'s'):mf<m.su+m.ac+(m.re||8)*0.85?q[0]+'r':'idle1';}
/* the Grappler keeps hold: arms round you, and the headbutt drawn for 9 ticks after each one lands */
function holdPose(f){if(!TUNE.poses||f.hold==null||f.st!=='idle'||!SPR[f.kind]||SPR[f.kind].fr.ck==null)return null;const t=S&&S.F[f.hold];return t&&t.held&&S.tick-t.held.bT<9?'bs':'ck';}
function poseJoin(k){const P=POSED[k],s=SPR[k];if(!P||!P.img||!s||!s.ok||s.posed)return;const N=s.foot.length,L=Math.max(s.ax,P.ax),U=Math.max(P.foot,...s.foot),R=Math.max(s.fw-s.ax,P.fw-P.ax),D=Math.max(P.fh-P.foot,...s.foot.map(v=>s.fh-v)),fw=L+R,fh=U+D,M=Object.keys(P.fr).length,c=document.createElement('canvas');c.width=fw*(N+M);c.height=fh;const x=c.getContext('2d');
  const base=Math.max(...s.foot);for(let i=0;i<N;i++)x.drawImage(s.img,i*s.fw,0,s.fw,s.fh,i*fw+L-s.ax,U-base,s.fw,s.fh);for(let i=0;i<M;i++)x.drawImage(P.img,i*P.fw,0,P.fw,P.fh,(N+i)*fw+L-P.ax,U-P.foot,P.fw,P.fh);
  const X=XB[k];if(X){const sh=(a,dx,dy)=>a.map((v,i)=>v+(i%%2?dy:dx));X.fr=X.fr.slice(0,N).map(a=>sh(a,L-s.ax,U-base));while(X.fr.length<N)X.fr.push(null);for(const a of P.xb)X.fr.push(sh(a,L-P.ax,U-P.foot));}
  const fr=Object.assign({},s.fr);for(const n in P.fr)fr[n]=N+P.fr[n];
  SPR[k]=Object.assign({},s,{fw,fh,ax:L,foot:s.foot.map(v=>v+U-base).concat(Array(M).fill(U)),fr,img:c,white:tintC(c,'#ffffff'),ink:tintC(c,INK),glow:tintC(c,FT[k].col),hot:tintC(c,'#e8ffff'),posed:1});for(const o of[_tints,_tintRs,_xrT])for(const q in o)if(q.startsWith(k))delete o[q];}
for(const k in POSED){const i=new Image();i.onload=()=>{POSED[k].img=i;const go=()=>SPR[k]&&SPR[k].ok?poseJoin(k):setTimeout(go,20);go();};i.src=POSED[k].src;}
/*<POSES*/''' % (P, json.dumps(MV))
t = t.replace('/*POSES_HERE*/', js); open(b, 'w').write(t); print('welded', b, 'poses', 'ON' if on else 'off')
