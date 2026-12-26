from PIL import Image
import numpy as np,hashlib,re,base64,io
L=lambda n:np.array(Image.open(n).convert('RGBA'))
st=['day','gold','dusk','night','in']
for f in('hero','heroPunch','heroMoves'):print(f,{s:hashlib.md5(L(f'img/{f}-{s}.png').tobytes()).hexdigest()[:6] for s in st})
for n in('dngSrc','heaSrc','smlSrc'):
    t=open(f'src/{n}.html','rb').read()
    for k in(b'hero',b'punch',b'moves'):
        m=re.search(rb'"'+k+rb'": "data:image/png;base64,([^"]+)"',t)
        if m:print(n,k,hashlib.md5(np.array(Image.open(io.BytesIO(base64.b64decode(m[1]+b'==='))).convert('RGBA')).tobytes()).hexdigest()[:6])
r=L('img/hero-day.png');
for s in st[1:]:
    a=L(f'img/hero-{s}.png');m=r[...,3]>0
    X=np.c_[r[m][:,:3],np.ones(m.sum())].astype(float);Y=a[m][:,:3].astype(float);w=np.ones(len(X),bool)
    for _ in range(8):
        A=np.linalg.lstsq(X[w],Y[w],rcond=None)[0];e=np.abs(X@A-Y).max(1);w=e<max(8,np.percentile(e,80))
    print(s,A.round(3).tolist(),'inl',w.mean().round(2),'err',np.percentile(e,[50,90,99]))
    b=np.argwhere(m)[~w]; print('  outlier px',len(b), sorted({tuple(r[y,x,:3]) for y,x in b})[:8], [tuple(a[y,x,:3]) for y,x in b[:4]])
