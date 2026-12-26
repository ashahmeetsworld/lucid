import sys;sys.path[:0]=['/tmp/og11']
from newj import *
TL=['4a7a84','1e4a54','1e3a43','182d35','111d23']
PU={'now':None,'half':['9186ba','655a94','51477a','3e3660','272140'],'deep':['8070aa','4f4378','3f3562','2f284b','1e1930']}
h=lambda s:tuple(int(s[k:k+2],16) for k in(0,2,4))
def trk(k):
    i=fri('trickster').convert('RGBA')
    if not PU[k]:return i
    m={h(a):h(b) for a,b in zip(TL,PU[k])};p=i.load()
    for y in range(i.height):
        for x in range(i.width):
            if p[x,y][:3] in m:p[x,y]=m[p[x,y][:3]]+(p[x,y][3],)
    return i
if __name__=='__main__':
    jm=R_('24606c');a=ages(jm,J.NV2);n=n20(jm,J.NV2)
    W=3000;H1=560;RH=420;o=Image.new('RGBA',(W,H1+2*RH),BG);d=ImageDraw.Draw(o)
    for c,(k,t,s) in enumerate((('now','A','both teal, as it is now'),('half','B','trickster in halfway purple'),('deep','C','trickster in a darker purple'))):
        x=c*W//3
        if c%2:d.rectangle((x,0,x+W//3,H1),fill=(224,215,193))
        d.text((x+50,40),t,font=ft(76,'Bold'),fill=INK);d.text((x+125,72),s,font=ft(36),fill=MUT)
        put(o,d,a[0],x+140,H1-60,9);put(o,d,a[1],x+335,H1-60,9);put(o,d,n,x+535,H1-60,9);put(o,d,trk(k),x+800,H1-60,9)
    for r,(k,t) in enumerate((('half','B'),('deep','C'))):
        y=H1+r*RH;b=y+365
        if r%2==0:d.rectangle((0,y,W,y+RH),fill=(224,215,193))
        d.text((50,b-190),t,font=ft(76,'Bold'),fill=INK)
        put(o,d,n,330,b,8)
        for q,z in enumerate(F.C_):put(o,d,trk(k) if z=='trickster' else fri(z),330+400*(q+1),b,8,OFF[z])
    o.convert('RGB').save('swap-colours-v0.1.png')
