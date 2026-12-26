import sys,os;sys.path[:0]=['/tmp/boy/r8','/tmp/boy']
from nine import *
os.chdir('/tmp/og11')
# hair: Nana's cut gone messy (10), nobody cuts it (15), he cuts it himself (20). Same way it falls, same bit at the back.
HA['n10']=HA['windy']
HA['n15']=[
'.............oo..oo...',
'........oo..o3o.o3o...',
'......oo33oo332o32o...',
'....oo4333333333322oo.',
'...o4433333333332221o.',
'..oo43333333333322221o',
'..o443333333333322221o',
'..o4333333323332221oo.',
'..o43332333333322221o.',
'..o3332o333o1332o221o.',
'..o332oo32o.o32o.o21o.',
'..o32o.o2o...oo..o21o.',
'..o21o..o........o1o..',
'...oo............o1o..',
'..................o...']
HA['n20']=[
'......................',
'......................',
'........oo...oo..oo...',
'......oo33ooo3o.o3o...',
'....oo44333332oo32o...',
'...o4433333333332221o.',
'...o443333333333322oo.',
'...o43333333233322o...',
'...o3332333o1332o21o..',
'...o33oo32o.o32oo1o...',
'...o2o..oo...oo..1o...',
'...oo.............o...']
def skin_hand(s,x,y):s.p(x,y,SKT[3]);s.p(x,y+1,SKT[0])
def tied(s,b,sh,r,cuff,big=1):
    '''jumper tied low: band, small knot just off centre, two thin sleeves of uneven length in front, back of it behind his legs, hands on top'''
    w=2*sh;keep={}
    hy=CH+(9 if big else 8)          # hand rows
    for y in range(CH+4,hy+1):
        for x in range(C-sh-3,C+sh+3):
            c=s.g.get((x,y))
            if c in SKT and not(C-sh<=x<C+sh) and (big or x<C or y<CH+6):keep[x,y]=c
    n=6 if big else 5
    for j in range(2,n):
        for x,t in((C-sh-1,0),(C-sh,2),(C-sh+1,1),(C+sh-2,1),(C+sh-1,1),(C+sh,0)):
            s.p(x,b+j,r[0] if j==n-1 else r[t])
    s.map(C-sh-1,b,['o44'+'3'*(w-5)+'22oo','o443'+'3'*(w-5)+'22o','o'*(w+2)],R(r))
    s.map(C-1,b-(0 if big else 0),['.o44o......','.o332oo....','oo3oo32o...','o3o.o332o..','o2o..o332o.','ooo...o332o','......o332o','......oo2oo'] if big else
                ['.o44o.....','.o332oo...','oo3oo32o..','o2o.o332o.','ooo..o332o','.....o332o','......o22o','......oooo'],R(r))
    s.g.update(keep)
def pat_of(p):
    return {None:None,'stripe':lambda x,j:TL[3 if x<1 else 2] if j==3 else None}[p]
def ten(c):
    tee,jm,pants,shoe,trim,pt=c
    s=S();bd(s,SKT,tee,None,'short',7,0,'round',pants,0,shoe)
    for x in range(C-2,C+2):s.p(x,CH+1,trim[2])
    for y in(CH+6,CH+7):
        for x in range(C-5,C+5):s.p(x,y,pants[0 if x in(C-5,C+4) or x in(C-1,C) and y>CH+6 else 3 if x<C else 2])
    tied(s,CH+4,5,jm,trim,0)
    fin(s,SKT,HB,'n10',brow='up',mouth='tooth',x=('freck',),look=0);return s
def fifteen(c):
    tee,jm,pants,shoe,trim,pt=c;f=pat_of(pt)
    s=grown(jm,9,8,4,5,pants,shoe,neck=tee,pat=(lambda x,j,t:f(x,j)) if f else None)
    for x in range(C-5,C+5):          # ribbed hem and cuffs
        if x not in(C-5,C+4):s.p(x,CH+7,jm[2 if x%2 else 3] if x<C else jm[1 if x%2 else 2])
    if f:
        for x in(C-7,C-6):s.p(x,CH+4,TL[3])
        for x in(C+5,C+6):s.p(x,CH+4,TL[2])
    for x,t in((C-8,0),(C-7,4),(C-6,3),(C-5,0)):s.p(x,CH+9,SKT[t]);s.p(x,CH+10,SKT[0] if C-8<x<C-5 else None)
    for x,t in((C+4,0),(C+5,2),(C+6,1),(C+7,0)):s.p(x,CH+9,SKT[t]);s.p(x,CH+10,SKT[0] if C+4<x<C+7 else None)
    return headon(s,'n15','smile',look=1)
def older(s):
    t=headon(s,'n20','smile',brow='up',look=1,old=True)
    for (x,y),c in list(t.g.items()):
        if c in('b98a68','a47656'):t.g[x,y]=SKT[3] if c=='b98a68' else SKT[2]
    return t
def cut(c):
    'too small: sleeves cut off rough, tight and short, the tee shows at the arms and well under the hem'
    tee,jm,pants,shoe,trim,pt=c;f=pat_of(pt)
    s=grown(tee,6,9,5,6,pants,shoe)
    b=CH+1
    for j in range(0,7):
        for x in range(C-6,C+6):
            ed=x in(C-6,C+5)
            if j==6:
                if not ed:s.p(x,b+j,jm[0])
                continue
            t=0 if ed and j else 4 if x<C-4 else 3 if x<C+1 else 2 if x<C+4 else 1
            q=jm[t]
            if f and not ed and j==3:q=TL[3 if x<C else 2]
            s.p(x,b+j,q)
    for x in range(C-2,C+2):s.p(x,b,jm[1])          # high crew neck
    # what is left of the sleeves: rough stubs, uneven, with a loose thread
    for x,j,t in((C-7,0,4),(C-8,0,0),(C-8,1,4),(C-7,1,3),(C-9,1,0),(C-8,2,3),(C-7,2,2),(C-7,3,3),(C-8,3,0),(C-7,4,0),
                 (C+6,0,2),(C+7,0,0),(C+6,1,2),(C+7,1,1),(C+8,1,0),(C+6,2,1),(C+7,2,0),(C+6,3,0)):s.p(x,b+j,jm[t])
    return hands(older(s),6)
def hands(s,sh):
    y=CH+10
    for x in(C-sh-2,C-sh-1):s.p(x,y-1,SKT[4 if x==C-sh-2 else 3])
    return s
def waist20(c):
    tee,jm,pants,shoe,trim,pt=c
    s=grown(tee,5,9,5,6,pants,shoe,neck=trim)
    tied(s,CH+7,6,jm,trim,1)
    return older(s)
WS=ramp('ccd0d8');CR=ramp('e2d6bc');TE=ramp('4f8f86');PL=ramp('7d3d5e');OS=ramp('e08a3c');BR=ramp('7a4c30');WB=ramp('5b7fb4');MT2=ramp('78c2a2')
#      tee jumper pants shoe trim pattern
SET=[('Mint over white','4, 8',(HW,MI,JN,RD,HW,None)),
 ('Rust over washed blue','5, 12',(WB,RU,NV2,WS,HW,None)),
 ('Cream stripe over washed blue','11c, 12',(WB,CR,NV2,OS,TE,'stripe')),
 ('Washed blue over white','3, 23',(HW,WB,TN,RD,HW,None)),
 ('Yellow over teal','1, 13',(TE,YL,NV2,BR,HW,None)),
 ('Plum over mint','18',(MI,PL,JN,BR,HW,None))]
F4=[ten,fifteen,cut,waist20]
if __name__=='__main__':
    K=9;o=Image.new('RGBA',(1500,3*430+40),BG);d=ImageDraw.Draw(o)
    for r,(a,b,c) in enumerate(SET):
        for n,f in enumerate(F4):
            i=f(c).img();i=i.crop(i.getbbox());i=i.resize((i.width*K,i.height*K),0);o.alpha_composite(i,(180+n*370-i.width//2,(r+1)*430-i.height))
    o.save('p.png')
