# The hanging jumper sleeve made shorter: it stops two clear pixels above his shoes.
from fringe import new2,two,party
from PIL import Image,ImageDraw,ImageFont
import os
H=os.path.dirname(os.path.abspath(__file__))
J={'i':'24606c','j':'12262a','l':'1d4e58','m':'183d44','k':'c08860','f':'643421','o':'2b3856','p':'222c43','q':'181d2a'}
R={20:'...........iljkf.',21:'..........ijjilj',22:'..........jopjllj',23:'...........opq.....',24:'............pq.....'}
CLEAR={21:range(16,19),22:range(17,19),23:range(14,19),24:range(14,19),25:range(14,19),26:range(14,19)}
def short(i):
    i=i.copy()
    for y,xs in CLEAR.items():
        for x in xs:i.putpixel((x,y),(0,0,0,0))
    for y,r in R.items():
        for x,c in enumerate(r):
            if c!='.':i.putpixel((x,y),tuple(int(J[c][k:k+2],16) for k in(0,2,4))+(255,))
    return i
boy=short(new2)
if __name__=='__main__':
    F='/usr/share/fonts/opentype/inter/Inter-%s.otf'; ft=lambda z,b:ImageFont.truetype(F%('Bold' if b else 'Regular'),z)
    BG=(232,224,206);INK=(46,34,44);MUT=(118,104,98);SHD=(206,196,174)
    W=2640;K=24;o=Image.new('RGBA',(W,1500),BG);d=ImageDraw.Draw(o);d.rectangle((1320,0,W,960),fill=(224,215,193))
    for n,(i,t,s) in enumerate([(new2,'BEFORE','sleeve down to his shoes'),(boy,'NOW','sleeve stops 2 pixels above them')]):
        cx=660+n*1320;b=740;w=i.width*K;d.ellipse((cx-9*K,b-2*K,cx+9*K,b+K),fill=SHD)
        o.alpha_composite(i.resize((w,i.height*K),0),(cx-w//2,b-i.height*K))
        d.text((cx,795),t,font=ft(60,1),fill=INK,anchor='mt');d.text((cx,875),s,font=ft(36,0),fill=MUT,anchor='mt')
    K=10;P=[party(q) for q in range(6)];L=P[:3]+[boy]+P[3:];g=(W-sum(q.width for q in L)*K)//8;x=g;b=1400
    for q in L:
        w=q.width*K;d.ellipse((x+w//2-9*K,b-2*K,x+w//2+9*K,b+K),fill=SHD);o.alpha_composite(q.resize((w,q.height*K),0),(x,b-q.height*K));x+=w+g
    o.convert('RGB').save(H+'/boy-short-sleeve-v0.1.png')
