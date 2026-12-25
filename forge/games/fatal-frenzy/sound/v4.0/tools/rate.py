import sys,os,json,re,csv,numpy as np
os.environ["TF_CPP_MIN_LOG_LEVEL"]="3";os.environ["CUDA_VISIBLE_DEVICES"]=""
import tensorflow as tf;tf.config.threading.set_intra_op_parallelism_threads(1);tf.config.threading.set_inter_op_parallelism_threads(1)
E=os.path.expanduser('~/ear');sys.path.insert(0,E);import librosa,params as yp,yamnet as ym
M=ym.yamnet_frames_model(yp.Params());M.load_weights(E+'/yamnet.h5');C=[r["display_name"] for r in csv.DictReader(open(E+'/yamnet_class_map.csv'))]
os.chdir(os.path.expanduser('~/fs'));i,n=int(sys.argv[1]),int(sys.argv[2]);out=[]
for x in json.load(open('all.json'))[i::n]:
  try:
    long=x['role']=='arena';y,sr=librosa.load(x['f'],sr=44100,mono=True,duration=40 if long else 20)
    pk0=np.abs(y).max()
    if pk0<1e-3:continue
    y=y/pk0;s=0
    if not long:
      s=max(0,int(np.argmax(np.abs(y)>0.08))-220);y=y[s:s+int(3.5*sr)]
    e=np.sqrt(np.convolve(y**2,np.ones(1024)/1024,'same')[::512]+1e-12);ed=20*np.log10(e/e.max())
    S=np.abs(librosa.stft(y,n_fft=4096,hop_length=2048))**2;f=librosa.fft_frequencies(sr=sr,n_fft=4096);T=S.sum()+1e-12;P=S.sum(1);b=lambda a,c:round(float(P[(f>=a)&(f<c)].sum()/T),3)
    ch=librosa.feature.chroma_stft(S=S,sr=sr).mean(1)
    # tonal: share of energy in the 6 strongest narrow peaks
    pi=np.argsort(P)[::-1][:12];ton=float(P[pi].sum()/T)
    w=librosa.resample(y,orig_sr=sr,target_sr=16000);w=np.pad(w,(0,max(0,16000-len(w))));w=np.clip(w*0.1/(np.sqrt((w**2).mean())+1e-9),-1,1)
    sc=M(w.astype(np.float32))[0].numpy().mean(0)
    x.update(start=round(s/sr,3),len=round(len(y)/sr,2),low=b(20,250),mid=b(250,2000),hi=b(2000,6000),air=b(6000,22050),cent=int((P*f).sum()/P.sum()),ton=round(ton,2),pc=int(ch.argmax()),atk=round(float(e.argmax()*512/sr),2),sust=round(float((ed>-12).mean()),2),var=round(float(ed.std()),1),pk=round(float(pk0),2),top=[(C[k],round(float(sc[k]),2)) for k in np.argsort(sc)[::-1][:5]]);out.append(x)
  except Exception as ex:pass
json.dump(out,open(f'r{i}.json','w'));print(i,len(out))
