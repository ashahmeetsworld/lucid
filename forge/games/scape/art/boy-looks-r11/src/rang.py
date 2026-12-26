import sys;sys.path[:0]=['/tmp/og11']
import five as F, j as J
from j import *
from place import *
os.chdir('/tmp/og11')
HA['n20r']=[
'......................',
'........oo............',
'.......o4oooooo.......',
'......o44333332oo.....',
'.....o4433333333oo....',
'....o443333333332oo...',
'...o443333333333221o..',
'...o433333333333221o..',
'...o433333233332221o..',
'...o3332333o1332o221oo',
'...o332o32o.o32oo2211o',
'...o32o..oo...oo.o1oo.',
'...o2o...........o1o..',
'....oo............o...']
def col(D,jm):return(D[0],jm,J.NV2,J.WS,D[4],None)
def soft(s):
    'rounder shoulders'
    b=CH+1
    for x in(C-8,C-7,C+6,C+7):s.g.pop((x,b),None)
    return s
def base(c,hair='n20',sf=0):
    old=J.HA['n20']
    J.HA['n20']=HA[hair]
    s=J.cut(c);J.HA['n20']=old
    jm=c[1];b=CH+1
    if sf:
        for x in(C-9,C-8,C+7,C+8):s.p(x,b,None);
        s.p(C-7,b,jm[0]);s.p(C+6,b,jm[0]);s.p(C-8,b+1,jm[0]);s.p(C+7,b+1,jm[0]);s.p(C-9,b+1,None);s.p(C+8,b+1,None)
        s.p(C-9,b+2,SKT[0] if 0 else jm[0]);
    return s
def sleeve(s,r):
    'one of the sleeves he cut off, tied round his neck: one roll, a tail on his left'
    y=CH-1
    s.map(C-7,y,['..oo443322oo..','.o4443333222o.','o444333332221o','.oooooooo43oo.','.......oo43o..','........o43o..','........o32o..','.........oo...'],R(r))
    return s
def slim(s):
    'shoulders and arms one pixel closer each side'
    g=dict(s.g)
    for y in range(CH+1,CH+12):
        L=[x for x in range(C-10,C-3)];Rr=[x for x in range(C+9,C+2,-1)]
        for x in L:
            v=g.get((x-1,y));s.p(x,y,v) if v else s.g.pop((x,y),None)
        for x in Rr:
            v=g.get((x+1,y));s.p(x,y,v) if v else s.g.pop((x,y),None)
    return s
def v1(c,r):return sleeve(base(c),r)
def v2(c,r):return sleeve(slim(base(c,'n20r',1)),r)
def v3(c,r):return base(c,'n20r',1)
if __name__=='__main__':
    D=F.D;K=12;W=1800;V=[lambda c,r:J.cut(c),v1,v2];X=(230,680,1130,1580);RH=880
    o=Image.new('RGBA',(W,110+2*RH),BG);d=ImageDraw.Draw(o)
    for x,t in zip(X,('The Ranger, Act 1','Him now','A','B')):d.text((x,40),t,font=ft(38,'Bold'),fill=INK,anchor='mt')
    for q,jm in enumerate((J.RU,J.WB)):
        y=110+q*RH
        if q==0:d.rectangle((0,y,W,y+RH),fill=(224,215,193))
        for n,x in enumerate(X):
            i=F.fr('ranger') if n==0 else V[n-1](col(D,jm),jm).img()
            i=i.crop(i.getbbox());s=Image.new('RGBA',i.size,(30,26,40,255));s.putalpha(i.getchannel('A'))
            shadow(d,x,y+435,17,K)
            for z,b in((i,y+440),(s,y+850)):
                u=up(z,K if z is i else 10);o.alpha_composite(u,(x-u.width//2+(15 if n==0 else 0),b-u.height))
    o.convert('RGB').save('like-the-ranger-v0.1.png')
