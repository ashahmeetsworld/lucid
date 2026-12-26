# Purple with a hoodie at 17 and the colours swapped at 20, and teal with a warmer collar and socks. Red beside them to compare.
import os
from PIL import Image,ImageDraw,ImageFont
from him import him,purple,V,recol,S15,S17,S20
from ages import JM,hx
from face import C
C.update({'G':JM[0],'X':JM[1],'L':JM[2],'F':JM[3],'E':JM[4],'Q':'d8603a','R':'b14e2f','W':'ebdec4'})
def ed(i,rows):
    i=i.copy()
    for y,r in rows.items():
        for x,c in enumerate(r):
            if c not in ' .':i.putpixel((x,y),hx(C[c])+(255,))
    return i
# hood bunched behind his neck, two drawstrings, front pocket
HOOD=ed(S17,{14:'  G            G',15:'  GE          XG',16:'  GEEElhhhhLLLXG',17:' GEEEEXGQRGXLLXXG',18:' GEFGEEXGGXLXGLXG',19:' GEFGEFWFWLLXGLXG',20:' GEFGEFWFWLLXGLXG',21:' GEFGEFXFFFXXGLXG',22:' GEFGEXFFFLLGGLXG'})
def swap(i,J):                                  # the jumper takes the colour, the stripe takes the cream
    m=dict(zip(map(hx,('524e45','8e8676','b9af9a','e2d6bc','ebdec4')),map(hx,J)));m.update({hx(JM[3]):hx('ebdec4'),hx(JM[2]):hx('b9af9a')})
    i=i.copy();p=i.load()
    for y in range(16,i.height):
        for x in range(i.width):
            if p[x,y][3] and p[x,y][:3] in m:p[x,y]=m[p[x,y][:3]]+(255,)
    return i
PU,TS=V[2][2],V[2][3]
socks=lambda i,S:recol(i,JM,S)
newp={15:purple[15],17:recol(HOOD,PU,TS),20:socks(swap(S20,PU),TS)}
teal=lambda S:{a:socks(i,S) for a,i in((15,S15),(17,S17),(20,S20))}
if __name__=='__main__':
    H=os.path.dirname(os.path.abspath(__file__));F='/usr/share/fonts/opentype/inter/Inter-%s.otf';ft=lambda z,b=0:ImageFont.truetype(F%('Bold' if b else 'Regular'),z)
    BG=(232,224,206);AL=(222,212,188);SHD=(206,196,174);INK=(46,34,44);MUT=(118,104,98)
    o=Image.new('RGBA',(2640,1560),BG);d=ImageDraw.Draw(o);K=13
    T=[('RED','to compare',him),('3','as it was',purple),('3 NEW','hoodie at 17, swapped at 20',newp),('2 A','orange',teal(('e8793c','bd5528'))),('2 B','gold',teal(('f0c04c','c98f2c'))),('2 C','crimson',teal(('d8443f','9c2c33')))]
    for n,(t,s,B) in enumerate(T):
        X,Y=n%3*880,n//3*780
        if n%2:d.rectangle((X,Y,X+879,Y+779),fill=AL)
        d.text((X+50,Y+45),t,font=ft(68,1),fill=INK);d.text((X+50+d.textlength(t,font=ft(68,1))+25,Y+72),s,font=ft(36),fill=MUT)
        for q,a in enumerate((15,17,20)):
            i=B[a];cx=X+150+q*290;b=Y+645;d.ellipse((cx-9*K,b-2*K,cx+9*K,b+K),fill=SHD);o.alpha_composite(i.resize((i.width*K,i.height*K),0),(int(cx-(9 if a==20 else 9.5)*K),b-i.height*K));d.text((cx,b+35),str(a),font=ft(40,1),fill=MUT,anchor='mt')
    o.convert('RGB').save(H+'/purple-hoodie-and-teal-collars-v0.1.png')
