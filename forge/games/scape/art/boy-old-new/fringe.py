# Pick 2 with its messy top kept, and the old boy's hairline and fringe copied pixel for pixel.
# The old face sits one column to the right in the new drawing, so the eyes line up.
from face import two,old,party,ed
from PIL import Image,ImageDraw,ImageFont
import os
H=os.path.dirname(os.path.abspath(__file__))
F_={6:'  bbbbbbbbbbbccc',7:' bbbbbbbbbbbbccc',
    8:' acbbSbSSSbbSbbea',9:' acSSfSfffSSfhhea',10:' acggfiffffifhhea',11:' aeggfkffffkfhhea'}
new2=ed(two,F_)
if __name__=='__main__':
    F='/usr/share/fonts/opentype/inter/Inter-%s.otf'; ft=lambda z,b:ImageFont.truetype(F%('Bold' if b else 'Regular'),z)
    BG=(232,224,206);INK=(46,34,44);MUT=(118,104,98);SHD=(206,196,174)
    W=2640;K=24;o=Image.new('RGBA',(W,1500),BG);d=ImageDraw.Draw(o);d.rectangle((1760,0,W,960),fill=(224,215,193))
    for n,(i,t,s) in enumerate([(old,'OLD','his fringe and hairline'),(two,'2','your pick'),(new2,'2 + OLD FRINGE','messy top kept')]):
        cx=440+n*880;b=740;w=i.width*K;d.ellipse((cx-9*K,b-2*K,cx+9*K,b+K),fill=SHD)
        o.alpha_composite(i.resize((w,i.height*K),0),(cx-w//2,b-i.height*K))
        d.text((cx,795),t,font=ft(60,1),fill=INK,anchor='mt');d.text((cx,875),s,font=ft(36,0),fill=MUT,anchor='mt')
    K=10;P=[party(q) for q in range(6)];L=P[:3]+[new2]+P[3:];g=(W-sum(q.width for q in L)*K)//8;x=g;b=1400
    for q in L:
        w=q.width*K;d.ellipse((x+w//2-9*K,b-2*K,x+w//2+9*K,b+K),fill=SHD);o.alpha_composite(q.resize((w,q.height*K),0),(x,b-q.height*K));x+=w+g
    o.convert('RGB').save(H+'/boy-old-fringe-v0.1.png')
