# Three steps between 4 (crimson terracotta) and 5 (peach, terracotta + crimson), at 15, 17 and 20.
import os
from PIL import Image,ImageDraw,ImageFont
from ages import V,recol,S15,S15R,S20,hx
from seventeen import A as S17
c4,c5=V[0][2],V[3][2]
mix=lambda t:['%02x%02x%02x'%tuple(round(a+(b-a)*t) for a,b in zip(hx(p),hx(q))) for p,q in zip(c4,c5)]
R=[('4','crimson terracotta',c4),('A','closer to 4',mix(.27)),('B','halfway',mix(.5)),('C','closer to 5',mix(.73)),('5','peach, terracotta + crimson',c5)]
if __name__=='__main__':
    print([(r[0],r[2]) for r in R])
    F='/usr/share/fonts/opentype/inter/Inter-%s.otf';ft=lambda z,b=0:ImageFont.truetype(F%('Bold' if b else 'Regular'),z)
    K=17;w=528;o=Image.new('RGBA',(2640,2060),(232,224,206));d=ImageDraw.Draw(o)
    d.rectangle((w,0,4*w-1,2060),fill=(222,212,188))
    for n,(t,s,J) in enumerate(R):
        cx=n*w+w//2;d.text((cx,50),t,font=ft(84,1),fill=(46,34,44),anchor='mt');d.text((cx,150),s,font=ft(34),fill=(118,104,98),anchor='mt')
        for i,(im,b,ax) in enumerate(((S15 if t=='4' else S15R,740,9.5),(S17,1350,9.5),(S20,1990,9))):
            im=recol(im,J,V[0][3]);d.ellipse((cx-9*K,b-2*K,cx+9*K,b+K),fill=(206,196,174))
            o.alpha_composite(im.resize((im.width*K,im.height*K),0),(int(cx-ax*K),b-im.height*K))
    o.convert('RGB').save(os.path.dirname(os.path.abspath(__file__))+'/boy-between-4-and-5-v0.1.png')
