from PIL import Image
import numpy as np
from collections import Counter
L=lambda n:np.array(Image.open(n).convert('RGBA'))
raw=L('/home/user/lucid/forge/games/scape/devlog/dev-log-3.0/source/sheets/hero8-v0.1.png');print('raw',raw.shape)
for n in['dngSrc','city','hero-day','hero-gold','hero-dusk','hero-night','hero-in']:
    a=L(f'img/{n}.png')
    if raw.shape==a.shape:
        m=(raw[...,3]>0)&(a[...,3]>0);print(n,'same alpha',(raw[...,3]==a[...,3]).all(),'maxdiff',np.abs(raw[m][:,:3].astype(int)-a[m][:,:3]).max())
        M={}
        for p,q in zip(map(tuple,raw[m][:,:3].tolist()),map(tuple,a[m][:,:3].tolist())):M.setdefault(p,Counter())[q]+=1
        X=np.array([list(k)+[1] for k in M],float);Y=np.array([list(v.most_common(1)[0][0]) for v in M.values()],float)
        A,_,_,_=np.linalg.lstsq(X,Y,rcond=None);print('  n',len(M),'multi',sum(len(v)>1 for v in M.values()),'fit err',np.abs(X@A-Y).max().round(1),np.abs(X@A-Y).mean().round(2))
for n in['heroPunch-day','heroMoves-day','hero-day','kneelboy']:
    a=L(f'img/{n}.png');c=Counter(map(tuple,a[a[...,3]>0][:,:3].tolist()));print(n,len(c))
hd=set(map(tuple,L('img/hero-day.png').reshape(-1,4).tolist()))
for n in['heroPunch-day','heroMoves-day']:
    a=L(f'img/{n}.png').reshape(-1,4);ex=Counter(t for t in map(tuple,a.tolist()) if t[3] and t not in hd);print(n,[('%02x%02x%02x'%k[:3],v) for k,v in ex.most_common(30)])
