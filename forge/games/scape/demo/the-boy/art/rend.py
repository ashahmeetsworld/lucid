"""Scape: the five boys at 10, every move the live game asks for. Draws walk (6x8), punch (6x8), moves (6x8) and kneel (3) sheets.
Directions as in the game: 0 down 1 up 2 left 3 right 4 down-left 5 down-right 6 up-left 7 up-right. The odd sleeve is always his right arm."""
import sys,os;sys.path[:0]=['/tmp/boy/r8','/tmp/boy']
from hair import *            # S, ramp, HA, five, NOW, H and the approved front views
from boy8 import S as _S,head as _head
import nine as N
import numpy as np
os.chdir('/tmp/pb')
C,CH=20,26
SKT=N.SKT
Rr=lambda r:{'o':r[0],'1':r[1],'2':r[2],'3':r[3],'4':r[4]}
BR=N.ramp('7a4c30')
CFG={ # torso, right sleeve (odd), left sleeve, collar, trousers, shoes, hair cut, tied-on jumper
 2:dict(top=N.YL,R=N.YL,L=N.YL,neck=None,pants=N.NV2,shoe=N.RD,cut='choppy',look=1),
 3:dict(top=N.OG,R=N.OG,L=N.OG,neck=N.CM,pants=N.JN,shoe=N.RD,cut='windy',look=1),
 5:dict(top=N.BL,R=N.BL,L=N.BL,neck=N.BK,pants=N.TN,shoe=N.RD,cut='choppy',look=1,tied=N.HW,odd=N.HW,trim=N.BK),
 6:dict(top=N.MI,R=N.MI,L=N.MI,neck=N.CM,pants=N.JN,shoe=N.RD,cut='windy',look=1),
 8:dict(top=N.RU,R=N.RU,L=N.RU,neck=N.BL,pants=N.JN,shoe=BR,cut='tuft',look=1),
}
class G(_S):          # a bigger page, drawn round the same middle
    def p(s,x,y,c):
        if c is None:s.g.pop((x,y),None)
        else:s.g[x,y]=c
# ---------------------------------------------------------------- heads
def hairpix(cut,h):
    m=HA[cut];w=max(map(len,m));t=_S();from_=__import__('boy8').hair
    from_(t,m,h);return t.g
def shade(x,h):return h[4] if x<C-5 else h[3] if x<C+3 else h[2] if x<C+6 else h[1]
def shade2(x,y,h,mask):
    if y<CH-7 and x<C and ((x-2,y) not in mask or (x-1,y-2) not in mask):return h[4]
    return h[3] if x<C+3 else h[2] if x<C+6 else h[1]
def headpix(view,cfg,h,blink=False):
    """view: f front, b back, l r sides, dl dr, ul ur. returns {(x,y):colour}"""
    cut=cfg['cut'];H0=hairpix(cut,h);s=G();sk=SKT
    if view in('f','dl','dr'):
        _head(s,sk);s.g.update(H0)
        look={'f':cfg['look'],'dl':-2,'dr':2}[view]
        from boy8 import face
        face(s,sk,h,brow='up',mouth='tooth',look=look,x=('freck',))
        s.g.update({k:v for k,v in H0.items() if k[1]<CH-5})
        if view!='f':      # turn him: mouth follows the eyes, hair comes down over the far ear
            d=-2 if view=='dl' else 2;mv={}
            for x in range(C-2,C+2):
                for y in(CH-3,CH-2):
                    mv[x+d,y]=s.g[x,y];s.p(x,y,sk[3 if x<C+1 else 2])
            s.g.update(mv)
            xs=(C+4,C+5,C+6) if d<0 else (C-7,C-6,C-5)
            for y in range(CH-8,CH-2):
                for i,x in enumerate(xs):
                    if y>CH-4 and x in(C+4,C-5):continue
                    s.p(x,y,(h[2],h[1],h[0])[i] if d<0 else (h[0],h[4],h[3])[i])
            for i,x in enumerate(xs):s.p(x,CH-2,h[0] if x not in(C+4,C-5) else s.g.get((x,CH-2)))
        return s.g
    if view in('b','ul','ur'):
        t=G();_head(t,sk);T=dict(t.g);M={}
        top={(2*C-1-x,y):c for (x,y),c in H0.items()}      # from behind, the sweep goes the other way
        ymax=CH-3
        mask={k for k in T if k[1]<=ymax}|set(top)
        # drop the ragged fringe holes: everything inside the head is hair
        for (x,y) in mask:
            ed=any((x+a,y+b) not in mask for a,b in((1,0),(-1,0),(0,-1)))
            M[x,y]=h[0] if ed else shade2(x,y,h,mask)
        for (x,y),c in T.items():
            if y>ymax:M[x,y]=c
        for x in range(C-7,C+7):       # nape: ragged tips over the neck
            if (x,CH-2) in T:
                tip=(x-C)%3!=0
                M[x,CH-2]=h[0] if tip or x in(C-6,C+5) else h[2 if x>C else 3]
        for x in range(C-4,C+4):M[x,CH-1]=sk[2 if x>C else 3] if x not in(C-4,C+3) else sk[0]
        for x in(C-6,C-5,C+4,C+5):M.pop((x,CH-1),None)
        # a few locks so the back isn't a blank ball
        for x,y,n in((C-3,CH-7,3),(C+1,CH-9,3),(C+4,CH-6,2),(C-1,CH-4,1)):
            for i in range(n):
                if (x,y+i) in M:M[x,y+i]=h[2 if x<C+3 else 1]
        if view!='b':
            q=-1 if view=='ul' else 1
            for y in range(CH-7,CH-2):
                a,b_=(C-7,C-6) if q<0 else (C+6,C+5)
                M[a,y]=sk[0];M[b_,y]=sk[4 if q<0 else 2]
            M[(C-5 if q<0 else C+4),CH-5]=h[0];M[(C-5 if q<0 else C+4),CH-6]=h[0]
        return M
    # sides: the same crown, face to one side, hair down the back of the head
    q=-1 if view=='l' else 1;M={}
    t=G();_head(t,sk);T=t.g
    for (x,y),c in T.items():M[x,y]=c
    crown={k:c for k,c in H0.items() if k[1]<CH-8}
    fr=lambda x:(x-C+.5)*q          # + is toward the face
    inner=set()
    for (x,y) in T:
        if y>=CH-10 and y<=CH-3:
            f=fr(x);lim={CH-10:9,CH-9:5.5,CH-8:3.5,CH-7:1.5,CH-6:.5,CH-5:-.5,CH-4:-1.5,CH-3:-2.5}[y]
            if f<lim:inner.add((x,y))
    for y,k in((CH-9,8),(CH-8,8),(CH-7,8),(CH-6,8),(CH-5,7),(CH-4,7)):      # the back of the head is round
        for f in range(4,k):inner.add((C-f-1 if q>0 else C+f,y))
    im=inner|set(crown)
    for (x,y) in inner:M[x,y]=shade2(x,y,h,im)
    M.update(crown)
    for (x,y),c in crown.items():      # rims that are now inside the hair
        if c==h[0] and all((x+a,y+b) in im for a,b in((1,0),(-1,0),(0,1),(0,-1))) and fr(x)<2:M[x,y]=shade2(x,y,h,im)
    # rim behind, and the edge where hair meets face
    allm=set(M)
    for (x,y) in inner:
        if (x-q*1,y) not in allm or (x,y)==(None):M[x,y]=h[0]
        elif (x+q,y) not in inner and y>CH-9:M[x,y]=h[0]
    for x in range(C-7,C+7):          # tail of hair on the neck
        f=fr(x)
        if (x,CH-2) in M and f<-1:M[x,CH-2]=h[0]
        if (x,CH-1) in M and (f<-2 or f>5):M.pop((x,CH-1))
        if (x,CH) in M and (f<-3 or f>3):M.pop((x,CH))
    for y in(CH-1,CH):
        e=[x for x in range(C-9,C+9) if (x,y) in M]
        if e:M[min(e),y]=sk[0];M[max(e),y]=sk[0]
    F=lambda k:C+int((k if q>0 else -k-1))   # k = 0.. steps from the middle toward the face
    # ear
    ex=F(0)-q
    for (dx,y,c) in((0,CH-6,sk[2]),(0,CH-5,sk[3]),(0,CH-4,sk[1])):M[ex-q*0,y]=c
    # fringe tips over the brow
    for k,n in((5,1),(4,2),(3,1)):
        for i in range(n):M[F(k),CH-8+i]=h[0] if i==n-1 else shade(F(k),h)
    M[F(6),CH-8]=h[0]
    # nose, eye, mouth, freckles
    M[F(7),CH-4]=sk[0];M[F(6),CH-4]=sk[4 if q<0 else 2];M[F(6),CH-3]=sk[0]
    M[F(6),CH-5]=sk[0]
    M[F(4),CH-5]='1c1216';M[F(4),CH-4]='2a1a18'
    M[F(5),CH-2]=sk[0];M[F(4),CH-2]='f8f0e2';M[F(3),CH-2]=sk[0]
    M[F(2),CH-3]=sk[1]
    return M
# ---------------------------------------------------------------- bodies
def arm(s,x0,r,sd,top=CH+1,n=7,hand=True,dy=0,long=False):
    """a hanging sleeve, three across. sd -1: left edge of the picture"""
    top+=dy
    cs=(r[0],r[4],r[3]) if sd<0 else (r[3],r[2],r[0])
    for j in range(n):
        y=top+j
        for i,c in enumerate(cs):
            if j==0 and i==(0 if sd<0 else 2):continue
            s.p(x0+i,y,r[0] if j==0 and i==(1) and sd<0 else r[2] if j==0 and i==0 else c)
    if long:        # the too-big sleeve: no hand to be seen
        for j in(n-1,n,n+1):
            for i,c in enumerate(cs):s.p(x0+i,top+j,c)
        for i in range(3):s.p(x0+i,top+n+1,r[0])
        s.p(x0+(0 if sd<0 else 2),top+n+1,None);return
    y=top+n-1
    if n>5:
        for i,t in enumerate((0,2,1) if sd<0 else (1,1,0)):s.p(x0+i,y,r[t])
    if hand:
        a=(0,4,3) if sd<0 else (3,2,0)
        for i,t in enumerate(a):
            if t:s.p(x0+i,y+1,SKT[t]);s.p(x0+i,y+2,SKT[0])
            else:s.p(x0+i,y+1,SKT[0])
def sleeveshort(s,x0,r,sd,trim,dy=0):
    xs,t=((C-7,C-6),(0,4)) if sd<0 else ((C+5,C+6),(2,0))
    for j in range(8):
        y=CH+2+dy+j;c=r if j<2 else trim if j==2 else SKT
        for x,k in zip(xs,t):s.p(x,y,(r if j==2 and k==0 else c)[k])
    for x in xs:s.p(x,CH+9+dy,SKT[0])
def torso(s,cfg,view,dy=0,hem=7,lean=0):
    r=cfg['top'];b=CH+1+dy
    side=view in('l','r')
    X=range(C-4,C+4) if side else range(C-5,C+5)
    lo,hi=X[0],X[-1]
    H=hem if not cfg.get('tied') else 7
    for j in range(H):
        for x in X:
            if j==0 and x in(lo,hi):
                s.p(x,b,r[4 if x==lo else 1]) if not side else 0
                continue
            t=0 if x in(lo,hi) or j==H-1 else 4 if x<lo+2 else 3 if x<C+(1 if side else 1) else 2 if x<hi-1 else 1
            s.p(x,b+j,r[t])
    if view in('f','dl','dr'):
        if cfg['neck']:
            for x in range(C-2,C+2):s.p(x,b,cfg['neck'][3 if x<C else 2])
        else:
            for x in range(C-2,C+2):s.p(x,b,SKT[1])
    elif side:
        n=cfg['neck'] or r
        for x in range(C-2,C+2):s.p(x,b,n[3 if x<C else 2])
    else:
        n=cfg['neck'] or r
        for x in range(C-3,C+3):s.p(x,b,n[3 if x<C else 2] if cfg['neck'] else r[1])
    if cfg.get('tied'):
        t=cfg['tied'];o=cfg['odd']
        lo2,hi2=lo,hi
        for j,row in enumerate((3,4,5)):
            for x in range(lo2,hi2+1):
                if j==0 and x in(lo2,hi2):continue
                q=0 if x in(lo2,hi2) or j==2 else 4 if x<C-1 else 3 if x<C+2 else 2
                s.p(x,b+row,t[q])
        # the knot and the two hanging sleeves: in front from the front, a flap of jumper from behind
        if view in('f','dl','dr'):
            s.map(C-5,b+5,['.4oo3o','.43oo.','.oo...'],Rr(t));s.map(C-5,b+5,['o43','o43','.oo'],Rr(o))
        elif side:
            q=-1 if view=='l' else 1;x0=C-4 if q<0 else C+1
            s.map(x0,b+5,['o43','o43','.oo'],Rr(o if view=='r' else t))
        else:
            for j in range(3):
                for x in range(C-4,C+4):s.p(x,b+5+j,t[0 if x in(C-4,C+3) or j==2 else 4 if x<C-1 else 3 if x<C+2 else 2])
def legsfront(s,cfg,l=0,r=0,back=False,squash=0):
    """l, r: how far each foot is lifted. feet flat on CH+10, CH+11"""
    p,sh=cfg['pants'],cfg['shoe']
    for a,up in((C-6,l),(C,r)):
        for y in range(CH+7,CH+10-up):
            for i,t in enumerate((0,3,3,2,1) if a<C else (1,3,2,2,0)):s.p(a+(1 if a<C else 0)+i,y,p[t])
        fy=CH+10-up
        for i,t in enumerate((0,4,3,3,2,1 if a<C else 0)):s.p(a+i,fy,sh[t])
        for i in range(6):s.p(a+i,fy+1,sh[1 if 2-(a>=C)<=i<=4-(a>=C) else 0])
def legsside(s,cfg,q,ph):
    """ph 0 standing, 1 / 2 the two strides"""
    p,sh=cfg['pants'],cfg['shoe']
    def leg(x,up,far):
        for y in range(CH+7,CH+10-up):
            k=x if y>CH+8 else (x+C-2)//2
            for i,t in enumerate((0,3,2,0) if not far else (0,1,1,0)):s.p(k+i,y,p[t])
        fy=CH+10-up;x0=x-(1 if q<0 else 0)
        for i in range(5):
            s.p(x0+i,fy,sh[0 if i in(0,4) else (2 if far else 3 if i>1 else 4)]);s.p(x0+i,fy+1,sh[0])
    if ph==0:leg(C-1+(1 if q>0 else 0)-(0),0,True);leg(C-2,0,False)
    elif ph==1:leg(C-2-4*q-(0 if q<0 else 1)+0,1,True);leg(C-2+3*q,0,False)
    else:leg(C-2+3*q,0,True);leg(C-2-4*q-(0 if q<0 else 1),1,False)
VIEW=['f','b','l','r','dl','dr','ul','ur']
def paste(s,M,dx=0,dy=0):
    for (x,y),c in M.items():s.p(x+dx,y+dy,c)
def walk(no,h,d,col):
    """cols: 0 tall idle, 1 breath, 2 pass, 3 step, 4 pass, 5 step"""
    cfg=CFG[no];v=VIEW[d];s=G();dn=1 if col in(1,2,4) else 0
    st=0 if col<3 or col==4 else 1 if col==3 else 2
    if v in('l','r'):
        q=-1 if v=='l' else 1;legsside(s,cfg,q,st)
        near,far=(cfg['L'],cfg['R']) if v=='l' else (cfg['R'],cfg['L'])
        sw=0 if st==0 else (2 if st==1 else -2)*q
        tied=cfg.get('tied')
        if st:      # the far arm shows when it swings
            x0=C-1-sw-q*(-1 if sw*q<0 else 1)*0-1
            for j in range(4):
                k=x0+(0 if j<2 else 0)
                for i,t in enumerate((0,2,2,0)):s.p(k+i-(sw>0)+(sw<0)*0,CH+3+j+dn,(far if not tied or j<1 else SKT)[t])
            for i in range(1,3):s.p(x0+i-(sw>0),CH+7+dn,SKT[2])
        torso(s,cfg,v,dn)
        x0=C-2
        for j in range(7):
            k=x0+(sw*j//6 if sw>=0 else -((-sw)*j//6))
            r=near if j<5 else None
            if tied:r=near if j<2 else None
            for i,t in enumerate((0,4 if q<0 else 3,3 if q<0 else 2,0)):
                c=(r or SKT)[t]
                if tied and j==2 and t:c=cfg['trim'][t]
                if r is not None and j==(4 if not tied else 9) and t:c=r[t-1]
                s.p(k+i,CH+2+j+dn,c)
        for i in range(1,3):s.p(k+i,CH+9+dn,SKT[0])
        s.p(k,CH+8+dn,SKT[0]);s.p(k+3,CH+8+dn,SKT[0])
        s.p(x0,CH+2+dn,near[0]);s.p(x0+1,CH+2+dn,near[3]);s.p(x0+2,CH+2+dn,near[2])
    else:
        bk=v in('b','ul','ur')
        l,r=(0,0) if st==0 else (1,0) if st==1 else (0,1)
        legsfront(s,cfg,l,r,bk);torso(s,cfg,v,dn)
        A,B=(cfg['L'],cfg['R']) if bk else (cfg['R'],cfg['L'])      # A: picture left, B: picture right
        ay=(0 if st!=1 else 0)-(1 if st==2 else 0),-(1 if st==1 else 0)
        for x0,rr,sd,dy in((C-8,A,-1,ay[0]),(C+5,B,1,ay[1])):
            if cfg.get('tied'):sleeveshort(s,x0,rr,sd,cfg['trim'],dn+dy)
            else:arm(s,x0,rr,sd,dy=dn+dy,long=rr is cfg['L'] and (A is not B) and (sd>0)!=bk)
    paste(s,headpix(v,cfg,h),0,dn)
    return s
def image(s,w,h,ox,oy,dx=0,dy=0):
    """page to cell: the game's foot point (C, CH+11) lands on (ox, oy)"""
    i=Image.new('RGBA',(w,h));q=i.load()
    for (x,y),c in s.g.items():
        X,Y=x-C+ox+dx,y-(CH+11)+oy+dy
        if not(0<=X<w and 0<=Y<h):raise ValueError(('clipped',x,y,X,Y,w,h))
        q[X,Y]=hx(c)+(255,)
    return i
from boy8 import hx
WW,WH,WOX,WOY=26,31,13,29
def walksheet(no,hi):
    o=Image.new('RGBA',(WW*6,WH*8))
    for d in range(8):
        for c in range(6):o.paste(image(walk(no,H[hi][1],d,c),WW,WH,WOX,WOY),(c*WW,d*WH))
    return o
if __name__=='__main__':
    k=5;B=Image.new('RGBA',(5*(WW*6*2+20),WH*8*2+20),(110,130,110,255))
    big=Image.new('RGBA',(8*WW*k,5*WH*2*k),(110,130,110,255))
    for n,no in enumerate(five):
        w=walksheet(no,NOW[no])
        for d in range(8):
            for r,c in enumerate((0,3)):
                f=w.crop((c*WW,d*WH,c*WW+WW,d*WH+WH));big.alpha_composite(f.resize((WW*k,WH*k),0),(d*WW*k,(n*2+r)*WH*k))
    big.save('w1.png')
    for no in five:
        a=image(walk(no,H[NOW[no]][1],0,0),44,31,20,29);b=boy(no,NOW[no]);z=Image.new('RGBA',(44,31));z.paste(b,(0,2));d=(np.array(a)!=np.array(z)).any(2);print(no,'differs from approved by',d.sum());print(big.size)
