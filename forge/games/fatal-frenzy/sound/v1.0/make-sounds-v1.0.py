# Fatal Frenzy fight sounds v1.0: built only from CC0 drum-machine recordings (MckAudio/MckSamplePacks, CC0 1.0),
# cut, pitched, reversed, layered and run through a cymbal-made reverb and gentle tape saturation. No synthesised oscillators.
import numpy as np, glob, os, sys
from scipy.signal import butter, sosfilt, fftconvolve
SR=44100; SRC='/home/user/snd/src/'; OUT='/home/user/snd/out/'
def L(name):
    f=glob.glob(SRC+'*'+name+'*.f32'); assert f, name
    x=np.fromfile(sorted(f)[0],'<f4').astype(np.float64)
    th=abs(x).max()*0.003; i=np.argmax(abs(x)>th); j=len(x)-np.argmax(abs(x[::-1])>th)
    return x[i:j]/abs(x).max()
def cut(x,s): return x[:int(s*SR)]
def fade(x,fi=0.002,fo=0.05):
    x=x.copy();a=int(fi*SR);b=min(len(x),int(fo*SR))
    if a: x[:a]*=np.linspace(0,1,a)
    if b: x[-b:]*=np.linspace(1,0,b)**2
    return x
def pitch(x,r): n=int(len(x)/r); return np.interp(np.arange(n)*r,np.arange(len(x)),x)
def sweep(x,r0,r1,curve=1.0):
    # time-varying playback rate from r0 to r1 (a tape-style pitch bend)
    out=[];p=0.0;n=len(x)
    est=int(n/min(r0,r1))+1;t=np.linspace(0,1,est)**curve;rates=r0+(r1-r0)*t
    pos=np.cumsum(rates);pos=pos[pos<n-1]
    return np.interp(pos,np.arange(n),x)
def rev(x): return x[::-1].copy()
def filt(x,fc,kind='low',o=2): return sosfilt(butter(o,fc/(SR/2),kind,output='sos'),x)
def lpsweep(x,f0,f1,n=12):
    # filter sweep by crossfading a few fixed filters
    seg=np.array_split(np.arange(len(x)),n);out=np.zeros_like(x)
    fs=np.geomspace(f0,f1,n)
    for k,ix in enumerate(seg):
        y=filt(x,min(fs[k],20000),'low');out[ix]=y[ix]
    return out
def sat(x,d=1.5): return np.tanh(x*d)/np.tanh(d)
def wow(x,depth=0.0015,rate=0.9):
    t=np.arange(len(x));d=depth*SR*(1+np.sin(2*np.pi*rate*t/SR))
    return np.interp(np.clip(t-d,0,len(x)-1),np.arange(len(x)),x)
def mix(*parts):
    n=max(int(o*SR)+len(x) for x,g,o in parts);y=np.zeros(n)
    for x,g,o in parts: s=int(o*SR);y[s:s+len(x)]+=x*g
    return y
# the reverb is a real crash cymbal tail, darkened: a shimmering plate made from a recording
IR_PLATE=None;IR_GONG=None
def irs():
    global IR_PLATE,IR_GONG
    c=L('909_Crash_Cymbal');c=filt(c,6500,'low',2)*np.exp(-np.arange(len(c))/(SR*0.55));IR_PLATE=c/np.sqrt((c**2).sum())
    g=L('Gong');g=filt(g,2500,'low',2)*np.exp(-np.arange(len(g))/(SR*0.9));IR_GONG=g/np.sqrt((g**2).sum())
def verb(x,wet=0.3,ir='plate',tail=1.0):
    h=IR_PLATE if ir=='plate' else IR_GONG;h=h[:int(tail*SR)].copy();h*=np.linspace(1,0,len(h))**1.5
    w=fftconvolve(x,h);w*=np.sqrt((x**2).sum()/max(1e-9,(w**2).sum()))
    y=np.zeros(len(w));y[:len(x)]+=x*(1-wet*0.5);y+=w*wet;return y
CUR={}
def master(x,lp=10000,drive=1.3,peak=0.89,hiss=0.0):
    x=filt(x,28,'high',2);x=filt(x,lp,'low',CUR.get('o',2))
    if CUR.get('wow'):x=wow(x,CUR['wow'],0.7)
    hiss=hiss or CUR.get('hiss',0)
    if hiss: h=L('808_Maracas_Long');h=np.resize(filt(h,5000,'low'),len(x));x=x+h*hiss*np.linspace(1,0.2,len(x))
    x=sat(x/abs(x).max(),drive);x=fade(x,0.001,0.03)
    return x/abs(x).max()*peak
irs()
TAKES={
 # A dust: noir, dry and dark, 808 body, short room
 'A':dict(lp=5200,drive=2.0,wet=0.07,warp=0.0,hiss=0.0,bright=0.0,o=4,wow=0),
 # B glow: brighter synthetic edge, wider shimmer, risers sweep up
 'B':dict(lp=13000,drive=1.15,wet=0.34,warp=0.3,hiss=0.0,bright=1.6,o=2,wow=0),
 # C warp: psychic eruption, pitch bends, tape wobble, gong space and inverted swells
 'C':dict(lp=8500,drive=1.4,wet=0.45,warp=1.0,hiss=0.0,bright=0.6,o=2,wow=0.0025),
}
def build(T):
    p=TAKES[T];CUR.clear();CUR.update(o=p['o'],wow=p['wow'],hiss=p['hiss']);W=p['warp'];br=p['bright'];wet=p['wet'];S={}
    kick8=L('808_Bass_Drum_Long_1');kick9=L('909_Bass_Drum_1');atk9=L('909_AttackBD_1')
    rim9=L('909_Rim_Shot');rim7=L('707_Rim_Shot_Short');clap8=L('808_Hand_Clap');clap9=L('909_Hand_Clap');nclap=L('808_Noise_Clap_Long')
    hat=L('909_Closed_HiHat_Short');snap=L('808_Finger_Snap');crash=L('909_Crash_Cymbal');rcym=L('Reverse_Cymbal');rclap=L('Reverse_Clap');rsn=L('Reverse_Snare')
    fm=L('FM_Percussion_1');fm2=L('FM_Percussion_3');hq=L('High_Q');storm=L('Storm');slide=L('Bass_Slide');glass=L('Glass_Crash');ntom=L('808_NoiseTom_Low');tomL=L('808_Low_Tom_Long')
    # light: a dry tick with a little 808 thump under it
    body=fade(cut(pitch(kick8,1.6),0.12),0.001,0.06)
    S['light']=master(mix((fade(cut(rim7 if T=='A' else rim9,0.09)),0.8,0),(fade(cut(hat,0.05)),0.25*br,0.003),(body,0.6,0),(fade(cut(fm,0.08)),0.25*br,0),(fade(cut(sweep(cut(rim9,0.15),1.0,0.6),0.12)),0.5*W,0)),p['lp'],p['drive'],0.62)
    # heavy: 909 punch, clap crack, short space
    hv=mix((fade(cut(kick9,0.35)),1.0,0),(fade(cut(atk9,0.06)),0.5,0),(fade(cut(clap9,0.25)),0.55,0.004),(fade(cut(pitch(fm2,0.8),0.2)),0.3*br,0))
    if W: hv=mix((hv,1,0),(fade(cut(sweep(cut(tomL,0.5),1.0,0.55),0.4)),0.35*W,0.01))
    hv=verb(hv,wet*0.8,'plate' if W<1 else 'gong',0.6)
    if W>=1: hv=mix((hv,1,0),(fade(rev(cut(verb(fade(cut(clap9,0.15)),0.9,'gong',0.4),0.3)),0.1,0.003),0.35,0.25))
    S['heavy']=master(hv,p['lp'],p['drive'],0.8)
    # special: a glassy synthetic smack
    sp=mix((fade(cut(pitch(hq,1.2),0.35)),0.7,0),(fade(cut(kick9,0.3)),0.8,0),(fade(cut(snap,0.12)),0.4,0.002),(fade(cut(pitch(glass,1.4),0.3)),0.25*br,0))
    S['special']=master(verb(sp,wet,'plate',0.7),p['lp'],p['drive'],0.78)
    # block: dry, muted, high passed
    S['block']=master(filt(mix((fade(cut(rim7,0.09)),0.9,0),(fade(cut(pitch(clap8,1.3),0.12)),0.4,0),(fade(cut(pitch(kick9,1.8),0.1)),0.3,0)),300,'high'),p['lp']*0.8,1.2,0.5)
    # launch: explosive boom, then the inverted beat: a reversed swell that sucks back in and stops dead
    boom=mix((fade(cut(sweep(kick8,1.0,0.6-0.15*W),1.1),0.001,0.4),1.0,0),(fade(cut(kick9,0.3)),0.7,0),(fade(cut(nclap,0.5)),0.5,0.003),(fade(cut(crash,0.9),0.001,0.5),0.3,0.01))
    suck=fade(rev(cut(verb(fade(cut(clap9,0.2)),0.9,'plate' if W<1 else 'gong',0.6),0.55)),0.15,0.004)
    S['launch']=master(mix((verb(boom,wet,'plate',0.8),1.0,0),(suck,0.45+0.3*W,0.42)),p['lp'],p['drive'],0.95)
    # counter: snap reversal
    S['counter']=master(mix((fade(rev(cut(rsn,0.25)[::-1]) if False else cut(rclap,0.35)[-int(0.25*SR):],0.05,0.002),0.6,0),(fade(cut(kick9,0.3)),0.9,0.25),(fade(cut(snap,0.1)),0.6,0.25)),p['lp'],p['drive'],0.8)
    # charge: synthetic charge-up (frenzy ready): a low tom bent up into a reversed cymbal, filter opening
    ch=mix((fade(sweep(cut(tomL,0.9),0.5,1.6+0.6*br,1.6),0.05,0.05),0.6,0),(fade(rcym[-int(1.0*SR):],0.3,0.01),0.5,0),(fade(cut(pitch(fm,0.5),0.6),0.2,0.2),0.2*br,0.3))
    S['charge']=master(lpsweep(verb(ch,wet*0.6,'plate',0.6),500,p['lp']),p['lp'],p['drive'],0.6)
    # frenzy: the eruption. riser compressed into half a second, then the big bloom
    rise=fade(lpsweep(rcym[-int(0.5*SR):],600,9000),0.1,0.005)
    S['frenzy']=master(mix((rise,0.6,0),(verb(boom,wet+0.15,'gong' if W>0.5 else 'plate',1.5),1.0,0.48),(fade(cut(sweep(slide,1.2,0.7),0.8)),0.3*(0.5+W),0.5)),p['lp'],p['drive'],0.95)
    # invert: the beat drops out of the world for a frame: a sub thump and the room turned inside out
    inv=mix((fade(cut(pitch(kick8,0.75),0.6),0.001,0.3),0.9,0),(fade(rev(cut(verb(fade(cut(snap,0.1)),1.0,'gong',0.6),0.4)),0.2,0.003),0.35,0.02))
    S['invert']=master(filt(inv,3500,'low'),p['lp'],1.2,0.8)
    # finisher: long reversed swell, a stacked hit, and a wide psychic tail
    fin_hit=mix((boom,1.0,0),(fade(cut(pitch(glass,0.8),0.8)),0.35*br,0),(fade(cut(clap8,0.3)),0.6,0.002),(fade(cut(sweep(storm,0.9,0.5),1.5),0.01,0.8),0.35*(0.4+W),0.02))
    S['finisher']=master(mix((fade(rev(cut(verb(fade(cut(crash,0.8)),1.0,'plate',1.0),0.9)),0.4,0.002),0.6,0),(verb(fin_hit,wet+0.2,'gong',2.0),1.0,0.88)),p['lp'],p['drive'],0.98)
    # ko: off the blast line
    S['ko']=master(mix((verb(boom,wet+0.1,'gong',1.2),0.9,0),(fade(cut(sweep(slide,1.0,0.5),0.9)),0.35,0.05)),p['lp'],p['drive'],0.9)
    return S
if __name__=='__main__':
    import subprocess
    for T in TAKES:
        S=build(T)
        for k,x in S.items():
            raw=OUT+f'{T}_{k}.f32';(x.astype('<f4')).tofile(raw)
            subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i',raw,'-c:a','libmp3lame','-b:a','96k',OUT+f'{T}_{k}.mp3'],check=True)
            subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i',raw,OUT+f'{T}_{k}.wav'],check=True)
            os.remove(raw)
            spec=np.abs(np.fft.rfft(x));fr=np.fft.rfftfreq(len(x),1/SR);hi=spec[fr>6000].sum()/spec.sum()
            print(T,k,f'{len(x)/SR:.2f}s','hi>6k',f'{hi:.2f}')
