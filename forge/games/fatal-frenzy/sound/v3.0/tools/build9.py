# Sound v3.0: Scape-style ambient fx, bright and wet, wobbles, F# minor blooms without strikes
import json,re,numpy as np,librosa,soundfile as sf,subprocess,base64,sys
sys.path.insert(0,'/home/user/st');from ether import split,st,whoosh
from pedalboard import Pedalboard,Reverb,Chorus,Phaser,LowpassFilter,HighpassFilter,Limiter,Delay,HighShelfFilter,PitchShift,Compressor
SR=44100;BEAT=60/112
R={x['k']:x for x in json.load(open('/home/user/fs/rated5.json'))}
def src(k,cap=None,off=0.0):
  x=R[k];y,_=librosa.load(x['file'],sr=SR,mono=True,offset=x['start']+off,duration=min(x['dur'],cap or 9))
  y=y-y.mean();f=int(min(0.08,len(y)/SR*0.3)*SR);y[-f:]*=np.linspace(1,0,f)**2;y[:32]*=np.linspace(0,1,32)
  return y/(np.abs(y).max()+1e-9),k.split('_')[0],x['title']
def tune(y,target):  # resample so the strongest pitch class lands on target (tape style)
  pc=int(librosa.feature.chroma_cqt(y=y,sr=SR).mean(1).argmax());sh=(target-pc+6)%12-6
  return librosa.resample(y,orig_sr=SR,target_sr=int(SR/2**(sh/12))) if sh else y
def vib(y,rate=4.5,cents=18,rise=0.0):  # pitch wobble via modulated read position; rise speeds the wobble up over time
  n=np.arange(len(y));t=n/SR;f=rate*(1+rise*t);ph=2*np.pi*np.cumsum(f)/SR
  D=(2**(cents/1200)-1)*SR/(2*np.pi*rate);return np.interp(n+D*np.sin(ph),n,y)
def slide(y,semis):  # gentle pitch glide over the sound (warp), via variable-rate read
  n=len(y);r=2**(np.linspace(0,semis,n)/12);pos=np.cumsum(r);pos=pos[pos<n-1];return np.interp(pos,np.arange(n),y)
BOWLS={'61683_7390-hq.mp3':'softsmooth','439235_2557312-hq.mp3':'bowl','202017_1992412-hq.mp3':'bell2','48325_557478-hq.mp3':'bowl2'}
def bloom(note,length=1.2,att=0.03,which='61683_7390-hq.mp3',cents=9,rate=4.2,semis=0.0,up=False):
  # sustain of a struck bowl with the strike cut off: a tone, not a ding
  y,_,_=src(which,length+0.6,off=0.35);y=tune(y,note)[:int(length*SR)].copy()
  y=Pedalboard([LowpassFilter(5000),HighpassFilter(120)])(st(y),SR)[0].astype(np.float64)
  a=int(att*SR);y[:a]*=np.sin(np.linspace(0,np.pi/2,a))**2;f=int(0.4*min(length,1)*SR);y[-f:]*=np.linspace(1,0,f)**2
  y=vib(y,rate,cents)
  if semis:y=slide(y,semis)
  if up:y=librosa.resample(y,orig_sr=SR,target_sr=SR//2)
  return y/(np.abs(y).max()+1e-9)
def chord(notes=(6,9,1),**k):
  return lay([(bloom(n,**k),0,g) for n,g in zip(notes,[1,0.7,0.55])])
def lay(parts):
  n=max(int(o*SR)+len(p) for p,o,g in parts);y=np.zeros(n)
  for p,o,g in parts:y[int(o*SR):int(o*SR)+len(p)]+=g*p
  return y/(np.abs(y).max()+1e-9)
def wet(y,rev=0.5,size=0.5,shim=0.12,dly=0.2,wob=0.45,air=3.0,pre=0.025,tail=1.6,keep_low=True):
  # bright and wet: everything sits in a spacey, wobbling room; lows stay centred and clean
  y=np.pad(y,(0,int(tail*SR)));lo,hi=split(y,140)
  d=Pedalboard([HighShelfFilter(cutoff_frequency_hz=5000,gain_db=air*0.5),Chorus(rate_hz=0.8,depth=0.25,centre_delay_ms=7,mix=wob*0.6)])(st(hi),SR)
  p=np.pad(hi,(int(pre*SR),0))[:len(hi)]
  sp=Pedalboard([HighpassFilter(250),Reverb(room_size=size,damping=0.4,wet_level=1,dry_level=0,width=1),Chorus(rate_hz=0.25,depth=0.7,centre_delay_ms=12,feedback=0.15,mix=1),Phaser(rate_hz=0.13,depth=0.7,feedback=0.25,mix=0.45),HighShelfFilter(cutoff_frequency_hz=6000,gain_db=air),LowpassFilter(11000)])(st(p),SR)
  sh=Pedalboard([HighpassFilter(600),PitchShift(semitones=12),Reverb(room_size=0.75,damping=0.5,wet_level=1,dry_level=0,width=1),LowpassFilter(9000)])(st(p),SR)
  L=Pedalboard([HighpassFilter(350),Delay(delay_seconds=BEAT*0.75,feedback=0.4,mix=1),Chorus(rate_hz=0.6,depth=0.8,centre_delay_ms=15,mix=1),LowpassFilter(6000)])(st(hi),SR)[0]
  Rr=Pedalboard([HighpassFilter(350),Delay(delay_seconds=BEAT*0.5,feedback=0.4,mix=1),Chorus(rate_hz=0.5,depth=0.8,centre_delay_ms=17,mix=1),LowpassFilter(6000)])(st(hi),SR)[1]
  w=rev*sp+shim*sh+dly*np.stack([L,Rr])
  o=d+w+(st(lo) if keep_low else 0)
  o=Pedalboard([Compressor(threshold_db=-20,ratio=1.6,attack_ms=25,release_ms=250),Limiter(threshold_db=-1.5)])(o.astype(np.float32),SR)
  e=np.abs(o).max(0);i=np.where(e>10**(-54/20))[0];o=o[:,:i[-1]+1];f=int(min(0.3,o.shape[1]/SR*0.3)*SR);o[:,-f:]*=np.linspace(1,0,f)[None]**2
  return o.T
B=[]
def add(role,id,name,fid,Y):B.append((role,id,name,fid,Y))
# W swing (atk): soft air, a touch of wobble, short room
for i,(k,c) in enumerate([('843665_12419669-hq.mp3',0.4),('618772_12064058-hq.mp3',0.27),('427979_2247456-hq.mp3',0.22)]):
  y,fid,t=src(k,c);y=Pedalboard([HighpassFilter(180),LowpassFilter(4000)])(st(y),SR)[0].astype(np.float64);add('swing',f'W{i+1}',t,fid,wet(y,rev=0.6,size=0.4,shim=0.1,dly=0.14,tail=0.8))
# L light: pillow contact + a high F# bloom tucked under
for i,(k,n,w) in enumerate([('640870_13383190-hq.mp3',6,'61683_7390-hq.mp3'),('641241_13383190-hq.mp3',1,'439235_2557312-hq.mp3'),('641241_13383190-hq.mp3',9,'61683_7390-hq.mp3'),('190396_3535637-hq.mp3',6,'48325_557478-hq.mp3')]):
  y,fid,t=src(k,0.35);y[:132]*=np.linspace(0,1,132);b=bloom(n,0.6,which=w,up=True)
  add('light',f'L{i+1}',f'{t} + soft {"F# C# A".split()[[6,1,9].index(n)]} bloom',fid,wet(lay([(y,0,1),(b,0.01,0.16)]),rev=0.85,size=0.5,shim=0.16,dly=0.28,tail=1.3))
# H heavy: deeper contact + bloom that warps down a little and decays naturally
for i,(k,n,sm) in enumerate([('388035_7280678-hq.mp3',6,-1.0),('405705_2469791-hq.mp3',6,-2.0),('707325_15272986-hq.mp3',9,-0.7),('732783_5610899-hq.mp3',1,-1.5)]):
  y,fid,t=src(k,0.6);b=bloom(n,1.0,semis=sm,cents=16);b*=np.exp(-np.arange(len(b))/SR/0.35)
  add('heavy',f'H{i+1}',f'{t} + bloom warping down',fid,wet(lay([(y,0,1),(b,0.005,0.35)]),rev=0.6,size=0.55,shim=0.12,dly=0.2,tail=1.3))
# S special: breath rising into an F#m bloom chord
br,_,_=src('181889_3386153-hq.mp3',0.9);ai,_,_=src('776651_11318300-hq.mp3',1.2);sw,_,_=src('714257_71257-hq.mp3',0.45)
for i,(name,parts) in enumerate([('Breath into F#m bloom',[(br[:int(0.45*SR)],0,0.7),(chord(length=1.0,up=True),0.38,0.7)]),
  ('Puff + bloom chord with fast wobble',[(sw,0,0.8),(chord(length=0.9,rate=6.5,cents=12,up=True),0.05,0.6)]),
  ('Air sweep + high bloom',[(src('812663_8698658-hq.mp3',0.6)[0],0,0.6),(chord((1,6,9),length=0.9,up=True),0.3,0.65)]),
  ('Pillow pop + rising bloom',[(src('640870_13383190-hq.mp3',0.3)[0],0,1),(chord((9,1,6),length=0.9,up=True),0.02,0.5)])]):
  add('special',f'S{i+1}',name,None,wet(lay(parts),rev=0.55,size=0.55,shim=0.15,dly=0.22))
# I invert: one-beat swift whoosh, bright, wet
for i,(k,L,h) in enumerate([('181889_3386153-hq.mp3',0.45,None),('776651_11318300-hq.mp3',0.45,None),('812663_8698658-hq.mp3',0.4,None),('160481_1038806-hq.mp3',0.45,None)]):
  y,fid,t=src(k,1.2);w=whoosh(y,length=L,hit=h,hitgain=0.4)
  w=np.asarray(w).mean(1);add('invert',f'I{i+1}',f'{t} as a one-beat whoosh',fid,wet(w,rev=0.3,size=0.4,shim=0.08,dly=0.1,tail=0.8))
# K launch: soft boom lands first, then the air and bloom carry them up
for i,(k,n,mode) in enumerate([('728541_15822518-hq.mp3',6,'rise'),('405705_2469791-hq.mp3',1,'toss'),('388035_7280678-hq.mp3',9,'echo')]):
  y,fid,t=src(k,0.6);c=chord((n,(n+3)%12,(n+7)%12),length=0.9,up=True)
  if mode=='rise':parts=[(y,0,1),(c,0.01,0.4),(np.asarray(whoosh(ai,length=0.35)).mean(1)[::-1].copy(),0.05,0.4)];nm=f'{t} + bloom + air trailing up';d=0.2
  elif mode=='toss':parts=[(y,0,1),(c[::-1].copy()*np.linspace(1,0.2,len(c)),0.01,0.4)];nm=f'{t} + bloom swinging backwards';d=0.2
  else:parts=[(y,0,1),(c,0.01,0.45)];nm=f'{t} + bloom thrown into echoes';d=0.4
  add('launch',f'K{i+1}',nm,fid,wet(lay(parts),rev=0.55,size=0.55,shim=0.14,dly=d))
# C charge: reversed bloom swell, wobble speeds up
for i,(w,n) in enumerate([('61683_7390-hq.mp3',6),('439235_2557312-hq.mp3',1),('48325_557478-hq.mp3',9)]):
  y,_,t=src(w,1.8,off=0.05);y=tune(y,n)[::-1].copy()[-int(1.3*SR):];y*=np.linspace(0,1,len(y))**1.6
  y=librosa.resample(y,orig_sr=SR,target_sr=SR//2);b2=src('181889_3386153-hq.mp3',0.9)[0][::-1];b2=np.pad(b2,(max(0,len(y)-len(b2)),0))[-len(y):];y=0.6*y/(np.abs(y).max()+1e-9)+0.5*b2*np.linspace(0,1,len(y))**1.6;t_=np.arange(len(y))/SR;y=vib(y,rate=3,cents=6)*(1-0.45*(0.5+0.5*np.sin(2*np.pi*np.cumsum(3+9*t_/t_[-1])/SR)));add('charge',f'C{i+1}',f'Reversed {BOWLS[w]} swell, pulse speeds up',None,wet(y,rev=0.5,size=0.5,shim=0.12,dly=0.15,tail=1.0))
# F finisher: soft boom + wide chord bloom + sparkle, not harsh, not too long
for i,(name,parts) in enumerate([('Pillow boom + wide F#m bloom',[(src('728541_15822518-hq.mp3',0.6)[0],0,1),(chord(length=1.6),0.02,0.35),(chord(length=1.6,up=True),0.03,0.45)]),
  ('Boom, bloom, breath out',[(src('405705_2469791-hq.mp3',0.6)[0],0,1),(chord(length=1.5,up=True),0.01,0.55),(br[:int(0.45*SR)][::-1].copy(),0.05,0.3)]),
  ('Boom + fast-wobble bloom',[(src('388035_7280678-hq.mp3',0.4)[0],0,1),(chord(length=1.6,rate=6,cents=12,up=True),0.02,0.6)])]):
  add('finisher',f'F{i+1}',name,None,wet(lay(parts),rev=0.6,size=0.6,shim=0.18,dly=0.25,tail=2.0))
from pedalboard import LowShelfFilter
out={}
for m,id,t,fid,Y in B:
  fx=[HighpassFilter(55 if m in('heavy','launch','finisher') else 90),LowShelfFilter(cutoff_frequency_hz=130,gain_db=-5)]
  if m in('swing','invert'):fx+=[HighpassFilter(160),LowpassFilter(4200)]
  Y=Pedalboard(fx)(np.asarray(Y,dtype=np.float32).T.copy(),SR).T
  Y=np.asarray(Y,dtype=np.float64);Y*=10**(-20/20)/(np.sqrt(np.mean(Y**2))+1e-9);pk=np.abs(Y).max()
  if pk>0.85:Y*=0.85/pk
  w=f'/home/user/st/c9/{id}.wav';sf.write(w,Y,SR);subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-b:a','128k',w[:-4]+'.mp3'],check=True)
  out.setdefault(m,[]).append({'id':id,'t':re.sub(r'\.(wav|mp3|ogg|aif)','',t),'src':fid,'len':round(len(Y)/SR,2),'a':'data:audio/mpeg;base64,'+base64.b64encode(open(w[:-4]+'.mp3','rb').read()).decode()})
json.dump(out,open('/home/user/st/data9.json','w'));print({m:[(x['id'],x['len']) for x in v] for m,v in out.items()})
