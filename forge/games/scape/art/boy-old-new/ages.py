# Him at 15, 17 and 20 in each colour left. Same face at every age; his older clothes are as locked.
import os
from PIL import Image,ImageDraw,ImageFont
from face import ed,C
from slim import D as S15,DR as S15R
C.update({'A':'9c7c62','B':'643421'})
H=os.path.dirname(os.path.abspath(__file__));IMG=H+'/../../../../decks/scape/img/boy-%d.png'
hx=lambda s:tuple(int(s[k:k+2],16) for k in(0,2,4))
def raw(a):i=Image.open(IMG%a).convert('RGBA');return i.resize((i.width//12,i.height//12),0)
# his exact 15-year-old head on the 17 and 20 bodies; only the body grows
C.update({'N':'35456a','O':'2b3856','P':'222c43','M':'181d2a'})
HEAD=S15.crop((0,0,19,16))
def grow(body,dx):
    o=Image.new('RGBA',(20,16+body.height));o.alpha_composite(body,(dx,16));o.alpha_composite(HEAD,(dx,0));return o
_r=raw(17);b17=Image.new('RGBA',(20,13));b17.alpha_composite(_r.crop((0,17,20,26)),(0,0));b17.alpha_composite(_r.crop((0,26,20,29)),(0,10))
for x,c in enumerate('....MNOPMMOOPM'):                      # one more row of leg than at 15
    if c!='.':b17.putpixel((x,9),hx(C[c])+(255,))
S17=grow(b17,0);S20=grow(raw(20).crop((0,16,18,31)),1)
JM=['12262a','183d44','1d4e58','24606c','6a8e8d'];SO=['d8603a','b14e2f'];TS=['3f7c84','24606c'];PU=['1e1930','2f284b','3f3562','4f4378','8070aa']
V=[('4','crimson terracotta',['3a1018','741d2a','9c2c33','c2423d','e57b66'],TS),('2','teal',JM,[PU[4],PU[3]]),('3','purple',PU,TS),('5','peach, terracotta + crimson',['4a1220','8e2232','c04a3a','e0734f','ffb891'],TS)]
def recol(i,J,S):
    m={hx(a):hx(b) for a,b in zip(JM+SO,list(J)+list(S))};i=i.copy();p=i.load()
    for y in range(i.height):
        for x in range(i.width):
            if p[x,y][3] and p[x,y][:3] in m:p[x,y]=m[p[x,y][:3]]+(255,)
    return i
def trio(v):return [recol(i,v[2],v[3]) for i in(S15R if v[0]=='5' else S15,S17,S20)]
if __name__=='__main__':
    F='/usr/share/fonts/opentype/inter/Inter-%s.otf';ft=lambda z,b=0:ImageFont.truetype(F%('Bold' if b else 'Regular'),z)
    BG=(232,224,206);AL=(224,215,193);INK=(46,34,44);MUT=(118,104,98);SHD=(206,196,174);K=18
    o=Image.new('RGBA',(2640,2000),BG);d=ImageDraw.Draw(o)
    for n,v in enumerate(V):
        X,Y=n%2*1320,n//2*1000
        if n in(1,2):d.rectangle((X,Y,X+1319,Y+999),fill=AL)
        d.text((X+60,Y+45),v[0],font=ft(84,1),fill=INK);d.text((X+130,Y+75),v[1],font=ft(40),fill=INK)
        for q,(i,a) in enumerate(zip(trio(v),(15,17,20))):
            cx=X+240+q*420;b=Y+830;d.ellipse((cx-9*K,b-2*K,cx+9*K,b+K),fill=SHD)
            ax=9.5 if a<20 else 10
            o.alpha_composite(i.resize((i.width*K,i.height*K),0),(int(cx-ax*K),b-i.height*K));d.text((cx,b+50),str(a),font=ft(52,1),fill=MUT,anchor='mt')
    o.convert('RGB').save(H+'/boy-three-ages-v0.2.png')
