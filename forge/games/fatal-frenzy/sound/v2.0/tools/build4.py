import json,numpy as np,librosa,soundfile as sf,subprocess,base64,re
sel=json.load(open('/home/user/st/sel4.json'));T=json.load(open('/home/user/fs/titles.json'))
C=json.load(open('/home/user/fs/cands.json'))+json.load(open('/home/user/fs/cands2.json'));URL={c['mp3'].rsplit('/',1)[1]:c['mp3'] for c in C}
PFX={'light':'L','heavy':'H','special':'S','launch':'K','charge':'C','invert':'I','finisher':'F'}
SR=44100;out={}
for m,v in sel.items():
  out[m]=[]
  for i,r in enumerate(v):
    y,_=librosa.load(r['file'],sr=SR,mono=True,offset=r['start'],duration=r['dur'])
    if r['shift']: y=librosa.resample(y,orig_sr=SR,target_sr=int(SR/2**(r['shift']/12)))  # tape-style shift, no phase-vocoder smear
    f=int(0.08*SR);y[-f:]*=np.linspace(1,0,f);y[:64]*=np.linspace(0,1,64)
    if r['rev']: y=y[::-1].copy();n=int(0.012*SR);y[-n:]*=np.linspace(1,0,n)
    y*=10**(-18/20)/(np.sqrt(np.mean(y**2))+1e-9);pk=np.abs(y).max()
    if pk>0.89:y*=0.89/pk
    id=f"{PFX[m]}{i+1}";w=f'/home/user/st/c4/{id}.wav';sf.write(w,y,SR)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-b:a','128k',w[:-4]+'.mp3'],check=True)
    k=r['file'].split('/')[-1];fid=re.match(r'(\d+)_',k).group(1)
    t=r['title'];t=re.sub(r'\.(wav|mp3|aif|flac|ogg)$','',t,flags=re.I)
    out[m].append({'id':id,'t':('Your pick · ' if r['note'] else '')+t,'src':fid,'rev':r['rev'],'len':round(len(y)/SR,2),'key':(f"tuned {'+' if r['shift']>0 else ''}{r['shift']} st" if r['shift'] else ''),'a':'data:audio/mpeg;base64,'+base64.b64encode(open(w[:-4]+'.mp3','rb').read()).decode()})
old=json.load(open('/home/user/st/data.json'))
out['light'][1:1]=[x for x in old['light'] if x['id'] in('L1a','L1b','L1c')]
json.dump(out,open('/home/user/st/data4.json','w'))
print({m:len(v) for m,v in out.items()})
