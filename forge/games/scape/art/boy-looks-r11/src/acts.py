import sys;sys.path[:0]=['/tmp/og11']
import j as J
from place import *
os.chdir('/tmp/og11')
D0=J.SET[3][2];D2=(D0[0],D0[1],J.NV2,J.WS,D0[4],None)
def fr(z):
    if z=='mender':return Image.blend(crew(z).convert('RGBA'),lift(z).convert('RGBA'),.5)
    return rang(.5) if z=='ranger' else crew(z).convert('RGBA')
A=['ranger','controller'];B=A+['striker','mender'];C_=B+['breaker','trickster']
def sheet(v,out):
    K=8;W=2300;RH=470;o=Image.new('RGBA',(W,3*RH),BG);d=ImageDraw.Draw(o)
    for r,(age,act,z,L) in enumerate((('10','Act 1',0,A),('15','Act 2',1,B),('20','Act 3',v,C_))):
        y=r*RH;by=y+395
        if r%2:d.rectangle((0,y,W,y+RH),fill=(224,215,193))
        d.text((60,by-215),age,font=ft(80,'Bold'),fill=INK);d.text((62,by-120),act,font=ft(32),fill=MUT)
        for n,q in enumerate([z]+L):
            x=390+n*290;shadow(d,x,by-5,17,K)
            if isinstance(q,int):
                i=J.F4[q](D2).img();b=i.getbbox();u=up(i.crop((0,b[1],44,b[3])),K);o.alpha_composite(u,(x-20*K,by-u.height))
            else:
                i=fr(q);i=i.crop(i.getbbox());u=up(i,K);o.alpha_composite(u,(x-u.width//2+OFF[q]*K,by-u.height))
    o.convert('RGB').save(out)
sheet(2,'him-and-the-party-cut-off-v0.1.png');sheet(3,'him-and-the-party-waist-v0.1.png')
