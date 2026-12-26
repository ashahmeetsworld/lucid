"""Scape: THE BOY at 10 (Ashah's pick, 26 Dec 2026): white tee, teal jumper tied round his waist, navy pants, rust socks, white shoes.
Every move the live game asks for, built round the approved front view (approved-ten.png), on the engine in rend.py and fight.py."""
import os,sys
HERE=os.path.dirname(os.path.abspath(__file__))
import rend,fight
from fight import *
fight=sys.modules['fight'];rend=sys.modules['rend']
AP=Image.open(HERE+'/approved-ten.png').convert('RGBA')
rmp=N.ramp
HW=['59564e','9a9486','c9c1af','f6ecd6','f8edd6'];WS=['4b4c4f','808287','a7aab1','ccd0d8','dcdad7'];NV=['181d2a','222c43','2b3856','35456a','757c8c']
JM=['12262a','183d44','1d4e58','24606c','6a8e8d'];SO=('d8603a','b14e2f')
CFG[10]=dict(ten=1,top=HW,R=HW,L=HW,neck=None,pants=NV,shoe=WS,cut='windy',look=0,tied=JM,odd=JM,trim=HW)
A_={}                                         # the approved boy in page coordinates
for y in range(AP.height):
    for x in range(AP.width):
        q=AP.getpixel((x,y))
        if q[3]:A_[x+C-9,y+CH-15]='%02x%02x%02x'%q[:3]
Y=lambda r:CH-15+r
JS=set(JM)
J_={k:c for k,c in A_.items() if c in JS and k[1]>=Y(19)}
HANG={k:c for k,c in J_.items() if k[0]>=C+4 and k[1]>=Y(21)}
BAND={k:c for k,c in J_.items() if k not in HANG}
def drop(M):                                  # his head at 10 is one row shorter
    o={}
    for (x,y),c in M.items():
        if y<CH-11:o[x,y+1]=c
        elif y>CH-11:o[x,y]=c
    return o
_head0=rend.headpix;_torso0=rend.torso;_lf=rend.legsfront;_ls=rend.legsside;_legs=fight.legs;_walk0=rend.walk
def headpix(view,cfg,h,blink=False):
    M=_head0(view,cfg,h,blink)
    if not cfg.get('ten'):return M
    M=drop(M)
    if view=='f':M.update({k:A_[k] for k in M if k in A_ and k[1]<Y(15)})
    return M
SHO=set(WS)
def sockify(g,side=False):
    """rust just above the shoe"""
    P={k for k,c in g.items() if c in(NV if side==1 else NV[1:4])};S={k for k,c in g.items() if c in SHO}
    for x,y in sorted(P):
        near=(x,y+1) in S or side==2 and ((x+1,y) in S or (x-1,y) in S)
        if near and (side==1 or g[x,y]!=NV[1]):g[x,y]=SO[0] if g[x,y]==NV[3] or side==1 and (x-1,y) not in P else SO[1]
    for y in{y for x,y in P}:                   # two feet side by side are two socks, not one bar
        xs=sorted(x for x,yy in g if yy==y and g[x,yy] in SO)
        if side==1 and len(xs)>4 and xs[-1]-xs[0]==len(xs)-1:g[xs[len(xs)//2],y]=NV[0]
    return g
def legsfront(s,cfg,l=0,r=0,back=False,squash=0):
    _lf(s,cfg,l,r,back,squash)
    if not cfg.get('ten'):return
    for a,up in((C-4,l),(C+1,r)):
        y=CH+9-up
        if not(l or r or back or squash):
            for x in range(a-1,a+5):
                for yy in range(Y(22),Y(27)):
                    if (x,yy) in s.g and A_.get((x,yy)) in NV+WS+list(SO):s.p(x,yy,A_[x,yy])
            continue
        s.p(a,y,SO[0]);s.p(a+1,y,SO[1]);s.p(a+2,y,NV[1]);s.p(a+3 if a<C else a-1,y,NV[0])
def legsside(s,cfg,q,ph):
    _ls(s,cfg,q,ph)
    if cfg.get('ten'):sockify(s.g,1)
def legs(A,M,f,d,cfg,hy,kick=False):
    o=_legs(A,M,f,d,cfg,hy,kick)
    if not cfg.get('ten'):return o
    if not kick:return sockify(o,int(d in(2,3)))
    if f==3 and d in(2,3,4,5):return sockify(o,2)
    low={k:c for k,c in o.items() if k[1]>=CH+8};o.update(sockify(low));return o      # a raised foot: only the standing foot's sock shows
def hang(s,dn=0,sway=0,mir=False):
    """the loose sleeve. Its cuff stays at the floor when he bobs or crouches: the cloth creases or stretches, it never comes apart"""
    top,end=21,26
    for r in range(top+dn,end+1):
        src=r if dn==0 else top+round((r-top-dn)*(end-top)/(end-top-dn))
        for x in range(C+3,C+13):
            c=HANG.get((x,Y(src)))
            if c is None:continue
            xx=x+(sway if r>23 else 0);s.p(2*C-1-xx if mir else xx,Y(r),c)
def band(s,dn=0):
    for (x,y),c in BAND.items():s.p(x,y+dn,c)
def flap(s,dn=0):
    """from behind: the jumper itself hangs over the back of his pants"""
    for r in range(19,23):
        for x in range(C-5,C+5):
            e=x in(C-5,C+4)
            t=0 if e or r==22 else 4 if x<C-3 else 3 if x<C+1 else 2 if x<C+3 else 1
            if r==21 and not e:t=max(0,t-1) if x%3 else t      # the fold where it's tied
            if dn>0 and 21-dn<r<=21:continue
            s.p(x,Y(r)+(dn if r<=21-dn or dn<0 else 0),JM[t])
def flapside(s,q,dn=0):
    """from the side: band, the jumper hanging behind him, and (his left side only) the loose sleeve on the near hip"""
    F=lambda f:C+f if q<0 else C-1-f            # f counts from his middle toward his back
    lit=(lambda t:t) if q<0 else (lambda t:{1:2,2:3,3:3}.get(t,t))
    for f in range(-4,4):
        for r in(19,20):s.p(F(f),Y(r)+dn,JM[0 if f in(-4,3) else lit((3,3,3,2,2,1)[min(5,max(0,f+3))])])
        if f<1:s.p(F(f),Y(21)+dn,JM[0])
    rows={20:(1,'3220'),21:(1,'03210'),22:(1,'03210'),23:(2,'0210'),24:(2,'0000')}
    for r in rows:
        if dn>0 and 23-dn<r<=23:continue
        for i,c in enumerate(rows[r][1]):s.p(F(rows[r][0]+i),Y(r)+(dn if r<=23-dn or dn<0 else 0),JM[lit(int(c))])
    if q<0:
        for r,row in((21,'030'),(22,'040'),(23,'030'),(24,'020'),(25,'.0.')):
            if dn>0 and 23-dn<r<=23:continue
            for i,c in enumerate(row):
                if c!='.':s.p(C-2+i,Y(r)+(dn if r<=23-dn or dn<0 else 0),JM[int(c)])
def torso(s,cfg,view,dy=0,hem=7,lean=0):
    if not cfg.get('ten'):return _torso0(s,cfg,view,dy,hem,lean)
    if view in('l','r'):
        _torso0(s,dict(cfg,tied=None,neck=HW),view,dy,5);flapside(s,-1 if view=='l' else 1,dy);return
    for (x,y),c in A_.items():
        if Y(16)<=y<=Y(18) and C-5<=x<=C+4:s.p(x,y+dy,c)
    if view in('b','ul','ur'):
        for x in range(C-3,C+3):s.p(x,Y(16)+dy,HW[2])
        flap(s,dy);hang(s,dy,0,True)
    else:band(s,dy);hang(s,dy)
def arms(s,la,ra):
    for (x,y),c in A_.items():
        if y>=Y(16) and x<=C-6 and y<=Y(23):s.p(x,y+la,c)
        if Y(16)<=y<=Y(20) and x>=C+5 and c not in JS:s.p(x,y+ra,c)
    for r,(a,b) in((21,(SKT[2],SKT[0])),(22,(SKT[2],SKT[0])),(23,(SKT[0],SKT[0]))):s.p(C+5,Y(r)+ra,a);s.p(C+6,Y(r)+ra,b)
def walk(no,h,d,col):
    cfg=CFG[no];v=VIEW[d]
    if not cfg.get('ten') or v in('l','r'):return _walk0(no,h,d,col)
    s=G();dn=1 if col in(1,2,4) else 0;st=0 if col<3 or col==4 else 1 if col==3 else 2;bk=v in('b','ul','ur')
    legsfront(s,cfg,int(st==1),int(st==2),bk)
    t=G();torso(t,cfg,v,dn)
    sw=1 if st==1 else 0
    arms(s,dn-(st==2),dn-(st==1))
    if sw:                                      # the loose sleeve swings
        for k in [k for k in t.g if (k[0]>=C+4 if not bk else k[0]<=C-5) and k[1]>=Y(21) and t.g[k] in JS]:del t.g[k]
        (flap if bk else band)(t,dn);hang(t,dn,1,bk)
    for (x,y),c in t.g.items():s.p(x,y,c)
    paste(s,headpix(v,cfg,h),0,dn);return s
_limb=fight.limb
def limb(s,a,b,r,cfg,fist=4,skinfrom=None,trim=None):
    if not cfg.get('ten'):return _limb(s,a,b,r,cfg,fist,skinfrom,trim)
    t=G();_limb(t,a,b,r,cfg,fist,.5,trim)       # a tee: bare from just past the shoulder
    for k,c in t.g.items():
        if c==HW[0] and s.g.get(k) in HW:continue      # no outline over his own tee
        s.p(*k,c)
fight.limb=limb
for m in(rend,fight):
    for n in('headpix','torso','legsfront','legsside','walk'):setattr(m,n,globals()[n])
fight.legs=legs
_ks=fight.ksheet
def ksheet(no,hi):
    im=_ks(no,hi)
    if CFG[no].get('ten'):
        px=im.load();hx=lambda q:'%02x%02x%02x'%q[:3]
        for y in range(im.height):
            for x in range(1,im.width):
                if px[x,y][3] and hx(px[x,y]) in SHO and px[x-1,y][3] and hx(px[x-1,y]) in NV+JM:
                    px[x-1,y]=tuple(bytes.fromhex(SO[0]))+(255,);px[x-2,y]=tuple(bytes.fromhex(SO[1]))+(255,)
    return im
fight.ksheet=ksheet
if __name__=='__main__':
    h=H[1][1];a=image(walk(10,h,0,0),WW,WH,WOX,WOY);z=Image.new('RGBA',(WW,WH));z.alpha_composite(AP,(WOX-9,WOY-26))
    df=[(x-WOX+9,y-WOY+26,z.getpixel((x,y)),a.getpixel((x,y))) for y in range(WH) for x in range(WW) if z.getpixel((x,y))!=a.getpixel((x,y)) and (z.getpixel((x,y))[3] or a.getpixel((x,y))[3])]
    print('front view differs from the approved boy by',len(df),df[:12])
    os.makedirs(HERE+'/out10',exist_ok=True);hi=1
    walksheet(10,hi).save(HERE+'/out10/walk10.png')
    for t in 'pm':
        i,w=fsheet(10,hi,t);i.save(HERE+f'/out10/{"punch" if t=="p" else "moves"}10.png');print(t,round(w,2))
    ksheet(10,hi).save(HERE+'/out10/kneel10.png')
