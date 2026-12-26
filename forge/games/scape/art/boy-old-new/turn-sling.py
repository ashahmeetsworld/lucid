# The new boy turning and walking: his approved front on the game's own drawing code (ten.py, rend.py).
import stub,sys,os
import ten,rend
from ten import C,CH,Y,JM,NV,SO,SKT,H,CFG
sys.path.append('/home/user/lucid/forge/games/scape/art/boy-old-new')
import importlib.util as U
from PIL import Image,ImageDraw,ImageFont
D='/home/user/lucid/forge/games/scape/art/boy-old-new/'
for m in('sheet','face','fringe','sleeve','hand','sling'):
    s=U.spec_from_file_location(m,D+m+'.py');o=U.module_from_spec(s);sys.modules[m]=o;s.loader.exec_module(o)
boy=sys.modules['sling'].boy
JS=set(JM);A=ten.A_;A.clear()
for y in range(boy.height):
    for x in range(boy.width):
        q=boy.getpixel((x,y))
        if q[3]:A[x+C-9,y+CH-15]='%02x%02x%02x'%q[:3]

KNOT=sys.modules['sling'].S2
HW=ten.HW;_t0=ten._torso0
def torso(s,cfg,view,dy=0,hem=7,lean=0):
    if view in('f','dl','dr'):
        for (x,y),c in A.items():
            if Y(16)<=y<=Y(21) and (C-5<=x<=C+4 or x>=C+7):s.p(x,y+dy,c)
            if y==Y(22) and c in JS:s.p(x,y+dy,c)
        return
    if view in('b','ul','ur'):
        base=['.'*10,'2222222221','4433322221','4433322221','4433322221','0000000000']
        for x in range(C-5,C+5):
            for r in range(16,22):
                if r==16:
                    if C-4<=x<C+4:s.p(x,Y(r)+dy,HW[2])
                    continue
                t=0 if x in(C-5,C+4) or r==21 else 4 if x<C-3 else 3 if x<C+1 else 2 if x<C+3 else 1
                s.p(x,Y(r)+dy,HW[t])
        # the whole jumper lies across his back: wide, with a fold, down to the hip where it pokes out past his arm
        B={16:(3,'030'),17:(-1,'043330'),18:(-3,'04332210'),19:(-5,'043322210'),20:(-5,'33221110'),21:(-5,'322110'),22:(-5,'0000')}
        for r,(a,row) in B.items():
            for i,c in enumerate(row):s.p(C+a+i,Y(r)+dy,JM[int(c)])
        for r,a,row in((20,-8,'3'),(21,-9,'03'),(22,-9,'00')):
            for i,c in enumerate(row):s.p(C+a+i,Y(r)+dy,JM[int(c)])
        return
    q=-1 if view=='l' else 1;F=lambda f:C+f if q<0 else C-1-f
    _t0(s,dict(cfg,tied=None,neck=HW),view,dy,6)
    lit=(lambda t:t) if q<0 else (lambda t:{1:2,2:3,3:3}.get(t,t))
    # f counts from his chest (-4) to his back (3). near hip on his left, near shoulder on his right
    if q<0:top=dict(zip(range(-4,4),(18,19,20,20,20,19,18,17)))
    else:top=dict(zip(range(-4,4),(18,17,16,16,16,16,17,18)))
    for f,r0 in top.items():
        n=3 if f<1 else 4 if q<0 else 5
        for j in range(n+1):
            r=r0+j
            if r<=22:s.p(F(f),Y(r)+dy,JM[0 if j==n else lit(3 if j<2 else 2)] if j or f>0 else JM[4 if q<0 else 3])
    # the bulk of it on his back
    R={17:'0',18:'20',19:'310',20:'310',21:'20',22:'0'} if q<0 else {18:'0',19:'20',20:'20',21:'0'}
    for r,row in R.items():
        for i,c in enumerate(row):s.p(F(4+i),Y(r)+dy,JM[lit(int(c))])
def walk(no,h,d,col):
    cfg=CFG[no];v=ten.VIEW[d]
    if v in('l','r'):return ten._walk0(no,h,d,col)
    s=ten.G();dn=1 if col in(1,2,4) else 0;st=0 if col<3 or col==4 else 1 if col==3 else 2;bk=v in('b','ul','ur')
    ten.legsfront(s,cfg,int(st==1),int(st==2),bk)
    t=ten.G();torso(t,cfg,v,dn);ten.arms(s,dn-(st==2),dn-(st==1))
    for (x,y),c in t.g.items():s.p(x,y,c)
    ten.paste(s,headpix(v,cfg,h),0,dn);return s
JS=set(JM)
h0=H[1][1];OUT=h0[0];HAIR=set(h0)|{'85573a'};SK=set(SKT);SH='bd865c';MO='7a4630'
_hp=ten.headpix
def headpix(view,cfg,h,blink=False):
    M=_hp(view,cfg,h,blink)
    if view=='f':return M
    M=dict(M);q=-1 if view=='l' else 1;F=lambda k:C+int((k if q>0 else -k-1))
    if view in('dl','dr'):
        d=-2 if view=='dl' else 2
        for x in range(C-2+d,C+2+d):
            for y in(CH-3,CH-2):M[x,y]=SKT[3 if x<C+2 else 2]
        M[C+d,CH-2]=MO
    if view in('l','r'):
        for k in(3,4):M[F(k),CH-2]=SKT[3 if q<0 else 2]
        M[F(5),CH-2]=MO
    inn=lambda x,y:all((x+a,y+b) in M for a,b in((1,0),(-1,0),(0,1),(0,-1)))
    if view in('l','r','dl','dr'):
        O=dict(M)
        for (x,y),c in O.items():
            if c==OUT and y>=CH-9 and inn(x,y):M[x,y]=h[2] if O.get((x,y-1))in HAIR else c
        for (x,y),c in list(M.items()):            # soft shadow just under the fringe
            if c in SK and c!=SKT[0] and M.get((x,y-1)) in HAIR and y<CH-5:M[x,y]=SH
    for (x,y),c in list(M.items()):
        if c==h[3] and Y(3)<=y<=Y(5) and x<=C+1:M[x,y]='85573a'
    return M
for m in(rend,ten):m.headpix=headpix;m.torso=torso;m.walk=walk
def recol(im,J=None,S=None):
    """change the jumper and the socks"""
    m={}
    hx=lambda s:tuple(int(s[k:k+2],16) for k in(0,2,4))
    if J:m.update({hx(a):hx(b) for a,b in zip(JM,J)})
    if S:m.update({hx(a):hx(b) for a,b in zip(SO,S)})
    im=im.copy();p=im.load()
    for y in range(im.height):
        for x in range(im.width):
            if p[x,y][:3] in m and p[x,y][3]:p[x,y]=m[p[x,y][:3]]+(255,)
    return im
W=ten.walksheet(10,1);WW,WH=26,31
cell=lambda w,d,c:w.crop((c*WW,d*WH,c*WW+WW,d*WH+WH))
OR=['4a1b12','7e2f1b','b14e2f','d8603a','ee9468'];PU=['1e1930','2f284b','3f3562','4f4378','8070aa']      # PU = the trickster's coat, exactly
V=[('1','teal jumper, orange socks',None,None),('2','orange jumper, teal socks',OR,('3f7c84','24606c')),('3','teal jumper, purple socks',None,(PU[4],PU[3])),('4','purple jumper, teal socks',PU,('3f7c84','24606c'))]
def sheet(V,png,gif):
    k=6;b=Image.new('RGBA',(156,248),(210,205,190,255));b.alpha_composite(W);b.resize((936,1488),0).convert('RGB').save('/tmp/bp/walk2.png')
    F='/usr/share/fonts/opentype/inter/Inter-%s.otf'; ft=lambda z,b:ImageFont.truetype(F%('Bold' if b else 'Regular'),z)
    BG=(232,224,206);AL=(224,215,193);INK=(46,34,44);MUT=(118,104,98);SHD=(206,196,174)
    WS=[recol(W,j,s_) for _,_,j,s_ in V]
    P=660*len(V);o=Image.new('RGBA',(P,1500),BG);d=ImageDraw.Draw(o)
    def put(o,d,im,cx,b,K):
        d.ellipse((cx-9*K,b-2*K,cx+9*K,b+K),fill=SHD);u=im.resize((WW*K,WH*K),0);o.alpha_composite(u,(cx-13*K,b-29*K-K))
    for n,(a,t,_,_) in enumerate(V):
        x=n*660
        if n%2:d.rectangle((x,0,x+660,1500),fill=AL)
        z=Image.new('RGBA',(WW,WH));z.alpha_composite(recol(boy,V[n][2],V[n][3]),(4,3));put(o,d,z,x+330,690,21)
        d.text((x+330,730),a,font=ft(66,1),fill=INK,anchor='mt');d.text((x+330,815),t,font=ft(38,0),fill=INK,anchor='mt')
        for q,(dd,l) in enumerate(((5,'turned'),(3,'side'),(1,'back'))):
            put(o,d,cell(WS[n],dd,0),x+120+q*210,1165,8);d.text((x+120+q*210,1185),l,font=ft(28,0),fill=MUT,anchor='mt')
        for q,(dd,c) in enumerate(((0,3),(2,3),(1,5))):put(o,d,cell(WS[n],dd,c),x+120+q*210,1450,7)
    o.convert('RGB').save(D+png)
    # turning on the spot, then walking each way
    Fr=[];du=[];K=9
    def frame(dd,c):
        o=Image.new('RGBA',(len(V)*300,370),BG);d=ImageDraw.Draw(o)
        for n in range(len(V)):
            if n%2:d.rectangle((n*300,0,n*300+300,370),fill=AL)
            put(o,d,cell(WS[n],dd,c),n*300+150,295,K);d.text((n*300+150,315),V[n][0],font=ft(36,1),fill=INK,anchor='mt')
        return o.convert('RGB')
    for dd in(0,5,3,7,1,6,2,4):Fr.append(frame(dd,0));du.append(330)
    for dd in(0,3,1,2):
        for r in range(3):
            for c in(2,3,4,5):Fr.append(frame(dd,c));du.append(130)
    pal=Fr[0].quantize(200);Q=[f.quantize(palette=Image.merge('RGB',[c for c in Fr[0].split()]).quantize(255),dither=0) for f in Fr]
    Q[0].save(D+gif,save_all=True,append_images=Q[1:],duration=du,loop=0)

TS=('3f7c84','24606c')
O4=[('A','peach',['5a2420','a8503c','cf7353','ee9a76','ffc7a3'],TS),('B','terracotta',['43191a','843a2a','a94e37','c9674a','e69a7a'],TS),('C','crimson terracotta',['3a1018','741d2a','9c2c33','c2423d','e57b66'],TS),('D','all three at once',['4a1220','8e2232','c04a3a','e0734f','ffb891'],TS)]
if __name__=='__main__':
    sheet(V,'boy-sling-v0.1.png','boy-sling-turn-and-walk-v0.1.gif')
    sheet(O4,'boy-sling-oranges-v0.1.png','boy-sling-oranges-walk-v0.1.gif')
