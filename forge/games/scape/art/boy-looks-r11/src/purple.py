import sys;sys.path[:0]=['/tmp/og11']
from newj import *
L=[('Storm','66699a'),('Heather','8d819f'),('Dusk','5c4f86'),('Aubergine','5b3f62'),('Faded plum','856079')]
K=7;W=3060;RH=370;o=Image.new('RGBA',(W,len(L)*RH+100),BG);d=ImageDraw.Draw(o)
for x,t in((480,'10'),(700,'15'),(920,'20, cut off'),(1160,'20, new')):d.text((x,34),t,font=ft(38,'Bold'),fill=INK,anchor='mt')
d.text((1390,38),'with everyone',font=ft(32),fill=MUT)
for r,(name,h_) in enumerate(L):
    y=100+r*RH;b=y+325;jm=R_(h_)
    if r%2==0:d.rectangle((0,y,W,y+RH),fill=(224,215,193))
    d.text((50,b-205),str(r+1),font=ft(76,'Bold'),fill=INK);d.text((52,b-108),name,font=ft(34,'Bold'),fill=INK)
    a=ages(jm,J.NV2);n=n20(jm,J.NV2)
    for x,i in zip((480,700,920,1160,1460),a+(n,a[2])):put(o,d,i,x,b,K)
    for k,z in enumerate(F.C_):put(o,d,fri(z),1460+235*(k+1),b,K,OFF[z])
o.convert('RGB').save('five-purples-v0.1.png')
