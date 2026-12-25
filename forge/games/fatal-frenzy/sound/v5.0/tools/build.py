import json,glob,os,subprocess,sys,numpy as np,soundfile as sf
from scipy import signal as S
SR=48000;DUR=10.5;N=int(SR*DUR);FPS=60
LIB={x['id']:x for x in json.load(open('/root/v5/lib.json'))}
LOG=json.load(open('/tmp/v5/a/log.json'));cache={};used={};marks=[]
def load(i):
  if i not in cache:
    p=[q for d in('/root/v5/mp3','/root/fs/mp3') for q in glob.glob(f'{d}/{i}*')][0]
    raw=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    cache[i]=np.frombuffer(raw,'f4').astype(float)
  used[i]=LIB[i]['title'];return cache[i]
def bq(kind,f0,g=0,Q=.7):
  A=10**(g/40);w=2*np.pi*f0/SR;al=np.sin(w)/(2*Q);c=np.cos(w)
  if kind=='pk':b=[1+al*A,-2*c,1-al*A];a=[1+al/A,-2*c,1-al/A]
  if kind=='hs':
    r=2*np.sqrt(A)*al;b=[A*((A+1)+(A-1)*c+r),-2*A*((A-1)+(A+1)*c),A*((A+1)+(A-1)*c-r)];a=[(A+1)-(A-1)*c+r,2*((A-1)-(A+1)*c),(A+1)-(A-1)*c-r]
  return np.array(b)/a[0],np.array(a)/a[0]
KB=bq('hs',1680,4,.71);KH=S.butter(2,38,'hp',fs=SR)
kw=lambda x:S.lfilter(*KH,S.lfilter(*KB,x))
def env(x,ms):
  n=max(1,int(SR*ms/1000));return np.sqrt(np.convolve(x*x,np.ones(n)/n,'same'))
def filt(x,hp,lp):
  if hp:x=S.sosfilt(S.butter(2,hp,'hp',fs=SR,output='sos'),x)
  if lp:x=S.sosfilt(S.butter(2,lp,'lp',fs=SR,output='sos'),x)
  return x
def grain(i,k=0,hp=45,lp=7000,rate=1.,pre=10,tail=90,whoosh=False,late=0,mx=None):
  """one real event, loudness-normalised. returns samples and the index that must land on the frame"""
  x=load(i);e=LIB[i]['ev'][k];pk=e['pk']
  a=int(max(0,(e['s']-.03 if whoosh else pk-.06))*SR);b=int(min(len(x)/SR,e['e']+tail/1000)*SR)
  g=x[a:b].copy()
  if rate!=1:g=S.resample(g,int(len(g)/rate))
  g=filt(np.r_[np.zeros(480),g,np.zeros(480)],hp,lp)
  v=env(g,3);
  if whoosh:anchor=int(np.argmax(env(g,25)))
  else:
    c0=int((pk-a/SR)/rate*SR)+480;lo,hi=max(0,c0-3200),min(len(v),c0+1200);m=v[lo:hi].max()
    anchor=lo+int(np.argmax(v[lo:hi]>m*(.95 if late else .35)))   # attack = first time it passes -9 dB of the peak
    st=max(0,anchor-int(pre*SR/1000));g=g[st:];anchor-=st
  if mx:g=g[:anchor+int(mx*SR/1000)]
  n=min(len(g)//3,int(SR*(.012 if whoosh else .004)));g[:n]*=np.hanning(2*n)[:n]
  n=min(len(g)//2,int(SR*.06));g[-n:]*=np.hanning(2*n)[n:]
  return g/(env(kw(g),20).max()+1e-9),anchor
hitbus=np.zeros((N+SR*3,2));movbus=np.zeros((N+SR*3,2));sendh=np.zeros(N+SR*3);duck=[]
def panof(fr,who):
  x=LOG[min(fr,len(LOG)-1)]['F'][who]['x'];o=LOG[min(fr,len(LOG)-1)]['F'][1-who]['x']
  return float(np.clip((x-o)/900,-.28,.28))   # camera follows both, so pan by who is on which side
def put(bus,fr,i,k,db,pan=0,send=-9,dly=0,**kw_):
  g,a=grain(i,k,**kw_);g=g*10**(db/20)
  t=int(round(fr/FPS*SR))+int(dly*SR/1000)+int(.002*SR);s=t-a
  if s<0:g=g[-s:];s=0
  if s>=N:return
  g=g[:len(bus)-s];th=(pan+1)*np.pi/4
  bus[s:s+len(g),0]+=g*np.cos(th)*1.414;bus[s:s+len(g),1]+=g*np.sin(th)*1.414
  sendh[s:s+len(g)]+=g*10**(send/20)
H=lambda *a,**k:put(hitbus,*a,**k)
M=lambda *a,**k:put(movbus,*a,**k)
def contact(fr,what):marks.append((fr,what))

exec(open('/root/v5/score.py').read())

# ---- mix
def ir(rt=.75,seed=5):
  r=np.random.default_rng(seed);n=int(SR*1.3);t=np.arange(n)/SR;o=np.zeros((n,2))
  for c in(0,1):
    lo=filt(r.standard_normal(n),180,1400)*10**(-3*t/rt)
    hi=filt(r.standard_normal(n),1400,4500)*10**(-3*t/(rt*.55))
    y=(lo+.4*hi)*np.clip((t-.012)/.02,0,1)
    # early reflections off timber and plaster: soft little smears, never bare clicks
    er=np.zeros(n)
    for d,gg in((13,.9),(19,.75),(27,.62),(36,.5),(47,.4),(61,.3)):
      m=int(.005*SR);q=int(SR*(d+c*1.7)/1000);er[q:q+m]+=gg*r.standard_normal(m)*np.hanning(m)
    y+=filt(er,150,3800)*1.6
    o[:,c]=y
  return o/np.sqrt((o**2).sum(0)).mean()
R=ir();wet=np.stack([S.fftconvolve(sendh,R[:,c])[:len(sendh)] for c in(0,1)],1)
wet=S.sosfilt(S.butter(2,140,'hp',fs=SR,output='sos'),wet,axis=0)
g=np.ones(len(movbus))
for fr,db,ms in duck:
  s=int(fr/FPS*SR);n=int(ms*SR/1000);c=np.r_[np.linspace(0,1,int(.012*SR)),np.ones(n),np.linspace(1,0,int(.18*SR))];s-=int(.012*SR)
  g[s:s+len(c)]=np.minimum(g[s:s+len(c)],10**(-db*c/20))
mix=hitbus+movbus*g[:,None]+wet*WET
bed=load('413596')[SR*2:SR*2+2*len(mix)];bed=np.stack([bed[:len(mix)],bed[len(mix)//2:len(mix)//2+len(mix)]],1) if len(bed)>=1.5*len(mix) else np.stack([np.resize(bed,len(mix))]*2,1)
bed=S.sosfilt(S.butter(2,[90,1800],'bp',fs=SR,output='sos'),bed,axis=0);bed/=np.sqrt((bed**2).mean());mix+=bed*10**(BED/20)*g[:,None]
for a in(bq('pk',130,-5,.6),bq('pk',240,-2,.8),bq('pk',1500,3.5,.5),bq('pk',3300,-1.5,.9)):mix=S.lfilter(*a,mix,axis=0)
# only when 2-5 kHz pushes past its limit does it come down
bnd=S.sosfiltfilt(S.butter(2,[2000,5200],'bp',fs=SR,output='sos'),mix,axis=0)
e=env(bnd.mean(1),6);lim=np.percentile(e[:N][e[:N]>e.max()*.02],88);gr=np.minimum(1,(lim/np.maximum(e,1e-9))**.4);mix+=bnd*(gr-1)[:,None]
mix=mix[:N]
import pyloudnorm as pl
m=pl.Meter(SR);mix*=10**((TARGET-m.integrated_loudness(mix))/20)
# look-ahead peak control
up=np.abs(S.resample_poly(mix,4,1,axis=0)).max(1);p=up[:len(up)//4*4].reshape(-1,4).max(1);C=10**(-2.0/20)
need=np.minimum(1,C/np.maximum(p,1e-9));n=int(.004*SR)
from scipy.ndimage import minimum_filter1d
gr2=minimum_filter1d(need,2*n+1);gr2=np.convolve(np.pad(gr2,n,'edge'),np.hanning(2*n+1)/np.hanning(2*n+1).sum(),'valid')
mix*=gr2[:,None];fo=int(.2*SR);mix[-fo:]*=np.hanning(2*fo)[fo:,None]
sf.write('/tmp/v5/mix.wav',mix,SR,subtype='PCM_24')
json.dump({'marks':marks,'used':used},open('/tmp/v5/marks.json','w'),indent=1)
print('LUFS %.1f  peak %.1f dB  limiter max %.1f dB  clips %d'%(m.integrated_loudness(mix),20*np.log10(np.abs(mix).max()),20*np.log10(gr2.min()),len(used)))
