import sys;sys.argv=['x'];sys.path.insert(0,'/tmp/boy')
import os;os.chdir('/tmp/boy')
import boards as B
from PIL import Image,ImageDraw
sys.path.insert(0,'/tmp/boy/r2');import opts as O
os.chdir('/tmp/boy/r2')
from boards import ft,BG,INK,MUT,up,sil,crew,stand
SUB={'1':"He wears it over his head. It never grows, he does.",'2':"Far too big. He grows into it.",'3':"Somebody's dressing gown. He goes out in it anyway.",'4':"Always blowing, even when there's no wind.",'5':"He made them himself. They don't work.",'6':"It comes undone as he goes."}
def trim(i):
    x0,y0,x1,y1=i.getbbox();r=max(36-x0,x1-36);return i.crop((36-r,y0,36+r,y1))
sp=lambda f,a:f(a).img()
def put(o,im,cx,by,k):
    j=up(im,k);o.alpha_composite(j,(int(cx-36*k),by-57*k)) if im.width==72 else o.alpha_composite(j,(int(cx-j.width/2),by-j.height))
def looks():
    W,PH,k=2160,520,8;o=Image.new('RGBA',(W,150+3*PH),BG);d=ImageDraw.Draw(o)
    d.text((60,44),'Six looks for the boy, at 10, 15 and 20',font=ft(48,'Bold'),fill=INK);d.text((62,108),'v0.4 draft',font=ft(24),fill=MUT)
    for i,(n,t,f) in enumerate(O.OPT):
        x0=60+(i%2)*1050;y=165+(i//2)*PH
        d.line((x0,y,x0+990,y),fill=(206,194,170),width=2)
        d.text((x0,y+22),n,font=ft(60,'Bold'),fill=INK);d.text((x0+62,y+26),t,font=ft(36,'SemiBold'),fill=INK);d.text((x0+62,y+72),SUB[n],font=ft(25),fill=MUT)
        for j,a in enumerate((10,15,20)):
            cx=x0+175+j*325;b=y+440
            d.ellipse((cx-76,b-18,cx+76,b+14),fill=(205,194,170,255));put(o,sp(f,a),cx,b+4,k)
            d.text((cx,b+26),str(a),font=ft(27,'SemiBold'),fill=INK,anchor='ma')
    o.convert('RGB').save('boy-looks-v0.4.png')
def silh():
    P=[('boy','today'),('trickster','trickster'),('breaker','Breaker'),('striker','hustler')]
    o=Image.new('RGBA',(2160,1330),BG);d=ImageDraw.Draw(o)
    d.text((60,44),'The black shape test',font=ft(48,'Bold'),fill=INK);d.text((62,108),'If you can tell who it is with the lights off, it works.',font=ft(26),fill=MUT)
    for i,(n,l) in enumerate(P):
        im=crew(n);cx=300+i*520-10;put(o,sil(im),cx-90,400,5);put(o,im,cx+90,400,5);d.text((cx,425),l,font=ft(28,'SemiBold'),fill=INK,anchor='ma')
    d.line((60,490,2100,490),fill=(190,176,152),width=3)
    for i,(n,t,f) in enumerate(O.OPT):
        x0=60+(i%3)*690;y=520+(i//3)*400
        for j,a in enumerate((10,15,20)):
            put(o,sil(sp(f,a)),x0+110+j*215,y+290,5)
        d.text((x0+325,y+310),n+'  '+t,font=ft(28,'SemiBold'),fill=INK,anchor='ma')
    o.convert('RGB').save('boy-silhouettes-v0.4.png')
def game():
    V=Image.open('/tmp/boy/cap/ranch.png').convert('RGBA');g=V.copy()
    pts=[(152,160),(204,150),(272,150),(346,196),(141,194),(232,168),(290,206)]
    L=[crew('boy')]+[trim(sp(f,10)) for _,_,f in O.OPT]
    for im,(x,y) in sorted(zip(L,pts),key=lambda q:q[1][1]):stand(g,im,x,y)
    o=Image.new('RGBA',(1708,960+90+6*330),BG);d=ImageDraw.Draw(o);o.alpha_composite(up(g,4),(0,0))
    for i,(x,y) in enumerate(pts):
        t='today' if i==0 else str(i);w=d.textlength(t,font=ft(26,'Bold'))+20
        d.rounded_rectangle((x*4-w/2,y*4+10,x*4+w/2,y*4+44),8,fill=BG);d.text((x*4,y*4+11),t,font=ft(26,'Bold'),fill=INK,anchor='ma')
    d.text((40,980),'With the crew, at 10, 15 and 20',font=ft(40,'Bold'),fill=INK);y=1050
    for n,t,f in O.OPT:
        b=B.GR.crop((0,14,427,93))
        for im,x in zip([trim(sp(f,a)) for a in(10,15,20)]+[crew(q) for q in('ranger','controller','striker','breaker','trickster')],[34,106,146,190,218,248,282,328]):stand(b,im,x,62)
        o.alpha_composite(up(b,4),(0,y));d.rounded_rectangle((16,y+16,76,y+76),12,fill=BG);d.text((46,y+22),n,font=ft(40,'Bold'),fill=INK,anchor='ma');y+=330
    o.crop((0,0,1708,y-14)).convert('RGB').save('boy-in-game-v0.4.png')
looks();silh();game()
