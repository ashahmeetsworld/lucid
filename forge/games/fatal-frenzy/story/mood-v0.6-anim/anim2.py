import numpy as np
from PIL import Image, ImageFilter
base=np.asarray(Image.open('/tmp/w/out/one6-native.png').convert('RGB'),float)
H,W,_=base.shape
yy,xx=np.mgrid[0:H,0:W]
lum=base@np.array([0.3,0.59,0.11])
sat=base.max(-1)-base.min(-1)
w=np.clip((lum-50)/120,0,1)*np.clip(sat/90,0,1)*np.clip((yy-H*0.38)/12,0,1)
w=np.asarray(Image.fromarray((w*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2)),float)/255
tints=[np.array([255,80,200.]),np.array([255,220,90.]),np.array([100,255,160.])]
def ss(e0,e1,v): t=np.clip((v-e0)/(e1-e0),0,1); return t*t*(3-2*t)
N=90; frames=[]
for f in range(N):
    t=f/N*2*np.pi
    out=base.copy()
    for tc,fx,fy,ph,sp in zip(tints,[0.011,0.008,0.014],[0.018,0.026,0.012],[0,2.1,4.2],[1,1,1]):
        wave=0.6*np.sin(xx*fx+yy*fy-t*sp+ph)+0.4*np.sin(xx*fx*0.5-yy*fy*0.8+t+ph*1.7)
        a=ss(0.15,0.9,wave)*0.55*w
        tl=tc@np.array([0.3,0.59,0.11])
        target=np.clip(tc[None,None,:]*(lum/tl)[:,:,None]*1.1,0,255)
        out=out*(1-a[:,:,None])+target*a[:,:,None]
    frames.append(Image.fromarray(np.clip(out,0,255).astype(np.uint8)).resize((W*4,H*4),Image.NEAREST))
for i,fr in enumerate(frames): fr.save(f'/tmp/w/out/f2_{i:03d}.png')
small=[fr.resize((W*2,H*2),Image.NEAREST).convert('P',palette=Image.ADAPTIVE,colors=255) for fr in frames]
small[0].save('/tmp/w/out/abyss-v0.6-anim-soft.gif',save_all=True,append_images=small[1:],duration=83,loop=0)
