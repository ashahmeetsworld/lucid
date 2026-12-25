from engine import *
import csv,librosa,sys
from look import bal
E=os.path.expanduser('~/ear');sys.path.insert(0,E);import params as yp,yamnet as ym
M=ym.yamnet_frames_model(yp.Params());M.load_weights(E+'/yamnet.h5');C=[r["display_name"] for r in csv.DictReader(open(E+'/yamnet_class_map.csv'))]
ix=lambda W:[i for i,c in enumerate(C) if c.split(',')[0] in W]
A=ix(['Crack','Crunch','Crushing','Crackle','Breaking','Splinter','Crumpling']);B=ix(['Whack','Slap','Knock','Door','Thump','Slam','Tap','Smash','Thunk','Gunshot','Cap gun','Explosion','Glass','Chink','Speech','Fireworks','Fart','Shatter','Animal'])
rows=[];ids=[i for i in json.load(open('lic.json')) if i in LIB and LIB[i]['role'] in('crunch','crackle','deep')]
for i in ids:
  for k,e in enumerate(LIB[i]['ev']):
    if e['lv']<-12:continue
    for r in(.85,.6):
      try:g,a=grain(i,k,hp=100,lp=6500,rate=r,ms=260)
      except Exception:continue
      y=librosa.resample(g,orig_sr=SR,target_sr=16000);s=np.zeros(15600,'f4');s[1600:1600+len(y)]=y[:14000]/np.abs(y).max()*.6;p=np.array(M(s)[0]).mean(0)
      P=np.abs(np.fft.rfft(g))**2;f=np.fft.rfftfreq(len(g),1/SR);T=P.sum();rows.append((p[A].max()-p[B].max(),p[A].max(),p[B].max(),i,k,r,LIB[i]['title'][:28],[int(100*P[(f>=a_)&(f<b_)].sum()/T) for a_,b_ in((0,150),(150,900),(900,2500),(2500,5000),(5000,24000))],C[p.argmax()]))
rows.sort(key=lambda r:-r[0])
for r in rows[:60]:print('%.2f c%.2f t%.2f'%r[:3],*r[3:])
print('--warm ones');n=0
for r in rows:
  if r[7][1]>35 and n<30:n+=1;print('%.2f c%.2f t%.2f'%r[:3],*r[3:])
