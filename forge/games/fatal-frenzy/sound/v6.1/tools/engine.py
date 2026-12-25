# THE CRACK: breath, crunch, crackle, glow. Every part is a real CC0 recording.
import json,glob,os,subprocess,numpy as np,soundfile as sf
from scipy import signal as S
from scipy.ndimage import minimum_filter1d
import pyloudnorm as pl
SR=48000;FPS=60
LIB={x['id']:x for p in('/root/v5/lib.json','/root/v6/lib.json') for x in json.load(open(p))}
OK=set(json.load(open('/root/v61/lic.json')))|set('540077 702904 675927 144015 846612 483943 349863 413596 545179 405112 675969 260555 719636 235702 862811 149302 391448 794818 432278 679412'.split())
cache={};used={}
def load(i):
  assert i in OK,i+' licence not confirmed'
  if i not in cache:
    p=[q for d in('/root/v6/mp3','/root/v5/mp3','/root/fs/mp3') for q in glob.glob(f'{d}/{i}*')][0]
    cache[i]=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,'f4').astype(float)
  used[i]=LIB[i]['title'];return cache[i]
def bq(kind,f0,g=0,Q=.7):
  A=10**(g/40);w=2*np.pi*f0/SR;al=np.sin(w)/(2*Q);c=np.cos(w)
  if kind=='pk':b=[1+al*A,-2*c,1-al*A];a=[1+al/A,-2*c,1-al/A]
  else:r=2*np.sqrt(A)*al;b=[A*((A+1)+(A-1)*c+r),-2*A*((A-1)+(A+1)*c),A*((A+1)+(A-1)*c-r)];a=[(A+1)-(A-1)*c+r,2*((A-1)-(A+1)*c),(A+1)-(A-1)*c-r]
  return np.array(b)/a[0],np.array(a)/a[0]
KB=bq('hs',1680,4,.71);KH=S.butter(2,38,'hp',fs=SR);kw=lambda x:S.lfilter(*KH,S.lfilter(*KB,x))
def env(x,ms):n=max(1,int(SR*ms/1000));return np.sqrt(np.convolve(x*x,np.ones(n)/n,'same')+1e-20)
def filt(x,hp=0,lp=0):
  if hp:x=S.sosfilt(S.butter(2,hp,'hp',fs=SR,output='sos'),x)
  if lp:x=S.sosfilt(S.butter(2,lp,'lp',fs=SR,output='sos'),x)
  return x
def fade(g,i,o):
  n=min(len(g)//3,int(SR*i/1000));g[:n]*=np.hanning(2*n+1)[:n];n=min(len(g)//2,int(SR*o/1000));g[-n:]*=np.hanning(2*n+1)[-n:];return g
def grain(i,k=0,hp=90,lp=4500,rate=1.,ms=160,pre=3,out=50):
  "one real break: cut so its loudest edge sits at index a"
  x=load(i);pk=LIB[i]['ev'][k]['pk'];A=int(max(0,pk-.09)*SR);B=int((pk+.05+ms*rate/1000)*SR);g=x[A:B].copy()
  g=np.r_[np.zeros(960),g,np.zeros(960)]
  if rate!=1:g=S.resample_poly(g,100,int(round(100*rate)))
  g=filt(g,hp,lp);v=env(g,2);c=int((960+(pk*SR-A))/rate);lo,hi=max(0,c-int(.05*SR/rate)),c+int(.02*SR/rate)
  m=v[lo:hi].max();a=lo+int(np.argmax(v[lo:hi]>m*.6));st=max(0,a-int(pre*SR/1000));g=g[st:a+int(ms*SR/1000)];a-=st
  return fade(g,pre*.8,min(out,ms*.6))/(env(kw(g),20).max()+1e-12),a
K=dict(lpre=3,cap=5,late=-18,f10=0,f11=0,f12=0,z1=-12.5,L1=200,lhp=140,llp=6000,f20=0,f21=0,f22=0,f30=0,f31=5,f32=0,lead=6,fold=-14,csend1=-13,crush1=-11,snow1=-12,wt1=-9,notch=0,mv=-2.5,shelf=-5,slp=5000,st=1,cs=-9,csend=-8,ramp=5,snap=0,low=0,snow=0,crush=0,creak=0,wt=0,micro=0,crk=0,wet=.5,mlp=6000,lowhp=110)
if os.path.exists('/root/v61/k.json'):K.update(json.load(open('/root/v61/k.json')))
class Mix:
  def __init__(s,dur):
    s.N=int(dur*SR);n=s.N+3*SR;s.b={k:np.zeros((n,2)) for k in('breath','crunch','crackle','glow','move')};s.send=np.zeros(n);s.gs=np.zeros(n);s.r=np.random.default_rng(7);s.marks=[];s.duck=[]
  def put(s,bus,t,g,a,db,pan=0,send=-9):
    g=g*10**(db/20);p=int(round(t*SR))-a
    if p<0:g=g[-p:];p=0
    if p>=s.N:return
    B=s.b[bus];g=g[:len(B)-p];th=(pan+1)*np.pi/4;B[p:p+len(g),0]+=g*np.cos(th)*1.414;B[p:p+len(g),1]+=g*np.sin(th)*1.414;(s.gs if bus=='glow' else s.send)[p:p+len(g)]+=g*10**(send/20)
  def breath(s,t,ms,db,pan=0,big=False):
    "air pulled in, stops dead a hair before contact"
    for i,k,r,l in(('386385',0,.75,0),('794818',4,.8,-4)) if big else (('794818',7,.95,0),):
      x=load(i);e=LIB[i]['ev'][k];g=x[int(max(0,e['pk']-.02)*SR):int((e['pk']+.75)*SR)].copy();g=S.resample_poly(g,100,int(100*r));g=filt(g,120,3200)
      n=int(ms*SR/1000);g=np.resize(g,n) if len(g)<n else g[:n];g=g[::-1]/(env(kw(g),30).max()+1e-9)
      g=g*np.linspace(0,1,n)**1.6;g=fade(g,5,8);s.put('breath',t-.012,g,n,db+l,pan,-10)
  def crack(s,t,size,pan=0,v=0,db=0):
    """size 1 light, 2 solid, 3 heavy, 4 finisher. first break on t, then the rest of the material gives way"""
    P=lambda dt,i,k,l,sd=None,**kw:s.put('crunch',t+dt/1000,*grain(i,k,**kw),db+l,pan,K['csend'] if sd is None else sd)
    v%=3;db-=(size==2)*1.5+(size==1)*.5;z={1:-6.5,2:-2.5,3:0,4:2}[size];F={1:0,2:1,3:5,4:2}[size];q={1:.95,2:.93,3:.86,4:.76}[size];L={1:90,2:140,3:280,4:340}[size]
    SN=[('862077',2),('505967',1),('466094',4),('862077',10),('505967',3),('466095',3),('862077',1),('183453',0),('466094',9),('505967',0)]
    # the first break: a green stalk and a splinter of bark, on the frame
    P(0,*SN[v],K['snap']-4+z+F,rate=.62*q,ms=min(L,150),hp=130,lp=K['slp'])
    P(0,*[('466095',3),('466094',5),('466095',2)][v],K['low']-6-3*(v==2)+z+F,rate=.66*q,ms=min(L,150),hp=K['lowhp'],lp=6000)
    # what it breaks through: packed snow and a crushed cabbage give the warm, grinding middle
    P(1+4*K['st'],*[('846044',4),('846044',1),('384424',0)][v],K['snow']-5+z,rate=.85*q,ms=L,hp=110,lp=3500,out=90)
    P(2+6*K['st'],'607909',[2,5,3][v],K['crush']-9+z,rate=.6*q,ms=L,hp=150,lp=5500,out=110)
    if size>1:P(4+7*K['st'],'607909',[6,1,5][v],K['creak']-9+z,rate=.46*q,ms=L,hp=110,lp=2800,out=110)
    # weight, felt more than heard
    P(0,'144015',0,K['wt']+(-13 if size==1 else -10)+z,rate=q,ms=120,lp=700)
    # it keeps giving way: smaller breaks, uneven, thinning out
    for j,dt in enumerate([13,29,41,60,78,101,131,166,205,250][:{1:3,2:5,3:7,4:10}[size]]):
      i,k=SN[(v*3+j+3)%len(SN)];P(dt+s.r.uniform(-3,3),i,k,K['micro']-8-.75*j+z+s.r.uniform(-2,1.5)-(4 if size==1 else 0)-({2:3,3:7}.get(size,0) if 28<dt<65 else 0),rate=q*s.r.uniform(.55,.8),ms=70,hp=170,lp=K['mlp'],out=40)
    s.duck.append((t,{1:3,2:5,3:8,4:10}[size],{1:50,2:80,3:150,4:300}[size]))
  # v6.1 leads: whole crunches, long enough to hear the material give. (id, event, speed, level, start ms, low-pass)
  LEAD={3:[[('367826',9,.72,0,0,4300),('677716',3,.7,-3,4,5000),('382258',3,.65,-5,50,4500),('440759',5,.8,-6,100,5000)],
           [('630594',0,.85,0,0,6000),('677716',3,.7,-7,8,4500),('716932',0,.7,-13,100,4000)],
           [('367826',9,.8,0,0,4300),('180091',4,.8,-3,4,5000),('382258',3,.7,-5,50,4500),('716932',0,.7,-6,100,4500)]],
        2:[[('757120',2,.8,0,0,6000)]]*3,
        1:[[('466095',9,.8,0,0,6000)],[('180091',3,.65,0,0,6000)],[('466094',1,1.,0,0,6000)]]}
  def crumble(s,t,size,pan=0,v=0,db=0):
    "v6.1: no single blow. a whole crunch gives way from the flash on, with more material folding in behind it"
    v%=3;sz={1:K['z1'],2:-7,3:-1.5}[size]+db-(2.5 if size==3 and v==1 else 0);q=s.r.uniform(.975,1.025);L={1:K['L1'],2:200,3:360}[size]
    for j,(i,k,r,l,at,lp) in enumerate(s.LEAD[size][v]):
      g,p=grain(i,k,rate=r*q,ms=L-at*.5,pre=K['lpre'],hp=K['lhp'],lp=min(lp,K['llp']),out=120)
      if K['cap']:
        v5=env(kw(g),5);n=np.arange(len(g))-p;first=v5[max(0,p-int(.002*SR)):p+int(.012*SR)].max();gg=np.minimum(1,first*10**(-K['cap']/20)/v5);gg=np.where(n<int(.012*SR),1,gg);h=np.hanning(289);g=g*np.convolve(np.pad(gg,144,'edge'),h/h.sum(),'valid');g=g/(env(kw(g),20).max()+1e-12)
      fr=K['f%d%d'%(size,v)]
      if fr:n=np.arange(len(g))-p;g=g*10**(-np.clip(n/SR/.05,0,1)*fr/20)
      s.put('crunch',t+at/1000,g,p,K['lead']+l+sz+(0 if j==0 else K['fold'] if j==1 else K['late']),float(np.clip(pan+(0,-.25,.25,-.1)[j],-.8,.8)),K['csend1'])
    # warmth underneath: crushed stalks and packed snow, opening slowly so they never knock
    for at,i,k,r,l,hp,lp in((14,'607909',[2,5,3][v],.62,K['crush1'],140,3000),(26,'846044',[4,1,4][v],.8,K['snow1'],120,2500)):
      g,p=grain(i,k,rate=r,ms=L,pre=12,hp=hp,lp=lp,out=130);s.put('crunch',t+at/1000,g,p,l+sz,pan,K['csend1'])
    if K['wt1']>-40:
      g,p=grain('144015',0,rate=q*.75,ms=170,pre=3,lp=320,out=120);n=int(.02*SR);g[:p+n]*=np.linspace(0,1,p+n)**1.5;s.put('crunch',t+.004,g,p,K['wt1']+sz,pan,K['csend1'])
    s.duck.append((t,{1:3,2:5,3:8}[size],{1:50,2:80,3:150}[size]))
  POPS=[('613591',5,.8),('785057',7,.95),('785057',4,.6),('785057',2,.55),('521956',3,.75),('520912',1,.8),('677716',3,.7),('505967',8,.8),('505967',3,.7),('437566',3,.65),('183450',3,.7),('884068',3,.6),('613591',2,.6),('466095',8,.5)]
  def crackle(s,t,hold,tail,db,pan=0,dens=60):
    """embers through the freeze, thinning after the launch. hold and tail in seconds"""
    u=.022
    while u<hold+tail:
      if u<hold:l=K['ramp']*min(1,max(0,u-.03)/.07) if hold>.12 else 0;d=dens
      else:f=(u-hold)/tail;l=-16*f-2;d=dens*(1-f)**1.7*.6+3
      i,k,r=s.POPS[s.r.integers(len(s.POPS))];g,a=grain(i,k,rate=r*s.r.uniform(.82,1.18),ms=s.r.uniform(18,55),pre=3,hp=220,lp=s.r.uniform(2800,4500),out=25)
      s.put('crackle',t+u,g,a,K['crk']+db+l+s.r.normal(-2,1.4),float(np.clip(pan+s.r.normal(0,.35),-.8,.8)),K['cs']);u+=s.r.exponential(1/d)+.004
  def glow(s,t,size,db,pan=0):
    "bowed glass and bowls, bent up into tune as they open, then let go"
    dur,att={1:(.5,.12),2:(.9,.18),3:(1.6,.26),4:(3.2,.52)}[size]
    n=int(dur*SR);tt=np.arange(n)/SR;bend=2**((-(0 if size==1 else 1.2)*np.exp(-tt/(att*.5))+.10*np.sin(2*np.pi*5.2*tt)*np.minimum(1,tt/.3)-(.5*(tt/dur)**3 if size>2 else 0))/12)
    V=[('35792',2.0,.534,0),('406343',9.,.902,-7),('35792',8.,.635,-6)]
    if size>1:V.append(('616335',2.5,1.19,-3))
    if size>2:V+=[('35792',14.,1.068,-13),('406343',13.,.604,-8)]
    e=np.minimum(1,tt/att)**1.5*np.exp(-np.maximum(0,tt-att)/(dur*.27))
    for j,(i,at,r,l) in enumerate(V):
      x=load(i);pos=at*SR+np.cumsum(r*bend*(1+.0015*(j-2)));g=np.interp(pos,np.arange(len(x)),x);g=filt(g,140,300 if i=='616335' else 3600);g=filt(g,0,300) if i=='616335' else g;g=g/(env(kw(g),60).max()+1e-9)*e
      s.put('glow',t+.01,fade(g,4,60),0,db+l,float(np.clip(pan+(-.5,.5,.3,0,-.3,.55)[j],-1,1)),-4)
  def body(s,t,db,pan=0,v=0):
    "a body on the boards: weight, a short crunch, grit settling"
    s.put('move',t,*grain('862811',4,rate=[.95,1.,.9][v%3],ms=150,hp=70,lp=700),db-7,pan*.5,-9)
    s.put('move',t,*grain('504626',0,rate=[1.05,.95,1.12][v%3],ms=170,lp=2600),db-3,pan,-7)
    s.put('move',t,*grain('235702',[0,8][v%2],rate=.8,ms=130,lp=2400),db-6,pan,-7)
    s.put('move',t+.03,*grain('384424',0,rate=.9,ms=120,hp=150,lp=3200),db-12,pan,-8)
    s.crackle(t+.03,.02,.28,db-15,pan,28)
  def air(s,t,db,pan=0,v=0,big=0):
    i,k=('794818',[1,4,7,9][v%4]);x=load(i);e=LIB[i]['ev'][k];g=x[int((e['pk']-.22)*SR):int((e['pk']+.2)*SR)].copy();g=S.resample_poly(g,100,[118,85][big]);g=filt(g,110,3000);g/=env(kw(g),30).max();s.put('move',t,fade(g,40,60),int(env(g,25).argmax()),db,pan,-9)
  def one(s,t,i,k,db,pan=0,send=-8,**kw):s.put('move',t,*grain(i,k,**kw),db,pan,send)
def ir(rt=.7,seed=5):
  r=np.random.default_rng(seed);n=int(SR*1.3);t=np.arange(n)/SR;o=np.zeros((n,2))
  for c in(0,1):
    y=(filt(r.standard_normal(n),180,1400)*10**(-3*t/rt)+.45*filt(r.standard_normal(n),1400,4500)*10**(-3*t/(rt*.55)))*np.clip((t-.012)/.02,0,1);er=np.zeros(n)
    for d,gg in((13,.9),(19,.75),(27,.62),(36,.5),(47,.4),(61,.3)):m=240;q=int(SR*(d+c*1.7)/1000);er[q:q+m]+=gg*r.standard_normal(m)*np.hanning(m)
    o[:,c]=y+filt(er,150,3800)*1.6
  return o/np.sqrt((o**2).sum(0)).mean()
R=ir()
def finish(s,path,gain=None,wet=None,glow=True,target=-19.5):
  n=len(s.send);W=np.stack([S.fftconvolve(s.send+(s.gs if glow else 0),R[:,c])[:n] for c in(0,1)],1);g=np.ones(n)
  for t,db,ms in s.duck:
    p=int(t*SR)-int(.012*SR);c=np.r_[np.linspace(0,1,int(.012*SR)),np.ones(int(ms*SR/1000)),np.linspace(1,0,int(.18*SR))][:max(0,n-p)];p=max(p,0);c=c[:n-p];g[p:p+len(c)]=np.minimum(g[p:p+len(c)],10**(-db*c/20))
  B=s.b
  B=dict(B,crunch=S.lfilter(*bq('hs',4500,K['shelf'],.7),B['crunch'],axis=0))
  if K['notch']:B=dict(B,crunch=S.lfilter(*bq('pk',1600,K['notch'],.9),B['crunch'],axis=0))
  m=B['breath']+B['crunch']+B['crackle']+B['move']*g[:,None]*10**(K['mv']/20)+W*(K['wet'] if wet is None else wet)
  if glow:m=m+B['glow']
  m=S.sosfilt(S.butter(2,75,'hp',fs=SR,output='sos'),m,axis=0)
  for a in(bq('pk',420,3.5,.5),bq('pk',1700,-4.5,.6),bq('hs',4200,-.5,.7)):m=S.lfilter(*a,m,axis=0)
  bnd=S.sosfiltfilt(S.butter(2,[1900,5200],'bp',fs=SR,output='sos'),m,axis=0);full=env(m.mean(1),12);e=env(bnd.mean(1),12);gr=np.minimum(1,(.42*full/np.maximum(e,1e-9)))**.7;gr=np.convolve(gr,np.hanning(481)/np.hanning(481).sum(),'same');m+=bnd*(gr-1)[:,None]
  m=m[:s.N];M=pl.Meter(SR)
  if gain is None:gain=10**((target-M.integrated_loudness(m))/20)
  m=m*gain;up=np.abs(S.resample_poly(m,4,1,axis=0)).max(1).reshape(-1,4).max(1);need=np.minimum(1,10**(-2/20)/np.maximum(up,1e-9));k=int(.004*SR);h=np.hanning(2*k+1);gl=np.convolve(np.pad(minimum_filter1d(need,2*k+1),k,'edge'),h/h.sum(),'valid');m*=gl[:,None]
  f=int(.15*SR);m[-f:]*=np.hanning(2*f)[f:,None];sf.write(path,m,SR,subtype='PCM_24');print(path.split('/')[-1],'LUFS %.1f peak %.1f limiter %.1f'%(M.integrated_loudness(m),20*np.log10(np.abs(m).max()),20*np.log10(gl.min())),'worst at frames',sorted({int(q*60//SR) for q in np.where(gl<.72)[0]}));return gain
