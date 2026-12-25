import sys,os,csv,json,numpy as np
from look import dec
E=os.path.expanduser('~/ear');sys.path.insert(0,E);import librosa,params as yp,yamnet as ym
M=ym.yamnet_frames_model(yp.Params());M.load_weights(E+'/yamnet.h5');C=[r["display_name"] for r in csv.DictReader(open(E+'/yamnet_class_map.csv'))]
ix=lambda W:[i for i,c in enumerate(C) if any(w==c.split(',')[0] for w in W)]
A=ix(['Crack','Crunch','Crushing','Crackle','Breaking','Splinter','Crumpling','Crumpling, crinkling']);B=ix(['Whack','Slap','Knock','Door','Thump','Slam','Tap','Smash','Thunk'])
for f in sys.argv[2:]:
  x=librosa.resample(dec(f),orig_sr=48000,target_sr=16000);print(f.split('/')[-1])
  for t,w in json.load(open(sys.argv[1])):
    a=max(0,int((t-.05)*16000));s=np.zeros(15600,'f4');y=x[a:a+7200];s[:len(y)]=y/np.abs(y).max()*.6
    p=np.array(M(s)[0]).mean(0);o=p.argsort()[::-1][:5];print(f'  {t*60:5.0f} {w:9s} crunch {p[A].max():.2f} thwack {p[B].max():.2f} |',', '.join(f'{C[i][:14]} {p[i]:.2f}' for i in o))
