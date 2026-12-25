import tune as T,engine as X,hits,fight,numpy as np,librosa,json
B2=T.ix(['Explosion','Gunshot','Fireworks','Firecracker','Machine gun','Fart','Music']);TH=T.ix(['Whack','Slap','Knock','Door','Thump','Slam','Tap','Thunk','Hands'])
base=dict(X.K)
def run(n,k):
  X.K.clear();X.K.update(base);X.K.update(k);o=[]
  for sd in(7,8):
    X.Mix.__init__.__defaults__;m=fight.build() if sd==7 else None
    if m is None:
      m=X.Mix(9);
      for i,(nm) in enumerate(('light','heavy','finisher','light','heavy','finisher')):hits.score(m,nm,1.5*i)
    X.finish(m,'/tmp/v6/t.wav',.3,glow=False);y,_=X.sf.read('/tmp/v6/t.wav');y=librosa.resample(y.mean(1),orig_sr=48000,target_sr=16000)
    for t,w in m.marks:
      if w in('lands','magnet'):continue
      r=[]
      for pre in(.05,.15,.3):
        a=max(0,int((t-pre)*16000));s=np.zeros(15600,'f4');q=y[int((t-.03)*16000):int((t+.45)*16000)];s[int(pre*16000):int(pre*16000)+len(q)]=q/np.abs(q).max()*.6;p=np.array(T.M(s)[0]).mean(0);r.append((p[T.A].max(),p[TH].max(),p[B2].max()))
      o.append(np.mean(r,0))
  o=np.array(o).mean(0);print(f'## {n:26s} crunch {o[0]:.2f} thwack {o[1]:.2f} boom {o[2]:.2f}  score {o[0]-.5*o[1]-.5*o[2]:.2f}',flush=True)
for n,k in [('now',{}),('lp65',dict(slp=6500)),('lp65 st0',dict(slp=6500,st=0)),('cs-18',dict(cs=-18)),('cs-18 csend-13',dict(cs=-18,csend=-13)),('cs-18 lp65 st.5',dict(cs=-18,slp=6500,st=.5)),('+csend-5',dict(cs=-15,slp=6500,st=.5,csend=-5)),('ramp0',dict(ramp=0,slp=6500,cs=-15,st=.5)),('ramp0 crk0',dict(ramp=0,crk=0,slp=6500,cs=-15,st=.5)),('snow-60',dict(snow=-60,slp=6500,cs=-15,st=.5)),('low-60',dict(low=-60,slp=6500,cs=-15,st=.5)),('low,snow-60 lp9',dict(low=-60,snow=-60,slp=9000,cs=-15,st=.5)),('micro+4',dict(micro=5,slp=6500,cs=-15,st=.5)),('creak-60',dict(creak=-60,slp=6500,cs=-15,st=.5)),('wt-60',dict(wt=-60,slp=6500,cs=-15,st=.5))]:run(n,k)
