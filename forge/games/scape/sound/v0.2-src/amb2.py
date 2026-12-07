import sys; sys.path.insert(0,'/tmp/snd'); from sampler import *
import librosa
O='/tmp/snd/oap/'; P='/tmp/snd/page/'
def ld(f):
    y,sr=sf.read(O+f,dtype='float32')
    if sr!=SR: y=librosa.resample(y.T,orig_sr=sr,target_sr=SR).T
    if y.ndim==1: y=np.stack([y,y],1)
    return y.astype(np.float64)
def soften(y,lpf=6500,hpf=60):
    return np.stack([lp(hp(y[:,c],hpf),lpf,2) for c in range(2)],1)
def out(y,name,target):
    rms=np.sqrt((y**2).mean()); y=y*10**(target/20)/(rms+1e-9); y=np.clip(y,-.95,.95)
    sf.write('/tmp/x.wav',y,SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/x.wav','-c:a','libvorbis','-q:a','4',P+name+'.ogg'],check=True)
# loops: keep whole (they are seamless loops), soften the hard top, level quietly
amb={'creek-v0.2':('WATRFlow_CreekInWoods_LOOP_01.ogg',5200,-34),
     'night-forest-v0.2':('AMBForst_Night_LOOP_01.ogg',7000,-34),
     'forest-day-v0.2':('AMBForst_Forest_LOOP_01.ogg',7000,-34),
     'wind-trees-birds-v0.2':('WINDVege_LightWindTreesBirds_LOOP_01.ogg',6000,-35),
     'farm-hens-v0.2':('AMBFarm_FarmGeneric_LOOP_01.ogg',7000,-33),
     'rain-wood-v0.2':('RAINVege_ForestRain_LOOP_01.ogg',6000,-35)}
for n,(f,l,t) in amb.items(): out(soften(ld(f),l),n,t)
# footsteps: real takes rotated, a relaxed walk (~1.9 steps/s), quiet
for surf,key in [('grass','Grass'),('dirt','Dirt'),('stone','Concrete'),('wood','Wood')]:
    takes=[ld(f'FEETHmn_Shoe{key}Walk_OS_0{i}.ogg') for i in range(1,6)]
    T=np.zeros((int(5*SR),2)); t=.2; k=0
    while t<4.4:
        s=takes[k%5]*(0.8+0.2*rng.random()); i=int(t*SR); j=min(len(T),i+len(s)); T[i:j]+=s[:j-i]; t+=.52+rng.uniform(-.03,.03); k+=1
    out(soften(T,7500,80),f'steps-{surf}-v0.2',-30)
