import sys,os;sys.path[:0]=['/tmp/boy/r8','/tmp/boy'];os.chdir('/tmp/boy')
from boards import *
from boy8 import *
import boy8 as b
os.chdir('/tmp/boy/r8')
HA['wmir']=[r[::-1].translate(str.maketrans('421','233')) for r in HA['windy']]
HA['tuft']=['......................','.........oo...oo......','.......oo3o.oo3o......','.....oo4333o332oo.....','....o44333333332ooo...','...o4433333333332221o.','..oo4333333333332221o.','.o44333333333333222oo.','..o4333333233332221o..','..o33332333o332o221o..','...o33oo32o.o32oo1o...','...o2o..oo...oo..1o...','...oo.............o...']
HA['fluff']=['......................','.......oo...oo..oo....','.....oo43ooo33oo32o...','...oo44333333333322o..','..o443333333333333221o','..oo43333333333332221o','.o443333333333333222o.','.o4333333333333332221o','..o33333233332332221o.','.o4332333o332o33222oo.','.o332oo32oooooo32o21o.','..o2o..oo.......oo21o.','...o.............oo...']
HB=ramp('6e452c',o='2a1710');CH_=ramp('7c5236',o='301a10');DK=ramp('4a3026',o='1e120e');SD=ramp('a87c4a',o='3e2716')
OR=ramp('e08a3c');CR=ramp('f0e6d0');NV=ramp('35456a');RD=ramp('c8402e');TL=ramp('3f7f8c');GR=ramp('4a7a72')
def bd(*a,**k):return b.body(*a,**k)
def v1():
    s,sk,h=base('tan',HB)
    bd(s,sk,CR,lambda x,j,q:TL[3 if x<1 else 2] if j==2 and abs(x)>4 else None,'short',7,0,'round',NV,0,RD)
    for x in range(C-2,C+2):s.p(x,CH+1,TL[2])
    for y in(CH+6,CH+7):
        for x in range(C-5,C+5):s.p(x,y,NV[0 if x in(C-5,C+4,C-1,C) and y>CH+6 or x in(C-5,C+4) else 3 if x<C else 2])
    s.map(C-6,CH+4,['.o44333322o.','o4443333222o','oo443ooooooo','.o4oo3o.....','.o4o.oo.....','.oo.........'],R(OR))
    fin(s,sk,h,'windy',brow='up',mouth='tooth',x=('freck',));return s
def v2():
    s,sk,h=base('tan',CH_)
    def pat(x,j,q):
        if j==6:return OR[2 if x<2 else 1]
    bd(s,sk,OR,None,'over',7,1,'round',NV,1,ramp('e8e0d0'),flare=1)
    for x in(C-8,C-7,C-6,C+5,C+6,C+7):s.p(x,CH+9,OR[0])
    s.p(C-7,CH+9,OR[3]);s.p(C-6,CH+9,OR[2]);s.p(C-7,CH+10,OR[0]);s.p(C-6,CH+10,OR[0])
    for x in range(C-2,C+2):s.p(x,CH+1,CR[4 if x<C else 2])
    fin(s,sk,h,'fluff',brow='flat',mouth='tooth',x=('freck',),look=1);return s
def v3():
    s,sk,h=base('tan',DK);y=ramp('e6b450')
    p={(0,3):4,(1,3):3,(2,3):3,(0,4):3,(1,4):3,(2,4):2,(0,5):3,(1,5):2,(2,5):2}
    pat=lambda x,j,q:ramp('4f78b0')[p[x,j]] if (x,j) in p else None
    bd(s,sk,y,pat,'short',7,0,'round',ramp('3e5a58'),1,ramp('8a4a34'))
    fin(s,sk,h,'wmir',brow='up',mouth='tooth',x=('freck',));return s
def v4():
    s,sk,h=base('olive',SD)
    bd(s,sk,CR,lambda x,j,q:RD[3 if x<0 else 2] if j%2 else None,'long',7,0,'round',ramp('8a5a3a'),0,RD)
    for sd in(-1,1):
        for j in range(3):
            for x in(range(C-8,C-4) if sd<0 else range(C+4,C+8)):
                if (x,CH+1+j) in s.g:s.p(x,CH+1+j,GR[0 if x in(C-8,C-7,C+6,C+7) and(x in(C-8,C+7) or j==0 or (x in(C-7,C+6))) else (3 if sd<0 else 1)])
    for j in range(7):
        for x in range(C-5,C+5):
            if j or not -2<=x-C<2:s.p(x,CH+1+j,GR[0 if x in(C-5,C+4) and j or j==6 else 4 if x<C-3 else 3 if x<C+1 else 2 if x<C+3 else 1])
    for x in range(C-2,C+2):s.p(x,CH+1,CR[4 if x<C else 2])
    fin(s,sk,h,'tuft',brow='up',mouth='tooth',x=('freck',));return s
def v5():
    s,sk,h=base('tan',HB);u=ramp('5b7fb4')
    bd(s,sk,u,None,'rolled',7,1,'none',ramp('c8a878'),1,RD)
    for x in range(C-3,C+3):s.p(x,CH+1,u[1])
    s.map(C-1,CH+1,['ww','wv'],{'w':'fbf4e4','v':'d8ccb4'})
    fin(s,sk,h,'curls',brow='up',mouth='tooth',x=('blush',),look=0);return s
def v6():
    s,sk,h=base('tan',CH_);k=ramp('e2d6bc')
    def pat(x,j,q):
        if -5<x<4 and j in(3,) :return TL[3 if x<1 else 2]
    bd(s,sk,k,pat,'long',8,1,'round',NV,0,ramp('7a4c30'))
    r={k[t]:OR[t] for t in range(5)}
    for j in range(1,7):
        for x in(C+5,C+6):s.p(x,CH+1+j,TL[2] if j==3 else k[3 if x==C+5 else 2])
    for j in range(9):
        for x in range(C-9,C-5):
            q=s.g.get((x,CH+1+j))
            if q in r:s.p(x,CH+1+j,OR[0] if q==k[0] else OR[4 if q==k[4] else 3])
        if s.g.get((C-5,CH+1+j))==k[0] and 0<j<7:s.p(C-5,CH+1+j,OR[0])
    s.p(C-7,CH+7,OR[2]);s.p(C-6,CH+7,OR[2])
    fin(s,sk,h,'choppy',brow='up',mouth='tooth',x=('freck',),look=1);return s
V=[v1,v2,v3,v4,v5,v6]
N=[('Jumper round his waist','your pick, drawn cleaner'),('The jumper on','miles too big, sleeves past his hands'),('The patch','mustard tee, mended with blue'),('Two tops','stripy sleeves poking out of his tee'),('Back to front',"T-shirt on backwards, tag showing"),('One odd sleeve','Nana ran out of the right wool')]
def cut(i):return i.crop((0,i.getbbox()[1],44,i.getbbox()[3]))
def pl(o,i,cx,by,k):
    j=up(i,k);o.alpha_composite(j,(cx-20*k,by-j.height))
if __name__=='__main__':
    A=[f().img() for f in V]
    W=1500;o=Image.new('RGBA',(W,2060),BG);d=ImageDraw.Draw(o)
    d.text((60,42),'Six more, grown from 6 with the grin',font=ft(48,'Bold'),fill=INK);d.text((62,104),'v1.2 draft. Age 10. Empty hands.',font=ft(26),fill=MUT)
    for n in range(6):
        cx=270+n%3*480;by=610+n//3*580
        shadow(d,cx,by-6,17,14);pl(o,cut(A[n]),cx,by,14)
        d.text((cx-215,by-450),'ABCDEF'[n],font=ft(46,'Bold'),fill=INK)
        d.text((cx,by+28),N[n][0],font=ft(32,'Bold'),fill=INK,anchor='ma');d.text((cx,by+70),N[n][1],font=ft(23),fill=MUT,anchor='ma')
    d.text((60,1330),'With the crew and in the game',font=ft(36,'Bold'),fill=INK)
    for n,q in enumerate([0,1,'trickster',2,3,'breaker',4,5,'striker']):
        cx=130+n*157;by=1620;shadow(d,cx,by-4,17,5)
        if isinstance(q,int):pl(o,cut(A[q]),cx,by,5)
        else:put(o,crew(q),cx,by,5)
    g=Image.open('/mnt/project-files/scape/art/outlands-v3/shots/stones-11.png').convert('RGBA').resize((427,267),0).crop((106,72,336,130)).copy()
    for i,(x,y) in enumerate([(24,40),(59,44),(94,42),(129,44),(164,42),(199,40)]):
        s=Image.new('RGBA',g.size);ImageDraw.Draw(s).ellipse((x-9,y-3,x+8,y+2),fill=(10,30,20,80));g.alpha_composite(s)
        q=cut(A[i]);g.alpha_composite(q,(x-20,y-q.height+1))
    o.alpha_composite(up(g,6),(60,1670))
    o.convert('RGB').save('six-more-v1.2.png')
