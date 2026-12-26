import sys;sys.path[:0]=['/tmp/og11']
import j as J
from place import *
os.chdir('/tmp/og11')
D0=J.SET[3][2];D2=(D0[0],D0[1],J.NV2,J.WS,D0[4],None)
W=2300;o=Image.new('RGBA',(W,1560),BG);d=ImageDraw.Draw(o);LN=(206,194,170)
d.text((60,40),"D, with C's pants and B's shoes",font=ft(50,'Bold'),fill=INK);d.text((62,106),'v0.1 draft',font=ft(27),fill=MUT)
CX=(720,1100,1480,1860)
for x,t in zip(CX,('10','15','20, cut off','20, waist')):d.text((x,170),t,font=ft(34,'Bold'),fill=INK,anchor='ma')
def boy(z,c,x,by,K):
    i=J.F4[z](c).img();b=i.getbbox();shadow(d,x,by-4,17,K);u=up(i.crop((0,b[1],44,b[3])),K);o.alpha_composite(u,(x-20*K,by-u.height))
for r,(c,t,s) in enumerate(((D2,'New','navy pants, white shoes'),(D0,'Before','tan pants, red shoes'))):
    by=600+r*420
    d.text((60,by-200),t,font=ft(44,'Bold'),fill=INK if not r else MUT);d.text((60,by-140),s,font=ft(27),fill=MUT)
    for z,x in enumerate(CX):boy(z,c,x,by,10)
    d.line((60,by+50,W-60,by+50),fill=LN,width=2)
def fr(z):
    if z=='mender':return Image.blend(crew(z).convert('RGBA'),lift(z).convert('RGBA'),.5)
    return rang(.5) if z=='ranger' else crew(z).convert('RGBA')
by=1480;d.text((60,1095),'New, with who he travels with at each age',font=ft(34,'Bold'),fill=INK)
for z,x in (('ranger',180),(0,365),('controller',550),('striker',830),(1,1015),('mender',1200),('breaker',1500),(2,1715),(3,1910),('trickster',2110)):
    if isinstance(z,int):boy(z,D2,x,by,7);continue
    shadow(d,x,by-4,17,7);i=fr(z);i=i.crop(i.getbbox());u=up(i,7);o.alpha_composite(u,(x-u.width//2+OFF[z]*7,by-u.height))
o.convert('RGB').save('d-navy-white-v0.1.png')
