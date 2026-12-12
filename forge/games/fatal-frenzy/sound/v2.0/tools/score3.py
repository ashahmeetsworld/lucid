import json,numpy as np,librosa,re
E=json.load(open('/home/user/fs/ear2.json'));T=json.load(open('/home/user/fs/titles.json'))
MUS={'Music','Synthesizer','Musical instrument','Keyboard (musical)','Electronic music','Ambient music','Bass drum','Drum','Drum machine','Sampler','Effects unit','Electronic organ','Organ','Electric piano','Percussion','House music','Techno','Electronic dance music','Electronica','Synth-pop','Trance music','Throbbing','Silence','Sine wave','New-age music','Music of Bollywood','Hum','Drone','Bass guitar','Pop music','Disco','Hip hop music','Thump, thud','Boom','Sound effect','Inside, small room','Reverberation','Echo','Rumble'}
BADW=re.compile(r'dubstep|wobble|growl|braam|bram|robot|transformer|glitch|laser|zap|distort|bitcrush|dirty|grime|riddim|siren|alarm|vocal|voice|speech|loop|bpm|beat\b|hat|snare|clap|crash|cymbal|ride',re.I)
REF_CHROMA=None
FS=['F#','G','G#','A','A#','B','C','C#','D','D#','E','F']
# F# minor scale degrees relative to F#: 0 2 3 5 7 8 10
CH=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];FSI=CH.index('F#');SCALE={(FSI+d)%12 for d in (0,2,3,5,7,8,10)};ROOTS=[(FSI+d)%12 for d in (0,3,7)]
out=[]
for x in E:
    k=x['file'].split('/')[-1];t=T.get(k,'');x['title']=t;x['k']=k
    top=dict(x['top']);tot=sum(top.values())+1e-9
    mus=sum(v for c,v in top.items() if c in MUS)/tot
    bad=[c for c,v in top.items() if c not in MUS and v>0.08]
    musicness=top.get('Music',0)+top.get('Synthesizer',0)+top.get('Bass drum',0)+top.get('Musical instrument',0)+top.get('Keyboard (musical)',0)+top.get('Electronic music',0)
    x['mus']=round(mus,2);x['bad']=bad;x['musicness']=round(musicness,2)
    x['veto']=bool(BADW.search(t)) or mus<0.75 or bool(bad) or x['cls'].get('Dubstep',[0])[0]>0.02 or x['cls'].get('Distortion',[0,0])[1]>0.15 or x['cls'].get('Speech',[0,0])[1]>0.2
    # tone vs refs (low 0.83-0.90, bright <0.01, centroid 770-1700, tonal)
    tone=1.5*min(x['low'],0.9)-30*max(0,x['bright']-0.01)-0.0004*max(0,x['cent']-1800)-5*x['flat']
    x['tone']=round(tone,3)
    ch=np.array(x['chroma']);pc=int(ch.argmax());conf=float(ch.max()/(ch.mean()+1e-9))
    x['pc']=CH[pc];x['tonal']=round(conf,2)
    # shift (semitones) to nearest F#-minor root
    sh=min(((r-pc+6)%12-6 for r in ROOTS),key=abs);x['shift']=sh if conf>1.6 else 0
    y,sr=librosa.load(x['file'],sr=22050,mono=True,offset=x['start'],duration=x['dur'])
    e=librosa.feature.rms(y=y,frame_length=1024,hop_length=256)[0];x['rise']=round(float(e.argmax()/max(1,len(e))),2)
    x['tail']=round(float((e[int(len(e)*.5):]**2).sum()/((e**2).sum()+1e-9)),2)
    x['sim']=0
    out.append(x)
# embedding similarity to refs (mean ref embedding), relative
R=json.load(open('/home/user/refs/refs2.json'));re_=np.mean([r['emb'] for r in R],0)
for x in out:
    a=np.array(x['emb']);x['sim']=round(float(a@re_/(np.linalg.norm(a)*np.linalg.norm(re_)+1e-9)),3)
    x.pop('emb');x.pop('chroma')
json.dump(out,open('/home/user/fs/scored3.json','w'))
ok=[x for x in out if not x['veto']];print(len(out),'kept',len(ok))
