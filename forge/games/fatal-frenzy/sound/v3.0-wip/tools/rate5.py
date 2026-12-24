import json,re,numpy as np,librosa
E=json.load(open('/home/user/fs/ear5.json'));T=json.load(open('/home/user/fs/titles.json'))
BADC={'Speech','Vehicle','Car','Engine','Alarm','Siren','Animal','Dog','Cat','Bird','Fart','Toilet flush','Gunshot, gunfire','Dubstep','Distortion','Static','White noise','Buzz','Squeal','Television','Telephone','Beep, bleep','Music','Singing','Baby cry, infant cry','Laughter','Cough','Breathing'}
BADW=re.compile(r'loop|bpm|music|song|voice|vocal|scream|gun|laser|zap|distort|glitch|robot|dubstep|car |engine|horror|creepy',re.I)
CH=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B']
out=[]
for x in E:
  k=x['file'].split('/')[-1];t=T.get(k,'');x['title']=t
  top=dict(x['top']);cl={a:b[1] for a,b in x['cls'].items()}
  bad=[c for c,v in top.items() if c in BADC and v>0.12 and not(c=='Music' and ('chime' in t.lower() or 'bell' in t.lower() or 'shimmer' in t.lower() or 'sparkle' in t.lower() or 'bowl' in t.lower()))]
  if BADW.search(t) or bad: continue
  y,sr=librosa.load(x['file'],sr=44100,mono=True,offset=x['start'],duration=x['dur'])
  if len(y)<1500: continue
  pk=np.abs(y).max()+1e-9;e=librosa.feature.rms(y=y,frame_length=1024,hop_length=256)[0]
  ip=int(e.argmax());att=ip*256/sr
  j=np.abs(np.diff(y[:int(0.004*sr)])).max()/pk
  S=np.abs(np.fft.rfft(y))**2;f=np.fft.rfftfreq(len(y),1/sr);tot=S.sum()+1e-12
  harsh=float(S[(f>=2000)&(f<6000)].sum()/tot);air=float(S[(f>=6000)&(f<14000)].sum()/tot);low=float(S[f<250].sum()/tot)
  edb=20*np.log10(e/e.max()+1e-9);above=np.where(edb>-30)[0];eff=(above[-1]-above[0])*256/sr if len(above) else 0
  on=len(librosa.onset.onset_detect(y=y,sr=sr,delta=0.3))
  crest=20*np.log10(pk/(np.sqrt(np.mean(y**2))+1e-9))
  x.update(k=k,att=round(att,3),click=round(float(j),2),harsh=round(harsh,3),air=round(air,3),lo=round(low,3),eff=round(eff,2),on=on,crest=round(float(crest),1),
           whoosh=cl.get('Whoosh, swoosh, swish',0),thump=max(cl.get('Thump, thud',0),cl.get('Boom',0)),bell=max(cl.get('Bell',0),cl.get('Chime',0)),glass=cl.get('Glass',0),rumble=cl.get('Rumble',0))
  x.pop('emb',None);out.append(x)
json.dump(out,open('/home/user/fs/rated5.json','w'),default=float);print(len(out))
