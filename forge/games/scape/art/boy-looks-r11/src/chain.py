import sys;sys.path[:0]=['/tmp/og11']
from body import *
from rang import slim
import five as F
R_=J.ramp
def ages(jm,pt):
    M=(D[0],jm,pt,J.WS,D[4],None)
    return drop(J.F4[0](M).img(),(5,)),drop(J.F4[1](M).img(),(5,24,28)),drop(slim(J.cut(M)).img(),(5,30))
V=[('1','Violet','a gap',R_('8468b4'),J.NV2),('2','Sky blue','a gap',R_('86bedb'),J.NV2),('3','Pear green','a gap',R_('b9bf4a'),J.NV2),
   ('4','Rust + deep teal','a link',J.RU,R_('24545f')),('5','Dusty rose','a link',R_('d9788e'),J.NV2),('6','Rust + olive','a link',J.RU,R_('55703a'))]
# party order and the colour each one passes on
P=[('ranger',('628444','9a4430')),('controller',('672230','2a3456')),('striker',('2a4ab0','f4cc50')),('mender',('e4c97b','8ab08a')),('breaker',('3a7a66','b02a3a')),('trickster',('1e4a54','e070a8'))]
def put(o,d,i,x,b,K,off=0):
    shadow(d,x,b-4,17,K);u=up(i,K);o.alpha_composite(u,(int(x-u.width//2+off*K),b-u.height))
def fri(z):
    i=F.fr(z);return i.crop(i.getbbox())
if __name__=='__main__':
    # who has which colour
    W=2300;o=Image.new('RGBA',(W,620),BG);d=ImageDraw.Draw(o)
    X=[240+n*365 for n in range(6)]
    for x,(z,c) in zip(X,P):
        put(o,d,fri(z),x,370,10,OFF[z])
        for k,h_ in enumerate(c):d.rounded_rectangle((x-110+k*115,440,x-10+k*115,540),14,fill='#'+h_)
    for n in range(5):
        a,b=X[n]+105,X[n+1]-110
        if n!=4:d.line((a+16,490,b-16,490),fill=INK,width=8)
    a=X[3]+105
    # Breaker's green to the trickster's teal runs under his red
    d.line((X[4]-60,540,X[4]-60,575,X[5]-60,575,X[5]-60,540),fill=INK,width=8)
    o.convert('RGB').save('party-chain-v0.1.png')
    K=7;W=2800;RH=385;o=Image.new('RGBA',(W,6*RH+80),BG);d=ImageDraw.Draw(o)
    for x,t in((480,'10'),(700,'15'),(920,'20')):d.text((x,30),t,font=ft(42,'Bold'),fill=INK,anchor='mt')
    d.text((1130,36),'20, with everyone',font=ft(32),fill=MUT)
    for r,(n,name,why,jm,pt) in enumerate(V):
        y=80+r*RH;b=y+335
        if r%2==0:d.rectangle((0,y,W,y+RH),fill=(224,215,193))
        d.text((50,b-215),n,font=ft(76,'Bold'),fill=INK);d.text((52,b-118),name,font=ft(34,'Bold'),fill=INK);d.text((52,b-70),why,font=ft(30),fill=MUT)
        a=ages(jm,pt)
        for x,i in zip((480,700,920,1200),a+(a[2],)):put(o,d,i,x,b,K)
        for k,z in enumerate(F.C_):put(o,d,fri(z),1200+235*(k+1),b,K,OFF[z])
    o.convert('RGB').save('six-more-colours-v0.1.png')
