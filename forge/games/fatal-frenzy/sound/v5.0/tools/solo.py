import re
src=open('/root/v5/build.py').read().split("exec(open('/root/v5/score.py')")[0]
exec(src)
import os,csv,librosa
E=os.path.expanduser('~/ear');sys.path.insert(0,E);import params as yp,yamnet as ym
M=ym.yamnet_frames_model(yp.Params());M.load_weights(E+'/yamnet.h5');C=[r["display_name"] for r in csv.DictReader(open(E+'/yamnet_class_map.csv'))]
good=[i for i,c in enumerate(C) if any(w in c for w in('Slap','Whack','Thump','Smash'))];bad=[i for i,c in enumerate(C) if any(w in c for w in('Door','Knock','Tap','Drum','drum','Wood','Gunshot','Explosion','Glass','Speech','Chink','Cupboard'))]
rows=[]
for i,x in LIB.items():
  if x['role'] not in('punch','slap','meat','thud','crunch'):continue
  for k,e in enumerate(x['ev'][:10]):
    if e['lv']<-9 or e['rise']>90 or e['dur']>260:continue
    try:g,a=grain(i,k,lp=8000)
    except Exception:continue
    y=librosa.resample(g,orig_sr=SR,target_sr=16000)[:12000];s=np.zeros(15600,'f4');s[1600:1600+len(y)]=y/np.abs(y).max()*.6
    p=np.array(M(s)[0]).mean(0);rows.append((max(p[good])-max(p[bad]),max(p[good]),max(p[bad]),i,k,x['role'],x['title'][:34],[f'{100*e[q]:.0f}' for q in('sub','low','mid','harsh')],C[p.argmax()]))
rows.sort(key=lambda r:-r[0]);json.dump([[float(v) if isinstance(v,(float,np.floating)) else v for v in r] for r in rows],open('/tmp/v5/solo.json','w'))
for r in rows[:75]:print('%.2f g%.2f b%.2f'%r[:3],*r[3:])
print('--- now used')
for r in rows:
  if r[3] in('545179','853588','545523','577971','540077','646778'):print('%.2f g%.2f b%.2f'%r[:3],*r[3:6],r[-1])
