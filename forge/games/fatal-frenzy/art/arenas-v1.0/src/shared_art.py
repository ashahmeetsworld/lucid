"""Art every arena uses: the mist the light is made of, and the cracks that climb."""
from kit import *
import os
O='../out/shared/';os.makedirs(O,exist_ok=True)
def mist():
    rng=np.random.default_rng(9);W,H=160,64;n=noise(H,W*2,20,34,rng,3);k=np.linspace(0,1,W)[None];n=n[:,:W]*k+n[:,W:]*(1-k)
    n=np.clip((n-n.min())/(n.max()-n.min()),0,1);light(np.clip((n-.42)*2.3,0,1)*.9,'#ffffff').save(O+'mist.png')
def vein():
    rng=np.random.default_rng(31);W,H=72,50;im=Image.new('1',(W,H));im2=Image.new('1',(W,H));d,d2=ImageDraw.Draw(im),ImageDraw.Draw(im2)
    for j in range(3):
        x=12;p=[(j*24+12,0)];y=0;s=1
        while y<H:
            y=min(H,y+rng.uniform(3,6));s=-s;x=12+s*rng.uniform(.5,3.5) if y<H else 12;p.append((j*24+x,y))
            if rng.random()<.4 and y<H-6:
                q=[p[-1]];a,b=p[-1];
                for _ in range(2):a+=s*rng.uniform(2,3.5);b+=rng.uniform(0,3);q.append((a,b))
                d2.line(q,fill=1)
        d.line(p,fill=1)
    a=np.asarray(im);b=np.asarray(im2);l=L(W,H);ar=(np.roll(a,1,1)|np.roll(a,-1,1));l.fill(ar,'#4aa8ff');l.fill(b,'#5fd8ff');l.fill(a,'#eaffff');l.img().save(O+'vein.png')
    g=np.zeros((H,W),np.float32)
    for j in range(3):s=np.zeros((H*3,24),np.float32);s[:]=np.tile((a*1.+b*.5)[:,j*24:j*24+24],(3,1));g[:,j*24:j*24+24]=blur(s,4)[H:2*H]
    light(g*2.6,'#5fc8ff').save(O+'vein_g.png')
mist();vein()
