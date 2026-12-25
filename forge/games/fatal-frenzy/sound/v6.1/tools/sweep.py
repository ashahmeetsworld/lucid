import sys;sys.argv=['x']
import tune as T,engine as X,hits,fight,numpy as np,librosa,sys
B2=T.ix(['Explosion','Gunshot','Fireworks','Firecracker','Machine gun','Fart','Music']);FT=T.ix(['Fart','Burping','Groan','Animal','Snort','Zipper (clothing)','Slosh','Gurgling','Liquid','Splash'])
TH=T.ix(['Whack','Slap','Knock','Door','Thump','Slam','Tap','Thunk','Hands'])
base=dict(X.K)
def run(n,k,old=False):
  X.K.clear();X.K.update(base);X.K.update(k);o=[];lat=[]
  Cr=X.Mix.crumble
  if old:X.Mix.crumble=lambda s,t,size,pan=0,v=0,db=0:X.Mix.crack(s,t,size,pan,v,db)
  m=fight.build()
  X.Mix.crumble=Cr
  import io,contextlib
  with contextlib.redirect_stdout(io.StringIO()):X.finish(m,'/tmp/v61/t.wav',None,glow=False,target=-20.5)
  y0,_=X.sf.read('/tmp/v61/t.wav');y0=y0.mean(1);y=librosa.resample(y0,orig_sr=48000,target_sr=16000)
  for t,w in m.marks:
    if w not in('light','solid','heavy'):continue
    e=X.env(X.kw(y0[int((t-.03)*48000):int((t+.12)*48000)]),5);lat.append(e.argmax()/48-30);r=[]
    for pre in(.05,.15,.3):
      s=np.zeros(15600,'f4');q=y[int((t-.03)*16000):int((t+.45)*16000)];s[int(pre*16000):int(pre*16000)+len(q)]=q/np.abs(q).max()*.6;p=np.array(T.M(s)[0]).mean(0);r.append((p[T.A].max(),p[TH].max(),p[B2].max(),p[FT].max()))
    o.append(np.mean(r,0))
  P=' '.join(w[0]+'%.0f/%.0f/%.0f'%(q[0]*100,q[1]*100,q[3]*100) for w,q in zip([a[1] for a in m.marks if a[1] in('light','solid','heavy')],o));o=np.array(o).mean(0);print(P,f'{n:22s} crunch {o[0]:.2f} thwack {o[1]:.2f} boom {o[2]:.2f} rude {o[3]:.2f} score {o[0]-.5*o[1]-.5*o[2]:.2f} loudest',' '.join('%d'%a for a in lat),flush=True)
if __name__=='__main__':
  run('v6.0',{},True)
  import copy
  L0=X.Mix.LEAD
  import copy
  L=X.Mix.LEAD[2]
  def st(rs,lp,fo):X.Mix.LEAD[2]=[[('757120',2,r,0,0,lp)]+([('180091',3,.85,-9,8,4500)] if fo else []) for r in rs]
  for lp in(5000,6000):
    for rs in((.8,.8,.8),(.88,.92,.95),(.75,.77,.72)):
      for fo in(0,1):st(rs,lp,fo);run(f'{lp} {rs} {fo}',{})
