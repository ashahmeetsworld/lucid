from nine import *
import sys
VER=sys.argv[1]
ft=lambda s,w='Regular':ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-%s.otf'%w,s)
BG=(233,225,205,255);INK=(46,34,40);MUT=(120,104,96);LN=(206,194,170)
K=11;CW,CH=860,600;o=Image.new('RGBA',(60+3*CW+0,170+3*CH),BG);d=ImageDraw.Draw(o)
d.text((60,44),'Nine boys, all drawn the big hair way',font=ft(48,'Bold'),fill=INK);d.text((62,108),VER+' drawing only. Each one at 10, 15 and 20.',font=ft(24),fill=MUT)
for n,c in enumerate(B):
    x0=40+(n%3)*CW;y0=160+(n//3)*CH;by=y0+CH-70
    if n%3:d.line((x0,y0+20,x0,y0+CH-20),fill=LN,width=2)
    if n>2:d.line((x0+20,y0,x0+CW-20,y0),fill=LN,width=2)
    d.text((x0+30,y0+18),str(n+1),font=ft(56,'Bold'),fill=INK);d.text((x0+80,y0+34),c['name'],font=ft(30,'SemiBold'),fill=INK)
    for i,a in enumerate((10,15,20)):
        cx=x0+150+i*275;im=draw(c,a).img();im=im.crop((4,0,44,50)).resize((40*K,50*K),0)
        d.ellipse((cx-9*K,by-2*K,cx+9*K,by+2*K),fill=(205,194,170,255));o.alpha_composite(im,(cx-20*K,by-48*K))
        d.text((cx,by+24),str(a),font=ft(26,'SemiBold'),fill=INK,anchor='ma')
o.convert('RGB').save('nine-boys-%s.png'%VER)
