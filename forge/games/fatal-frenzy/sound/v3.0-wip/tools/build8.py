import json,re,numpy as np,librosa,soundfile as sf,subprocess,base64,sys
sys.path.insert(0,'/home/user/st');from ether import split,st
from pedalboard import Pedalboard,Reverb,Chorus,Phaser,LowpassFilter,HighpassFilter,Limiter,Delay,HighShelfFilter,PitchShift
SR=44100
R={x['title']:x for x in json.load(open('/home/user/fs/rated5.json'))}
CH=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];SC=[6,8,9,11,1,2,4]  # F# minor
def src(t,cap=None,tune=False):
  k=[a for a in R if a.startswith(t)];assert k,t;x=R[k[0]]
  y,_=librosa.load(x['file'],sr=SR,mono=True,offset=x['start'],duration=min(x['dur'],cap or 9))
  if tune:
    ch=librosa.feature.chroma_cqt(y=y,sr=SR).mean(1);pc=int(ch.argmax())
    sh=min(((r-pc+6)%12-6 for r in [6,9,1]),key=abs);y=librosa.resample(y,orig_sr=SR,target_sr=int(SR/2**(sh/12))) if sh else y
  f=int(min(0.08,len(y)/SR*0.3)*SR);y=y.copy();y[-f:]*=np.linspace(1,0,f)**2;y[:32]*=np.linspace(0,1,32);y-=y.mean()
  fid=re.match(r'(\d+)_',k[0] and x['k']).group(1)
  return y/(np.abs(y).max()+1e-9),fid,x['title']
def space(Y,wet=0.25,size=0.5,wob=0.35,dly=0.0):
  Y=np.pad(Y,((0,0),(0,int(1.2*SR)))) if Y.ndim==2 else np.pad(Y,(0,int(1.2*SR)))
  X=Y if Y.ndim==2 else st(Y)
  w=Pedalboard([HighpassFilter(300),Reverb(room_size=size,damping=0.7,wet_level=1,dry_level=0,width=1),Chorus(rate_hz=0.3,depth=0.7,centre_delay_ms=12,mix=1),Phaser(rate_hz=0.15,depth=0.7,mix=0.4),LowpassFilter(7000)])(X.astype(np.float32),SR)
  d=Pedalboard([Chorus(rate_hz=0.9,depth=0.2,centre_delay_ms=6,mix=wob)])(X.astype(np.float32),SR)
  o=d+wet*w
  if dly: o=o+dly*Pedalboard([HighpassFilter(400),Delay(delay_seconds=60/112*0.75,feedback=0.35,mix=1),LowpassFilter(4000)])(X.astype(np.float32),SR)
  e=np.abs(o).max(0);i=np.where(e>10**(-55/20))[0];o=o[:,:i[-1]+1];f=int(min(0.25,o.shape[1]/SR*0.3)*SR);o[:,-f:]*=np.linspace(1,0,f)[None]**2
  return Pedalboard([Limiter(threshold_db=-1.5)])(o.astype(np.float32),SR).T
def lay(parts):
  n=max(int(o*SR)+len(p) for p,o,g in parts);y=np.zeros(n)
  for p,o,g in parts:y[int(o*SR):int(o*SR)+len(p)]+=g*p
  return y/(np.abs(y).max()+1e-9)
def grain(y,ms=350):
  y=Pedalboard([LowpassFilter(4500)])(st(y[:int(ms/1000*SR)]),SR)[0].astype(np.float64).copy();f=int(0.12*SR);y[-f:]*=np.linspace(1,0,f)**2;return y
B=[]
# swings: close air, slight wobble, tiny room
for i,(t,c) in enumerate([('Broomstick whoosh 2 - Soft low',0.45),('Swoosh.ogg',0.35),('Hand Air Woosh',0.4),('Fast whoosh, bamboo',0.4)]):
  y,fid,tt=src(t,c);B.append(('swing',f'W{i+1}',tt,fid,space(y,wet=0.12,size=0.35,wob=0.3)))
# energy grains (tuned F# minor)
bowl=grain(src('singing bowl strike sound',2,True)[0],400);bell=grain(src('singing bell hit 1',2,True)[0],400)
chime=grain(src('wind chimes - single 04',2,True)[0],350);glass=grain(src('Wine Glass Toast Clink',1.2,True)[0],300)
# light hits: padded thud + tiny tuned grain
for i,(t,g,gn) in enumerate([('Loud Pillow Hit 2',bowl,'bowl'),('soft-hit.wav',chime,'chime'),('pillow punch',glass,'glass'),('cloud-punch',bell,'bell')]):
  y,fid,tt=src(t,0.35);B.append(('light',f'L{i+1}',f'{tt} + {gn} shimmer',fid,space(lay([(y,0,1),(g,0.005,0.15)]),wet=0.18,size=0.45)))
# heavy hits: deeper padded body + grain an octave lower feel
for i,(t,g,gn) in enumerate([('found matress hit',bowl,'bowl'),('Light Impact on Concrete',bell,'bell'),('Pillow Flump',bowl,'bowl'),('soft_impact3',glass,'glass')]):
  y,fid,tt=src(t,0.6);gg=librosa.resample(g,orig_sr=SR,target_sr=int(SR*2**(12/12)))  # one octave down (tape)
  B.append(('heavy',f'H{i+1}',f'{tt} + low {gn} shimmer',fid,space(lay([(y,0,1),(gg,0.004,0.22)]),wet=0.22,size=0.55)))
# special: shimmer cluster + whoosh
sw=src('Swoosh.ogg',0.35)[0];br=src('Whosh - Reversed/Reverbed breath',0.9)[0]
for i,(name,parts) in enumerate([('Glass + chime cluster on a swoosh',[(sw,0,0.6),(glass,0.06,0.6),(chime,0.1,0.5)]),('Bowl + bell bloom on a swoosh',[(sw,0,0.6),(bowl,0.05,0.7),(bell,0.09,0.4)]),('Breath into a glass ping',[(br[:int(0.5*SR)],0,0.7),(glass,0.42,0.7)])]):
  B.append(('special',f'S{i+1}',name,None,space(lay(parts),wet=0.3,size=0.6,dly=0.15)))
# invert: swift breath whooshes ~one beat
for i,(t,c) in enumerate([('Whosh - Reversed/Reverbed breath',0.55),('DSGNWhsh_Noisy air whoosh',0.55),('Sound Design Elements Whoosh SFX 028',0.55)]):
  y,fid,tt=src(t,c);B.append(('invert',f'I{i+1}',tt,fid,space(y,wet=0.15,size=0.4,wob=0.4)))
# launch: pillow boom + rising air
for i,(t,g) in enumerate([('Pillow Flump',bowl),('found matress hit',bell),('Loud Pillow Hit 2',glass)]):
  y,fid,tt=src(t,0.6);gg=librosa.resample(g,orig_sr=SR,target_sr=int(SR*2))
  B.append(('launch',f'K{i+1}',f'{tt} + air + low shimmer',fid,space(lay([(y,0,1),(gg,0,0.4),(sw[::-1],0.02,0.25)]),wet=0.3,size=0.6,dly=0.1)))
# charge: reversed bowl / chime swells
for i,(name,g) in enumerate([('Reversed bowl swell',bowl),('Reversed chime swell',chime),('Reversed bell swell',bell)]):
  long=src({'Reversed bowl swell':'singing bowl strike sound','Reversed chime swell':'wind chimes - single 04','Reversed bell swell':'singing bell hit 1'}[name],1.6,True)[0][::-1].copy()
  long*=np.linspace(0,1,len(long))**1.5;B.append(('charge',f'C{i+1}',name,None,space(long,wet=0.35,size=0.6,wob=0.5)))
# finisher: bloom, soft and wide, short enough not to fatigue
for i,(name,parts) in enumerate([('Pillow boom + bowl bloom + chime',[(src('Pillow Flump',0.6)[0],0,1),(src('singing bowl strike sound',2.2,True)[0],0.01,0.55),(chime,0.08,0.35)]),('Breath into bowl bloom',[(br[:int(0.5*SR)],0,0.6),(src('found matress hit',0.6)[0],0.45,1),(src('singing bowl strike sound',2.2,True)[0],0.46,0.5)]),('Bell bloom + glass sparkle',[(src('soft_impact3',0.6)[0],0,1),(src('singing bell hit 1',2.2,True)[0],0.01,0.5),(glass,0.12,0.4),(chime,0.2,0.3)])]):
  B.append(('finisher',f'F{i+1}',name,None,space(lay(parts),wet=0.35,size=0.65,dly=0.18)))
# steps: dash / jump / land
for i,(m,t,c) in enumerate([('move','Hiking Boot Footsteps on Stone',0.25),('move','Stone Steps',0.25),('move','Sword Swishes with Cloth Movement',0.35),('move','Footsteps - Stone, Rock',0.25)]):
  y,fid,tt=src(t,c);B.append((m,f'M{i+1}',tt,fid,space(y,wet=0.08,size=0.3,wob=0.0)))
out={}
for m,id,t,fid,Y in B:
  Y=np.asarray(Y,dtype=np.float64);Y*=10**(-20/20)/(np.sqrt(np.mean(Y**2))+1e-9);pk=np.abs(Y).max()
  if pk>0.85:Y*=0.85/pk
  w=f'/home/user/st/c8/{id}.wav';sf.write(w,Y,SR);subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-b:a','128k',w[:-4]+'.mp3'],check=True)
  out.setdefault(m,[]).append({'id':id,'t':re.sub(r'\.(wav|mp3|ogg|aif)','',t),'src':fid,'len':round(len(Y)/SR,2),'a':'data:audio/mpeg;base64,'+base64.b64encode(open(w[:-4]+'.mp3','rb').read()).decode()})
json.dump(out,open('/home/user/st/data8.json','w'));print({m:[(x['id'],x['len']) for x in v] for m,v in out.items()})
