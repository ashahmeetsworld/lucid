# Sound v4 kit: shape real recordings into voices. No oscillators anywhere: every partial comes from a recording.
import os,json,numpy as np,librosa,soundfile as sf
from pedalboard import Pedalboard,Reverb,Chorus,Phaser,LowpassFilter,HighpassFilter,Limiter,Delay,HighShelfFilter,LowShelfFilter,PitchShift,Compressor
SR=44100;ROOT=os.path.expanduser('~/fs/')
R={x['f'].split('/')[-1].split('_')[0]:x for x in json.load(open(ROOT+'rated.json'))}
NOTE=dict(C=0,Cs=1,D=2,Ds=3,E=4,F=5,Fs=6,G=7,Gs=8,A=9,As=10,B=11)
def board(y,*fx):
  y=np.atleast_2d(np.asarray(y,np.float32));return Pedalboard(list(fx))(y,SR)
def m1(y,*fx):return board(y,*fx)[0].astype(np.float64)
def nrm(y):return y/(np.abs(y).max()+1e-9)
def fade(y,a=.002,r=.05):
  y=y.copy();a=max(1,min(int(a*SR),len(y)//2));r=max(1,min(int(r*SR),len(y)//2));y[:a]*=np.sin(np.linspace(0,np.pi/2,a))**2;y[-r:]*=np.linspace(1,0,r)**2;return y
def src(k,cap=1.5,off=0.,rel=.1,att=.002):
  x=R[str(k)];y,_=librosa.load(ROOT+x['f'],sr=SR,mono=True,offset=x['start']+off,duration=cap)
  return fade(nrm(y-y.mean()),att,min(rel,len(y)/SR*.4))
def shift(y,semi):  # tape style
  if abs(semi)<.01:return y
  n=int(len(y)/2**(semi/12));return np.interp(np.linspace(0,len(y)-1,n),np.arange(len(y)),y if semi<0 else m1(y,LowpassFilter(SR/2/2**(semi/12)*.95)))
def f0(y):
  # strongest stable partial 50-1500 Hz, weighted to the low side
  n=2**17;S=np.abs(np.fft.rfft(y*np.hanning(len(y)),n));f=np.fft.rfftfreq(n,1/SR);b=(f>50)&(f<1500);return float(f[b][np.argmax(S[b]/np.sqrt(f[b]))])
def tune(y,midi,near=True):  # near: keep the octave, only move to the closest matching pitch class
  p=69+12*np.log2(f0(y)/440);d=midi-p
  if near:d=(d+6)%12-6
  return shift(y,d)
def vib(y,rate=4.5,cents=18,rise=0.):
  n=np.arange(len(y));t=n/SR;ph=2*np.pi*np.cumsum(rate*(1+rise*t))/SR;D=(2**(cents/1200)-1)*SR/(2*np.pi*rate);return np.interp(n+D*np.sin(ph),n,y)
def glide(y,a,b,curve=1.):  # pitch glide from a to b semitones
  n=len(y);r=2**((a+(b-a)*np.linspace(0,1,n)**curve)/12);p=np.cumsum(r);p=p[p<n-1];return np.interp(p,np.arange(n),y)
def dec(y,tau):return y*np.exp(-np.arange(len(y))/SR/tau)
def lay(*parts):
  n=max(int(o*SR)+len(p) for p,o,g in parts);y=np.zeros(n)
  for p,o,g in parts:i=int(o*SR);y[i:i+len(p)]+=g*p
  return nrm(y)
def sweep(y,a,b,q=1.):  # filter opening or closing between two low-pass copies
  lo=m1(y,LowpassFilter(a),LowpassFilter(a));hi=m1(y,LowpassFilter(b),LowpassFilter(b));r=np.linspace(0,1,len(y))**q;return lo*(1-r)+hi*r
def breath(y,length=.45,semi=5.,q=2.2):
  # IN: the voice played backwards, rising, opening, then cut dead: something is coming
  z=board(np.pad(y,(0,int(1.6*SR))),HighpassFilter(160),Reverb(room_size=.55,damping=.45,wet_level=1,dry_level=.25,width=1))[0].astype(np.float64)
  n=int(length*SR*1.2);z=z[int(.01*SR):][:n][::-1].copy();z=glide(z,-semi,0);z=sweep(nrm(z),900,9000,1.5);n=len(z);z*=np.linspace(0,1,n)**q;k=int(.012*SR);z[-k:]*=np.linspace(1,0,k);return nrm(z)
def split(y,fc=140):
  from scipy.signal import butter,sosfiltfilt
  lo=sosfiltfilt(butter(4,fc,'low',fs=SR,output='sos'),y);return lo,y-lo
BEAT=60/112
def wet(y,rev=.5,size=.5,damp=.4,shim=.1,dly=.15,wob=.4,air=3.,pre=.02,tail=1.4,dt=(.75,.5),fb=.35,lp=11000,low=1.):
  y=np.pad(np.asarray(y,np.float64),(0,int(tail*SR)));lo,hi=split(y)
  d=board([hi,hi],HighShelfFilter(5000,air*.5),Chorus(rate_hz=.8,depth=.22,centre_delay_ms=7,mix=wob*.6))
  p=np.pad(hi,(int(pre*SR),0))[:len(hi)]
  sp=board([p,p],HighpassFilter(250),Reverb(room_size=size,damping=damp,wet_level=1,dry_level=0,width=1),Chorus(rate_hz=.25,depth=.7,centre_delay_ms=12,feedback=.15,mix=1),Phaser(rate_hz=.13,depth=.6,feedback=.2,mix=wob*.9),HighShelfFilter(6000,air),LowpassFilter(lp))
  o=d+rev*sp+np.stack([lo,lo])*low
  if shim:o=o+shim*board([p,p],HighpassFilter(500),PitchShift(semitones=12),Reverb(room_size=.75,damping=.5,wet_level=1,dry_level=0,width=1),LowpassFilter(min(lp,9000)))
  if dly:
    L=board(hi,HighpassFilter(300),Delay(BEAT*dt[0],fb,1),Chorus(rate_hz=.6,depth=.7,centre_delay_ms=15,mix=1),LowpassFilter(6000))[0];Rr=board(hi,HighpassFilter(300),Delay(BEAT*dt[1],fb,1),Chorus(rate_hz=.5,depth=.7,centre_delay_ms=17,mix=1),LowpassFilter(6000))[0];o=o+dly*np.stack([L,Rr])
  return o
def master(o,rms=-20.,hp=45,cap=2.6,shelf=-2.):
  o=board(o,HighpassFilter(hp),LowShelfFilter(120,shelf),Compressor(threshold_db=-18,ratio=1.7,attack_ms=20,release_ms=220),LowpassFilter(12500)).astype(np.float64)
  if o.shape[0]==1:o=np.repeat(o,2,0)
  o=o[:,:int(cap*SR)];pk=np.abs(o).max();e=np.abs(o).max(0);i=np.where(e>pk*10**(-46/20))[0];o=o[:,:i[-1]+1];f=int(min(.35,o.shape[1]/SR*.35)*SR);o[:,-f:]*=np.linspace(1,0,f)**2
  # loudness of the loudest 400 ms, so short and long sounds sit level
  w=int(.4*SR);p=(o**2).mean(0);c=np.cumsum(np.pad(p,(1,0)));L=max((c[w:]-c[:-w]).max()/w,1e-9) if len(p)>w else p.sum()/w
  o*=10**(rms/20)/np.sqrt(L);pk=np.abs(o).max()
  if pk>.89:o=board(o,Limiter(threshold_db=-1.5,release_ms=80)).astype(np.float64);o*=min(1,.89/np.abs(o).max())
  return o
