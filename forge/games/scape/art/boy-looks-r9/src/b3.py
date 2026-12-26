from og4 import *
from PIL import ImageDraw,ImageFont
import sys
VER=sys.argv[1] if len(sys.argv)>1 else 'v0.1'
ft=lambda s,w='Regular':ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-%s.otf'%w,s)
BG=(233,225,205,255);INK=(46,34,40);MUT=(120,104,96)
def trim(i):
    x0,y0,x1,y1=i.getbbox();r=max(24-x0,x1-24);return i.crop((24-r,y0,24+r,y1))
def put(o,i,cx,by,k):j=i.resize((i.width*k,i.height*k),0);o.alpha_composite(j,(int(cx-j.width/2),by-j.height))
def sh(d,cx,by,w,k):d.ellipse((cx-w*k/2,by-2*k,cx+w*k/2,by+2*k),fill=(205,194,170,255))
OG=Image.open('/tmp/pb/img/hero-day.png').convert('RGBA');og=lambda d:OG.crop((0,d*28,16,d*28+28))
L=[('1','From the blanket boy',one),('2','From the big hair boy',two),('3','From the pack boy',three)]
X0=520;W_,RH=2240,500;o=Image.new('RGBA',(W_,150+3*RH),BG);d=ImageDraw.Draw(o)
d.text((60,44),'The boy since the start, nothing added',font=ft(48,'Bold'),fill=INK);d.text((62,108),VER+' drawing only',font=ft(24),fill=MUT)
b=150+RH-82+RH
sh(d,200,b,18,9);put(o,og(0),200,b+4,9)
for j,q in enumerate((2,1)):sh(d,150+j*110,b+150,14,4);put(o,og(q),150+j*110,b+152,4)
d.text((200,b+175),'In the game now',font=ft(28,'SemiBold'),fill=INK,anchor='ma')
d.line((410,170,410,150+3*RH-40),fill=(206,194,170),width=2)
for r,(k,t,f) in enumerate(L):
    y=150+r*RH;b=y+RH-70
    if r:d.line((440,y+6,W_-60,y+6),fill=(206,194,170),width=2)
    d.text((450,y+30),k,font=ft(64,'Bold'),fill=INK);d.text((500,y+50),t,font=ft(34,'SemiBold'),fill=INK)
    for i,a in enumerate((10,15,20)):
        x=X0+i*570
        sh(d,x+110,b,18,9);put(o,trim(f(a,'front').img()),x+110,b+4,9)
        for j,v in enumerate(('side','back')):cx=x+305+j*128;sh(d,cx,b,14,4);put(o,trim(f(a,v).img()),cx,b+2,4)
        d.text((x+110,b+26),str(a),font=ft(30,'SemiBold'),fill=INK,anchor='ma')
o.convert('RGB').save('og-nothing-added-%s.png'%VER)
