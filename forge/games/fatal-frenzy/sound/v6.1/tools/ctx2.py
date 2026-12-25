from sweep import *
import io,contextlib,json
seen=[];[seen.append((q[1],int(q[2]),r)) for a in('ctx1.json','ctx3.json') for q in json.load(open(a))[:45] for r in(1.,.8) if (q[1],int(q[2]),r) not in seen]
O=[]
for c in seen:
  X.Mix.LEAD={2:[[(*c,0,0,5000)]]*3};R=[]
  for v in(0,2):
    m=X.Mix(1.3);t=.35;m.breath(t,130,-20,0);m.crumble(t,2,0,v);m.crackle(t,.13,.4,-15,0,60);m.glow(t,2,-26)
    with contextlib.redirect_stdout(io.StringIO()):X.finish(m,'/tmp/v61/c.wav',.45)
    y0=X.sf.read('/tmp/v61/c.wav')[0].mean(1);y=librosa.resample(y0,orig_sr=48000,target_sr=16000);w=X.env(X.kw(y0),4);p=int(t*48000);late=20*np.log10(w[p+1200:p+9600].max()/w[p-100:p+700].max())
    for pre in(.05,.2,.3):
      s=np.zeros(15600,'f4');q=y[int(.32*16000):int(.8*16000)];s[int(pre*16000):int(pre*16000)+len(q)]=q/np.abs(q).max()*.6;z=np.array(T.M(s)[0]).mean(0);R.append((z[T.A].max(),z[TH].max(),z[B2].max(),z[FT].max(),late))
  z=np.mean(R,0);O.append((z[0]-.6*z[1]-.6*z[2]-1.2*z[3]-.03*max(0,z[4]+2),*c,*z))
O.sort(reverse=True);print(len(O))
for q in O[:16]:print('%5.2f %s ev%d r%.2f crunch %.2f thw %.2f boom %.2f rude %.2f late %.1f'%q)
