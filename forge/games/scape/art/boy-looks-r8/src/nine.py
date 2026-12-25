import sys,os;sys.path[:0]=['/tmp/boy/r8','/tmp/boy']
from grow import *
os.chdir('/tmp/boy/r8')
OG=ramp('ea8a34');YL=ramp('f0bc48');BL=ramp('6a92c8');CM=ramp('efe4cc');NV2=ramp('35456a');SG=ramp('6fa07c');BK=ramp('c8463a');TN=ramp('b48a5c');WH=ramp('e8e0d0');HW=ramp('f6ecd6');SDY=ramp('a87c4a',o='3e2716')
def rec(s,xs,ys,a,b):
    r={a[t]:b[t] for t in range(5)}
    for x in xs:
        for y in ys:
            if s.g.get((x,y)) in r:s.p(x,y,r[s.g[x,y]])
def worn(jm,left,pants,shoe,hk,h,pat=None,bare=0,neck=None,right=None,face=dict(brow='up',mouth='tooth',look=1),long=1):
    s=S();bd(s,SKT,jm,(lambda x,j,q:pat(x,j) if x<5 else None) if pat else None,'over',7,1,'round',pants,bare,shoe,flare=1)
    R2=right or jm
    # right sleeve: lit enough to read as the same wool
    for y in range(CH+2,CH+9):
        for x in(C+5,C+6):
            c=R2[3 if x==C+5 else 2]
            if pat and not right:c=pat(-1 if x==C+5 else 2,y-CH-1) or c
            s.p(x,y,c)
    if right:
        for y in range(CH+1,CH+10):
            if (C+7,y) in s.g:s.p(C+7,y,R2[0])
        s.p(C+5,CH+1,R2[2]);s.p(C+6,CH+1,R2[0])
    if left:
        for y in range(CH+2,CH+9):
            s.p(C-8,y,left[0]);s.p(C-7,y,left[4]);s.p(C-6,y,left[3])
        s.p(C-7,CH+1,left[0]);s.p(C-6,CH+1,left[4])
        s.p(C-7,CH+9,left[0]);s.p(C-6,CH+9,left[0]);s.p(C-8,CH+9,None)
    L_=left or jm
    for x,t in((C-8,0),(C-7,2),(C-6,1)):s.p(x,CH+7,L_[t])
    for x,t in((C+5,1),(C+6,1),(C+7,0)):s.p(x,CH+7,R2[t])
    for y in(CH+8,CH+9):
        for x in(C-8,C+7):s.p(x,y,None)
    s.map(C-8,CH+8,['.43','.oo'],{'4':SKT[4],'3':SKT[3],'o':SKT[0]});s.map(C+5,CH+8,['32','oo'],{'3':SKT[3],'2':SKT[2],'o':SKT[0]})
    if long:s.map(C+4,CH+7,['o32o','o32o','.oo.'],R(R2))
    if neck:
        for x in range(C-2,C+2):s.p(x,CH+1,neck[3 if x<C else 2])
    fin(s,SKT,h,hk,x=('freck',),**face);return s
def waist(tee,trim,jm,odd,pants,shoe,hk,h,face=dict(brow='up',mouth='tooth',look=0)):
    s=S();bd(s,SKT,tee,lambda x,j,q:trim[3 if x<1 else 2] if j==2 and abs(x)>4 else None,'short',7,0,'round',pants,0,shoe)
    for x in range(C-2,C+2):s.p(x,CH+1,trim[2])
    for y in(CH+6,CH+7):
        for x in range(C-5,C+5):s.p(x,y,pants[0 if x in(C-5,C+4) or x in(C-1,C) and y>CH+6 else 3 if x<C else 2])
    s.map(C-6,CH+4,['.o44333322o.','o4443333222o','oo443ooooooo','.o4oo3o.....','.o4o.oo.....','.oo.........'],R(jm))
    if odd:rec(s,range(C-6,C-2),range(CH+6,CH+10),jm,odd)
    fin(s,SKT,h,hk,x=('freck',),**face);return s
MI=ramp('78c2a2');PM=ramp('8a5a86');RU=ramp('d8603a');JN=ramp('4f6296')
three=[RU,RU,YL,YL,MI,MI,MI]
SIDE=dict(brow='up',mouth='tooth',look=1)
P=[
 ('Blue and orange',"A, in the blue you liked",lambda:waist(BL,CM,OG,None,TN,RD,'windy',HB)),
 ('Yellow, orange arm','F, bright and warm',lambda:worn(YL,OG,NV2,RD,'choppy',CH_)),
 ('Orange, mint arm','F with a bit of B',lambda:worn(OG,MI,JN,RD,'windy',HB,neck=CM)),
 ('Hen colours','F: white, blue arm, red neck, yellow hem',lambda:worn(HW,BL,NV2,RD,'fluff',SDY,neck=BK,pat=lambda x,j:YL[3 if x<1 else 2] if j>4 else None)),
 ('Hen colours, tied on','A: blue tee, white jumper',lambda:waist(BL,BK,HW,YL,TN,RD,'choppy',SDY,SIDE)),
 ('Mint, cream arm','F: mint, jeans, red shoes',lambda:worn(MI,HW,JN,RD,'windy',HB,neck=CM)),
 ('Mint and plum','A: mint tee, plum jumper',lambda:waist(MI,CM,PM,None,JN,ramp('7a4c30'),'wmir',DK)),
 ('Rust, plum arm','F: rust, blue neck, jeans',lambda:worn(RU,PM,JN,ramp('7a4c30'),'tuft',HB,neck=BL)),
 ('Leftover wool','three scraps: rust, yellow, mint',lambda:worn(YL,None,JN,RD,'windy',CH_,pat=lambda x,j:three[min(j,6)][4 if x<-3 else 3 if x<1 else 2])),
]
import colorsys
def lift(name):
    q=crew(name).convert('RGBA');p=q.load();w,h=q.size
    top=q.getbbox()[1];n=0
    for y in range(h):
        for x in range(w):
            r,g,b_,a=p[x,y]
            if not a:continue
            H,S_,V=colorsys.rgb_to_hsv(r/255,g/255,b_/255);H*=360
            low=y>top+13
            if name=='ranger' and low and 45<H<100 and S_>.25:H,S_,V=112,.52,min(.82,V*1.45)
            elif name=='mender' and low and 25<H<60 and .1<S_<.45 and V>.5:H,S_,V=45,.66,min(.97,V*1.12)
            elif name=='controller' and low and 210<H<250 and S_>.3 and V<.45:H,S_,V=268,.5,min(.7,V*1.75)
            else:continue
            p[x,y]=tuple(int(c*255) for c in colorsys.hsv_to_rgb(H/360,S_,V))+(a,);n+=1
    return q
if __name__=='__main__':
    A=[f().img() for _,_,f in P]
    W=1500;o=Image.new('RGBA',(W,2900),BG);d=ImageDraw.Draw(o)
    d.text((60,42),'Nine mixes of A and F',font=ft(48,'Bold'),fill=INK);d.text((62,104),'v1.4 draft. Age 10. A tiny bit of B. Brighter, so he can hold his own in the party.',font=ft(26),fill=MUT)
    for n in range(9):
        cx=270+n%3*480;by=560+n//3*500;shadow(d,cx,by-6,17,12);pl(o,cut(A[n]),cx,by,12)
        d.text((cx-215,by-380),str(n+1),font=ft(44,'Bold'),fill=INK)
        d.text((cx,by+24),P[n][0],font=ft(30,'Bold'),fill=INK,anchor='ma');d.text((cx,by+62),P[n][1],font=ft(22),fill=MUT,anchor='ma')
    y=1700;d.text((60,y),'Where he sits in the party',font=ft(38,'Bold'),fill=INK)
    d.text((60,y+50),'Nobody has orange or yellow as their main colour. That is the gap he can fill.',font=ft(25),fill=MUT)
    R_=[(2,0,'With 3, the party as it is now'),(3,0,'With 4, the party as it is now'),(2,1,'An idea, not a change: 3, with three friends brightened so all seven read as a rainbow')]
    for r,(i,l,t) in enumerate(R_):
        by=y+375+r*300
        d.text((60,by-245),t,font=ft(26,'Bold'),fill=INK)
        for n,z in enumerate(['breaker',i,'mender','ranger','striker','controller','trickster']):
            cx=150+n*202;shadow(d,cx,by-4,17,6)
            if isinstance(z,int):pl(o,cut(A[z]),cx,by,6)
            else:put(o,lift(z) if l and z in('ranger','mender','controller') else crew(z),cx,by,6)
    o.crop((0,0,W,y+375+2*300+50)).convert('RGB').save('nine-mixes-v1.4.png')
