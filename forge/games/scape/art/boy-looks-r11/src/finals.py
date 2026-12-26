import sys;sys.path[:0]=['/tmp/og11']
from newj import *
L=[('Dusk','your best one','5c4f86'),('Halfway','dusk and storm mixed','655a94'),('Storm','good too','66699a'),('Deep teal','the trickster\'s','24606c'),('Rust','the original',J.RU)]
K=8;W=2980;RH=410;o=Image.new('RGBA',(W,len(L)*RH+90),BG);d=ImageDraw.Draw(o)
for x,t in((520,'10'),(770,'15'),(1020,'20')):d.text((x,34),t,font=ft(42,'Bold'),fill=INK,anchor='mt')
d.text((1180,40),'20, with everyone',font=ft(32),fill=MUT)
for r,(name,sub,h_) in enumerate(L):
    y=90+r*RH;b=y+360;jm=h_ if h_ is J.RU else R_(h_)
    if r%2==0:d.rectangle((0,y,W,y+RH),fill=(224,215,193))
    d.text((50,b-215),str(r+1),font=ft(76,'Bold'),fill=INK);d.text((52,b-118),name,font=ft(36,'Bold'),fill=INK);d.text((52,b-68),sub,font=ft(28),fill=MUT)
    a=ages(jm,J.NV2);n=n20(jm,J.NV2)
    for x,i in zip((520,770,1020,1300),(a[0],a[1],n,n)):put(o,d,i,x,b,K)
    for k,z in enumerate(F.C_):put(o,d,fri(z),1300+243*(k+1),b,K,OFF[z])
o.convert('RGB').save('last-five-v0.1.png')
