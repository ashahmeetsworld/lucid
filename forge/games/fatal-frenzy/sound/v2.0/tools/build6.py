import json,re,numpy as np,librosa,soundfile as sf,subprocess,base64
from pedalboard import HighShelfFilter,Pedalboard,Reverb,Delay,Chorus,Phaser,Compressor,Limiter,LowpassFilter,HighpassFilter,Distortion,Gain
from scipy.signal import butter,sosfiltfilt
SR=44100;BPM=112;BEAT=60/BPM
S={}
for f in ['scored3.json','scored4.json']:
  for x in json.load(open('/home/user/fs/'+f)): S.setdefault(x['title'],x)
CH=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];FSI=6;ROOTS=[6,9,1]
def src(title,cap):
  k=[t for t in S if t.startswith(title)];assert k,title;x=S[k[0]]
  y,_=librosa.load(x['file'],sr=SR,mono=True,offset=x['start'],duration=min(x['dur'],cap+0.8))
  pc=CH.index(x['pc']);sh=min(((r-pc+6)%12-6 for r in ROOTS),key=abs) if x['tonal']>1.6 else 0
  if sh:y=librosa.resample(y,orig_sr=SR,target_sr=int(SR/2**(sh/12)))
  f=int(min(0.4,len(y)/SR*0.3)*SR);y=y.copy();y[-f:]*=np.linspace(1,0,f)**2;y[:48]*=np.linspace(0,1,48)
  y-=y.mean();fid=re.match(r'(\d+)_',x['file'].split('/')[-1]).group(1)
  return y/(np.abs(y).max()+1e-9)*0.8,fid,x['title']
def c4(i):y,_=librosa.load(f'/home/user/st/c4/{i}.wav',sr=SR,mono=True);return y/(np.abs(y).max()+1e-9)*0.8
def L1():y,_=librosa.load('/home/user/st/clips/L1.wav',sr=SR,mono=True);return y/(np.abs(y).max()+1e-9)*0.8
def split(y,fc=150):
  lo=sosfiltfilt(butter(8,fc,'low',fs=SR,output='sos'),y);return lo,y-lo
def pump(n,depth,start=0):
  t=(np.arange(n)/SR-start)%BEAT;return 1-depth*(1-np.exp(-t/0.008))*np.exp(-t/0.13)
def mixchain(y,amt):
  # amt: dict rev,dly,cho,pha,pump,size,warm
  pad=int((amt.get('tail',2.0))*SR);y=np.pad(y,(0,pad))
  lo,hi=split(y)
  hi_b=Pedalboard([Distortion(drive_db=amt.get('warm',4)*0.5),Gain(-amt.get('warm',4)*0.35),HighShelfFilter(cutoff_frequency_hz=1800,gain_db=amt.get('shelf',3.0)),Chorus(rate_hz=0.35,depth=0.3,centre_delay_ms=9,feedback=0.1,mix=amt.get('cho',0.3))]+([Phaser(rate_hz=0.18,depth=0.6,mix=amt['pha'])] if amt.get('pha') else []))
  dry=hi_b(np.stack([hi,hi]).astype(np.float32),SR)
  sat=np.tanh(4*lo/(np.abs(lo).max()+1e-9))*np.abs(lo).max()*0.6
  sat=sat-sosfiltfilt(butter(8,150,'low',fs=SR,output='sos'),sat)
  wetin=np.stack([hi+sat,hi+sat]).astype(np.float32)
  wet=Pedalboard([HighpassFilter(250),Delay(delay_seconds=BEAT*0.75,feedback=0.38,mix=1.0),LowpassFilter(5000)])(wetin,SR)*amt.get('dly',0.2)
  rv=Pedalboard([HighpassFilter(250),Reverb(room_size=amt.get('size',0.88),damping=0.55,wet_level=1.0,dry_level=0.0,width=1.0),LowpassFilter(6000)])(wetin,SR)*amt.get('rev',0.35)
  bus=wet+rv;bus*=pump(bus.shape[1],min(0.35,amt.get('pump',0.35)))[None,:]
  out=dry+bus+np.stack([lo,lo]).astype(np.float32)*amt.get('sub',1.0)
  chain=([] if amt.get('nocomp') else [Compressor(threshold_db=-16,ratio=2.5,attack_ms=12,release_ms=140)])+[LowpassFilter(13000),Limiter(threshold_db=-1.5)]
  out=Pedalboard(chain)(out.astype(np.float32),SR)
  # trim silence
  e=np.abs(out).max(0);idx=np.where(e>10**(-50/20))[0];out=out[:,:idx[-1]+1 if len(idx) else out.shape[1]]
  f=int(0.15*SR);out[:,-f:]*=np.linspace(1,0,f)[None,:]
  return out.T
def revswell(hit,amt,lead=1.4):
  lo,hi=split(hit)
  x=np.pad(hi,(0,int(3*SR)))
  w=Pedalboard([HighpassFilter(300),Reverb(room_size=0.95,damping=0.5,wet_level=1.0,dry_level=0,width=1.0),LowpassFilter(6000)])(np.stack([x,x]).astype(np.float32),SR)
  w=w[:,:int(lead*SR)][:,::-1]
  e=np.abs(w).max(0);thr=e.max()*10**(-40/20);i0=int(np.argmax(e>thr));w=w[:,i0:]
  ramp=np.linspace(0,1,w.shape[1])**2.2;w=w*ramp[None,:]
  w=w/(np.abs(w).max()+1e-9)*np.abs(hit).max()*0.9
  body=mixchain(hit,amt).T
  n=w.shape[1]+body.shape[1];o=np.zeros((2,n),np.float32);o[:,:w.shape[1]]+=w;o[:,w.shape[1]:]+=body
  return o.T
def lay(parts):
  n=max(len(p)+int(off*SR) for p,off,g in parts);y=np.zeros(n)
  for p,off,g in parts:o=int(off*SR);y[o:o+len(p)]+=g*p
  return y/(np.abs(y).max()+1e-9)*0.8
A_LIGHT=dict(rev=0.14,dly=0.06,cho=0.2,pump=0.5,size=0.7,tail=0.9,warm=3)
A_HEAVY=dict(rev=0.28,dly=0.14,cho=0.3,pump=0.55,size=0.82,tail=1.6,warm=4)
A_SPEC=dict(rev=0.38,dly=0.28,cho=0.4,pha=0.25,pump=0.6,size=0.88,tail=2.2,warm=4)
A_LAUNCH=dict(rev=0.4,dly=0.18,cho=0.3,pump=0.5,size=0.92,tail=2.5,warm=4)
A_CHARGE=dict(nocomp=1,rev=0.35,dly=0.22,cho=0.45,pha=0.3,pump=0.35,size=0.9,tail=1.4,warm=3)
A_FIN=dict(rev=0.6,dly=0.32,cho=0.5,pha=0.2,pump=0.6,size=0.96,tail=3.5,warm=5)
P=[]
def add(m,id,dry,wet,t,fid=None):P.append((m,id,dry,wet,t,fid))
l1=L1();add('light','L1',l1,mixchain(l1,A_LIGHT),'Your pick · super low bass hit kick','339437')
for i,(t,c) in enumerate([('MPC_808_F#1',0.8),('808 DROP_01',0.9),('MKS-80 _ MeetingInDetroit',0.5),('TR-808 slow kick',0.5),('House Kick 5 (Less Deep Sub)',0.3)]):
  y,fid,tt=src(t,c);add('light',f'L{i+2}',y,mixchain(y,A_LIGHT),tt,fid)
h=[('H1',c4('H1'),'Bass stab (v2.0 pass)',None)]
for t,c in [('Ali BaBa Bass',0.8),('100_E_DeepHouseJunoSynthBass',0.9),('Synth up',1.4),('Donk Bass (F)',0.5)]:
  y,fid,tt=src(t,c);h.append((None,y,tt,fid))
for i,(_,y,tt,fid) in enumerate(h):add('heavy',f'H{i+1}',y,mixchain(y,A_HEAVY),tt,fid)
sp=[(c4('S7'),'Minor chord stab (v2.0 pass)',None)]
for t,c in [('dubsession.aif',0.4),('G_Ghostchord_128',1.4),('Oberheim Filter Chords',1.8)]:
  y,fid,tt=src(t,c);sp.append((y,tt,fid))
for i,(y,tt,fid) in enumerate(sp):add('special',f'S{i+1}',y,mixchain(y,A_SPEC),tt,fid)
la=[(c4('K2'),'Reverb impact (v2.0 pass)',None),(c4('K3'),'Sub drop (v2.0 pass)',None)]
for t,c in [('Low Metal Hit 2',2.2),("Ramon's Sexy Sub Drop",2.4),('Asylum_Kick_01',2.0)]:
  y,fid,tt=src(t,c);la.append((y,tt,fid))
for i,(y,tt,fid) in enumerate(la):add('launch',f'K{i+1}',y,mixchain(y,A_LAUNCH),tt,fid)
ch=[(c4('C3'),'Dark bass riser (v2.0 pass)',None)]
for t,c in [('Swelling Deep Bass and Pads',2.6),('J8 / Jupiter 8 - Citylights',2.4),('FM Chords Waveform 1 Stereo',2.4),('Another long riser',2.8)]:
  y,fid,tt=src(t,c);ch.append((y,tt,fid))
for i,(y,tt,fid) in enumerate(ch):add('charge',f'C{i+1}',y,mixchain(y,A_CHARGE),tt,fid)
s7=c4('S7');k2=c4('K2');dub=src('dubsession.aif',0.4)[0];ali=src('Ali BaBa Bass',0.8)[0];mks=src('MKS-80 _ MeetingInDetroit',0.5)[0]
inv=[('Reverse-reverb swell into your L1',lay([(l1,0,1)])),('Reverse-reverb swell into chord stab + L1',lay([(s7,0,0.8),(l1,0,1)])),('Reverse-reverb swell into dub chord + L1',lay([(dub,0,0.8),(l1,0,1)])),('Reverse-reverb swell into Detroit stab + bass',lay([(mks,0,0.9),(ali,0,0.7)]))]
for i,(tt,y) in enumerate(inv):add('invert',f'I{i+1}',y,revswell(y,A_HEAVY),tt)
fin=[('Sub drop + chord stab + reverb impact',lay([(c4('K3'),0,1),(s7,0,0.8),(k2,0.03,0.6)])),('Swell into boom + dub chord + L1',None),('Low metal hit + Detroit stab + bass',lay([(src('Low Metal Hit 2',2.2)[0],0,0.9),(mks,0,0.8),(ali,0,0.6)])),('Asylum kick + ghost chord + sub drop',lay([(src('Asylum_Kick_01',2.0)[0],0,0.9),(src('G_Ghostchord_128',1.4)[0],0,0.7),(src("Ramon's Sexy Sub Drop",2.4)[0],0,0.6)]))]
for i,(tt,y) in enumerate(fin):
  if y is None:
    y=lay([(c4('K8') if False else src('072816 Rusty Box 808 style kic',2.0)[0],0,1),(dub,0,0.8),(l1,0,0.9)]);w=revswell(y,A_FIN,1.8)
  else: w=mixchain(y,A_FIN)
  add('finisher',f'F{i+1}',y,w,tt)
out={}
for m,id,dry,wet,t,fid in P:
  for kind,Y in (('d',dry),('a',wet)):
    Y=np.asarray(Y,dtype=np.float64)
    if Y.ndim==1:Y=np.stack([Y,Y],1)
    Y=Y*(10**(-18/20)/(np.sqrt(np.mean(Y**2))+1e-9));pk=np.abs(Y).max()
    if pk>0.89:Y*=0.89/pk
    w=f'/home/user/st/c6/{id}{kind}.wav';sf.write(w,Y,SR);subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-b:a','128k',w[:-4]+'.mp3'],check=True)
  o={'id':id,'t':re.sub(r'\.(wav|mp3|aif|aiff|flac)$','',t,flags=re.I),'src':fid,'len':round(len(wet)/SR,2)}
  for kind in 'da':o[kind]='data:audio/mpeg;base64,'+base64.b64encode(open(f'/home/user/st/c6/{id}{kind}.mp3','rb').read()).decode()
  out.setdefault(m,[]).append(o)
json.dump(out,open('/home/user/st/data6.json','w'));print({m:[x['id'] for x in v] for m,v in out.items()})
