from kit import *
import sys
# (contact clips), tone clip + where its clean sustain starts, low body, air. Notes are midi; F# minor.
def S(k,cap=.35,off=0.,**k2):return dict(k=k,cap=cap,off=off,**k2)
def C(s,**o):s={**s,**o};return src(s['k'],s['cap'],s['off'],s.get('rel',.08),s.get('att',.002))
class V:
  def __init__(s,name,hits,tone,low=None,air=None,ctone=.6,clow=.5,chit=1.,lp=None,oct=0,ta=1.,ts=1.,tv=.9,near=True,**wetk):
    s.name=name;s.h=[C(h) for h in hits];s.tn=tone;s.ct=ctone;s.cl=clow;s.ch=chit;s.w=wetk;s.oct=oct;s.ta=ta;s.ts=ts;s.tv=tv;s.nr=near
    if lp:s.h=[nrm(m1(h,LowpassFilter(lp))) for h in s.h]
    s.lw=C(low) if low else None;s.air=C(air) if air else s.h[0]
    raw=src(tone['k'],tone.get('cap',3.),tone.get('off',0.),.15,tone.get('att',.004));raw=m1(raw,HighpassFilter(45));raw=m1(raw,LowpassFilter(tone['lp']),LowpassFilter(tone['lp'])) if 'lp' in tone else raw;s.raw=nrm(raw);s.p0=69+12*np.log2(f0(s.raw[:int(1.2*SR)])/440)
  def t(s,note,length=.9,tau=.35,semi=0,rate=4.5,cents=8,ga=None,near=True):
    d=note+12*s.oct-s.p0
    if near and s.nr:d=(d+6)%12-6
    y=shift(s.raw,d);y=np.pad(y,(0,max(0,int(length*SR)-len(y))))[:int(length*SR)];y=vib(y,rate,cents)
    if ga:y=glide(y,*ga)
    elif semi:y=glide(y,0,semi)
    return nrm(fade(dec(y,tau) if tau else y,.003,.12))
  def c(s,i=0,semi=0):return shift(s.h[i%len(s.h)],semi)
  def lo(s,semi=0,tau=.3):return dec(shift(s.lw,semi),tau) if s.lw is not None else np.zeros(100)
INB=None
def tell(v,L,note,air=1.,semi=5):
  # every fighter's warning shares one real breath, played backwards; the voice inside it says who
  global INB
  if INB is None:INB=m1(src(368615,1.1,.25,.3,.03),HighpassFilter(450),HighpassFilter(450),HighShelfFilter(3500,7))
  a=breath(lay((v.c(0),0,.5*air*v.ta),(v.air,.02,.6*air*v.ta),(v.t(note,.8,.4,cents=2),.0,v.tv)),L,semi*v.ts)
  b=nrm(INB)[:int(L*SR)][::-1].copy();b*=np.linspace(0,1,len(b))**1.6;b[-500:]*=np.linspace(1,0,500);b=np.pad(b,(len(a)-len(b),0)) if len(b)<len(a) else b[-len(a):]
  return nrm(a+.45*nrm(b))
def rush(v):
  st=[lay((v.c(i),0,v.ch),(v.t(n,.5,.16),.004,v.ct)) for i,n in enumerate((66,69,73))]
  roll=[(v.c(i,i*.8),.055*i-.0028*i*i,.55+.09*i) for i in range(5)]+[(v.t(n,.7,.22),.055*i,v.ct*.8) for i,n in enumerate((66,69,73))]+[(v.t(78,.9,.3),.2,v.ct),(v.lo(),.2,v.cl)]
  run=[(v.c(i,i*.5),t,.5+.05*i) for i,t in enumerate(np.cumsum([0,.085,.08,.075,.07,.065,.06]))]+[(v.t(n,.5,.16),t,v.ct*.7) for n,t in zip((66,69,71,73),(0,.16,.3,.42))]
  tt=np.cumsum([0]+[max(.035,.11*.88**i) for i in range(15)]);fl=[(v.c(i,i*.35),t,.45+.03*i) for i,t in enumerate(tt)]+[(v.t((66,69,73,76,78)[i%5],.35,.12),t,v.ct*.55) for i,t in enumerate(tt) if i%2==0]+[(v.t(78,1.,.4,ga=(0,-5)),tt[-1]+.06,v.ct*.8)]
  return st,tell(v,.3,73),lay(*roll),lay(*run),lay(*fl)
def grap(v):
  st=[lay((v.c(i),0,v.ch),(v.lo(-i*.5),0,v.cl),(v.t(n,1.,.35,semi=-.7),.02,v.ct)) for i,n in enumerate((42,42,45))]
  hv=lay((v.c(1),0,1),(v.c(0,-3),.012,.7),(v.lo(-2,.5),0,v.cl*1.2),(v.t(42,1.6,.6,semi=-1.5),.01,v.ct*1.1),(v.t(49,1.4,.5),.03,v.ct*.5))
  pull=v.t(42,.55,None,ga=(-5,4),cents=20);q=lay((pull*np.linspace(.15,1,len(pull))**1.5,0,.8),(v.air,.05,.3),(v.c(1),.5,1),(v.lo(-1),.5,v.cl),(v.t(54,1.1,.4),.51,v.ct*.8))
  g=v.t(42,2.2,None,rate=2.2,cents=30,ga=(0,3));g*=np.linspace(.3,1,len(g));return st,tell(v,.75,42,1.2,4),hv,q,lay((v.c(0),0,.9),(g,.05,.9),(v.air,.3,.35),(v.air,1.0,.5),(v.air,1.6,.6))
def ass(v):
  st=[lay((v.c(i),0,v.ch*.7),(v.t(n,.7,.2,cents=4),.095,v.ct)) for i,n in enumerate((78,81,85))]
  hv=lay((v.c(1,-3),0,.8),(v.lo(),.07,v.cl),*[(v.t(n,1.2,.35,cents=4),.09+.05*i,v.ct*(.7+.15*i)) for i,n in enumerate((78,85,90))])
  sw=np.interp(np.linspace(0,len(v.h[2%len(v.h)])-1,int(len(v.h[2%len(v.h)])*1.7)),np.arange(len(v.h[2%len(v.h)])),v.h[2%len(v.h)]);q=lay((sw,0,.8),(v.t(85,1.,.3,ga=(-7,0),cents=3),.06,v.ct*.7))
  tm=lay((v.t(78,1.8,.9,cents=22,rate=6.5,ga=(0,-2)),.0,v.ct),(v.t(79,1.8,.9,cents=22,rate=5.),.08,v.ct*.7),(v.c(0),0,.5),(v.lo(-2),.02,v.cl));return st,tell(v,.24,85,.6,2),hv,q,tm
def anch(v):
  st=[lay((v.c(i),0,v.ch),(v.lo(-i),0,v.cl),(v.t(n,1.,.35,ga=(1.5,-1.5)),.01,v.ct)) for i,n in enumerate((42,40,37))]
  dr=v.t(42,.25,None,ga=(-7,5),cents=14);hv=lay((dr*np.linspace(.2,1,len(dr)),0,.8),(v.air,0,.35),(v.c(1,-2),.2,1),(v.lo(-2,.5),.2,v.cl*1.2),(v.t(42,1.6,.6,ga=(2,-3)),.21,v.ct))
  q=lay((v.c(2),0,.8),(v.t(49,1.7,.8,ga=(3,-9)),.05,v.ct),(v.air,.15,.4),(v.lo(-3,.5),.75,v.cl),(v.c(0,-5),.75,.7))
  a=v.t(42,1.1,.8,ga=(4,-5));b=v.t(42,1.2,.8,ga=(-6,3));return st,tell(v,.6,42,1.1,7),hv,q,lay((v.c(0),0,.8),(a,.02,.9),(v.air,.2,.35),(b,.8,.9),(v.lo(-2),.8,v.cl))
def boun(v):
  st=[lay((v.c(i),0,v.ch*.55),(v.t(n,.8,.26,cents=3),.0,v.ct)) for i,n in enumerate((54,57,49))]
  hv=lay((v.t(42,1.4,.45,cents=3),0,v.ct),(v.t(54,1.2,.35,cents=3),.0,v.ct*.7),(v.c(1,-2),.0,.8),(v.lo(),.006,v.cl))
  q=lay((v.t(54,.42,None,ga=(0,-5),cents=5),0,v.ct*.8),(v.air,.05,.25),(v.t(61,1.1,.35,ga=(-4,0)),.4,v.ct),(v.c(0),.4,.7),(v.lo(),.4,v.cl*.7))
  tm=lay(*[(v.t(n,.7,.2,cents=3),.17*i,v.ct*.8) for i,n in enumerate((66,61,57,54,49))],(v.c(1,-4),.88,1),(v.lo(-3,.5),.88,v.cl*1.3),(v.t(42,1.4,.5),.88,v.ct));return st,tell(v,.45,54,.5,2),hv,q,tm
def ward(v):
  st=[lay((v.c(i),0,v.ch*.8),(v.t(n,.9,.28,cents=0),.003,v.ct)) for i,n in enumerate((61,61,66))]
  hv=lay((v.c(1,-3),0,1),(v.c(2),.03,.8),(v.lo(-2,.5),0,v.cl),(v.t(54,1.5,.5,cents=0),.0,v.ct),(v.t(61,1.3,.4,cents=0),.04,v.ct*.6))
  q=lay(*[(v.t(n,1.,.35,cents=0),.09*i,v.ct*(.6+.12*i)) for i,n in enumerate((54,61,66,73))],*[(v.c(i,-2+i),.09*i,.6) for i in range(4)],(v.lo(),.27,v.cl))
  tt=np.cumsum([0,.3,.24,.19,.15,.12,.095,.075,.06,.05]);tm=lay(*[(v.t(66,.6,.18,cents=0),t,v.ct*(.9-.03*i)) for i,t in enumerate(tt)],*[(v.c(i),t,.4) for i,t in enumerate(tt)],(v.c(1,-5),tt[-1]+.08,1),(v.lo(-3),tt[-1]+.08,v.cl));return st,tell(v,.55,54,.8,0.01),hv,q,tm
def hexr(v):
  st=[lay((v.c(i),0,v.ch*.45),(v.t(n,1.,.35,ga=(0,g),cents=14,rate=5.5),.002,v.ct)) for i,(n,g) in enumerate(((73,-1),(74,-2),(70,-3)))]
  hv=lay((v.c(1,-4),0,.6),(v.lo(-1),0,v.cl),*[(v.t(n,1.6,.6,ga=(0,g),cents=24,rate=6),.012*i,v.ct*.7) for i,(n,g) in enumerate(((66,-4),(67,-3),(72,-6)))])
  r=v.t(73,.7,.3)[::-1];q=lay((r,0,v.ct),(v.t(72,1.2,.4,ga=(0,-5),cents=25,rate=6.5),.69,v.ct),(v.c(0,-3),.69,.5),(v.lo(),.69,v.cl))
  tm=lay(*[(v.t(n,2.,.9,ga=(0,g),cents=30,rate=4+i),.13*i,v.ct*.6) for i,(n,g) in enumerate(((66,3),(73,-6),(69,5),(72,-8),(78,-12)))],(v.c(0),0,.4));return st,tell(v,.5,72,.4,-4),hv,q,tm
def echo(v):
  def tw(n,gap,d=0,L=.9,tau=.28):
    a=v.t(n,L,tau,cents=5);b=nrm(m1(v.t(n,L,tau*1.2,cents=22,rate=3.2,ga=(-.35,-.6)),LowpassFilter(1500)));return [(v.c(d),0,v.ch*.55),(a,.002,v.ct),(nrm(m1(v.c(d),LowpassFilter(1400))),gap,v.ch*.4),(b,gap,v.ct*.75)]
  st=[lay(*tw(n,.25,i)) for i,n in enumerate((61,64,66))]
  hv=lay(*tw(54,.34,1,1.4,.45),(v.lo(),0,v.cl),(v.lo(-2),.34,v.cl*.7),(v.t(61,1.2,.4),.004,v.ct*.6),(v.t(61,1.2,.4,cents=22,rate=3),.344,v.ct*.4))
  q=lay(*[(v.t(n,.8,.3,cents=6),t,g*v.ct) for n,t,g in ((61,0,1),(66,.11,.9),(73,.22,.9),(61,.5,.6),(66,.61,.55),(73,.72,.5))],(v.c(0),0,.5),(v.c(0,-3),.5,.35))
  tm=lay(*[(nrm(m1(v.t(61,.9,.3,cents=6+7*i,rate=3.5,ga=(-.25*i,-.4*i)),LowpassFilter(6000*.68**i))),.3*i,v.ct*.86**i) for i in range(7)],*[(nrm(m1(v.c(0),LowpassFilter(5000*.7**i))),.3*i,.45*.85**i) for i in range(7)]);return st,tell(v,.5,61,.5,3),hv,q,tm
BOOM=S(343451,.8);SOFT=S(269099,.5,.9)
F={
'rush':(rush,dict(rev=.45,size=.4,shim=.1,dly=.16,wob=.35,dt=(.5,.25),fb=.3,air=4.),{
 'A':lambda:V('Paper wings',[S(67040),S(858467),S(188485,.3)],S(374390,.5),low=S(348243,.4),ctone=.7,clow=.4,lp=5000),
 'B':lambda:V('Thumb piano sprint',[S(131358,.25),S(704749,.25),S(188485,.3)],S(659909,2.6,.03,att=.01,lp=1400),low=S(348243,.4),ctone=.8,clow=.35,chit=.45,lp=4500,oct=0),
 'C':lambda:V('Breath and string',[S(319246,.3),S(319247,.25),S(370325,.3,.25)],S(684233,3.),low=S(348243,.4),ctone=.7,clow=.35,chit=.8,lp=6000)}),
'grap':(grap,dict(rev=.42,size=.55,shim=.05,dly=.08,wob=.3,air=1.5,damp=.6,lp=6500,tail=1.6),{
 'A':lambda:V('Rope and body',[S(405705,.5),S(540131,.5,1.45),S(813249,.4)],S(373153,3.5,.4,att=.02),low=BOOM,air=S(664929,.7,1.9,rel=.2,att=.05),ctone=.65,clow=.6,lp=3500,ta=.2,ts=.3),
 'B':lambda:V('Soft gong',[S(813249,.4),S(405705,.5),S(532130,.4)],S(879271,3.5,.02),low=BOOM,air=S(426337,.6,1.1,rel=.2,att=.05),ctone=.9,clow=.4,chit=.8,lp=3000,ta=.3,ts=.5),
 'C':lambda:V('Magnet heart',[S(532130,.5),S(405705,.5),S(348243,.5)],S(739385,3.5,.7,att=.02),low=BOOM,air=S(841835,.8,.1,rel=.2,att=.05),ctone=.8,clow=.5,lp=3000,ta=0,ts=.2)}),
'ass':(ass,dict(rev=.6,size=.6,shim=.14,dly=.22,wob=.35,dt=(.75,1.),fb=.3,air=4.,pre=.05,tail=1.6),{
 'A':lambda:V('Glass thread',[S(618772,.3),S(389590,.28),S(719637,.45)],S(447799,3.,.5,att=.02),low=S(352719,.4),ctone=.5,clow=.4,lp=6000),
 'B':lambda:V('Silk and bow',[S(719636,.4),S(667419,.35),S(886416,.45)],S(10662,3.,.4,att=.004),low=S(352719,.4),ctone=.6,clow=.4,lp=5000),
 'C':lambda:V('Breath in the dark',[S(368615,.5,.2,att=.05),S(866046,.4,.4,att=.05),S(338344,.6,2.2,att=.05)],S(215571,3.,1.2,att=.004),low=S(352719,.4),ctone=.7,clow=.4,lp=5000,oct=0)}),
'anch':(anch,dict(rev=.55,size=.6,shim=.05,dly=.14,wob=.75,air=0,damp=.7,lp=4500,tail=1.6),{
 'A':lambda:V('Deep water',[S(470084,.6),S(521950,.5,.3),S(479071,.5,.15)],S(507471,3.4,.7,att=.02),low=BOOM,air=S(547522,1.2,.3,rel=.3,att=.05),ctone=.65,clow=.45,lp=3500,ts=.4),
 'B':lambda:V('Drowned chain',[S(167913,.4,.15),S(405417,.5,.15),S(413282,.7,.8)],S(171945,3.4,.3,att=.02),low=S(470084,.8),air=S(413282,.8,1.,rel=.2,att=.05),ctone=1.,clow=.35,chit=.6,lp=4200,ts=.3),
 'C':lambda:V('Something singing down there',[S(718503,.4),S(470084,.6),S(511323,.4)],S(563690,3.4,1.4,att=.02),low=BOOM,air=S(192491,1.,.8,rel=.3,att=.05),ctone=.8,clow=.45,lp=3500,ts=.15,ta=.4)}),
'boun':(boun,dict(rev=.34,size=.35,shim=.06,dly=.07,wob=.2,air=2.5,dt=(.5,.75),fb=.2,tail=1.1),{
 'A':lambda:V('Double bass at the door',[S(704749,.3),S(873140,.35,.13),S(873021,.35,.2)],S(373056,3.,.05,att=.003),low=S(873140,.4,.13),ctone=.95,clow=.5,lp=4500),
 'B':lambda:V('Velvet and piano',[S(370325,.35,.25),S(873140,.35,.13),S(704749,.3)],S(632255,3.,.16,att=.06,lp=600),low=S(873140,.4,.13),ctone=.75,clow=.7,chit=1.,lp=4500,near=False),
 'C':lambda:V('Vibraphone, last set',[S(704749,.3),S(647649,.35,.05),S(370325,.35,.25)],S(593549,3.,.3,att=.06,lp=760),low=S(873140,.4,.13),ctone=.8,clow=.75,chit=1.,lp=4500)}),
'ward':(ward,dict(rev=.5,size=.7,shim=.12,dly=.1,wob=.15,air=3.5,dt=(.5,.5),fb=.25,pre=.03,tail=1.8),{
 'A':lambda:V('Frozen lake',[S(557110,.4,.15),S(422620,.5),S(422625,.5,.05)],S(52151,2.5,.0),low=S(716136,.9,1.1),ctone=.7,clow=.5,chit=.6,lp=6500),
 'B':lambda:V('Stone and bottle',[S(593489,.4,.08),S(866114,.4,.8),S(593489,.5,.08)],S(516167,3.4,2.,att=.004),low=BOOM,ctone=.8,clow=.45,lp=4000),
 'C':lambda:V('Glass wall',[S(557110,.4,.15),S(691043,.4),S(422620,.4)],S(716907,3.,.07,att=.014),low=S(691043,.5),ctone=.85,clow=.6,chit=.5,lp=6500,ta=.6,tv=.2)}),
'hex':(hexr,dict(rev=.55,size=.55,shim=.14,dly=.24,wob=.9,air=3.,dt=(.75,.5),fb=.42,tail=1.7),{
 'A':lambda:V('Broken music box',[S(764711,.15),S(562994,.3),S(343670,.15)],S(411629,2.2,.03,att=.012),low=S(348243,.4),ctone=.8,clow=.35,chit=.45,lp=5000,ta=.15),
 'B':lambda:V('Choir that sours',[S(592950,.3),S(368615,.4,.2,att=.03),S(592950,.3)],S(361786,3.4,1.2,att=.012),low=S(348243,.4),ctone=.8,clow=.4,lp=4000),
 'C':lambda:V('Water glass',[S(807964,.3),S(455251,.3),S(466559,.3,.08)],S(322980,3.4,6.,att=.01),low=S(348243,.4),ctone=.8,clow=.4,chit=.35,lp=4000)}),
'echo':(echo,dict(rev=.4,size=.45,shim=.1,dly=.0,wob=.7,air=2.,tail=1.4),{
 'A':lambda:V('Electric piano on tape',[S(704749,.25),S(370325,.3,.25),S(704749,.25)],S(789813,3.,.02),low=S(348243,.4),ctone=.85,clow=.4,chit=.6,lp=3500),
 'B':lambda:V('Humming to itself',[S(641241,.3) if '641241' in R else S(532130,.3),S(532130,.3),S(370325,.3,.25)],S(685680,3.4,1.1,att=.012),low=S(348243,.4),ctone=.85,clow=.4,chit=.6,lp=3000),
 'C':lambda:V('Harp in a tape loop',[S(667419,.3),S(370325,.3,.25),S(667419,.3)],S(683040,3.4,.02),low=S(348243,.4),ctone=.85,clow=.4,chit=.5,lp=3500,ts=.4,ta=.3)}),
}
TGT=dict(anch=(-25,-35),grap=(-22,-32),boun=(-19,-29),ward=(-15,-25),ass=(-15,-26),hex=(-15,-26),echo=(-18,-28),rush=(-13,-21))
def bands(o):
  m=o.mean(0);P=np.abs(np.fft.rfft(m))**2;f=np.fft.rfftfreq(len(m),1/SR);d=lambda a,b:10*np.log10(P[(f>=a)&(f<b)].sum()/P.sum()+1e-9);return d(2000,5000),d(5000,12000)
def mist(o,tg):
  a,b=bands(o);m=nrm(o.mean(0));x=np.tanh(m1(m,HighpassFilter(180))*4)
  src_=m1(m,HighpassFilter(300),PitchShift(semitones=24))+m1(x,HighpassFilter(1500))*.5
  w=lambda fx:board([src_,src_],*fx,Reverb(room_size=.5,damping=.25,wet_level=1,dry_level=0,width=1),Chorus(rate_hz=.35,depth=.6,centre_delay_ms=11,mix=.7))
  g1=w([HighpassFilter(2000),HighpassFilter(2000),LowpassFilter(5000)]);g2=w([HighpassFilter(4500),HighpassFilter(4500),LowpassFilter(11000)]);g2=g2+board([x,x],HighpassFilter(5000),Reverb(room_size=.4,damping=.2,wet_level=1,dry_level=0))
  E0=(o**2).sum()
  for g,have,want in ((g1,a,tg[0]),(g2,b,tg[1])):
    if have<want:n=min(g.shape[1],o.shape[1]);o=o.copy();o[:,:n]+=g[:,:n]*np.sqrt(max(10**(want/10)-10**(have/10),0)*E0/((g**2).sum()+1e-12))
  return o
PART=['s1','s2','s3','tell','heavy','q','much'];RMS=dict(s1=-21,s2=-21,s3=-20.5,tell=-23,heavy=-17.5,q=-18.5,much=-18.5);CAP=dict(s1=1.4,s2=1.4,s3=1.5,tell=1.,heavy=2.4,q=2.4,much=3.4)
def make(f,k):
  g,w,vs=F[f];v=vs[k]();st_,te,hv,q,mu=g(v);ww={**w,**v.w};out={}
  for p,y in zip(PART,[*st_,te,hv,q,mu]):
    if p=='tell':o=wet(y,**{**ww,'rev':.18,'shim':.05,'dly':0,'tail':.25});o=o[:,:int((len(y)/SR+.05)*SR)];o=master(mist(o,TGT[f]),RMS[p],cap=1.3);
    else:
      o=wet(y,**({**ww,'tail':min(ww.get('tail',1.4),.9)} if p[0]=='s' else ww))
      o=master(mist(o,TGT[f]),RMS[p],cap=CAP[p])
    if p[0]=='s' and np.abs(o).max()>.6:o=board(o,Limiter(threshold_db=-7,release_ms=60)).astype(np.float64);o*=min(1,.6/np.abs(o).max())
    out[p]=o
  os.makedirs('out',exist_ok=True)
  for p,o in out.items():sf.write(f'out/{f}{k}_{p}.wav',o.T,SR,subtype='PCM_16')
  return v.name
if __name__=='__main__':
  os.chdir(os.path.expanduser('~/snd'));import traceback
  for a in sys.argv[1:]:
    try:print(a,make(a[:-1],a[-1]))
    except Exception:print('FAIL',a);traceback.print_exc()
