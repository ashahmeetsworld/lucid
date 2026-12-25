# Scape · boy looks r2 · painter: freehand shapes, auto light from top left, each shape outlined in its own darkest tone. Poses are free (no symmetry).
from PIL import Image,ImageDraw
import math
W,H,F=72,60,56            # F = ground row (soles); C = axis
C=36
hx=lambda s:tuple(int(s[i:i+2],16) for i in(0,2,4))
R={k:v.split() for k,v in dict(
 skin='784a37 b57f63 c89274 dba981 f0cba6 f7dcbd',hair='2d1c15 41291e 5b3d2c 7d583a 9c754c',cop='5a2013 8a3517 b54e1c d9702a f29a4a',ink='1f1721 2e2230 43323f 5d4752 7a6068',
 gold='6a3a14 a5631b cf8a26 eaae3c f8d06a',teal='12404a 1c6470 2b8a90 4fb3ac 8ad6c4',cream='6d5540 b59c78 d9c49a f0e3c8 fdf3da',
 plum='3a1a34 5b2949 7d3d5e a05a74 c47f8e',brick='4e1a18 7c2a22 a63f2c c95d3c e2865a',rose='5e2a3c 95475a c46a78 e2929a f4bcb8',
 blue='232842 36406a 4a5a90 6a7cb4 93a5d4',denim='242830 2b333e 36424f 4a5c6e 62788f',moss='2a2e1c 41482a 5b6638 7c874a a3ab66',
 boot='2d1a11 3f271b 53362a 6a4735 805a42',wood='2d1a11 6a4735 8f682c bb9042 dcb85f',lil='2f2648 4a3d70 6b5b99 8f80bd b7abd9',sea='0f3b45 17606a 23898c 45b3a8 8adcc6',yel='6b4310 b0791a dda42a f4c843 fce387').items()}
class S:
    def __init__(s):s.g={}
    def p(s,x,y,r,t=2):
        if 0<=x<W and 0<=y<H:s.g[x,y]=(r,t)
    def at(s,x,y):return s.g.get((x,y))
    def dots(s,l,r,t):
        for x,y in l:s.p(x,y,r,t)
    def blob(s,pts,r,under=False,lo=1,hi=4,flat=0):
        pts=set(pts)
        if not pts:return pts
        ys=[y for _,y in pts];y0,y1=min(ys),max(ys);xs=[x for x,_ in pts];x0,x1=min(xs),max(xs)
        for x,y in pts:
            if under and (x,y) in s.g:continue
            if any((x+i,y+j) not in pts for i,j in((1,0),(-1,0),(0,1),(0,-1))):s.p(x,y,r,0);continue
            u=(x-x0)/max(1,x1-x0);v=(y-y0)/max(1,y1-y0);l=1-(u*.6+v*.55)
            up=(x,y-2) not in pts;lf=(x-2,y) not in pts;rt=(x+2,y) not in pts;dn=(x,y+2) not in pts
            t=3 if l>.45 else 2
            if (up or lf) and l>.4 and not rt:t=4
            if rt or (dn and l<.6):t=2 if t>2 else 1
            s.p(x,y,r,max(lo,min(hi,t)))
        return pts
    def poly(s,P,r,**k):
        m=Image.new('1',(W,H));ImageDraw.Draw(m).polygon([tuple(p) for p in P],fill=1,outline=1);d=m.load()
        q={(x,y) for x in range(W) for y in range(H) if d[x,y]}
        for _ in range(2):q={(x,y) for x,y in q if sum((x+i,y+j) in q for i,j in((1,0),(-1,0),(0,1),(0,-1)))>1}
        return s.blob(q,r,**k)
    def limb(s,P,r,w=2,**k):
        """a thick bent line: w px of colour inside a 1 px outline"""
        core=set()
        for (a,b),(c,d) in zip(P,P[1:]):
            n=max(abs(c-a),abs(d-b),1)
            for i in range(n+1):
                x,y=round(a+(c-a)*i/n),round(b+(d-b)*i/n)
                core|={(x+q,y+z) for q in range(w) for z in range(w)}
        return s.blob(core|{(x+i,y+j) for x,y in core for i,j in((1,0),(-1,0),(0,1),(0,-1))},r,**k)
    def hand(s,x,y,sk='skin'):
        s.dots([(x+i,y+j) for i,j in((-1,0),(-1,1),(2,0),(2,1),(0,2),(1,2))],sk,0);s.p(x,y,sk,5);s.p(x+1,y,sk,4);s.p(x,y+1,sk,4);s.p(x+1,y+1,sk,3)
    def leg(s,x,y0,y1,r,shoe,toe=0,bare=0,tall=0,w=4,sk='skin'):
        """one leg, left px x, soles at y1; toe -1/0/1 = which way the foot points; None shoe = barefoot"""
        for y in range(y0,y1-1):
            rr=shoe if (shoe and y>=y1-1-tall) else sk if y>=y1-1-bare else r
            for i in range(w):s.p(x+i,y,rr,0 if i in(0,w-1) else (3 if i==1 else 2)+(rr==sk)*1)
        if bare and y1-2-bare>=y0:s.dots([(x+i,y1-2-bare) for i in range(1,w-1)],r,0)
        a=x-(toe<0);b=x+w-1+(toe>0);rr=shoe or sk;q=(rr==sk)
        for xx in range(a,b+1):
            s.p(xx,y1-1,rr,0 if xx in(a,b) else (3 if xx<b-1 else 2)+q);s.p(xx,y1,rr,0 if not shoe or xx in(a,b) else 1)
    def img(s,sil=None):
        im=Image.new('RGBA',(W,H));px=im.load()
        for(x,y),(r,t) in s.g.items():px[x,y]=(sil or hx(R[r][min(t,len(R[r])-1)]))+(255,)
        return im
def _rows(s,x0,y0,t,r='hair'):
    for j,l in enumerate(t.strip('\n').split('\n')):
        for i,c in enumerate(l):
            if c!='.':s.p(x0+i,y0+j,r,int(c))
S.rows=_rows
def head(s,x,hb,w=14,sk='skin'):
    """face plate; x = centre axis, hb = first row below the chin. Hair goes on after."""
    h=w//2
    for y in range(hb-9,hb):
        q=h if y<hb-3 else h-1 if y<hb-1 else h-2
        for i in range(x-q,x+q):s.p(i,y,sk,0 if i in(x-q,x+q-1) else 1 if y==hb-1 else 5 if i<x and y<hb-3 else 4 if i<x+q-3 else 3 if i<x+q-2 else 2)
def face(s,x,hb,kind,br='hair',look=1,e=3,sk='skin'):
    """eyes 2 wide so he can look somewhere; brows carry the attitude; mouth sits clear of the chin"""
    L,Rr=x-e-1,x+e-1;y=hb-6;m=hb-3
    def eye(a,lid=0,shut=0):
        if shut:s.dots([(a,y+1),(a+1,y+1)],'ink',0);return
        for j in(0,1):
            s.p(a,y+j,'cream',4);s.p(a+1,y+j,'cream',4);s.p(a+(1 if look>0 else 0),y+j,'ink',0)
        if lid:s.p(a,y,br,1);s.p(a+1,y,br,1)
    def brow(l=0,r=0):s.dots([(L,y-1-l),(L+1,y-1-l),(Rr,y-1-r),(Rr+1,y-1-r)],br,0)
    M=lambda l:s.dots([(x+i,m+j) for i,j in l],sk,0)
    if kind=='grin':
        eye(L);eye(Rr);brow(0,1);M([(-1,-1),(3,-1),(0,0),(1,0),(2,0)]);s.p(x,m-1,'cream',4);s.p(x+1,m-1,'brick',0);s.p(x+2,m-1,'cream',4)
    if kind=='wink':
        eye(L);eye(Rr,shut=1);brow(0,0);M([(-1,-1),(0,0),(1,0),(2,-1)]);s.p(x+1,m-1,'cream',4);s.p(x,m-1,'cream',4)
    if kind=='tongue':
        eye(L);eye(Rr);brow(1,0);M([(-1,-1),(0,-1),(1,-1),(2,-1)]);s.p(x+1,m,'rose',2)
    if kind=='smirk':eye(L,1);eye(Rr,1);M([(0,0),(1,0),(2,0),(3,-1)])
    if kind=='whistle':eye(L,1);eye(Rr,1);M([(0,-1),(1,-1),(0,0),(1,0)]);s.p(x+1,m,'brick',1)
    if kind=='easy':eye(L,1);eye(Rr,1);M([(-1,-1),(0,0),(1,0),(2,0),(3,-1)])
    if kind=='peek':eye(L);eye(Rr);brow(0,1)
def locks(s,P,r,seed=0,n=0):
    """hair mass with strand lines following the given direction"""
    return s.poly(P,r)
def strand(s,P,r,t):
    for (a,b),(c,d) in zip(P,P[1:]):
        n=max(abs(c-a),abs(d-b),1)
        for i in range(n+1):
            x,y=round(a+(c-a)*i/n),round(b+(d-b)*i/n);q=s.at(x,y)
            if q and q[0]==r and q[1]>0:s.p(x,y,r,t)
def patch(s,x0,y0,x1,y1,frm,to):
    """a sewn square: takes the cloth's own light"""
    for y in range(y0,y1+1):
        for x in range(x0,x1+1):
            q=s.at(x,y)
            if q and q[0]==frm and q[1]>0:s.p(x,y,to,1 if (x in(x0,x1) and y%2==0) or (y in(y0,y1) and x%2==0) else max(2,q[1]))
