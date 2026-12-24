import json,numpy as np,soundfile as sf,subprocess,base64,librosa
from pedalboard import Pedalboard,Reverb,Delay,Chorus,Phaser,Compressor,Limiter,LowpassFilter,HighpassFilter,HighShelfFilter,PitchShift,Gain
from scipy.signal import butter,sosfiltfilt,sosfilt
SR=44100;BEAT=60/112
def ld(p):
  y,_=librosa.load(p,sr=SR,mono=True);return y/(np.abs(y).max()+1e-9)*0.8
def split(y,fc=150):
  lo=sosfiltfilt(butter(8,fc,'low',fs=SR,output='sos'),y);return lo,y-lo
def st(x):return np.stack([x,x]).astype(np.float32)
def ether(y,rev=0.35,shim=0.12,dly=0.18,wob=0.5,tail=2.2,soft=0,pump=0.22,lp=12000):
  y=np.pad(y,(0,int(tail*SR)))
  if soft: n=int(soft*SR);y[:n]*=np.sin(np.linspace(0,np.pi/2,n))**2
  lo,hi=split(y)
  dry=Pedalboard([HighShelfFilter(cutoff_frequency_hz=2000,gain_db=2),Chorus(rate_hz=0.7,depth=0.25,centre_delay_ms=7,feedback=0.0,mix=wob*0.6)])(st(hi),SR)  # tape wobble
  pre=np.pad(hi,(int(0.045*SR),0))[:len(hi)]  # pre-delay keeps the hit clear
  space=Pedalboard([HighpassFilter(300),Reverb(room_size=0.62,damping=0.72,wet_level=1.0,dry_level=0,width=1.0),Chorus(rate_hz=0.22,depth=0.7,centre_delay_ms=12,feedback=0.2,mix=1.0),Phaser(rate_hz=0.12,depth=0.8,feedback=0.3,mix=0.5),LowpassFilter(5500)])(st(pre),SR)
  shimmer=Pedalboard([HighpassFilter(500),PitchShift(semitones=12),Reverb(room_size=0.8,damping=0.6,wet_level=1.0,dry_level=0,width=1.0),LowpassFilter(7000)])(st(pre),SR)
  L=Pedalboard([HighpassFilter(350),Delay(delay_seconds=BEAT*0.75,feedback=0.42,mix=1.0),Chorus(rate_hz=0.6,depth=0.8,centre_delay_ms=15,mix=1.0),LowpassFilter(3500)])(st(hi),SR)[0]
  R=Pedalboard([HighpassFilter(350),Delay(delay_seconds=BEAT*1.0,feedback=0.38,mix=1.0),Chorus(rate_hz=0.5,depth=0.8,centre_delay_ms=17,mix=1.0),LowpassFilter(3500)])(st(hi),SR)[1]
  wet=rev*space+shim*shimmer+dly*np.stack([L,R])
  t=(np.arange(wet.shape[1])/SR)%BEAT;wet*=(1-pump*(1-np.exp(-t/0.01))*np.exp(-t/0.15))[None,:]
  out=dry+wet+st(lo)
  out=Pedalboard([Compressor(threshold_db=-18,ratio=1.8,attack_ms=20,release_ms=200),LowpassFilter(lp),Limiter(threshold_db=-2)])(out.astype(np.float32),SR)
  e=np.abs(out).max(0);idx=np.where(e>10**(-52/20))[0];out=out[:,:idx[-1]+1]
  f=int(0.2*SR);out[:,-f:]*=np.linspace(1,0,f)[None,:]**2
  return out.T
def whoosh(src,length=0.5,hit=None,hitgain=0.5,up=True):
  # reversed spacey tail with an opening filter, one beat long, optional soft beat at the end
  _,hi=split(src);x=np.pad(hi,(0,int(3*SR)))
  w=Pedalboard([HighpassFilter(400),Reverb(room_size=0.7,damping=0.6,wet_level=1.0,dry_level=0,width=1.0),Chorus(rate_hz=1.2,depth=0.6,centre_delay_ms=10,mix=1.0)])(st(x),SR)
  w=w[:,int(0.03*SR):int(0.03*SR)+int(length*SR)][:,::-1].copy()
  # filter opens as it rises: blend dark->bright copies
  dark=Pedalboard([LowpassFilter(700)])(w.astype(np.float32),SR);r=np.linspace(0,1,w.shape[1])**1.5
  w=dark*(1-r)+w*r
  w*=(np.linspace(0,1,w.shape[1])**2.5)[None,:]
  w=w/(np.abs(w).max()+1e-9)*0.8
  if hit is not None:
    h=hit[:int(0.25*SR)]*hitgain;f=int(0.08*SR);h=h.copy();h[-f:]*=np.linspace(1,0,f)
    o=np.zeros((2,w.shape[1]+len(h)),np.float32);o[:,:w.shape[1]]+=w;o[:,w.shape[1]:]+=st(h);w=o
  w=Pedalboard([Limiter(threshold_db=-2)])(w.astype(np.float32),SR)
  return w.T
