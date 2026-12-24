import sys,os,json,csv,numpy as np
os.environ["TF_CPP_MIN_LOG_LEVEL"]="3"
sys.path.insert(0,'/home/user/ear')
import librosa,params as yp,yamnet as ym
P=yp.Params();M=ym.yamnet_frames_model(P);M.load_weights('/home/user/ear/yamnet.h5')
C=[r["display_name"] for r in csv.DictReader(open('/home/user/ear/yamnet_class_map.csv'))]
WATCH=['Dubstep','Distortion','Drum and bass','Speech','Hi-hat','Snare drum','Cymbal','Clapping','Mechanisms','Beep, bleep','Siren','Alarm','Explosion','Gunshot, gunfire','Laser','Whoosh, swoosh, swish','Synthesizer','House music','Electronic music','Ambient music','Bass drum','Drum','Music','Techno','Electronic dance music','Thump, thud','Boom','Rumble','Static','White noise','Noise','Buzz','Squeal','Engine','Vehicle','Glass','Bell','Chime','Organ','Electronic organ','Piano','Guitar','Singing','Animal','Video game music','Sine wave','Throbbing','Hum','Reverberation','Echo']
IDX={w:C.index(w) for w in WATCH if w in C}
CH=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B']
def first_event(y,sr,cap):
    a=np.abs(y);pk=a.max()+1e-9;i=int(np.argmax(a>0.08*pk));s=max(0,i-int(0.005*sr))
    seg=y[s:s+int(cap*sr)]
    # end when the tail stays below -45 dB of peak for 0.3 s
    e=librosa.feature.rms(y=seg,frame_length=2048,hop_length=512)[0];thr=e.max()*10**(-45/20)
    below=np.where(e<thr)[0];end=len(seg)
    for b in below:
        if np.all(e[b:b+26]<thr): end=b*512;break
    return s,seg[:max(end,int(0.12*sr))]
def feats(y,sr):
    S=np.abs(librosa.stft(y,n_fft=4096,hop_length=1024))**2;f=librosa.fft_frequencies(sr=sr,n_fft=4096);tot=S.sum()+1e-12
    band=lambda a,b:float(S[(f>=a)&(f<b)].sum()/tot)
    cent=float(np.median(librosa.feature.spectral_centroid(S=np.sqrt(S),sr=sr)[0]))
    flat=float(np.median(librosa.feature.spectral_flatness(S=np.sqrt(S))[0]))
    ch=librosa.feature.chroma_stft(S=S,sr=sr).mean(1);
    return dict(low=round(band(20,300),3),mid=round(band(300,2000),3),pres=round(band(2000,4000),4),bright=round(band(4000,22050),4),cent=int(cent),flat=round(flat,4),chroma=[round(float(v),3) for v in ch])
def listen(path,cap=None):
    y,sr=librosa.load(path,sr=44100,mono=True,duration=(None if cap is None else 60))
    s=0
    if cap: s,y=first_event(y,sr,cap)
    y16=librosa.resample(y,orig_sr=sr,target_sr=16000);y16=y16*(10**(-20/20)/(np.sqrt(np.mean(y16**2))+1e-9))
    if len(y16)<16000: y16=np.pad(y16,(0,16000-len(y16)))
    sc,emb,_=M(np.clip(y16,-1,1).astype(np.float32));sc=sc.numpy();m=sc.mean(0);mx=sc.max(0)
    d=dict(file=path,start=round(s/sr,3),dur=round(len(y)/sr,2),top=[(C[i],round(float(m[i]),3)) for i in np.argsort(m)[::-1][:6]],
      cls={w:[round(float(m[i]),3),round(float(mx[i]),3)] for w,i in IDX.items()},emb=[round(float(v),4) for v in emb.numpy().mean(0)])
    d.update(feats(y,sr));return d
if __name__=='__main__':
    mode=sys.argv[1];out=[]
    for p in sys.argv[2:]:
        try: out.append(listen(p,None if mode=='ref' else 3.0))
        except Exception as e: print('ERR',p,e,file=sys.stderr)
    json.dump(out,sys.stdout)
