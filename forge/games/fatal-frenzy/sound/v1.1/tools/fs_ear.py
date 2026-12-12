import json,os,numpy as np,librosa,warnings;warnings.filterwarnings('ignore')
C=json.load(open('cands.json'));R=[]
SR=44100
for c in C:
    fn='mp3/'+c['mp3'].split('/')[-1]
    if not os.path.exists(fn) or os.path.getsize(fn)<1000: continue
    try: y,_=librosa.load(fn,sr=SR,mono=True,duration=20)
    except Exception: continue
    if len(y)<SR*0.1: continue
    y=y/ (abs(y).max()+1e-9)
    # first event: from first onset to the first 200 ms of near-silence after it (max 4 s)
    env=librosa.feature.rms(y=y,frame_length=1024,hop_length=256)[0];t=np.arange(len(env))*256/SR
    on=np.argmax(env>0.05*env.max());quiet=env<0.012*env.max();end=len(env)
    run=0
    for i in range(on+4,len(env)):
        run=run+1 if quiet[i] else 0
        if run*256/SR>0.2: end=i-run;break
    end=min(end,on+int(4*SR/256));seg=y[on*256:end*256+2048]
    if len(seg)<SR*0.08: continue
    e=librosa.feature.rms(y=seg,frame_length=1024,hop_length=256)[0];pk=int(np.argmax(e))
    dur=len(seg)/SR;S=np.abs(librosa.stft(seg,n_fft=2048,hop_length=512))+1e-9;f=librosa.fft_frequencies(sr=SR,n_fft=2048)
    P=S.sum(1);P/=P.sum()
    low=P[f<150].sum();lowmid=P[(f>=150)&(f<1200)].sum();high=P[f>5000].sum();air=P[f>9000].sum()
    cent=float((f*P).sum());flat=float(np.mean(librosa.feature.spectral_flatness(S=S)))
    tail=float(e[pk:].sum()/(e.sum()+1e-9)) # share of energy after the peak
    after=e[pk+int(0.25*SR/256):];wet=float(after.mean()/e[pk]) if len(after) else 0.0 # how much rings on 250 ms after the peak
    rise=pk/len(e)
    zcr=float(np.mean(librosa.feature.zero_crossing_rate(seg)))
    R.append(dict(c,fn=fn,start=on*256/SR,dur=round(dur,2),low=round(float(low),3),lowmid=round(float(lowmid),3),high=round(float(high),3),air=round(float(air),3),cent=round(cent),flat=round(flat,3),tail=round(tail,2),wet=round(wet,3),rise=round(float(rise),2),zcr=round(zcr,3)))
json.dump(R,open('ear.json','w'),indent=0);print(len(R))
