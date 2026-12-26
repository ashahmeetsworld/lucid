# Ashah's pinned favourites in one picture and one clip: the original, five slung, two tied round the waist
import turn2 as t
from PIL import Image,ImageDraw,ImageFont
WS_=Image.open('/tmp/tn/waist-walk.png').convert('RGBA');WB=Image.open('/tmp/tn/waist-boy.png').convert('RGBA')
V,O4,cell,recol=t.V,t.O4,t.cell,t.recol
F=[('1','orange, slung',V[1],0),('2','teal, slung',V[2],0),('3','purple, slung',V[3],0),('4','crimson terracotta, slung',O4[2],0),
   ('5','peach, terracotta + crimson, slung',O4[3],0),('6','teal, round his waist',V[2],1),('7','purple, round his waist',V[3],1)]
P='/usr/share/fonts/opentype/inter/Inter-%s.otf';ft=lambda z,b=0:ImageFont.truetype(P%('Bold' if b else 'Regular'),z)
BG=(232,224,206);AL=(224,215,193);INK=(46,34,44);MUT=(118,104,98);SHD=(206,196,174);WW,WH=t.WW,t.WH
# the original boy: his own walk sheet from the game, in the daylight colours of old-boy.png
OB=Image.open(t.D+'old-boy.png').convert('RGBA').resize((16,27),0);OS=Image.open(t.D+'../../havens-act2/crew/boy.png').convert('RGBA')
mp={OS.getpixel((x,y+1)):OB.getpixel((x,y)) for x in range(16) for y in range(27) if OB.getpixel((x,y))[3]}
def day(p):
    if not p[3]:return p
    return mp.get(p) or mp[min(mp,key=lambda c:sum((a-b)**2 for a,b in zip(c,p)))]
OW=Image.new('RGBA',(WW*6,WH*8))
for r in range(8):
    for c in range(6):
        z=OS.crop((c*16,r*28,c*16+16,r*28+28));z.putdata([day(p) for p in z.getdata()]);OW.paste(z,(c*WW+5,r*WH+2))
OF=OW.crop((0,0,WW,WH))
F=[('ORIGINAL','the boy we started with',None,2)]+F
W=[OW if w==2 else recol(WS_ if w else t.W,v[2],v[3]) for _,_,v,w in F];B=[None if w==2 else recol(WB if w else t.boy,v[2],v[3]) for _,_,v,w in F]
def put(o,d,im,cx,b,K):
    d.ellipse((cx-9*K,b-2*K,cx+9*K,b+K),fill=SHD);o.alpha_composite(im.resize((WW*K,WH*K),0),(cx-13*K,b-30*K))
def spot(n,w,h):return (n%4*w,n//4*h)
o=Image.new('RGBA',(2640,2900),BG);d=ImageDraw.Draw(o)
for n,(a,l,_,_) in enumerate(F):
    x,y=spot(n,660,1450)
    if (n+n//4)%2:d.rectangle((x,y,x+659,y+1449),fill=AL)
    z=Image.new('RGBA',(WW,WH));z.alpha_composite(B[n],(4,3)) if B[n] else z.alpha_composite(OF);put(o,d,z,x+330,y+680,21)
    d.text((x+330,y+720),a,font=ft(54 if n==0 else 66,1),fill=INK,anchor='mt');d.text((x+330,y+805),l,font=ft(36),fill=INK,anchor='mt')
    for q,(dd,c) in enumerate(((5,'turned'),(3,'side'),(1,'back'))):
        put(o,d,cell(W[n],dd,0),x+120+q*210,y+1130,8);d.text((x+120+q*210,y+1148),c,font=ft(28),fill=MUT,anchor='mt')
    for q,(dd,c) in enumerate(((0,3),(2,3),(1,5))):put(o,d,cell(W[n],dd,c),x+120+q*210,y+1410,7)
o.convert('RGB').save(t.D+'boy-favourites-v0.1.png')
def frame(dd,c):
    o=Image.new('RGBA',(1200,740),BG);d=ImageDraw.Draw(o)
    for n in range(8):
        x,y=spot(n,300,370)
        if (n+n//4)%2:d.rectangle((x,y,x+299,y+369),fill=AL)
        put(o,d,cell(W[n],dd,c),x+150,y+295,9);d.text((x+150,y+315),F[n][0],font=ft(30 if n==0 else 36,1),fill=INK,anchor='mt')
    return o.convert('RGB')
Fr=[frame(dd,0) for dd in(0,5,3,7,1,6,2,4)];du=[330]*8
for dd in(0,3,1,2):
    for r in range(3):
        for c in(2,3,4,5):Fr.append(frame(dd,c));du.append(130)
pal=Fr[0].quantize(255);Q=[f.quantize(palette=pal,dither=0) for f in Fr]
Q[0].save(t.D+'boy-favourites-walk-v0.1.gif',save_all=True,append_images=Q[1:],duration=du,loop=0)
g=Image.new('RGB',(1200,1480))
for i,f in enumerate((2,22)):g.paste(Q[f].convert('RGB'),(0,740*i))
g.save('/tmp/bp/z.png')
