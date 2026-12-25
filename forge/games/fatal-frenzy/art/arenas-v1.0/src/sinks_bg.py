"""SINKS: halfway down the city. A canyon between towers, bridge streets stacked up the gap, light far below."""
from kit import *
import os
OUT='../out/sinks/';os.makedirs(OUT,exist_ok=True)
def far():
    W,H=640,620;l=L(W,H);rng=np.random.default_rng(3);yy,xx=grid(H,W);t=yy/H
    gap=np.exp(-((xx-W/2)/(70+70*t))**2)
    l.ramp(.06+.55*t**1.4+gap*(.12+.4*t)+.10*(noise(H,W,60,110,rng,4)-.5),['#030209','#050414','#090722','#0e0b36','#15124e','#1f2278','#2f48bd','#3f74e0','#58aef6','#8fe2ff'],d=.55)
    pal=('#060419','#0b0830','#1d2070')
    # giants whose tops are out of sight, narrowing toward the gap in the middle
    for x,hw,f in((250,20,.9),(396,22,.9),(212,26,.7),(430,28,.7),(160,34,.5),(486,34,.5),(84,46,.35),(560,48,.35),(10,40,.3),(632,40,.3)):
        p=tuple('#%02x%02x%02x'%tuple(int(v) for v in hx(c)*(1-f*.0)+hx('#161f70')*f*.35) for c in pal)
        tower(l,x,H,[(hw,-40)],rng,p,fog=f,lit=.085,up='#58aef6',crown='none',bay_w=4,rim=.45,glow_to=.5,fins=False,dim=H*.72)
    l.tint(np.clip((t-.45)/.55,0,1)**1.6*.75,'#4f9dff',n=9,d=.6);l.tint(np.clip((t-.72)/.28,0,1)**1.3*.8,'#9beaff',n=9,d=.6);return l
def bridge(l,a,b,y,rng,shops=True,d='#060418',e='#3a40b4'):
    """a street in the air: thick deck, arches under it, lit shopfronts on top"""
    l.rect(a,y,b-a,8,d);l.rect(a,y,b-a,1,e);l.rect(a,y+7,b-a,1,'#5a9cf0')
    for k in range(a+3,b-4,6):l.rect(k,y+3,3,2,'#ffb860' if rng.random()<.7 else '#7a4a3a')
    for k in range(a,b-10,22):
        for j in range(22):
            h=int(9*(1-np.sin(np.pi*(j+.5)/22))+1);l.rect(k+j,y+8,1,h,d)
    if shops:
        k=a+4
        while k<b-16:
            w=int(rng.integers(8,15));h=int(rng.integers(6,11));l.rect(k,y-h,w,h,d);l.rect(k,y-h,w,1,e);l.rect(k+2,y-h+3,w-4,h-5,['#c9803a','#ff6bb0','#3f9ae0','#ffb860'][int(rng.integers(4))]);k+=w+int(rng.integers(1,9))
def mid():
    """the neighbours: crowned towers standing in the canyon, streets strung between them"""
    W,H=560,640;l=L(W,H);rng=np.random.default_rng(17);yy,xx=grid(H,W);p=('#060418','#100c38','#343ab0')
    for x,tr,c in((92,[(20,300),(15,262),(9,236)],'spire'),(468,[(21,210),(15,176),(9,150)],'fan'),(118,[(17,430),(12,404)],'step'),(440,[(17,392),(11,368)],'mast'),(66,[(24,150),(17,112),(10,84)],'fan'),(496,[(24,90),(17,50),(10,22)],'spire'),(100,[(16,520),(10,500)],'mast'),(462,[(18,516),(12,492)],'step')):
        tower(l,x,H,tr,rng,p,fog=.1,lit=.2,up='#58c0ff',crown=c,rim=.75,glow_to=.45,dim=H*.8)
    for a,b,y,s in((0,150,196,1),(410,560,268,1),(0,150,362,0),(410,560,452,1),(0,150,486,1),(410,560,64,0)):bridge(l,a,b,y,rng,s)
    t=yy/H;l.tint(np.clip((t-.55)/.45,0,1)**1.4*.8,'#3f8dff',l.a,n=9,d=.6);l.tint(np.clip((t-.78)/.22,0,1)**1.2*.8,'#9beaff',l.a,n=9,d=.6);return l
def wall(flip,W=270,H=150):
    """the tower next door, close: ribs, ledges, lit windows, pipes. Repeats up and down for ever"""
    l=L(W,H);rng=np.random.default_rng(6+flip);D0,D1,M,E='#07051a','#0b0828','#16124a','#2f35a0'
    l.rect(0,0,W,H,D1)
    for x in range(0,W,18):l.rect(x,0,5,H,D0);l.rect(x+5,0,1,H,M)
    for y in range(0,H,25):l.rect(0,y,W,2,D0);l.rect(0,y+2,W,1,M)
    for x in range(8,W-14,18):
        for y in range(6,H,25):
            r=rng.random()
            if r<.16:l.rect(x,y,8,13,'#c9803a');l.rect(x,y,8,4,'#ffc266');l.rect(x+4,y,1,13,'#4a2430');l.rect(x,y+7,8,1,'#4a2430')
            elif r<.22:l.rect(x,y,8,13,'#2a5fa8');l.rect(x+4,y,1,13,D0);l.rect(x,y+7,8,1,D0)
            else:l.rect(x,y,8,13,D0);l.rect(x+1,y+1,3,5,'#0f0c38');l.rect(x+5,y+8,3,5,'#0f0c38')
            l.rect(x-1,y+13,10,1,M)
    e=W-1                                             # the inner edge catches the light
    l.rect(e-16,0,17,H,D0);l.rect(e-17,0,1,H,M);l.rect(e,0,1,H,'#4a7de0');l.rect(e-1,0,1,H,E)
    for y in range(0,H,50):l.rect(e-19,y+20,20,7,D0);l.rect(e-19,y+20,20,1,E)
    for x in(60,64):l.rect(x,0,2,H,'#04030f');l.rect(x,0,1,H,M)
    for y in range(10,H,50):l.rect(58,y,10,3,M)
    if flip:l.c=l.c[:,::-1].copy();l.a=l.a[:,::-1].copy()
    return l
if __name__=='__main__':
    mid().img().save(OUT+'mid.png')
    far().img().save(OUT+'far.png');wall(0).img().save(OUT+'wallL.png');wall(1).img().save(OUT+'wallR.png')
