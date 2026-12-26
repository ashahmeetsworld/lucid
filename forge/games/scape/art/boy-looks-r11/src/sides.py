import sys;sys.path[:0]=['/tmp/og11']
import os
from boy6 import *
import place as PL
os.chdir('/tmp/og11')
A=him(False);C=boy(True,False);cur=[None]
_w=PL.who
def who(z):
    if isinstance(z,str) and z.startswith('b'):
        if z in('b0','b1','b2'):i=cur[0][int(z[1])];return i,8
    if z=='trickster':return S.trk('deep'),None
    return _w(z)
PL.who=who
def places():
    o,p=PL.O,PL.pg
    return [('10, at the ranch',PL.scene(p.im_['ranch'],(238,112,427,232),[('ranger',290,188),('b0',330,196),('controller',370,186)])),
     ('15, in the city, in the rain',PL.scene(p.im_['city'],(222,95,411,215),[('ranger',245,206),('mender',266,190),('b1',297,206),('striker',345,190),('controller',367,208)],(.88,.86,1),None,[((301,160,339,208),(44,0))])),
     ('20, round the fire at night',PL.scene(p.nat(o+'camp-22.png',3),(90,50,279,170),[('breaker',130,108),('ranger',154,134),('mender',158,92),('b2',190,133),('striker',222,92),('controller',224,136),('trickster',254,112)],(.55,.55,.82),(182,95),[((197,112,229,153),(-31,2))]))]
if __name__=='__main__':
    K=6;cw=189*K;W=2*cw+180;PH=120*K+80;T=560;o=Image.new('RGBA',(W,T+3*PH+40),BG);d=ImageDraw.Draw(o)
    for c,(n,t,set_) in enumerate((('1','Shoe tips, then socks at 20',A),('2','Socks all the way',C))):
        X=60+c*(cw+60);cur[0]=set_
        d.rectangle((X,0,X+cw,T-30),fill=(224,215,193))
        d.text((X+36,30),n,font=ft(84,'Bold'),fill=INK);d.text((X+110,62),t,font=ft(40,'Bold'),fill=INK)
        for k,i in enumerate(set_):put(o,d,i,X+220+k*350,490,11)
        for r,(q,i) in enumerate(places()):
            y=T+r*PH;d.text((X,y),q,font=ft(32,'Bold'),fill=INK);o.alpha_composite(PL.up(i,K) if hasattr(PL,'up') else up(i,K),(X,y+46))
    o.convert('RGB').save('side-by-side-v0.1.png')
