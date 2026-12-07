import sys; sys.path.insert(0,'/tmp/snd'); sys.path.insert(0,'/tmp/ear'); from sampler import *
import librosa, ear, json
O='/tmp/snd/oap/'; P='/tmp/snd/v03/'; os.makedirs(P,exist_ok=True)
def ld(f,mono=False):
    y,sr=sf.read(O+f,dtype='float32')
    if y.ndim>1 and mono: y=y.mean(1)
    if sr!=SR: y=librosa.resample(y.T,orig_sr=sr,target_sr=SR).T
    return y.astype(np.float64)
def st(y): return np.stack([y,y],1) if y.ndim==1 else y
def filt(y,h=None,l=None):
    y=st(y); return np.stack([ (lp(hp(y[:,c],h) if h else y[:,c],l) if l else (hp(y[:,c],h) if h else y[:,c])) for c in range(2)],1)
def norm_rms(y,target): return y*10**(target/20)/(np.sqrt((y**2).mean())+1e-9)
def norm_pk(y,target): return y*10**(target/20)/(np.abs(y).max()+1e-9)
def save(y,name):
    y=np.clip(y,-.95,.95); sf.write('/tmp/x.wav',y,SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/x.wav','-c:a','libmp3lame','-q:a','3',P+name+'.mp3'],check=True); return P+name+'.mp3'
def fade(y,a=.01,b=.05):
    y=y.copy(); n=len(y); ia=int(a*SR); ib=int(b*SR); y[:ia]*=np.linspace(0,1,ia)[:,None] if y.ndim>1 else np.linspace(0,1,ia); y[n-ib:]*=(np.linspace(1,0,ib)**2)[:,None] if y.ndim>1 else np.linspace(1,0,ib)**2; return y
def place(scene,clip,t,g=1.,pan=0.):
    clip=st(clip); i=int(t*SR); j=min(len(scene),i+len(clip)); c=clip[:j-i]*g
    scene[i:j,0]+=c[:,0]*np.sqrt(.5-pan/2)*1.414; scene[i:j,1]+=c[:,1]*np.sqrt(.5+pan/2)*1.414
def onsets_split(y,minlen=.12,maxlen=.9):
    m=y if y.ndim==1 else y.mean(1)
    on=librosa.onset.onset_detect(y=m.astype(np.float32),sr=SR,units='samples',backtrack=True)
    outs=[]
    for k,a in enumerate(on):
        b=on[k+1] if k+1<len(on) else len(m); b=min(b,a+int(maxlen*SR))
        if b-a>minlen*SR: outs.append(fade(y[a:b],.005,.06))
    return outs
R={}
# 1. creek & rain: same recordings, "just enough" levels
R['creek']=save(filt(ld('WATRFlow_CreekInWoods_LOOP_01.ogg'),60,5000)*0+norm_rms(filt(ld('WATRFlow_CreekInWoods_LOOP_01.ogg'),60,5000),-41),'creek-v0.3')
R['rain']=save(norm_rms(filt(ld('RAINVege_ForestRain_LOOP_01.ogg'),80,5500),-43),'rain-v0.3')
# 2. gentle leaves: the wind recording with its rumble (the 'waves') removed, very soft
w=filt(ld('WINDVege_LightWindTreesBirds_LOOP_01.ogg'),650,4200); R['leaves']=save(norm_rms(w,-45),'leaves-breeze-v0.3')
# 3. single sounds cut from the recordings using the ear's per-moment hearing
fl=ld('AMBForst_Forest_LOOP_01.ogg',True); cr=fade(fl[int(18.3*SR):int(19.6*SR)],.03,.2); cr=hp(cr,1500)
ng=ld('AMBForst_Night_LOOP_01.ogg',True); owl=fade(ng[int(18.1*SR):int(20.3*SR)],.05,.3); owl=lp(owl,3000)
sf.write('/tmp/cr.wav',cr,SR); sf.write('/tmp/owl.wav',owl,SR)
birds=[fade(ld(f'AMBForst_ForestBirds_OS_0{i}.ogg',True),.01,.3) for i in (1,2,3)]
# night scene: lots of space. one cricket off to the left, chirping in a loose rhythm; an owl far away, once
S=np.zeros((int(32*SR),2)); t=.5
while t<31: place(S,cr,t,g=1.,pan=-.5); t+=rng.uniform(1.6,3.2)
place(S,owl,12,g=.5,pan=.6); place(S,owl,26,g=.4,pan=.6)
R['night']=save(norm_pk(S,-26),'night-quiet-v0.3')
# day scene: leaves breeze + a single bird now and then
D=norm_rms(w[:int(32*SR)],-47).copy(); 
for k,tt in enumerate([4,13,23]): place(D,lp(birds[k%3],6000),tt,g=10**(-30/20)/(np.abs(birds[k%3]).max()+1e-9),pan=[-.4,.5,.1][k])
R['day']=save(D,'outlands-day-v0.3')
# 4. hens: one cluck at a time, from where the hen stands
ch=ld('BIRDFowl_Chicken_OS_01.ogg',True); cl=onsets_split(ch,.1,.7); print('clucks',len(cl),[round(len(c)/SR,2) for c in cl])
H=np.zeros((int(14*SR),2)); t=.4; k=0
while t<13: place(H,lp(cl[k%len(cl)],6500),t,g=1,pan=[-.3,.2,.5][k%3]); t+=rng.uniform(1.8,3.5); k+=1
R['hens']=save(norm_pk(H,-22),'hens-v0.3')
# hit squawk (placeholder until a real one is found): the sharpest cluck, a touch higher and quicker
sharp=max(cl,key=lambda c:np.abs(c).max()); hit=librosa.effects.pitch_shift(sharp.astype(np.float32),sr=SR,n_steps=3); hit=fade(hit[:int(.45*SR)],.003,.1)
X=np.zeros((int(3*SR),2)); place(X,hit,.3); place(X,cl[0],1.4,g=.6)
R['hen_hit']=save(norm_pk(X,-18),'hen-hit-placeholder-v0.3')
json.dump(R,open('/tmp/snd/v03/amb.json','w'))
