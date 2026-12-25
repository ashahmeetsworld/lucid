from voices import *
L=16.;PRE=.25
def amb(k,off=0.,hp=60,lp=9000,semi=0,dur=L+2.5):
  y,_=librosa.load(ROOT+R[str(k)]['f'],sr=SR,mono=False,offset=off,duration=dur*2**(max(semi,0)/12)+.1);y=np.atleast_2d(y).astype(np.float64)
  if len(y)==1:
    d=int(.017*SR);y=np.stack([y[0],np.roll(y[0],d)*.9+np.roll(y[0],int(.9*SR))*.3])
  y=board(y,HighpassFilter(hp),HighpassFilter(hp),LowpassFilter(lp)).astype(np.float64)
  if semi:y=np.stack([shift(c,semi) for c in y])
  return y
def lvl(y,cap=8.):  # even out: slow gain rider so no clanks jump out
  e=np.sqrt(np.convolve((y**2).mean(0),np.ones(SR//4)/(SR//4),'same'))+1e-5;t=np.median(e);g=np.clip(t/e,10**(-cap*1.6/20),10**(cap/20));g=np.convolve(g,np.ones(SR//5)/(SR//5),'same');y=y*g
  return board(y,Compressor(threshold_db=20*np.log10(t+1e-9)+4,ratio=6,attack_ms=2,release_ms=120)).astype(np.float64)
def loop(y,rms,bright=False):
  if bright:y=mist(y,(-17,-27))
  return _loop(y,rms)
def _loop(y,rms):  # seamless: end melts into the start; a little run-up either side hides mp3 padding
  n=int(L*SR);x=int(1.8*SR);
  while y.shape[1]<n+x:y=np.concatenate([y,y[:,::-1]],1)
  o=y[:,:n].copy();r=np.linspace(0,np.pi/2,x);o[:,:x]=y[:,:x]*np.sin(r)+y[:,n:n+x]*np.cos(r);o*=10**(rms/20)/(np.sqrt((o**2).mean())+1e-9)
  pk=np.abs(o).max();o=board(o,Limiter(threshold_db=-4,release_ms=150)).astype(np.float64) if pk>.6 else o
  p=int(PRE*SR);return np.concatenate([o[:,-p:],o,o[:,:p]],1)
def tune_amb(k,note,off=0.,**kw):
  y=amb(k,off,**kw);p=69+12*np.log2(f0(y.mean(0)[:4*SR])/440);d=(note-p+6)%12-6;return amb(k,off,semi=d,**kw)
def cut(*ys):
  n=min(y.shape[1] for y in ys);return sum(y[:,:n] for y in ys)
def u(y):return y/(np.sqrt((y**2).mean())+1e-9)
def room(y,size=.6,w=.5,hp=250):return board(y,HighpassFilter(30))+w*board(y,HighpassFilter(hp),Reverb(room_size=size,damping=.4,wet_level=1,dry_level=0,width=1),Chorus(rate_hz=.2,depth=.6,centre_delay_ms=12,mix=.8))
def swell(y,period,depth=.6,ph=0.):  # slow breathing; whole number of cycles per loop
  t=np.arange(y.shape[1])/SR;return y*(1-depth*(.5+.5*np.cos(2*np.pi*t/period+ph)))
W=lambda n,y:sf.write(f'arena/{n}.wav',np.asarray(y).T,SR,subtype='PCM_16')
def places():
  # whole: the place on a quiet night | strain: the building complaining
  W('tower_whole',loop(room(lvl(cut(u(amb(836590,4,hp=90,lp=3500)),.8*u(amb(686064,3,hp=70,lp=2500)))),.6,.35),-29))
  W('tower_strain',loop(room(lvl(cut(u(tune_amb(100401,42,6.,hp=45,lp=2500)),.55*u(amb(378674,0,hp=200,lp=5000,dur=14))),5),.7,.7),-28))
  W('hotel_whole',loop(room(lvl(cut(u(amb(817711,4,hp=45,lp=1200)),.5*u(amb(886311,2,hp=100,lp=3500)),.35*u(swell(tune_amb(240103,54,3.,hp=150,lp=1100),8,.8)))),.75,.5),-29))
  W('hotel_strain',loop(room(lvl(cut(u(amb(500148,3,hp=60,lp=4000)),.6*u(amb(164737,8,hp=90,lp=3500)),.3*u(amb(345745,1,hp=1200,lp=8000,dur=17))),5),.75,.8),-28))
  W('market_whole',loop(room(lvl(cut(u(amb(862260,5,hp=150,lp=7500)),.3*u(tune_amb(454098,42,4.,hp=60,lp=1400)),.35*u(amb(444900,1,hp=200,lp=900)))),.5,.3),-29))
  W('market_strain',loop(room(lvl(cut(u(tune_amb(829000,54,4.,hp=120,lp=4500)),.6*u(amb(412880,8,hp=40,lp=500))),5),.7,.7),-28))
PITS={'A':('Glass under the street',516167,2.,127575,5.,54),'B':('Something breathing down there',883383,8.,836586,.4,54),'C':('The wires are singing',829000,4.,322980,8.,54)}
class P(V):
  def __init__(s,k):
    n,a,ao,b,bo,_=PITS[k];s.name=n;s.a=S(a,3.5,ao,att=.02);V.__init__(s,n,[S(422620,.5),S(422625,.5,.05),S(621138,.4)],S(b,3.4,bo,att=.01),low=BOOM,ctone=.8,clow=.5,lp=6500)
    x=V(n,[S(422620,.3)],S(a,3.4,ao,att=.02),low=BOOM);s.deep=x
def pits(k):
  n,a,ao,b,bo,_=PITS[k];v=P(k);d=v.deep;w=dict(rev=.6,size=.7,shim=.16,dly=.14,wob=.7,air=3.,tail=1.9);TG=(-15,-25)
  la=tune_amb(a,42,ao if a!=516167 else 0,hp=40,lp=2500);lb=tune_amb(b,54,bo if b!=836586 else 0.,hp=200,lp=6000)
  la,lb=[np.concatenate([x,x[:,::-1],x],1)[:,:int((L+2.5)*SR)] for x in (la,lb)]
  base=cut(u(swell(la,4,.7)),.7*u(swell(lb,8,.8,1.)));
  if k=='C':base=cut(base,.8*u(swell(amb(412880,6,hp=35,lp=300),4,.7)))
  W(f'pit{k}_low',loop(room(base,.8,.8),-27))
  # close to giving way: same voice an octave up, breathing four times as fast, open and bright
  hi=np.stack([shift(c,12) for c in np.concatenate([lb,lb[:,::-1]],1)])[:,:int((L+2.5)*SR)]
  W(f'pit{k}_high',loop(room(cut(u(swell(la,.5,.75)),.8*u(swell(lb,1,.7)),.45*u(swell(hi,.5,.8,.5))),.7,.8)+0,-26,bright=k!='A'))
  def ev(name,y,rms,cap,**k2):W(f'pit{k}_{name}',master(mist(wet(y,**{**w,**k2}),TG),rms,cap=cap))
  ev('full',lay(*[(v.t(nn,1.6,.6,ga=(-3,0,.4)),.1*i,.8) for i,nn in enumerate((54,61,66,69,73))],(d.t(42,1.6,.6),0,.6),(v.lo(),.4,.4)),-18,2.8)
  ev('crack',lay((v.c(0),0,1),(v.c(2,-5),.06,.7),(v.c(1,-3),.13,.6),(v.t(61,1.,.3,ga=(-4,0)),.05,.6),(v.lo(),0,.35)),-19,1.8)
  global INB
  t=lay((d.t(42,1.4,None,ga=(-.6,.6),cents=2),0,.7),(v.t(54,1.4,None,ga=(-1,1),cents=2),0,.7),(v.t(61,1.4,None,ga=(-1,1),cents=2),.35,.5));t*=np.linspace(.1,1,len(t))**2;b=breath(lay((m1(src(368615,1.1,.25,.3,.03),HighpassFilter(350),HighShelfFilter(3500,6)),0,1),(v.t(66,.9,.5,cents=2),0,.35)),1.1,1);t=lay((t[:int(1.15*SR)],0,.8),(b[:int(1.15*SR)],0,.7));e=int(.012*SR);t[-e:]*=np.linspace(1,0,e)
  o=wet(t,rev=.15,shim=.05,dly=0,tail=.02);W(f'pit{k}_going',master(mist(o,TG)[:,:int(1.17*SR)],-20,cap=1.17))
  ev('open',lay((d.t(42,2.2,.8,ga=(5,-7)),.02,1),(v.t(54,2.,.7,ga=(3,-9)),.02,.6),(v.lo(-4,.6),0,.8)),-17,3.,)
  dn=v.t(73,1.2,None,ga=(0,-19));dn*=np.linspace(1,.05,len(dn));up=[(v.t(nn,.7,.22),1.35+.07*i,.35+.07*i) for i,nn in enumerate((54,57,61,66,69,73,78))]
  ev('fall',lay((dn,0,.9),(v.lo(-3),1.15,.6),*up),-18.5,3.6)
  hb=lay((v.lo(-5,.12),0,1),(v.lo(-7,.12),.24,.7));ev('cracked',lay((hb,0,1),(v.c(2,-2),0,.4),(v.t(61,1.6,.6,ga=(0,-3),cents=30,rate=6),.02,.55),(v.t(60,1.6,.6,ga=(0,-4),cents=30,rate=5),.05,.4)),-19,2.4,shim=.05)
def breaks():
  w=dict(rev=.5,size=.75,shim=.06,dly=.1,wob=.4,air=2.,tail=2.2)
  def ev(n,y,rms=-17,cap=4.,**k):W(n,master(mist(wet(y,**{**w,**k}),(-16,-26)),rms,cap=cap))
  sub=src(879263,3.,0,.8)
  ev('tower_break',lay((src(468858,1.2),0,.6),(src(829103,2.6,.0,.5),.06,.8),(sub,.05,1),(glide(src(826217,3.),0,-3),.03,.6),(src(569510,1.),.5,.35),(shift(src(508546,3.,0.,.8),-3),.25,.45)))
  ev('hotel_break',lay((glide(src(500148,3.4,8.,.6,.1),0,-5),0,.7),(glide(src(636194,3.4,0,.8),0,-8),.12,.55),(sub,.25,.9),(shift(src(505708,3.2,.2,.8),-4),.45,.8),(src(345745,3.,3.,.8,.05),.1,.3)))
  ev('market_break',lay((src(36984,1.5,1.4),0,.7),(shift(src(593489,2.5),-5),.02,.9),(sub,.08,1),(src(462162,3.2,.3,.8),.2,.35),(shift(src(479071,1.5),-6),.75,.6),(glide(src(454098,1.4,2.,.3,.01),0,-14),.03,.5)))
  B=lambda i,semi=0:shift(src([593489,866114,593489][i%3],.4,.08),semi)
  up=lambda extra,ns=(54,61,66):lay(*[(B(i,i*2-2),.16*i,.7) for i in range(3)],*extra)
  T=V('x',[S(422620,.3)],S(516167,3.4,2.,att=.004),low=BOOM);nt=[(T.t(n,1.2,.4),.16*i,.6) for i,n in enumerate((54,61,66))]
  ev('tower_build',lay(*[(B(i,i*2-2),.16*i,.7) for i in range(3)],*nt,(shift(src(637681,.8),-5),.4,.25)),-20,2.4)
  ev('hotel_build',lay(*[(shift(src(873140,.35,.13),i*2-3),.18*i,.8) for i in range(3)],*nt,(src(636194,1.5,0,.6),.5,.15)),-20,2.4)
  ev('market_build',lay(*[(shift(src(593489,.35,.08),i*3),.13*i,.7) for i in range(3)],*nt,(glide(src(454098,1.,2.,.3,.05),-8,0),.3,.35)),-20,2.4)
if __name__=='__main__':
  os.chdir(os.path.expanduser('~/snd'));os.makedirs('arena',exist_ok=True)
  for a in sys.argv[1:]:{'p':places,'b':breaks}.get(a,lambda:pits(a))()
