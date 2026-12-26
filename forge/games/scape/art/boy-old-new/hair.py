# Face 2 (Ashah's pick) with his hair halfway between the old round cut and the new messy one.
from face import two,old,party,h,C
from PIL import Image,ImageDraw,ImageFont
import os
H=os.path.dirname(os.path.abspath(__file__))
HALF=['...........aa......',
      '..........aba......',
      '.....aaaaabbaaaa...',
      '...aavwwwwbbbabca..',
      '..avvwwwwwbbbbbcaa.',
      '.avwwwwwwwbbbbbccea',
      '.awwwwwwwbbbbbbccaa',
      '.abwwwcbbbbcbbbcca.']
def cut(rows,base=two):
    i=base.copy()
    for y,r in enumerate(rows):
        for x,c in enumerate(r): i.putpixel((x,y),(0,0,0,0) if c=='.' else h(C[c]))
    return i
half=cut(HALF)
if __name__=='__main__':
    F='/usr/share/fonts/opentype/inter/Inter-%s.otf'; ft=lambda z,b:ImageFont.truetype(F%('Bold' if b else 'Regular'),z)
    BG=(232,224,206);INK=(46,34,44);MUT=(118,104,98);SHD=(206,196,174)
    W=2640;K=24;o=Image.new('RGBA',(W,1500),BG);d=ImageDraw.Draw(o);d.rectangle((880,0,1760,960),fill=(224,215,193))
    for n,(i,t,s) in enumerate([(old,'OLD','old hair'),(half,'HALFWAY','your pick 2, hair in between'),(two,'2','new hair')]):
        cx=440+n*880;b=740;w=i.width*K;d.ellipse((cx-9*K,b-2*K,cx+9*K,b+K),fill=SHD)
        o.alpha_composite(i.resize((w,i.height*K),0),(cx-w//2,b-i.height*K))
        d.text((cx,795),t,font=ft(60,1),fill=INK,anchor='mt');d.text((cx,875),s,font=ft(36,0),fill=MUT,anchor='mt')
    K=10;P=[party(q) for q in range(6)];L=P[:3]+[half]+P[3:];g=(W-sum(q.width for q in L)*K)//8;x=g;b=1400
    for q in L:
        w=q.width*K;d.ellipse((x+w//2-9*K,b-2*K,x+w//2+9*K,b+K),fill=SHD);o.alpha_composite(q.resize((w,q.height*K),0),(x,b-q.height*K));x+=w+g
    o.convert('RGB').save(H+'/boy-hair-halfway-v0.1.png')
