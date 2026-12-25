from sweep import *
import io,contextlib,json
FT=T.ix(['Fart','Burping','Groan','Animal','Speech','Snort','Grunt','Biting','Chewing','Zipper (clothing)','Sigh'])
D=json.load(open('lic.json'));ids=[i for i in '630594 440759 716932 382258 180091 367826 677716 701452 757120 466094 466095 505967 862077 183453 884068 607909 382043 179341 437566'.split() if D.get(i,[0,0])[1]=='CC0']
C=[(i,k,r) for i in ids for k in range(min(12,len(X.LIB[i]['ev']))) for r in(1.,.8,.65)]
def ctx(size,c):
  X.Mix.LEAD=[[(*c,0,0,6000)]]*3;R=[]
  for v in(0,1):
    m=X.Mix(1.3);t=.35
    if size==3:m.breath(t,200,-15,0,True);m.crumble(t,3,0,v);m.crackle(t,.15,.6,-11,0,75);m.glow(t,3,-21)
    else:m.breath(t,90,-24,0);m.crumble(t,1,0,v);m.crackle(t,.08,.25,-19,0,45);m.glow(t,1,-33)
    with contextlib.redirect_stdout(io.StringIO()):X.finish(m,'/tmp/v61/c.wav',.3 if size==3 else .8)
    y0=X.sf.read('/tmp/v61/c.wav')[0].mean(1);y=librosa.resample(y0,orig_sr=48000,target_sr=16000);e=X.env(X.kw(y0[int(.32*48000):int(.5*48000)]),5).argmax()/48-30
    for pre in(.05,.25):
      s=np.zeros(15600,'f4');q=y[int(.32*16000):int(.8*16000)];s[int(pre*16000):int(pre*16000)+len(q)]=q/np.abs(q).max()*.6;p=np.array(T.M(s)[0]).mean(0);R.append((p[T.A].max(),p[TH].max(),p[B2].max(),p[FT].max(),abs(e)))
  return np.mean(R,0)
X.K['L1']=200
for size in(3,1):
  O=[]
  for c in C:
    try:z=ctx(size,c)
    except Exception as e:continue
    O.append((z[0]-.6*z[1]-.6*z[2]-1.2*z[3]-.004*max(0,z[4]-6),*c,*z))
  O.sort(reverse=True);json.dump([[a if isinstance(a,str) else float(a) for a in q] for q in O],open(f'ctx{size}.json','w'))
  print('SIZE',size)
  for q in O[:22]:print('%5.2f %s ev%d r%.2f crunch %.2f thw %.2f boom %.2f rude %.2f peak %.0f'%q)
