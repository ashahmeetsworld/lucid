import sys;sys.path[:0]=['/tmp/og11']
from chain import *
def new20(jm,pt,th=1):
    cr=J.CR;st=(3,4) if th==2 else (3,)
    f=lambda x,j,t:jm[3 if x<1 else 2] if j in st else None
    s=J.grown(cr,9,9,5,6,pt,J.WS,neck=D[0],pat=f);C,CH=J.C,J.CH
    for x in range(C-5,C+5):s.p(x,CH+8,cr[2 if x%2 else 3] if x<C else cr[1 if x%2 else 2])
    for j in st:
        for x in(C-8,C-7):s.p(x,CH+1+j,jm[3])
        for x in(C+6,C+7):s.p(x,CH+1+j,jm[2])
    return s
def n20(jm,pt):return drop(J.older(slim(new20(jm,pt,2))).img(),(5,30))
if __name__=='__main__':
    L=[('Rust',J.RU,J.NV2),('Washed blue',J.WB,J.NV2),('Rust + deep teal',J.RU,R_('24545f')),('Rust + olive',J.RU,R_('55703a')),('Sky blue',R_('86bedb'),J.NV2),('Violet',R_('8468b4'),J.NV2),('Pear green',R_('b9bf4a'),J.NV2),('Dusty rose',R_('d9788e'),J.NV2)]
    K=7;W=2800;RH=370;o=Image.new('RGBA',(W,len(L)*RH+80),BG);d=ImageDraw.Draw(o)
    for x,t in((480,'10'),(700,'15'),(920,'20')):d.text((x,30),t,font=ft(42,'Bold'),fill=INK,anchor='mt')
    d.text((1130,36),'20, with everyone',font=ft(32),fill=MUT)
    for r,(name,jm,pt) in enumerate(L):
        y=80+r*RH;b=y+325
        if r%2==0:d.rectangle((0,y,W,y+RH),fill=(224,215,193))
        d.text((50,b-205),'ABCDEFGH'[r],font=ft(76,'Bold'),fill=INK);d.text((52,b-108),name,font=ft(34,'Bold'),fill=INK)
        a=ages(jm,pt);n=n20(jm,pt)
        for x,i in zip((480,700,920,1200),(a[0],a[1],n,n)):put(o,d,i,x,b,K)
        for k,z in enumerate(F.C_):put(o,d,fri(z),1200+235*(k+1),b,K,OFF[z])
    o.convert('RGB').save('new-jumper-at-20-v0.1.png')
