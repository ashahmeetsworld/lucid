"""The boy we've had since the start, nothing added: his own clothes, his own small messy hair. Only the way he's drawn (head, face, build, how he grows) comes from the first three looks."""
import kit;_F=kit.FACE
from og3 import *
def FACE(s,c,hb,f,skin):
    if f=='grin':s.p(c-1,hb-3,skin,0);s.p(c,hb-3,skin,0);s.p(c-1,hb-2,'blush',0);s.p(c,hb-2,'blush',0)
    if f=='smirk':s.p(c,hb-2,skin,0);s.p(c+1,hb-2,skin,0)
    if f=='soft':s.p(c-1,hb-2,skin,0);s.p(c,hb-2,skin,0)
def nape(s,g):
    hb,h=g['hb'],g['hw']//2          # the back of his head is hair, not skin
    for y in range(hb-6,hb):
        for x in range(C+2+(y>hb-4),C+h):
            if y==hb-1:
                if x>=C+h-3:s.d(x,y)
            else:s.p(x,y,'hair',0 if x==C+h-1 or y==hb-2 else 2 if y<hb-3 else 1)
kit.FACE=FACE
FC={10:'grin',15:'smirk',20:'soft'}
def body(s,g,v,a,bare):
    legs(s,g,v,'denim','shoe',tall={10:0,15:1,20:2}[a]);torso(s,g,v,'rust',bare=bare);jacket(s,g,v)
def cheeks(s,g,on=5):
    for x in(C-on,C+on-1):s.p(x,g['hb']-3,'blush',1)
def fringe(s,g,v,rows):
    """loose locks over the forehead: {column offset: length}"""
    for dx,n in rows.items():
        for i in range(n):s.p(C+dx,g['hb']-7+i,'hair',2 if i<n-1 else 1)
def one(a,v):
    s=S();g=geo(a);body(s,g,v,a,{10:0,15:3,20:0}[a]);head(s,g,v,face=FC[a]);bowl(s,g,v)
    if v=='side':
        hb=g['hb'];nape(s,g)
        for y,x0 in((hb-6,C),(hb-5,C+1),(hb-4,C+1),(hb-3,C+2),(hb-2,C+2)):
            for x in range(C-2,x0+1):s.p(x,y,'skin',3 if y>hb-6 else 2)
            s.p(x0+1,y,'hair',0 if y>hb-4 else 1)
    cow2(s,g,1 if v!='side' else 2,v=v)
    if v=='front':cheeks(s,g)
    return s
def two(a,v):
    """the big-hair boy with his hair kept small: same scruffy edge and curls, a quarter of the size"""
    s=S();g=geo(a);hb,h=g['hb'],g['hw']//2;body(s,g,v,a,{10:0,15:3,20:0}[a]);head(s,g,v,face=FC[a]);keep={k:x for k,x in s.g.items() if hb-7<=k[1]<hb}
    ry={10:4.7,15:4.6,20:4.6}[a];rx=h+.1;sd={10:1,15:3,20:4}[a]
    if v=='front':
        cloud(s,C-.5,hb-8.4,rx,ry+.6,'hair',sd,bump=1.05,n=11)
        for(x,y),c in keep.items():
            if y>=hb-3 or y>=hb-6 and C-h+2<=x<C+h-2:s.p(x,y,*c)
        for y in(hb-6,hb-5,hb-4):                       # hair down past his temples, uneven
            for x,t in((C-h,0),(C-h+1,2 if y<hb-4 else 1),(C+h-1,0),(C+h-2,1)):
                if y<hb-4 or x<C:s.p(x,y,'hair',t)
        fringe(s,g,v,{10:{-6:3,-5:2,-4:1,-2:2,-1:1,2:2,3:1,5:3},15:{-5:3,-4:1,-1:1,0:2,1:1,4:3},20:{-5:2,-4:2,-3:1,0:1,3:1,4:2}}[a])
    elif v=='back':
        cloud(s,C-.5,hb-7.6,rx,ry+1.6,'hair',sd,bump=1.05,n=11)
    else:
        cloud(s,C+.8,hb-8.6,rx-.2,ry+.6,'hair',2,bump=1.05,n=11)
        for(x,y),c in keep.items():
            if x<C+1 and y>=hb-6:s.p(x,y,*c)
        nape(s,g)
    cow2(s,g,1 if v!='side' else 2,v=v)
    if v=='front':freck(s,g,v,'skin') if a<20 else None;cheeks(s,g)
    return s
def three(a,v):
    """the pack boy without the pack: hair cropped short and sticking up, ears showing"""
    s=S();g=geo(a);hb,h=g['hb'],g['hw']//2;body(s,g,v,a,{10:0,15:3,20:0}[a]);head(s,g,v,'skin',face=FC[a])
    if v=='side':
        t=hb-12;s.shape({t:(C-3,C+3),t+1:(C-5,C+5),t+2:(C-6,C+h-2),t+3:(C-7,C+h-1),t+4:(C-7,C+h-1),t+5:(C-7,C+h-1),t+6:(C-6,C+h-1)},'hair')
        nape(s,g)
        for x,n in((C-3,1),(C-2,1),(C,1),(C+1,3)):
            for q in range(n):s.p(x,hb-6+q,'hair',2 if q<1 else 1)
    else:
        t=hb-12;s.shape(rnd(C-h,C+h-1,t,t+(10 if v=='back' else 5),4),'hair')
        if v=='front':
            for y in range(hb-9,hb-3):
                for x,q in((C-h,0),(C-h+1,3 if y<hb-5 else 2),(C+h-1,0),(C+h-2,1)):
                    if y<hb-4 or q:s.p(x,y,'hair',q)
            for x in range(C-h+2,C+h-2):s.p(x,hb-7,'hair',2 if x<C+3 else 1);s.p(x,hb-6,'skin',2)
            for dx,n in {-6:3,-5:2,-4:1,-1:1,0:1,1:1,4:1,5:2}.items():
                if -h<dx<h-1:
                    for q in range(n):s.p(C+dx,hb-6+q,'hair',2-q)
        else:
            for x in range(C-h+2,C+h-2):s.p(x,hb-1,'hair',0) if x%3 else s.p(x,hb-1,'skin',2)
    t=min(y for (x,y),(r,_) in s.g.items() if r=='hair')
    s.rows(C-6 if v!='side' else C-5,t-2,'..0...0....\n.030.030.0.\n03320332030',{'0':('hair',0),'3':('hair',3),'2':('hair',2)})
    if v=='front':cheeks(s,g)
    return s
def kp(s,x,y):return ('skin',2)
