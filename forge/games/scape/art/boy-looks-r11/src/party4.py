import sys;sys.path[:0]=['/tmp/og11']
import j as J
from place import *
os.chdir('/tmp/og11')
W=2300;K=7;RH=330;o=Image.new('RGBA',(W,250+4*RH+20),BG);d=ImageDraw.Draw(o)
d.text((60,40),'Your four, with who he travels with at each age',font=ft(50,'Bold'),fill=INK)
d.text((62,106),'v0.1 draft. Same friends in every row, only the boy changes.',font=ft(27),fill=MUT)
X=[('10',[('ranger',255),(0,440),('controller',625)]),('15',[('striker',870),(1,1055),('mender',1240)]),('20',[('breaker',1500),(2,1715),(3,1910),('trickster',2110)])]
def fr(z):
    if z=='mender':return Image.blend(crew(z).convert('RGBA'),lift(z).convert('RGBA'),.5)
    if z=='ranger':return rang(.5)
    return crew(z).convert('RGBA')
for r,k in enumerate((1,2,3,4)):
    y=250+r*RH;by=y+290
    if r%2==0:d.rectangle((0,y,W,y+RH),fill=(224,215,193))
    d.text((60,by-160),'ABCDEF'[k],font=ft(60,'Bold'),fill=INK)
    for t,L in X:
        for z,x in L:
            shadow(d,x,by-4,17,K)
            if isinstance(z,int):
                i=J.F4[z](J.SET[k][2]).img();b=i.getbbox();u=up(i.crop((0,b[1],44,b[3])),K);o.alpha_composite(u,(x-20*K,by-u.height))
            else:
                i=fr(z);i=i.crop(i.getbbox());u=up(i,K);o.alpha_composite(u,(x-u.width//2+OFF[z]*K,by-u.height))
for t,L in X:d.text((sum(x for _,x in L)/len(L),190),t,font=ft(36,'Bold'),fill=INK,anchor='ma')
d.text((1715,218),'cut off',font=ft(22),fill=MUT,anchor='ma');d.text((1910,218),'waist',font=ft(22),fill=MUT,anchor='ma')
for x in(747,1370):d.line((x,190,x,250+4*RH),fill=(206,194,170),width=2)
o.convert('RGB').save('four-with-the-party-v0.1.png')
