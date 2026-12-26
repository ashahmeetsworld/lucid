# Ashah's pins 26 Dec 8:47pm as one set: 15 in B, 17 in A, 20 in 4. The jumper's colour deepens as he grows.
import os
from PIL import Image,ImageDraw,ImageFont
from ages import hx
from between import R,recol,V,S15R,S17,S20
from sheet import party
J={r[0]:r[2] for r in R};TS=V[0][3]
from slim import D as S15
him={15:recol(S15R,J['B'],TS),17:recol(S17,J['A'],TS),20:recol(S20,J['4'],TS)}
teal,purple=({15:recol(S15,v[2],v[3]),17:recol(S17,v[2],v[3]),20:recol(S20,v[2],v[3])} for v in(V[1],V[2]))
if __name__=='__main__':
    H=os.path.dirname(os.path.abspath(__file__));F='/usr/share/fonts/opentype/inter/Inter-%s.otf';ft=lambda z,b=0:ImageFont.truetype(F%('Bold' if b else 'Regular'),z)
    BG=(232,224,206);AL=(222,212,188);SHD=(206,196,174);INK=(46,34,44);MUT=(118,104,98)
    o=Image.new('RGBA',(2640,2190),BG);d=ImageDraw.Draw(o);P=[party(q) for q in range(6)];K=9
    # the trickster's coat as it was before the darker purple
    m={hx(a):hx(b) for a,b in zip(['8070aa','4f4378','3f3562','2f284b','1e1930'],['4a7a84','1e4a54','1e3a43','182d35','111d23'])}
    T=P[5].copy();p=T.load();c=0
    for y in range(T.height):
        for x in range(T.width):
            if p[x,y][3] and p[x,y][:3] in m:p[x,y]=m[p[x,y][:3]]+(255,);c+=1
    print('coat pixels',c)
    for r,(t,s,B) in enumerate((('RED','your three pins: B at 15, A at 17, 4 at 20',him),('2','teal',teal),('3','purple',purple))):
        y=r*730
        if r==1:d.rectangle((0,y,2640,y+729),fill=AL)
        d.text((60,y+45),t,font=ft(72,1),fill=INK);d.text((60+d.textlength(t,font=ft(72,1))+30,y+72),s,font=ft(40),fill=MUT)
        L=[(P[0],''),(P[1],''),(P[2],''),(B[15],'15'),(B[17],'17'),(B[20],'20'),(P[3],''),(P[4],''),(P[5],'purple coat'),(T,'teal coat')]
        g=(2640-sum(q.width for q,_ in L)*K)//11;x=g;b=y+610
        for q,n in L:
            w=q.width*K;d.ellipse((x+w//2-9*K,b-2*K,x+w//2+9*K,b+K),fill=SHD);o.alpha_composite(q.resize((w,q.height*K),0),(x,b-q.height*K))
            if n:d.text((x+w//2,b+30),n,font=ft(44 if len(n)<3 else 34,1),fill=MUT,anchor='mt')
            x+=w+g
    o.convert('RGB').save(H+'/three-sets-with-the-party-v0.2.png')
