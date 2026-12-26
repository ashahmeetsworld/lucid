# Ashah, 26 Dec 9:20pm: Old in red-orange at 15, the new 15 grown up to 17, 20 the same.
# run: python3 -W ignore full-circle.py
import os
from PIL import Image,ImageDraw,ImageFont
import importlib.util as U
D=os.path.dirname(os.path.abspath(__file__));s=U.spec_from_file_location('ow',D+'/old-way.py');W=U.module_from_spec(s);s.loader.exec_module(W);hx=W.hx
N15=Image.open(D+'/winner-15.png').convert('RGBA');N20=Image.open(D+'/winner-20.png').convert('RGBA')
def grown():                                      # the new 15, two squares taller: one in the body, one in the legs
    o=Image.new('RGBA',(19,29));y=0
    for r in range(27):
        o.paste(N15.crop((0,r,19,r+1)),(0,y));y+=1
        if r==18:o.paste(N15.crop((0,r,19,r+1)),(0,y));y+=1
        if r==23:
            legs=N15.crop((0,24,19,25));p=legs.load()
            for x in range(19):
                if p[x,0]==hx('8070aa'):p[x,0]=hx('35456a')
                elif p[x,0]==hx('4f4378'):p[x,0]=hx('2b3856')
            o.paste(legs,(0,y));y+=1
    return o
SK={hx(a):hx(b) for a,b in zip('f0cba6 dbb08f c79a7d c08f74 e7a08d c89274 d49d7c 784a37 7d583a 5b3d2c 906a48 7a583e 41291e 2d1c15'.split(),
                               'd8a57a c08860 bd865c a87350 ab6f4d c08860 c08860 643421 85573a 6e452c 986a49 7a4f35 462c1d 2a1710'.split())}
def old_matched():                                # Old, with the skin and hair colour he has at 17 and 20
    i=W.old_red();p=i.load()
    for y in range(27):
        for x in range(16):p[x,y]=SK.get(p[x,y],p[x,y])
    return i
if __name__=='__main__':
    ft=lambda z,b=0:ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-%s.otf'%('Bold' if b else 'Regular'),z)
    BG=(232,224,206);AL=(222,212,188);SHD=(206,196,174);INK=(46,34,44);MUT=(118,104,98)
    K=20;R=860;o=Image.new('RGBA',(2400,2*R),BG);d=ImageDraw.Draw(o)
    for n,(t,s,a) in enumerate((('1','Old exactly as he was',W.old_red()),('2','Old with the same skin\nand hair as the others',old_matched()))):
        Y=n*R
        if n:d.rectangle((0,Y,2400,Y+R),fill=AL)
        d.text((70,Y+300),t,font=ft(150,1),fill=INK);d.text((74,Y+490),s,font=ft(38),fill=MUT,spacing=10)
        for i,cx,c,g in((a,850,8,'15'),(grown(),1420,9,'17'),(N20,1990,8,'20')):
            y=Y+720;d.ellipse((cx-9*K,y-2*K,cx+9*K,y+K),fill=SHD)
            o.alpha_composite(i.resize((i.width*K,i.height*K),0),(cx-c*K,y-i.height*K))
            d.text((cx,Y+765),g,font=ft(50,1),fill=MUT,anchor='mt')
    o.convert('RGB').save(D+'/full-circle-v0.1.png')
