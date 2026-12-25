"""BREAKS: the steel. Repeating storeys, floors in three states, the slab on the hook, the podium."""
from kit import *
import os,json
OUT='../out/breaks/';os.makedirs(OUT,exist_ok=True)
K,D,M,E='#05040f','#0d0a26','#1c1850','#4a50c8'       # steel in the dark
OX,OXL='#2a0a1c','#5e1a34'                             # primer red, kept low
def rivets(l,x0,x1,y,col,step=6):
    for x in range(x0,x1,step):l.px(x,y,col)
def ibeam(l,x,y,w,h,ox=True):
    a,b=(OX,OXL) if ox else (D,M)
    l.rect(x,y,w,h,a);l.rect(x,y,w,2,b);l.rect(x,y+h-2,w,2,b);l.rect(x,y+2,w,1,K);l.rect(x,y+h-1,w,1,'#6a3a8c' if ox else E)
    for k in range(x+10,x+w-6,20):l.rect(k,y+2,1,h-4,b);l.rect(k+1,y+2,1,h-4,K)
    rivets(l,x+2,x+w,y+1,'#8a3450' if ox else E,10)
def slab(w,main=False,seed=1):
    """concrete deck on red-oxide beams"""
    top=8;h=top+(42 if main else 19);l=L(w,h);rng=np.random.default_rng(seed)
    l.rect(0,top,w,5,'#191a42');l.rect(0,top,w,1,'#8f9aea');l.rect(0,top+1,w,1,'#3c449c');l.rect(0,top+4,w,1,K)
    for _ in range(w//3):l.px(int(rng.integers(w)),top+2+int(rng.integers(2)),'#2a2c66' if rng.random()<.6 else '#0f1030')
    ibeam(l,3,top+5,w-6,11 if main else 9)
    if main:
        y=top+16;l.rect(8,y,w-16,1,K)
        for x in range(10,w-20,22):l.line([(x,y),(x+11,y+15)],D,2);l.line([(x+11,y+15),(x+22,y)],D,2);l.line([(x+1,y),(x+12,y+15)],M)
        ibeam(l,8,y+15,w-16,8,False)
        for x in range(30,w-20,68):l.rect(x,y+3,2,4,'#ffd27a');l.rect(x-1,y+2,4,1,K)
    else:
        for x in range(14,w-14,33):l.rect(x,top+14,6,3,D);l.rect(x,top+16,6,1,M)
        rng2=np.random.default_rng(seed+9)      # cut rebar at both ends
    for sx,dr in((0,-1),(w-1,1)):
        for k in range(3):l.rect(sx if dr<0 else sx-3,top+1+k*2,4,1,'#8a90e8' if k==0 else '#3a3f98')
    return l,top
def hook(w=80,h=46):
    """a bundle of girders on the crane hook, hanging a little crooked. Dark and tilted, so it never reads as a floor"""
    l=L(w,h);c=w//2
    for a,y in((12,31),(w-13,26)):l.line([(c,12),(a,y)],'#3a3f98')
    for k,(dx,dy) in enumerate(((0,0),(3,4),(-2,8))):
        l.poly([(8+dx,30+dy),(w-10+dx,25+dy),(w-10+dx,28+dy),(8+dx,33+dy)],'#1c0818' if k!=1 else D);l.line([(8+dx,30+dy),(w-10+dx,25+dy)],'#42142a' if k!=1 else M)
        l.rect(w-11+dx,25+dy,2,3,'#6a3a8c')
    for x in(20,w-22):l.line([(x,28),(x,40)],E)
    l.rect(c-4,4,8,9,K);l.rect(c-4,4,8,1,E);l.rect(c-1,0,2,5,K);l.rect(c-2,8,4,2,'#ff3a4a');return l
def storey(v,h=50,w=316):
    """one storey of bare steel, seen behind the fighters. Kept dark and quiet in the middle."""
    l=L(w,h);rng=np.random.default_rng(40+v);cx=w//2
    def col(x,cw,near=True):
        l.rect(x,0,cw,h,D);l.rect(x,0,1,h,M if near else K);l.rect(x+cw-1,0,1,h,E if near else M);l.rect(x+cw//2,0,1,h,K)
        l.rect(x-2,h-6,cw+4,6,D);l.rect(x-2,h-6,cw+4,1,M);l.rect(x-1,0,cw+2,3,D);rivets(l,x,x+cw,h-3,E,3)
    # cross bracing in the outer bays
    def brace(a,b,full=True):
        l.line([(a,h),(b,0)],D,3);l.line([(a+1,h),(b+1,0)],M)
        if full:l.line([(a,0),(b,h)],D,3);l.line([(a+1,0),(b+1,h)],M);l.rect((a+b)//2-3,h//2-3,7,7,D);l.rect((a+b)//2-3,h//2-3,7,1,M)
    if v==0:brace(cx-128,cx-76);brace(cx+76,cx+128)
    if v==1:brace(cx+76,cx+128,False)
    if v==2:brace(cx-128,cx-76,False)
    for x in(cx-131,cx+124):col(x,7)
    for x in(cx-78,cx+73):col(x,5)
    col(cx-2,3,False)
    if v==3:return l                                 # a storey the floor has already left
    # safety mesh: thin cloth, one bay at a time, torn at the bottom
    if v!=2:
        x0=(cx-124) if v==1 else (cx+79);W=45;yy,xx=grid(h,w);hem=h-10+3*np.sin(xx*.6)+4*np.sin(xx*.23+v)
        m=(xx>=x0)&(xx<x0+W)&(yy>=2)&(yy<hem)&~l.a;l.fill(m,'#241c74');l.c[m&((xx.astype(int)%6)==0)]=hx('#352ca0');l.c[m&((yy.astype(int)%6)==0)]=hx('#352ca0');l.o[m]=.55
    # a caged work lamp under the beam
    lx=cx+(-40 if v!=1 else 38);l.rect(lx,0,1,8,K);l.rect(lx-2,8,5,2,K);l.rect(lx-1,10,3,3,'#ffd890');l.rect(lx-2,13,5,1,K)
    # what the crew left behind
    if v==0:
        for k in range(5):l.rect(cx-118+k%2,h-2-k*2,34,2,'#17143f' if k%2 else '#0f0c30')
        l.rect(cx+92,h-12,14,12,D);l.rect(cx+92,h-12,14,1,M);l.rect(cx+95,h-16,8,4,D)
    if v==1:
        for y in range(2,h,4):l.rect(cx+50,y,9,1,M)
        l.rect(cx+50,0,1,h,M);l.rect(cx+58,0,1,h,M)
    if v==2:
        for k,(x,q) in enumerate([(84,12),(97,9),(90,8)]):l.rect(cx+x,h-(q if k<2 else 18),12,q,D);l.rect(cx+x,h-(q if k<2 else 18),12,1,M)
        l.rect(cx-118,h-20,2,20,D);l.rect(cx-96,h-20,2,20,D);l.rect(cx-121,h-20,30,2,M)
    return l
def crownstorey(w=316,h=44):
    """above the newest floor there are only columns waiting"""
    l=L(w,h);cx=w//2
    for x,cw,t in((cx-131,7,8),(cx-78,5,20),(cx+73,5,14),(cx+124,7,2)):
        l.rect(x,t,cw,h-t,D);l.rect(x+cw-1,t,1,h-t,E);l.rect(x,t,1,h-t,M)
        for k in range(0,cw,2):l.rect(x+k,t-6-(k%4),1,8,M)
    return l
def under(w=420,h=260):
    """what holds the podium up: legs and braces running down into the light"""
    l=L(w,h);yy,xx=grid(h,w);cx=w//2
    for x in(cx-176,cx-92,cx+84,cx+168):
        l.rect(x,0,10,h,D);l.rect(x+9,0,1,h,E);l.rect(x,0,1,h,M);l.rect(x+4,0,1,h,K)
    for a,b in((cx-166,cx-92),(cx+94,cx+168)):
        for y in range(0,h,64):l.line([(a,y),(b,y+64)],D,3);l.line([(a,y+64),(b,y)],D,3);l.line([(a+1,y),(b+1,y+64)],M);l.rect(a,y+62,b-a,4,D);l.rect(a,y+62,b-a,1,M)
    l.rect(cx-82,30,166,4,D);l.rect(cx-82,34,166,1,M)
    l.tint(np.clip(yy/h,0,1)**1.3*.8,'#4a9cff',l.a,n=8,d=.6);return l
if __name__=='__main__':
    meta={}
    for nm,w,mn,n in(('main',400,True,8),('floor',260,False,6),('floorb',260,False,5)):
        s,top=slab(w,mn);im,mt=states(s,top,np.random.default_rng({'main':3,'floor':8,'floorb':29}[nm]),n);meta[nm]=mt
        for k,i in im.items():i.save(f'{OUT}{nm}_{k}.png')
    b,t=slab(65,seed=6);b.img().save(OUT+'beam.png');hook().img().save(OUT+'hook.png');crownstorey().img().save(OUT+'crown.png');under().img().save(OUT+'under.png')
    for v in range(4):storey(v).img().save(f'{OUT}storey{v}.png')
    json.dump(meta,open(OUT+'meta.json','w'))
    # contact sheet
    v=Image.new('RGB',(420,330),(60,60,140));y=2
    for n in('main_whole','main_cracked','main_broken'):i=Image.open(OUT+n+'.png');v.paste(i,(5,y),i);y+=52
    for n in('floor_whole','floor_cracked','floor_broken'):i=Image.open(OUT+n+'.png');v.paste(i,(5,y),i);y+=28
    for k in range(3):i=Image.open(f'{OUT}storey{k}.png');v.paste(i,(5,y),i);y+=1 if 0 else 50 if y+50<280 else 0
    v.resize((1260,990),Image.NEAREST).save('/tmp/f.png')
