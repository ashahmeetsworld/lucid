# Ashah, 26 Dec 9:18pm: the first boy's jacket in the new red-orange, and 17's top worn the way the first boy wore his.
# run: python3 -W ignore old-way.py
import os
from PIL import Image,ImageDraw,ImageFont
D=os.path.dirname(os.path.abspath(__file__));hx=lambda h:tuple(int(h[i:i+2],16) for i in(0,2,4))+(255,)
OLD=Image.open(D+'/old-boy.png').convert('RGBA').resize((16,27),0);NOW=Image.open(D+'/winner-17.png').convert('RGBA')
# first boy's jacket shades -> 17's red-orange, light for light (rows 15 to 21 only, so face and hair stay)
M={hx(a):hx(b) for a,b in zip('e28e58 cc6f43 b26a44 b06c46 a25536 9f4f33 8e5338 86422c 81402c 6f3627 582920'.split(),
                              'ec8b72 ca4f42 b84240 b84240 a63435 a63435 7b1e2c 7b1e2c 7b1e2c 7b1e2c 3e111a'.split())}
def old_red():
    i=OLD.copy();p=i.load()
    for y in range(15,22):
        for x in range(16):p[x,y]=M.get(p[x,y],p[x,y])
    return i
def seventeen(strap=False):
    i=NOW.copy();p=i.load()
    for y in range(18,22):p[8,y]=hx('f0e3c8');p[9,y]=hx('d3c7ac')          # open at the front, cream tee under it, shut at the bottom
    if strap:                                                             # his strap and satchel, same place on the body
        q=OLD.load();bag={hx(c) for c in '3c2615 2e1f1e b38654 6d4c2c 966c41'.split()}
        for y in range(16,27):
            for x in range(16):
                if q[x,y]==hx('875c38') or(x>10 and 21<=y<26 and q[x,y] in bag):p[x+2,y+2]=q[x,y]
    return i
if __name__=='__main__':
    ft=lambda z,b=0:ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-%s.otf'%('Bold' if b else 'Regular'),z)
    BG=(232,224,206);AL=(222,212,188);SHD=(206,196,174);INK=(46,34,44);MUT=(118,104,98)
    K=22;o=Image.new('RGBA',(2640,980),BG);d=ImageDraw.Draw(o);d.rectangle((1060,0,2640,980),fill=AL)
    for i,cx,c,t,s in((OLD,290,8,'OLD','as he was'),(old_red(),780,8,'OLD','in the new red-orange'),(NOW,1330,9,'17','as you locked him'),(seventeen(),1850,9,'17 A','open like Old'),(seventeen(True),2360,9,'17 B','open, with the satchel')):
        y=770;d.ellipse((cx-9*K,y-2*K,cx+9*K,y+K),fill=SHD)
        o.alpha_composite(i.resize((i.width*K,i.height*K),0),(cx-c*K,y-i.height*K))
        d.text((cx,820),t,font=ft(54,1),fill=INK,anchor='mt');d.text((cx,892),s,font=ft(34),fill=MUT,anchor='mt')
    o.convert('RGB').save(D+'/seventeen-like-old-v0.1.png')
