import sys;sys.path[:0]=['/tmp/og11']
from newj import *
jm=R_('5c4f86');a=ages(jm,J.NV2);n=n20(jm,J.NV2)
K=8;W=2300;RH=440;o=Image.new('RGBA',(W,3*RH),BG);d=ImageDraw.Draw(o);Z=F.C_
for r,(age,act,i,L) in enumerate((('10','Act 1',a[0],Z[:2]),('15','Act 2',a[1],Z[:4]),('20','Act 3',n,Z))):
    y=r*RH;b=y+375
    if r%2:d.rectangle((0,y,W,y+RH),fill=(224,215,193))
    d.text((60,b-215),age,font=ft(80,'Bold'),fill=INK);d.text((62,b-120),act,font=ft(32),fill=MUT)
    put(o,d,i,390,b,K)
    for k,z in enumerate(L):put(o,d,fri(z),390+290*(k+1),b,K,OFF[z])
o.convert('RGB').save('dusk-by-act-v0.1.png')
