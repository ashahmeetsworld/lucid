# Ashah, 26 Dec 9:23pm: give 20 the same hairline as 15 and 17, "it might be what it needs to say its the same person". run: python3 -W ignore twenty-fringe.py
import os
from PIL import Image,ImageDraw,ImageFont
D=os.path.dirname(os.path.abspath(__file__));hx=lambda h:tuple(int(h[i:i+2],16) for i in(0,2,4))+(255,)
P=dict(a='2a1710',b='6e452c',c='5a3824',d='9c7c62',e='85573a',f='986a49',g='462c1d',h='bd865c',i='d8a57a',j='c08860',n='643421')
H={n:Image.open(D+'/locked-%d.png'%n).convert('RGBA') for n in(15,17)}
OLD20=Image.open(D+'/winner-20.png').convert('RGBA')
FRINGE={5:'abbbbbbbbbbbcccga.',6:'abbbbbbbbbbbccga..',7:'acbbbhbhhhbbhbga..',8:'aahhhihiiihhjjna..'}   # 17's rows 7 to 9, one row up because his face is longer
MORE={3:'addeeeebbbbbbcccga',4:'addfeeeebbbbbbccaa',5:'abeeeeebbbbbcccga.',9:'ac..........  ga..',10:'.c..........  g...'}      # his lighter crown, and hair in front of the ears
def twenty(more=False):
    i=OLD20.copy()
    for r,t in list(FRINGE.items())+(list(MORE.items()) if more else []):
        for x,k in enumerate(t):
            if k in P:i.putpixel((x,r),hx(P[k]))
    return i
if __name__=='__main__':
    twenty().save(D+'/twenty-1.png');twenty(True).save(D+'/twenty-2.png')
    ft=lambda z,b=0:ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-%s.otf'%('Bold' if b else 'Regular'),z)
    BG=(232,224,206);AL=(222,212,188);SHD=(206,196,174);INK=(46,34,44);MUT=(118,104,98)
    K=20;R=860;o=Image.new('RGBA',(2400,3*R),BG);d=ImageDraw.Draw(o)
    for n,(t,s,a) in enumerate((('Now','20 with his own hairline',OLD20),('1','same hairline and fringe\nas 15 and 17',twenty()),('2','same fringe, plus the same\nlighter crown and side hair',twenty(True)))):
        Y=n*R
        if n%2:d.rectangle((0,Y,2400,Y+R),fill=AL)
        d.text((70,Y+300),t,font=ft(130,1),fill=INK);d.text((74,Y+480),s,font=ft(38),fill=MUT,spacing=10)
        for i,cx,c,g in((H[15],850,9,'15'),(H[17],1420,9,'17'),(a,1990,8,'20')):
            y=Y+720;d.ellipse((cx-9*K,y-2*K,cx+9*K,y+K),fill=SHD);o.alpha_composite(i.resize((i.width*K,i.height*K),0),(cx-c*K,y-i.height*K))
            d.text((cx,Y+765),g,font=ft(50,1),fill=MUT,anchor='mt')
    o.convert('RGB').save(D+'/twenty-same-fringe-v0.1.png')
