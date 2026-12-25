import sys,os,json,csv,glob,numpy as np
os.environ["TF_CPP_MIN_LOG_LEVEL"]="3";os.environ["CUDA_VISIBLE_DEVICES"]=""
E=os.path.expanduser('~/ear');sys.path.insert(0,E);import librosa,soundfile as sf,params as yp,yamnet as ym
M=ym.yamnet_frames_model(yp.Params());M.load_weights(E+'/yamnet.h5');C=[r["display_name"] for r in csv.DictReader(open(E+'/yamnet_class_map.csv'))]
BAD=['Clang','Cowbell','Doorbell','Ding','Telephone','Speech','Vehicle','Animal','Alarm','Siren','Buzzer','Fart','Burping','Dog','Cat','Bird','Cough','Sneeze','Snor','Groan','Grunt','Roar','Gunshot','Machine gun','Cap gun','Dubstep','Distortion','Drum machine','Zipper','Smoke','Beep','Screaming','Toilet','Baby','Boing','Frog','Chewing','Stomach','Fire','Explosion','Bicycle']
res=[]
for p in sys.argv[2:]:
  y,sr=sf.read(p);m=y.mean(1) if y.ndim>1 else y;side=(np.sqrt(((y[:,0]-y[:,1])**2).mean())/(2*np.sqrt((m**2).mean())+1e-9)) if y.ndim>1 else 0
  w=librosa.resample(m,orig_sr=sr,target_sr=16000);w=np.pad(w,(0,max(0,16000-len(w))));w=np.clip(w*.1/(np.sqrt((w**2).mean())+1e-9),-1,1).astype(np.float32)
  sc,em,_=M(w);sc=sc.numpy().mean(0);em=em.numpy().mean(0)
  S=np.abs(np.fft.rfft(m))**2;f=np.fft.rfftfreq(len(m),1/sr);T=S.sum()+1e-12;b=lambda a,c:float(S[(f>=a)&(f<c)].sum()/T)
  # perceived tilt: level above 3k relative to 300-3k
  e=np.sqrt(np.convolve(m**2,np.ones(441)/441,'same'));pk=e.max();ip=int(e.argmax());t20=next((i for i in range(ip,len(e),200) if e[i]<pk*.1),len(e))/sr-ip/sr
  top=[(C[i],round(float(sc[i]),2)) for i in np.argsort(sc)[::-1][:4]]
  res.append(dict(id=os.path.basename(p)[:-4],len=round(len(m)/sr,2),low=round(b(20,200),2),mid=round(b(200,2000),2),hi=round(b(3000,20000),3),peak=round(float(np.abs(y).max()),2),tpk=round(ip/sr,2),t20=round(t20,2),wet=round(float((m[int((ip/sr+.15)*sr):]**2).sum()/((m**2).sum()+1e-9)),2),side=round(float(side),2),flag=[c for c,q in top if q>.15 and any(z.lower() in c.lower() for z in BAD)],top=top,emb=em.round(4).tolist()))
json.dump(res,open(sys.argv[1],'w'))
