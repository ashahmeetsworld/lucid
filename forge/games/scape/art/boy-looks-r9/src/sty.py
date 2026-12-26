"""One boy, three ways of drawing him. Same hair (small, messy, one tuft), same clothes. What changes: the shape he's built on, the way light and texture are put down, the line.
 1 the blanket way: built on a triangle, flat patches of colour with stitched seams, no texture
 2 the big hair way: top-heavy and soft, curls of light broken into clumps (= og4.two, the one Ashah likes, unchanged)
 3 the pack way: tall and square, everything woven, upright strokes, ears"""
from og4 import *
def nb(P,x,y):return any((x+i,y+j) not in P for i,j in((1,0),(-1,0),(0,1),(0,-1)))
def fill(s,sp,f,r):
    P={(x,y) for y,(a,b) in sp.items() for x in range(a,b+1)}
    for x,y in P:
        q=0 if nb(P,x,y) else f(x,y)
        s.p(x,y,*(q if isinstance(q,tuple) else (r,q)))
    return P
def tufts(s,P,pts,tone):
    """chunky points on the hair's edge"""
    N=set()
    for x,y in pts:N.add((x,y))
    A_=P|N
    for x,y in A_:s.p(x,y,'hair',0 if nb(A_,x,y) else tone(x,y))
    return A_
# ------------------------------------------------ 1
def s1(a,v):
    s=S();F={10:dict(leg=3,tor=8,h=8,t0=5,t1=8),15:dict(leg=6,tor=10,h=7,t0=5,t1=8),20:dict(leg=8,tor=12,h=7,t0=5,t1=9)}[a]
    sh=BOT-1;hip=sh-F['leg'];hb=hip-F['tor'];h=F['h'];side=v=='side';sg=-1 if v=='back' else 1
    # legs: two flat posts
    for a_,b_ in ([(C-4,C-1),(C,C+3)] if not side else [(C-3,C+2)]):
        for y in range(hip,sh):
            for x in range(a_,b_+1):s.p(x,y,'denim',0 if x in(a_,b_) else 3 if x<C else 2)
        for x in range(a_-(a_<C and not side)-side,b_+1+(a_>=C)):s.p(x,sh,'shoe',3 if x<C else 2);s.p(x,sh+1,'shoe',0)
    # the jacket: one big triangle, flat panels, a stitch along every seam
    n=hip+1-(hb-1);w0,w1=(F['t0'],F['t1']) if not side else (4,F['t1']-4)
    sp={hb-1+i:(C-w0-round(i*(w1-w0)/n),C-1+w0+round(i*(w1-w0)/n)+(1 if side else 0)) for i in range(n+1)}
    if side:sp={hb-1+i:(C-4-round(i*2/n),C+3+round(i*4/n)) for i in range(n+1)}
    def col(x,y):
        i=y-hb+1;w=w0+i*(w1-w0)/n;u=(x-C+.5)/w*sg
        if side:
            return ('rust',4 if u<-.35 else 3 if u<.25 else 2)
        if v=='front' and abs(u)<.2:return ('cream',4 if u<0 else 2)
        if v=='front' and abs(u)<.34 and i<3:return ('rust',4 if u<0 else 3)      # collar turned back
        L=u*sg<0;low=i>n*.55
        if v=='back' and i<3:return ('rust',4 if L else 3)
        return ('rust',(3 if low else 4) if L else (2 if low else 3))
    P=fill(s,sp,col,'rust')
    yb=max(sp)
    # sleeves: two flat wedges that follow the slope, dark line between them and the body
    if not side:
        for m in(-1,1):
            for y in range(hb+1,yb+1):
                w=w0+(y-hb+1)*(w1-w0)/n;x0=round(w)
                xs=[C+x0-1+j if m>0 else C-x0-j for j in range(4)]
                hand=y>yb-2
                for j,x in enumerate(xs):
                    if j==3 and y<hb+3:continue
                    e=j in(0,3) or y in(hb+1,) or (j==2 and y<hb+3)
                    s.p(x,y,'skin' if hand and j else 'rust',0 if e else 3 if hand else (3 if y>yb-4 else 4) if m<0 else (1 if y>yb-4 else 2))
            for j in(1,2):s.p(C+x0-1+j if m>0 else C-x0-j,yb+1,'skin',0)
    else:
        for y in range(hb+2,yb+1):
            for x in range(C-2,C+3):
                e=x in(C-2,C+2) or y==hb+2;hand=y>yb-2
                s.p(x,y,'skin' if hand else 'rust',0 if e else 3 if hand else 4 if x<C else 3)
        for x in range(C-1,C+2):s.p(x,yb+1,'skin',0)
    if not side:
        m=yb-hb
        for i in range(0,m):
            for q in(0,.5):
                x=C-5+int((i+q)*11/m);x=x if v=='front' else 2*C-1-x;s.p(x,hb+i,'bag',1)
    bx={'front':C+w1-1,'back':C-w1-4,'side':C+3}[v]
    fill(s,{y:(bx,bx+4) for y in range(yb-1,yb+4)},lambda x,y:4 if y==yb else 3,'bag')
    # head: a flat face sunk in the collar
    for y in range(hb-8,hb-1):
        q=h if y<hb-3 else h-1
        lo,hi=(C-q,C+q-1) if not side else (C-q+1,C+q-2)
        for x in range(lo,hi+1):s.p(x,y,'skin',0 if x in(lo,hi) else 3 if x<C+3 else 2)
    if side:s.p(C-h,hb-4,'skin',0);s.p(C-h+1,hb-4,'skin',3)
    # hair: the same messy mop as flat cut shapes
    t=hb-13;R_={t:(C-4,C+3),t+1:(C-6,C+5),t+2:(C-h+1,C+h-2),t+3:(C-h,C+h-1),t+4:(C-h,C+h-1),t+5:(C-h,C+h-1),t+6:(C-h,C+h-1)}
    if v=='back':R_.update({t+7+i:(C-h,C+h-1) for i in range(4)});R_[t+11]=(C-h+2,C+h-3)
    P={(x,y) for y,(p,q) in R_.items() for x in range(p,q+1)}
    m=1 if v!='back' else -1;X=lambda d:C+d if m>0 else C-1-d
    ex=[(X(1),t-1),(X(2),t-1),(X(0),t-1),(X(1),t-2),(X(2),t-2),(X(2),t-3),(X(-5),t),(X(-6),t+1),(X(-4),t-1),(X(5),t+1),(X(-h),t+2),(X(-h-1),t+4),(X(h),t+5)]
    if v=='front':ex+=[(C-h+i,t+7) for i in(0,1,2,3)]+[(C-h,t+8),(C-h+1,t+8),(C-1,t+7),(C,t+7),(C+h-1,t+7),(C+h-2,t+7),(C+h-3,t+7),(C+h-1,t+8)]
    if side:ex+=[(x,y) for y in range(t+7,hb-1) for x in range(C+(1 if y<t+9 else 2),C+h)]+[(C-h+2,t+7),(C-h+3,t+7),(C-1,t+7),(C,t+7)]
    tufts(s,P,ex,lambda x,y:(4 if y<t+3 and x<C-1 else 3 if (x-C)+(y-t)*.8<-1 else 2 if (x-C)-(y-t)*.4<3 else 1) if v!='back' else 3 if (x-C)+(y-t)*.6<-1 else 2 if (x-C)-(y-t)*.5<1 else 1)
    if v=='front':
        for x in(C-3,C+2):s.p(x,hb-5,'ink',0);s.p(x,hb-4,'ink',0)
        for x in(C-6 if h>7 else C-5,C+5 if h>7 else C+4):s.p(x,hb-3,'blush',1)
        s.p(C,hb-3,'skin',0)
    if side:s.p(C-h+3,hb-5,'ink',0);s.p(C-h+3,hb-4,'ink',0)
    for x in range(bx+1,bx+4):s.p(x,yb+1,'bag',1 if x!=bx+2 else 4)
    return s
# ------------------------------------------------ 3
def s3(a,v):
    s=S();F={10:dict(leg=5,tor=7,h=7,b=5),15:dict(leg=8,tor=9,h=7,b=6),20:dict(leg=10,tor=11,h=7,b=7)}[a]
    sh=BOT-1;hip=sh-F['leg'];hb=hip-F['tor'];h=F['h'];b=F['b'];side=v=='side'
    wv=lambda x,y,hi,lo:hi if x<C else lo
    bt={10:2,15:3,20:4}[a]
    for lo,hi in ([(C-b,C-1),(C,C+b-1)] if not side else [(C-4,C+3)]):
        for y in range(hip,sh+1):
            boot=y>sh-bt
            for x in range(lo,hi+1):s.p(x,y,'shoe' if boot else 'denim',0 if x in(lo,hi) else (4 if y==sh-bt+1 else 3 if x<C else 2) if boot else 3 if x<C else 2)
        for x in range(lo-(lo<C),hi+1+(lo>=C)):s.p(x,sh,'shoe',0 if x in(lo-1,hi+1) else 3);s.p(x,sh+1,'shoe',0)
    B_=b+1 if not side else 4
    fill(s,{y:(C-B_,C+B_-1) for y in range(hb,hip+1)},lambda x,y:('cream',4 if x<C else 3) if v=='front' and x in(C-1,C) else ('rust',1) if v=='front' and x in(C-2,C+1) else 4 if x<C-1 else 2,'rust')
    arms=[(C-B_-2,C-B_),(C+B_-1,C+B_+1)] if not side else [(C-1,C+2)]
    for lo,hi in arms:
        for y in range(hb+1,hip+2):
            for x in range(lo,hi+1):
                e=x in(lo,hi) or y in(hb+1,hip+1)
                s.p(x,y,'skin' if y>=hip-1 else 'rust',0 if e else 3 if y>=hip-1 else 4 if x==lo+1 and lo<C else 3 if lo<C else 2)
    n=hip-hb
    if not side:
        for i in range(n+1):
            for q in(0,.5):
                x=C-B_+1+int((i+q)*(2*B_-3)/n);x=x if v=='front' else 2*C-1-x;(0<=x) and s.p(x,hb+i,'bag',1)
    bx={'front':C+B_-1,'back':C-B_-4,'side':C+2}[v]
    fill(s,{y:(bx,bx+5) for y in range(hip,hip+6)},lambda x,y:4 if y==hip+1 else 3 if x<bx+3 else 2,'bag')
    # square head on a short neck, ears out
    hb+=1
    for x in range(C-2,C+2):s.p(x,hb,'skin',0 if x in(C-2,C+1) else 1);s.p(x,hb-1,'skin',1)
    for y in range(hb-10,hb-1):
        for x in range(C-h,C+h):s.p(x,y,'skin',0 if x in(C-h,C+h-1) or y==hb-2 else 4 if x<C+1 else 3 if x<C+h-2 else 2)
    if not side:
        for m,x in((-1,C-h-1),(1,C+h)):
            for y in range(hb-7,hb-4):s.p(x,y,'skin',3);s.p(x+m,y,'skin',0)
            s.p(x,hb-8,'skin',0);s.p(x,hb-4,'skin',0)
            for y in range(hb-7,hb-4):s.p(x-m,y,'skin',1)
    else:s.p(C-h-1,hb-5,'skin',0);s.p(C-h-1,hb-4,'skin',0);s.p(C-h,hb-5,'skin',4)
    # hair: the same messy mop as upright strokes, each its own height
    H_=[2,4,4,3,5,5,7,7,4,3,4,2] ;G_=[5,4,2,2,1,1,3,2,1,1,3,5]
    if v=='back':H_=H_[::-1];G_=[7,8,8,7,8,8,8,7,8,8,8,7]
    if side:G_=[1,2,1,2,2,2,3,6,7,7,8,7]
    if h==7 and not (0):
        H_=[2,3,4,4,5,4,5,7,7,5,4,5,3,2];G_=[6,5,3,3,2,3,3,2,3,3,2,3,4,6]
        if v=='back':G_=[6]+[8]*12+[6]
        if side:G_=[1,3,3,2,3,3,2,2,3,3,7,8,8,7]
    base=hb-10;pts=set()
    for i,x in enumerate(range(C-h,C+h)):
        for y in range(base-H_[i]+1,base+G_[i]):pts.add((x,y))
    for y in(base+1,base+2):pts.add((C-h-1,y));pts.add((C+h,y))
    for x,y in pts:
        i=x-(C-h);e=(x,y-1) not in pts or (x-1,y) not in pts or (x+1,y) not in pts or ((x,y+1) not in pts and v=='back')
        s.p(x,y,'hair',0 if e else [4,4,4,3,3,3,2,2,2,1,1,1][i%12] if y<base+1 else 2 if i<7 else 1)
    if side:
        for y in range(hb-7,hb-2):[s.p(x,y,'skin',0 if y in(hb-7,hb-3) or x in(C,C+3) else 3) for x in(C,C+1,C+2,C+3)]
        s.p(C-h+2,hb-6,'ink',0);s.p(C-h+2,hb-5,'ink',0)
    if v=='front':
        for x in(C-3,C+2):s.p(x,hb-6,'ink',0);s.p(x,hb-5,'ink',0)
        for x in(C-5,C+4):s.p(x,hb-4,'blush',1)
        [s.p(x,hb-4,'skin',0) for x in(C,)]
    for x in range(bx+1,bx+5):s.p(x,hip+3,'bag',1 if x not in(bx+2,bx+3) else 4)
    return s
