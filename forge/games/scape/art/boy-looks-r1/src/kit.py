# Scape · boy looks r1 · tiny painter: ramps are tone lists dark>light; every shape is lit from top left, outlined in its own darkest tone.
from PIL import Image
W,H,BOT=48,50,47
def hx(s):return tuple(int(s[i:i+2],16) for i in(0,2,4))
R=dict(
 skin='784a37 b57f63 c89274 dba981 f0cba6 f0cba6',tan='5e3426 965c42 ad7050 c68a63 dca57a dca57a',
 hair='2d1c15 41291e 5b3d2c 7d583a 906a48',cop='5a2013 8a3517 b54e1c d9702a f29a4a',ink='1f1721 2e2230 43323f 5d4752 7a6068',
 gold='6a3a14 a5631b cf8a26 eaae3c f8d06a',teal='12404a 1c6470 2b8a90 4fb3ac 8ad6c4',cream='6d5540 b59c78 d9c49a f0e3c8 fdf3da',
 plum='3a1a34 5b2949 7d3d5e a05a74 c47f8e',brick='4e1a18 7c2a22 a63f2c c95d3c e2865a',
 blue='232842 36406a 4a5a90 6a7cb4 93a5d4',denim='242830 2b333e 36424f 4a5c6e 62788f',moss='2a2e1c 41482a 5b6638 7c874a a3ab66',
 boot='2d1a11 3f271b 53362a 6a4735 805a42',wick='4a3010 8f682c bb9042 dcb85f f4de98',yel='6b4310 b0791a dda42a f4c843 fce387',
 stone='2c2c3a 474a5c 666b7e 8d93a3 b7bcc6',mint='1d4a42 2f7363 4c9c82 7cc4a0 b4e3c0',lil='2f2648 4a3d70 6b5b99 8f80bd b7abd9')
R={k:v.split() for k,v in R.items()}
class S:
    def __init__(s):s.g={}
    def p(s,x,y,r,t=2):
        if 0<=x<W and 0<=y<H:s.g[x,y]=(r,t)
    def d(s,x,y):s.g.pop((x,y),None)
    def at(s,x,y):return s.g.get((x,y))
    def shape(s,sp,r,under=False,flat=False,only=None):
        """sp {y:(a,b)}: outline t0, light on the left/top, shade right/bottom."""
        ys=sorted(sp);inside=lambda x,y:y in sp and sp[y][0]<=x<=sp[y][1]
        for y in ys:
            a,b=sp[y];w=b-a
            for x in range(a,b+1):
                if under and (x,y) in s.g:continue
                edge=not all(inside(x+i,y+j) for i,j in((1,0),(-1,0),(0,1),(0,-1)))
                if edge:t=0
                else:
                    f=(x-a)/max(1,w);v=(y-ys[0])/max(1,len(ys)-1)
                    t=3 if f<.55 else 2
                    if x==a+1 or (not inside(x,y-2) and f<.6):t=4
                    if x==b-1 or (not inside(x,y+2) and v>.5):t=1 if x==b-1 else min(t,2)
                    if flat:t=2 if f<.7 else 1
                s.p(x,y,r,t)
    def rows(s,x0,y0,txt,key,under=False):
        for j,l in enumerate(txt.strip('\n').split('\n')):
            for i,c in enumerate(l):
                if c in key:
                    if under and (x0+i,y0+j) in s.g:continue
                    s.p(x0+i,y0+j,*key[c])
                elif c=='x':s.d(x0+i,y0+j)
    def outline(s,pts,r):
        pts=set(pts)
        for x,y in pts:
            for i,j in((1,0),(-1,0),(0,1),(0,-1)):
                if (x+i,y+j) not in s.g:s.p(x+i,y+j,r,0)
    def img(s,sil=None):
        im=Image.new('RGBA',(W,H));px=im.load()
        for(x,y),(r,t) in s.g.items():px[x,y]=(sil or hx(R[r][min(t,len(R[r])-1)]))+(255,)
        return im
AG={10:dict(hw=16,leg=3,tor=7,bw=8,arm=2),15:dict(hw=14,leg=5,tor=9,bw=8,arm=2),20:dict(hw=14,leg=6,tor=10,bw=10,arm=2)}
C=24 # axis lies between 23 and 24
def geo(a):
    g=dict(AG[a]);g['a']=a;g['shoe']=BOT-1;g['hip']=g['shoe']-g['leg'];g['hb']=g['hip']-g['tor'];return g
def legs(s,g,v,pants,shoe,bare=0,skin='skin',tall=0):
    """bare = leg rows of skin above the shoe; tall = boot rows up the shin"""
    y0,ys=g['hip'],g['shoe'];h=g['bw']//2+1
    L=[(C-h,C-1),(C,C+h-1)] if v!='side' else [(C-4,C+3)]
    for k,(a,b) in enumerate(L):
        for y in range(y0,ys):
            r=pants
            if y>=ys-bare:r=skin
            if y>=ys-tall:r=shoe
            for x in range(a,b+1):
                t=0 if x in(a,b) else (3 if x==a+1 else 2 if x<b-1 else 1)
                if r==skin and t==2:t=4
                if v!='side' and r!=skin and x in(C-1,C):t=0
                s.p(x,y,r,t)
            if bare and y==ys-bare-1:
                for x in range(a+1,b):s.p(x,y,pants,1)
        if v!='side':
            o=0 if k else 1;e=1 if k else 0
            for x in range(a-o,b+e+1):s.p(x,ys,shoe,0 if x in(a-o,b+e) else 3 if x<=a+1 else 2);s.p(x,ys+1,shoe,0 if x in(C-1,C) else (0 if x in(a-o,b+e) else 1))
    if v=='side':
        a,b=C-4,C+3
        for y in range(y0+g['leg']//2,ys):s.p(C,y,s.at(C,y)[0],0)
        for x in range(a-1,b+1):
            s.p(x,ys,shoe,0 if x in(a-1,C,b) else 2 if x>a+1 else 3);s.p(x,ys+1,shoe,0 if x in(a-1,C,b) else 1)
def torso(s,g,v,r,skin='skin',arm=None,bare=0,wide=0):
    """arm ramp, bare = arm rows of skin showing above the hand"""
    hb,hip=g['hb'],g['hip'];arm=arm or r
    if v!='side':
        h=g['bw']//2+1
        s.shape({y:(C-h+(y==hb),C+h-1-(y==hb)) for y in range(hb,hip+1)},r)
        for sd in(-1,1):
            for y in range(hb+1,hip+1):
                o=1 if y==hb+1 else 2+(g['a']==20 and y>hb+2 and 0)
                xs=[(C-h-i if sd<0 else C+h-1+i) for i in range(0,3)]
                rr=skin if y>=hip-bare else arm
                s.p(xs[0],y,arm if rr==arm else skin,0)
                if o>=2:s.p(xs[1],y,rr,(4 if rr==skin else 3) if sd<0 else (3 if rr==skin else 2));s.p(xs[2],y,rr,0)
                else:s.p(xs[1],y,rr,0)
            for i in(1,2):s.p(xs[i],hip,skin,3 if i==1 else 0)
            s.p(xs[1],hip+1,skin,0)
    else:
        s.shape({y:(C-4+(y==hb),C+4-(y==hb)) for y in range(hb,hip+1)},r)
        for y in range(hb+2,hip+1):
            rr=skin if y>=hip-bare else arm
            for i,t in((-1,0),(0,3),(1,2),(2,0)):s.p(C+i,y,rr,t+(rr==skin and t>0))
        s.p(C,hip,skin,4);s.p(C+1,hip,skin,3);s.p(C,hip+1,skin,0);s.p(C+1,hip+1,skin,0)
def head(s,g,v,skin='skin',ears=0,face='grin'):
    hb,h=g['hb'],g['hw']//2
    if v=='back':
        for y in range(hb-9,hb):
            q=h if y<hb-3 else h-1 if y<hb-1 else h-2
            for x in range(C-q,C+q):s.p(x,y,skin,0 if x in(C-q,C+q-1) else 3)
    elif v=='front':
        for y in range(hb-7,hb):
            q=h if y<hb-3 else h-1 if y<hb-1 else h-2
            for x in range(C-q,C+q):s.p(x,y,skin,0 if x in(C-q,C+q-1) else 4 if x<C+q-3 else 3 if x<C+q-2 else 2)
        for x in range(C-h+2,C+h-2):
            if x in(C-h+2,C+h-3):s.p(x,hb-1,skin,0)
        e=3
        for x in(C-e,C+e-1):s.p(x,hb-5,'ink',0);s.p(x,hb-4,'ink',0)
        FACE(s,C,hb,face,skin)
    else:
        f=C-h+1
        sp={-9:0,-8:0,-7:0,-6:0,-5:0,-4:-1,-3:0,-2:1,-1:2}
        for k,o in sp.items():
            for x in range(f+o,C+h-1):s.p(x,hb+k,skin,0 if x==f+o else 3 if x==f+o+1 else 4)
        for x in range(f+2,f+4):s.p(x,hb-1,skin,0)
        s.p(f+2,hb-5,'ink',0);s.p(f+2,hb-4,'ink',0)
        m={'grin':[(1,-3,0),(2,-2,0),(3,-2,0),(4,-3,0)],'smirk':[(2,-2,0),(3,-2,0),(4,-3,0)],'soft':[(2,-2,0),(3,-2,0)]}[face]
        for x,y,t in m:s.p(f+x,hb+y,skin,t)
    if ears:
        if v!='side':
            for sd in(-1,1):
                x=C-h if sd<0 else C+h-1
                for y in range(hb-6,hb-3):s.p(x,y,skin,0 if v=='front' and y<hb-4 else 1);s.p(x+sd,y,skin,4 if v=='front' and sd<0 else 3);s.p(x+2*sd,y,skin,0)
                s.p(x+sd,hb-7,skin,0);s.p(x+2*sd,hb-7,skin,0) if ears>1 else 0;s.p(x+sd,hb-3,skin,0)
                if ears>1:s.p(x+sd,hb-7,skin,3);s.p(x+sd,hb-8,skin,0)
        else:EAR.append((s,g,skin))
EAR=[]
def ear_side(s,g,skin):
    hb=g['hb'];s.rows(C+0,hb-7,'''
.00.
0430
0410
0430
.00.''',{'0':(skin,0),'1':(skin,1),'3':(skin,3),'4':(skin,4)})
def FACE(s,c,hb,face,skin):
    if face=='grin': # wide, gap in the teeth, one brow up
        s.rows(c-3,hb-3,'0wwmw0\n.0000.',{'0':(skin,0),'w':('cream',4),'m':('brick',1)})
    if face=='smirk':
        for x,y in((-1,-2),(0,-2),(1,-2),(2,-3)):s.p(c+x,hb+y,skin,0)
        s.p(c+1,hb-2,'cream',4)
    if face=='soft':
        for x,y in((-2,-3),(-1,-2),(0,-2),(1,-3)):s.p(c+x,hb+y,skin,0)
