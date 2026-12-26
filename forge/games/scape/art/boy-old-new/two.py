# Ashah's lean, 26 Dec 9:11pm: number 2 (red-orange) with a teal collar. A keeps the purple socks, B has teal socks to match.
# run: PYTHONPATH=/tmp/tn python3 -W ignore two.py
import os
from PIL import Image,ImageDraw,ImageFont
import scenes as Z
from cloth import boy,ACC
from ages import hx,TS
from sheet import party
D=os.path.dirname(os.path.abspath(__file__))
def two(a,socks=False):
    i=boy('3B','red',a).copy();p=i.load();m={hx(x):hx(y) for x,y in zip(ACC,TS)}
    for y in range(i.height):
        for x in range(i.width):
            if p[x,y][3] and p[x,y][:3] in m and(socks or y<i.height-6):p[x,y]=m[p[x,y][:3]]+(255,)
    return i
if __name__=='__main__':
    ft=lambda z,b=0:ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-%s.otf'%('Bold' if b else 'Regular'),z)
    BG=(232,224,206);AL=(222,212,188);SHD=(206,196,174);INK=(46,34,44);MUT=(118,104,98)
    K=17;R=700;o=Image.new('RGBA',(2640,2*R),BG);d=ImageDraw.Draw(o)
    for n,(t,s,b) in enumerate((('2 A','teal collar, purple socks',False),('2 B','teal collar, teal socks',True))):
        Y=n*R
        if n:d.rectangle((0,Y,2640,Y+R),fill=AL)
        d.text((70,Y+220),t,font=ft(130,1),fill=INK);d.text((74,Y+385),s,font=ft(38),fill=MUT)
        for g,(a,c) in enumerate(((15,9),(17,9),(20,8))):
            i=two(a,b);cx=960+g*600;y=Y+590;d.ellipse((cx-9*K,y-2*K,cx+9*K,y+K),fill=SHD)
            o.alpha_composite(i.resize((i.width*K,i.height*K),0),(cx-c*K,y-i.height*K));d.text((cx,y+30),str(a),font=ft(46,1),fill=MUT,anchor='mt')
    o.convert('RGB').save(D+'/two-teal-collar-v0.1.png')
    TEAL=Z.P[5]
    PL=Z.PL;d_=list(PL['dusk']);d_[5]=(.88,.78,.80);d_[6]=[(240,145,30)];PL['dusk']=tuple(d_)
    PL['night2']=('The trailer, at night',PL['night'][1],(160,72,320,182),(240,151),[(0,210,160),(1,264,164),(2,186,150),(3,292,174),(4,190,178)],PL['night'][5],PL['night'][6])
    purple=lambda a:boy('cloth' if a==20 else '3B','purple',a)      # slung, worn, slung again
    # whoever he isn't: she's in teal when he's purple, purple when he's red-orange
    for out,him,coat in(('him-in-the-world-purple-v0.1.png',purple,TEAL),('him-in-the-world-red-v0.2.png',two,party(5))):
        Z.P[5]=coat
        G=30;W=2*1200+3*G;rows=[(15,6,['ranch','haven']),(15,6,['dusk','night']),(17,5,['city','house','fire2']),(20,5,['boards','terrace','night2'])]
        ims=[(a,k,[(PL[n][0],Z.scene(n,him(a),a).convert('RGB')) for n in L]) for a,k,L in rows]
        H=G+sum(max(i.height for _,i in L)*k+(175 if n!=1 else 85) for n,(a,k,L) in enumerate(ims));o=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(o);y=G
        for n,(a,k,L) in enumerate(ims):
            if n!=1:d.text((G,y),'At %d'%a,font=ft(58,1),fill=INK);y+=90
            g=(W-2*G-sum(i.width*k for _,i in L))//(len(L)-1);x=G
            for t,i in L:o.paste(i.resize((i.width*k,i.height*k),0),(x,y));d.text((x,y+i.height*k+12),t,font=ft(34),fill=MUT);x+=i.width*k+g
            y+=max(i.height for _,i in L)*k+85
        o.save(D+'/'+out);print(o.size)
