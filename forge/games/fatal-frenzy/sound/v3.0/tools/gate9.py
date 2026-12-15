import json,numpy as np,soundfile as sf,sys
d=json.load(open(sys.argv[1]));R=json.load(open('refs/refs2.json'))
print('refs', [(round(r['low'],2),round(r['cent']),round(r['bright'],3)) for r in R])
BAD=['Ding','Clang','Cowbell','Bell','Chime','Speech','Vehicle','Animal','Alarm','Siren','Tuning fork','Singing bowl','Glass','Chink','Car','Engine','Horn','Dog','Cat','Bird','Cough','Sigh','Groan','Wail','Grunt','Roar','Sonar','Chirp','Drum','Dubstep','Distortion']
res={}
for x in d:
  id=x['file'].split('/')[-1][:-4];y,sr=sf.read(x['file']);m=y.mean(1) if y.ndim>1 else y
  e=np.cumsum(m**2);wetr=1-e[int(0.15*sr)]/e[-1]
  top=[(c[:16],round(p,2)) for c,p in x['top'][:4]]
  flag=[c for c,p in x['top'][:6] if p>0.15 and any(b.lower() in c.lower() for b in BAD)]
  flag+=[k for k,v in x.get('cls',{}).items() if k in('Dubstep','Distortion') and max(v)>0.1]
  res[id]=dict(wet=round(wetr,2),flag=flag)
  print(f"{id:4} wet {wetr:.2f} low {x['low']:.2f} cent {x['cent']:5.0f} br {x['bright']:.3f} {'FLAG '+str(flag) if flag else ''} {top}")
json.dump(res,open(sys.argv[1].replace('.json','-gate.json'),'w'))
