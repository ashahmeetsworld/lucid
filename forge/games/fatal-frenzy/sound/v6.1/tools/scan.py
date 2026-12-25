import sys;sys.argv=['x']
from sweep import *
import json
lic=set(json.load(open('/root/v6/lic.json')));R=[]
for x in json.load(open('/root/v6/lib.json')):
  if x['role'] not in('crunch','crackle'):continue
  ok=x['id'] in X.OK;X.OK.add(x['id'])
  for k,e in enumerate(x['ev'][:12]):
    for r in(1.,.8):
      try:g,a=X.grain(x['id'],k,rate=r,ms=380,hp=150,lp=6000,out=120)
      except Exception:continue
      if len(g)<4800:continue
      y=librosa.resample(g,orig_sr=48000,target_sr=16000);z=[]
      for pre in(.05,.2):
        s=np.zeros(15600,'f4');q=y[:7000];s[int(pre*16000):int(pre*16000)+len(q)]=q/np.abs(q).max()*.6;p=np.array(T.M(s)[0]).mean(0);z.append((p[T.A].max(),p[TH].max(),p[B2].max()))
      z=np.mean(z,0);v=X.env(X.kw(g),8);u=v[a:a+int(.35*48000)];sus=float((u>u.max()*.12).mean());S2=np.abs(np.fft.rfft(g))**2;f=np.fft.rfftfreq(len(g),1/48000);bod=S2[(f>150)&(f<900)].sum()/S2.sum();hz=S2[(f>2000)].sum()/S2.sum()
      R.append((z[0]-.6*z[1]-.6*z[2],x['id'],k,r,*z,sus,bod,hz,ok,x['title'][:44]))
R.sort(reverse=True);json.dump([[float(a) if not isinstance(a,(str,bool)) else a for a in q] for q in R],open('scan.json','w'))
print(len(R));n={}
for q in R:
  if q[7]<.45 or n.get(q[1],0)>=3:continue
  n[q[1]]=n.get(q[1],0)+1
  if sum(n.values())>45:break
  print('%5.2f %s ev%-2d r%.1f crunch %.2f thw %.2f boom %.2f sustain %.2f body %.2f hi %.2f lic %s %s'%q)
