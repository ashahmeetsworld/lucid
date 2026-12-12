import numpy as np
from PIL import Image
base=np.asarray(Image.open('/tmp/w/out/one6-native.png').convert('RGB'),float)
H,W,_=base.shape
yy,xx=np.mgrid[0:H,0:W]
lum=base@np.array([0.3,0.59,0.11])
sat=base.max(-1)-base.min(-1)
w=np.clip((lum-55)/110,0,1)*np.clip(sat/80,0,1)*(yy>H*0.40)
tints=[np.array([255,70,190.]),np.array([255,225,80.]),np.array([90,255,150.])]
PAL="06041a 0e0b36 1a1660 2b2a9e 3a3fd0 3d6ee8 4f9cff 5fd8ff 9ff4ff e8ffff ffffff 0a0a14 14142a 22224a 2e2e66 6a3cff b04cff ff3cbe ff7ad8 ffe75a ffb347 7dff9a 3fd67a ff3040 07070d 101020 1c1c3a 2a2a52 c84aa0 d8c050 4ac880 a03c90 a09040 3c9060"
pal=np.array([[int(h[i:i+2],16) for i in (0,2,4)] for h in PAL.split()],float)
N=60
frames=[]
for f in range(N):
    t=f/N*2*np.pi
    out=base.copy()
    for k,(tc,fx,fy,ph) in enumerate(zip(tints,[0.020,0.014,0.025],[0.03,0.05,0.02],[0,2.1,4.2])):
        wave=np.sin(xx*fx+yy*fy-t+ph)*0.5+np.sin(xx*fx*0.6-yy*fy*1.3+t*1+ph*1.7)*0.5
        a=np.clip(wave-0.35,0,1)**1.5*1.4  # only peaks tint: mostly blue stays
        a=np.clip(a,0,0.75)*w
        tl=tc@np.array([0.3,0.59,0.11])
        target=tc[None,None,:]*(lum/tl)[:,:,None]*1.05
        out=out*(1-a[:,:,None])+np.clip(target,0,255)*a[:,:,None]
    d=((out[:,:,None,:]-pal[None,None])**2).sum(-1)
    q=pal[d.argmin(-1)]
    q=np.where((w>0)[:,:,None],q,base)   # untouched pixels keep the original exactly
    frames.append(Image.fromarray(q.astype(np.uint8)).resize((W*4,H*4),Image.NEAREST))
frames[0].save('/tmp/w/out/abyss-v0.6-anim.gif',save_all=True,append_images=frames[1:],duration=100,loop=0,optimize=True)
for i,fr in enumerate(frames): fr.save(f'/tmp/w/out/fr_{i:03d}.png')
frames[0].save('/tmp/w/out/anim-f0.png'); frames[N//3].save('/tmp/w/out/anim-f20.png'); frames[2*N//3].save('/tmp/w/out/anim-f40.png')
