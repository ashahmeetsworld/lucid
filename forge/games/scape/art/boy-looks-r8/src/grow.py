import sys,os;sys.path[:0]=['/tmp/boy/r8','/tmp/boy']
import six as X
from six import *
os.chdir('/tmp/boy/r8')
NVD=ramp('2c3654');FD=ramp('c98a52');MT=ramp('7cc4a4');CHAR=ramp('4a4a58');BRN=ramp('5a4438');OLV=ramp('5c6048');BT=ramp('5c3c2a');RDW=ramp('a83c30')
SKT=SK['tan']
HA['w15']=HA['windy']
HA['w20']=['.............oo..oo...','........oo..o3o.o3o...','......oo33oo332o32o...','....oo4333333333322oo.','...o4433333333332221o.','...o43333333333322221o','..o443333333333322221o','..o4333333323332221oo.','..o33332333o1332o21o..','..o333oo32o.o32o221o..','..o32o..........o21o..','..o21o..........o21o..','...oo............oo...']
def grown(top,sl,trunk,legs,sh,pants,shoe,pat=None,neck=None,cuff=None,hand=SKT,odd=None):
    'sl = sleeve rows, sh = shoulder half width; returns S'
    s=S();b0=CH+1;hip=b0+trunk
    for y in range(hip-1,hip+legs):
        for a in(C-5,C):
            for i in range(5):s.p(a+i,y,pants[0 if i in(0,4) else 3 if i==1 and a<C else 2 if i<3 else 1])
    y=hip+legs
    s.map(C-6,y,['o43321o43321o'[:6]+'o43321','oo111ooo111o'],R(shoe))
    n=trunk+1
    for sd in(-1,1):
        for j in range(n+1):
            r=(odd if odd and sd<0 else top) if j<sl else hand
            X_=[C-sh-3+i for i in range(4)] if sd<0 else [C+sh-1+i for i in range(4)]
            if j==0:X_=X_[1:] if sd<0 else X_[:-1]
            for i,x in enumerate(X_):
                ed=(i==0) if sd<0 else (i==len(X_)-1)
                t=0 if ed or j==n else (4 if sd<0 and i==1 else 3 if sd<0 else 1 if i==len(X_)-2 else 2)
                c=r[t]
                if cuff and j==sl-1 and not ed:c=(cuff[0] if sd<0 else cuff[1])[3 if sd<0 else 2]
                s.p(x,b0+j,c)
    for j in range(trunk):
        for x in range(C-sh,C+sh):
            ed=x in(C-sh,C+sh-1)
            t=0 if (ed and j) or j==trunk-1 else 4 if x<C-sh+2 else 3 if x<C+1 else 2 if x<C+sh-2 else 1
            c=top[t]
            if pat and not(ed and j) and j<trunk-1:c=pat(x-C,j,t) or c
            s.p(x,b0+j,c)
    if neck:
        for x in range(C-2,C+2):s.p(x,b0,neck[3 if x<C else 2])
    return s
def tie(s,y,sh,r):
    w=2*sh
    s.map(C-sh-1,y,['.o44'+'3'*(w-6)+'22o.','o4443'+'3'*(w-6)+'22o','oo443'+'o'*(w-3),'.o4oo3o','.o4oo3o','.o4o.oo','.oo'],R(r))
def headon(s,hk,mouth,brow='up',look=0,old=False,h=HB):
    t=S();fin(t,SKT,h,hk,brow=brow,mouth=mouth,x=('freck',),look=look)
    if old:
        # one row more jaw, squarer
        g={}
        for (x,y),c in t.g.items():g[x,y-1 if y<CH-1 else y]=c
        for x in range(W):
            if (x,CH-1) in t.g:g[x,CH-2]=t.g[x,CH-1]
        for x in range(C-7,C+7):
            q=g.get((x,CH-3))
            if q and x in(C-6,C+5):g[x,CH-2]=SKT[0]
        for x in range(C-5,C+5):
            for y in(CH-2,CH-1):
                if g.get((x,y)) in SKT[2:]:g[x,y]='b98a68' if x<C+1 else 'a47656'
        t.g=g
    s.g.update(t.g);return s
def openj(inner,j):   # jacket open over inner
    return lambda x,y,t: (inner[3 if x<0 else 2] if -2<=x<2 else j[0] if x in(-3,2) else None)
def tie2(s,y,sh):
    tie(s,y,sh,OR)
    r={OR[t]:CRM[t] for t in range(5)}   # the hanging front sleeve is the odd cream one
    for yy in range(y+2,y+7):
        for x in range(C-sh-1,C-sh+3):
            if s.g.get((x,yy)) in r:s.p(x,yy,r[s.g[x,yy]])
CRM=ramp('e6dac0');CF=ramp('d2c4a6')
band=lambda x,j,t:TL[3 if x<1 else 2] if j==3 else None
def ten(s,hk='windy',h=HB):
    fin(s,SKT,h,hk,brow='up',mouth='tooth',x=('freck',),look=1);return s
def a10():
    s=S();bd(s,SKT,CRM,lambda x,j,q:band(x,j,q) if x<5 else None,'over',7,1,'round',NV,0,RD,flare=1)
    r={CRM[t]:OR[t] for t in range(5)}
    for x in range(C-9,C-5):
        for y in range(CH+1,CH+11):
            if s.g.get((x,y)) in r:s.p(x,y,r[s.g[x,y]])
    for y in range(CH+2,CH+9):
        for x in(C+5,C+6):s.p(x,y,TL[2] if y==CH+4 else CRM[3 if x==C+5 else 2])
    s.map(C-8,CH+8,['o43o','o43o','.oo.'],R(OR));s.map(C+4,CH+8,['o32o','.oo.'],R(CRM))
    return ten(s)
def a15():
    return headon(grown(CRM,9,8,4,5,NVD,RD,pat=band,odd=OR),'w15','smile',look=1)
def a20():
    p={(2,5):4,(3,5):3,(2,6):3,(3,6):2}
    s=grown(CF,6,9,5,6,CHAR,BT,neck=CHAR,pat=lambda x,j,t:NV[p[x,j]] if (x,j) in p else band(x,j,t),odd=FD)
    return headon(s,'w20','side',brow='up',old=True)
def b10():
    s=v1();old=v1().g
    r={OR[t]:CRM[t] for t in range(5)}
    for y in range(CH+6,CH+10):
        for x in range(C-6,C-2):
            if s.g.get((x,y)) in r:s.p(x,y,r[s.g[x,y]])
    for y in range(CH-18,CH+1):
        for x in range(W):s.g.pop((x,y),None)
    return ten(s)
def b15():
    s=grown(NVD,9,8,4,5,ramp('4e4650'),RD,pat=openj(MT,NVD));tie2(s,CH+6,5)
    return headon(s,'w15','smile',look=1)
def b20():
    s=grown(ramp('4f6e74'),5,9,5,6,BRN,BT,neck=SKT,cuff=(ramp('7d9a9c'),)*2);tie2(s,CH+7,6)
    return headon(s,'w20','side',brow='up',old=True)
def c10():
    s=S();bd(s,SKT,OR,None,'over',7,1,'round',NV,1,RD,flare=1)
    r={OR[t]:CRM[t] for t in range(5)}
    for x in range(C-9,C-5):
        for y in range(CH+1,CH+11):
            if s.g.get((x,y)) in r:s.p(x,y,r[s.g[x,y]])
    s.map(C-8,CH+8,['o43o','o43o','.oo.'],R(CRM));s.map(C+4,CH+8,['o32o','.oo.'],R(OR))
    for x in range(C-2,C+2):s.p(x,CH+1,TL[2])
    return ten(s,'choppy')
def c15():
    s=grown(NVD,8,8,4,5,ramp('4e4650'),RD,pat=openj(OR,NVD),cuff=(CRM,OR))
    for x in range(C-2,C+2):s.p(x,CH+8,OR[1])
    return headon(s,'w15','smile',look=1)
def c20():
    s=grown(OLV,9,9,5,6,CHAR,BT,neck=FD,cuff=(CF,FD),pat=lambda x,j,t:(OLV[0] if x==0 else FD[3] if j==1 and x==-1 else None))
    for x in range(C-5,C+5):s.p(x,CH+9,FD[3 if x<C else 2]);s.p(x,CH+10,FD[0])
    return headon(s,'w20','side',brow='up',old=True)
ROWS=[('1. He wears it','Too big at 10, fits at 15, faded and mended at 20.',a10,a15,a20),('2. Round his waist','Over a tee at 10, a city jacket at 15, rolled sleeves at 20.',b10,b15,b20),('3. Under everything','Just the jumper at 10, under a jacket at 15, under a work coat at 20.',c10,c15,c20)]
if __name__=='__main__':
    W2=1500;o=Image.new('RGBA',(W2,2460),BG);d=ImageDraw.Draw(o)
    d.text((60,42),'A and F mixed, with a tiny bit of B',font=ft(48,'Bold'),fill=INK);d.text((62,104),'v1.3 draft. One jumper with an odd sleeve, three ways to grow up with it.',font=ft(26),fill=MUT)
    for r,(t,u,e,f,g) in enumerate(ROWS):
        by=650+r*580
        d.text((60,by-490),t,font=ft(34,'Bold'),fill=INK);d.text((60,by-446),u,font=ft(24),fill=MUT)
        for n,im in enumerate((e().img(),f().img(),g().img())):
            cx=290+n*460;k=11;shadow(d,cx,by-6,17,k);pl(o,cut(im),cx,by,k)
            d.text((cx,by+22),['10','15','20'][n],font=ft(26,'Bold'),fill=MUT,anchor='ma')
    d.text((60,1900),'With the crew',font=ft(34,'Bold'),fill=INK)
    q=['trickster',a10,a15,a20,'breaker',b10,b15,b20,'striker']
    for n,z in enumerate(q):
        cx=130+n*157;by=2220;shadow(d,cx,by-4,17,5)
        if isinstance(z,str):put(o,crew(z),cx,by,5)
        else:pl(o,cut(z().img()),cx,by,5)
    o.crop((0,0,W2,2290)).convert('RGB').save('growing-up-v1.3.png')
