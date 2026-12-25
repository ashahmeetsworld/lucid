import sys,os
sys.path[:0]=['/tmp/boy/r8','/tmp/boy/r7','/tmp/boy','/tmp/boy/r5','/tmp/boy/r4']
import importlib.util as iu
_s=iu.spec_from_file_location('pg7','/tmp/boy/r7/page.py');pg=iu.module_from_spec(_s);_s.loader.exec_module(pg)
from party import *
import numpy as np
os.chdir('/tmp/boy/r8')
O='/mnt/project-files/scape/art/outlands-v3/shots/'
def who(z):
    if isinstance(z,int):return cut(P[z][2]().img()),20
    q=rang(.5) if z=='ranger' else lift(z) if z=='mender' else crew(z)
    q=q.convert('RGBA');q=q.crop(q.getbbox());return q,None
# body centre: middle of the feet rows nearest the body, so props and the cat do not shift people
OFF={'breaker':-3,'trickster':3,'striker':0,'ranger':2,'mender':-1,'controller':-1}
def tnt(im,x,y,t,fire):
    if not t:return im
    a=np.array(im).astype(float);k=np.array(t)
    if fire:
        f=max(0,1-((x-fire[0])**2+((y-fire[1])*1.3)**2)**.5/105)**.8;k=k*(1-f)+np.array((1.05,.92,.74))*f
    a[...,:3]=np.clip(a[...,:3]*k,0,255);return Image.fromarray(a.astype('uint8'),'RGBA')
def scene(bg,crop,ppl,t=None,fire=None,patch=()):
    b=bg.copy()
    for (x0,y0,x1,y1),(dx,dy) in patch:
            from PIL import ImageFilter
            m=Image.new('L',(x1-x0,y1-y0),0);ImageDraw.Draw(m).rounded_rectangle((3,3,x1-x0-4,y1-y0-4),5,fill=255);m=m.filter(ImageFilter.GaussianBlur(1.6))
            b.paste(b.crop((x0+dx,y0+dy,x1+dx,y1+dy)),(x0,y0),m)
    for z,x,y in sorted(ppl,key=lambda q:q[2]):
        i,c=who(z);s=Image.new('RGBA',b.size);ImageDraw.Draw(s).ellipse((x-10,y-3,x+9,y+2),fill=(8,14,24,95));b.alpha_composite(s)
        i=tnt(i,x,y,t,fire);px=x-c if c else x-i.width//2-OFF[z];b.alpha_composite(i,(px,y-i.height+1))
    return b.crop(crop)
K=6
S1=[('At the ranch, by day',scene(pg.im_['ranch'],(238,112,427,232),[('breaker',262,176),(2,293,198),('mender',317,172),('ranger',343,200),('striker',365,174),('controller',384,204),('trickster',408,176)])),
 ('Round the fire, at night',scene(pg.nat(O+'camp-22.png',3),(90,50,279,170),[('breaker',130,108),('ranger',154,134),('mender',158,92),(2,190,133),('striker',222,92),('controller',224,136),('trickster',254,112)],(.55,.55,.82),(182,95),[((197,112,229,153),(-31,2))])),
 ('In the city, in the rain',scene(pg.im_['city'],(222,95,411,215),[('breaker',318,204),(2,290,206),('mender',266,192),('ranger',245,206),('striker',345,190),('controller',367,210),('trickster',393,186)],(.88,.86,1),None,[((303,166,335,206),(-32,0))])),
 ('On the ledge',scene(pg.im_['throat'],(205,165,394,285),[('breaker',240,250),(2,265,268),('mender',287,246),('ranger',309,268),('striker',331,246),('controller',350,274),('trickster',375,250)],(.97,.92,.9),None,[((298,225,332,268),(-52,0))]))]
nine=scene(pg.nat(O+'coast-11.png',3),(150,6,402,112),[(i,168+i*27,94) for i in range(9)]+[(z,185+n*36,52) for n,z in enumerate(['breaker','mender','ranger','striker','controller','trickster'])])
if __name__=='__main__':
    W=189*K+120;H=130+len(S1)*(120*K+90)+640;o=Image.new('RGBA',(W,H),BG);d=ImageDraw.Draw(o)
    d.text((60,36),'The party, out in the world',font=ft(48,'Bold'),fill=INK);d.text((62,96),'v1.6 draft. The boy is number 3.',font=ft(26),fill=MUT);y=150
    for t,i in S1:
        d.text((60,y),t,font=ft(32,'Bold'),fill=INK);o.alpha_composite(up(i,K),(60,y+48));y+=120*K+82
    d.text((60,y),'All nine boys, with the crew behind',font=ft(32,'Bold'),fill=INK)
    u=nine.resize((189*K,int(106*189*K/252)),0) if 0 else up(nine,4)
    ox=(W-u.width)//2;o.alpha_composite(u,(ox,y+48))
    for i in range(9):d.text((ox+(18+i*27)*4,y+48+u.height+8),str(i+1),font=ft(28,'Bold'),fill=INK,anchor='ma')
    o.crop((0,0,W,y+48+u.height+60)).convert('RGB').save('party-places-v1.6.png')

    # nine rows: each boy with the whole party
    W=1560;h=232;o=Image.new('RGBA',(W,150+9*h+20),BG);d=ImageDraw.Draw(o)
    d.text((60,36),'Which row looks most right?',font=ft(48,'Bold'),fill=INK);d.text((62,96),'v1.6 draft. Same party every time, only the boy changes.',font=ft(26),fill=MUT)
    for r in range(9):
        by=150+r*h+206
        if r%2==0:d.rectangle((0,150+r*h,W,150+(r+1)*h),fill=(224,215,193))
        d.text((44,by-120),str(r+1),font=ft(52,'Bold'),fill=INK)
        for n,z in enumerate(['breaker',r,'mender','ranger','striker','controller','trickster']):
            cx=190+n*200;i,c=who(z);shadow(d,cx,by-3,17,5);u=up(i,5)
            o.alpha_composite(u,(cx-(c*5 if c else u.width//2+OFF[z]*5),by-u.height))
    o.convert('RGB').save('nine-rows-v1.6.png')
