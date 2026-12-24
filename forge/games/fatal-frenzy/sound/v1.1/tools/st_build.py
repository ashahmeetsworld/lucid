import json,numpy as np,librosa,soundfile as sf,subprocess,base64,re,os
P=json.load(open('fs/picks2.json'))
CAP={'light':0.9,'heavy':1.8,'special':1.6,'launch':2.6,'charge':2.6,'invert':1.8,'finisher':3.2}
PFX={'light':'L','heavy':'H','special':'S','launch':'K','charge':'C','invert':'I','finisher':'F'}
out={}
for m,v in P.items():
  out[m]=[]
  for i,r in enumerate(v):
    y,sr=librosa.load('fs/'+r['fn'],sr=44100,mono=True)
    s=int(r['start']*sr);d=min(r['dur'],CAP[m]) if not r.get('reverse') else min(r['dur'],2.2)
    y=y[s:s+int(d*sr)]
    f=int(0.06*sr);y[-f:]*=np.linspace(1,0,f)
    y[:64]*=np.linspace(0,1,64)
    if r.get('reverse'): y=y[::-1].copy(); y[-int(0.01*sr):]*=np.linspace(1,0,int(0.01*sr))
    rms=np.sqrt(np.mean(y**2))+1e-9; y*=10**(-18/20)/rms; pk=np.abs(y).max()
    if pk>0.89: y*=0.89/pk
    id=f"{PFX[m]}{i+1}"; w=f'st/clips/{id}.wav'; mp=f'st/clips/{id}.mp3'
    sf.write(w,y,sr); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-b:a','96k',mp],check=True)
    fid,uid=re.search(r'previews/\d+/(\d+)_(\d+)',r['mp3']).groups()
    out[m].append({'id':id,'t':r['title'].rsplit('.',1)[0] if r['title'].lower().endswith(('.wav','.mp3','.aif')) else r['title'],'src':fid,'rev':bool(r.get('reverse')),'len':round(len(y)/sr,2),
      'a':'data:audio/mpeg;base64,'+base64.b64encode(open(mp,'rb').read()).decode()})
json.dump(out,open('st/data.json','w'))
print(sum(len(x['a']) for v in out.values() for x in v)//1024,'KB')
