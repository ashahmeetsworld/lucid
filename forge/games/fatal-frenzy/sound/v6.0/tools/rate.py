# cuts every recording into its single events and measures each: how clean, how fast, how heavy, how harsh, and what the audio tagger hears
import sys,os,json,csv,numpy as np
os.environ["TF_CPP_MIN_LOG_LEVEL"]="3";os.environ["CUDA_VISIBLE_DEVICES"]=""
import tensorflow as tf;tf.config.threading.set_intra_op_parallelism_threads(1);tf.config.threading.set_inter_op_parallelism_threads(1)
E=os.path.expanduser('~/ear');sys.path.insert(0,E);import librosa,params as yp,yamnet as ym
M=ym.yamnet_frames_model(yp.Params());M.load_weights(E+'/yamnet.h5');C=[r["display_name"] for r in csv.DictReader(open(E+'/yamnet_class_map.csv'))]
os.chdir(os.path.expanduser('~/v6'));i,n=int(sys.argv[1]),int(sys.argv[2]);out=[];db=lambda a:10*np.log10(a+1e-12)
for x in json.load(open('all.json'))[i::n]:
  try:
    y,sr=librosa.load(x['f'],sr=32000,mono=True,duration=25);pk=np.abs(y).max()
    if pk<1e-3:continue
    y=y/pk;h=160;e=np.sqrt(np.convolve(y**2,np.ones(320)/320,'same')[::h]+1e-10);d=20*np.log10(e/e.max());floor=np.percentile(d,10)
    ev=[];k=0;N=len(d)
    while k<N:
      if d[k]>-14:
        s=k
        while s>0 and d[s]>max(-34,floor+6) and k-s<120:s-=1   # walk back to where it starts
        q=k+int(np.argmax(d[k:k+40]));t=q
        while t<N and d[t]>d[q]-24 and t-q<400:t+=1
        ev.append((s,q,t));k=max(t,q+30)
      else:k+=1
    ev=ev[:12];R=[]
    for s,q,t in ev:
      a,b=s*h,min(len(y),(t+4)*h);z=y[a:b]
      if len(z)<400:continue
      P=np.abs(np.fft.rfft(z*1.0,max(4096,len(z))))**2;f=np.fft.rfftfreq(max(4096,len(z)),1/sr);T=P.sum();B=lambda u,v:round(float(P[(f>=u)&(f<v)].sum()/T),3)
      R.append(dict(s=round(a/sr,3),pk=round(q*h/sr,3),e=round(b/sr,3),rise=int((q-s)*5),dur=int((t-q)*5),lv=round(float(d[q]),1),sub=B(20,120),low=B(120,400),mid=B(400,2000),harsh=B(2000,5000),air=B(5000,16000),gap=round(float(d[max(0,s-20):s+1].mean()),1)))
    w=librosa.resample(y[:sr*8],orig_sr=sr,target_sr=16000);w=np.pad(w,(0,max(0,16000-len(w))));w=np.clip(w*.1/(np.sqrt((w**2).mean())+1e-9),-1,1)
    S=M(w.astype(np.float32))[0].numpy();sc=S.max(0) if len(S)<4 else np.sort(S,0)[-3:].mean(0)
    x.update(id=os.path.basename(x['f']).split('_')[0],floor=round(float(floor),1),ev=R,top=[(C[k],round(float(sc[k]),2)) for k in np.argsort(sc)[::-1][:5]]);out.append(x)
  except Exception as ex:pass
json.dump(out,open(f'r{i}.json','w'))
