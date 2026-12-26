# How the tied jumper looked each time Ashah said yes, next to today's, plus two tries at making it read again.
import sys;sys.path.insert(0,'.')
from rip import rip
from sleeve import boy,new2
from sheet import new
from PIL import Image,ImageDraw,ImageFont
import os
H=os.path.dirname(os.path.abspath(__file__))
C={'a':'59564e','b':'f8edd6','c':'f6ecd6','d':'c9c1af','e':'9a9486','f':'643421','g':'e8bd92','h':'6a8e8d','i':'24606c','j':'12262a','k':'c08860','l':'1d4e58','m':'183d44','n':'35456a','o':'2b3856','p':'222c43','q':'181d2a','r':'d8603a','s':'b14e2f','v':'a7aab1','z':'3f7c84'}
def body(rows):
    i=boy.copy()
    for y,r in rows.items():
        for x in range(19):
            c=r[x] if x<len(r) else '.'
            i.putpixel((x,y),(0,0,0,0) if c=='.' else tuple(int(C[c][k:k+2],16) for k in(0,2,4))+(255,))
    return i
# X: like the very first one. A band round the waist, a knot, two short sleeves hanging in front.
X=body({19:'..fgabccccddeakf',20:'..fgjzziiiilljkf',21:'..fgajhzjjiljakf',22:'..fgnjhzjjiljpkf',23:'..ffnojjqqjjopff',24:'....qrspqqrspq..'})
# Y: like the second one. A wide band, one end folded over and hanging at the side.
Y=body({19:'..fghhziiiiillkf',20:'..fghziiiiillmkf',21:'..fghzijjjjjjjkf',22:'..fghzijnnopqqkf',23:'..ffjjjoqqnopqff',24:'....qrspqqrspq..'})
if __name__=='__main__':
    one=rip('three-plain-v1.1.png',(130,215,440,650),14)[1];one=one.crop((0,0,20,28)); two=rip('six-more-v1.2.png',(130,205,440,640),14)[1].crop((0,0,20,28)); two=two.crop(two.getbbox())
    F='/usr/share/fonts/opentype/inter/Inter-%s.otf'; ft=lambda z,b:ImageFont.truetype(F%('Bold' if b else 'Regular'),z)
    BG=(232,224,206);INK=(46,34,44);MUT=(118,104,98);SHD=(206,196,174)
    W=2640;o=Image.new('RGBA',(W,1820),BG);d=ImageDraw.Draw(o);d.rectangle((0,910,W,1820),fill=(224,215,193))
    def row(L,y,t,K=20):
        d.text((60,y+36),t,font=ft(46,1),fill=INK);n=len(L);s=W//n
        for q,(i,a,b_) in enumerate(L):
            cx=s//2+q*s;b=y+710;w=i.width*K;d.ellipse((cx-9*K,b-2*K,cx+9*K,b+K),fill=SHD)
            o.alpha_composite(i.resize((w,i.height*K),0),(cx-w//2,b-i.height*K))
            d.text((cx,y+758),a,font=ft(44,1),fill=INK,anchor='mt');d.text((cx,y+822),b_,font=ft(32,0),fill=MUT,anchor='mt')
    row([(one,'First one','knot and two sleeves in front'),(two,'Second one','your "this"'),(new,'Third one','the teal you locked today'),(boy,'Now','the short sleeve')],0,'How it looked before')
    row([(X,'X','like the first one, in teal'),(Y,'Y','like the second one, in teal')],910,'Put back on today\'s boy',22)
    o.convert('RGB').save(H+'/tied-jumper-then-and-now-v0.1.png')
