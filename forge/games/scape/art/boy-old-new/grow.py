# Three ways the outfit grows up from the slung jumper at 15. Heads are the locked ones; only the clothes and shoes change.
import os,sys
from PIL import Image,ImageDraw,ImageFont
from ages import recol,hx,JM,PU,S20
from seventeen import A as S17
from slim import D as S15
D=os.path.dirname(os.path.abspath(__file__));CRIM=('d8443f','9c2c33')
L=dict(zip('GXLFE',PU));L.update(dict(zip('Y210Z',('524e45','8e8676','b9af9a','e2d6bc','ebdec4'))))
L.update(dict(zip('samde',('643421','ab6f4d','c08860','d8a57a','e8bd92'))));L.update({'Q':CRIM[0],'q':CRIM[1],'k':'6e1c26'})
BOOT=dict(zip(('dcdad7','ccd0d8','a7aab1','808287'),('9a6a44','7a4c30','5c3823','3a2218')))
def ed(i,R):
    i=i.copy()
    for y,r in R.items():
        for x,c in enumerate(r):
            if c=='_':i.putpixel((x,y),(0,0,0,0))
            elif c not in ' .':i.putpixel((x,y),hx(L[c])+(255,))
    return i
def boots(i):
    i=i.copy();p=i.load();m={hx(a):hx(b) for a,b in BOOT.items()}
    for y in range(i.height-2,i.height):
        for x in range(i.width):
            if p[x,y][3]:p[x,y]=m.get(p[x,y][:3],p[x,y][:3])+(255,)
    return i
def plain(i):                    # 20 without the stripe
    i=i.copy()
    for y in(19,20):
        for x in range(i.width):i.putpixel((x,y),i.getpixel((x,18)))
    return i
b17,b20=recol(S17,PU,CRIM),recol(plain(S20),PU,CRIM);b15=recol(S15,PU,CRIM)
# A: he pushes the sleeves up at 17; at 20 it no longer fits, so it's slung again, over a work shirt
A17=boots(ed(b17,{20:' GLL          XXG',21:' sed          mas',22:' sed          mas',23:' sed          mas'}))
A20=boots(ed(b20,{
 16:'  GEFG',17:'   GEFFG',18:'    GEFFG',19:'     GEFFG',20:'Y11Y  GEFFG Y22Y',21:'sed    GEFLG mas',22:'sed     GFLLGmas',23:'sed     GFFLXGXG',24:'sed    GEFLGXGXG',25:'      GEFG XG',26:'       GG'}))
# B: the same jumper, heavier each time: rolled neck, then a thick cable knit off the boat
B17=boots(ed(b17,{16:'     GEFFFLXG',17:'  GEEEFQQqqLXXXG',22:' GEFGELFLFXLXGLXG',23:' GFLGGGGGGGGGGXXG'}))
B20=boots(ed(b20,{15:'    QQQQQqqq',16:' GEEEFQQqqLXXXG',17:'GEFGEFFQqLLXGLXG',18:'GEFGELFQLLXLGLXG',19:'GEFGFEFFLLLXGLXG',20:'GEFGELFFLLXLGLXG',21:'GEFGFEFFLLLXGLXG',22:'GEFGELFFLLXLGLXG',23:'GFLGFLFLFLXLGXLG',24:'GLFGGGGGGGGGGLXG'}))
# C: a neckerchief at 17, then the jumper's wool is a poncho at 20
C17=boots(ed(b17,{16:'     kQQQQqqk',17:'  GEEkQQQqqkXXXG',18:'       kQQqk',19:'        kqk'}))
C20=boots(ed(b20,{15:'    kQQQQqqk',16:'  GEEkQQqqkXXG',17:' GEEFFkQqkLLXXG',18:'GEEFFFFkkLLLLXXG',19:'GEFFFFFFLLLLLXXG',20:'GEFFFFFFLLLLLXXG',21:'GQQQQQQQqqqqqqqG',22:'GEFFFFFFLLLLLXXG',23:'YGGEFFFFLLLLXGGY',24:'Y0YGGGFFLLGGY12Y',25:'      GGGG'}))
SETS=[('A','Full circle','wears it at 17, outgrows it by 20 and carries it again',A17,A20),('B','Off the boat','the same jumper gets thicker and heavier as he travels',B17,B20),('C','The road','a neckerchief at 17, a wool poncho by 20',C17,C20)]
if __name__=='__main__':
    ft=lambda z,b=0:ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-%s.otf'%('Bold' if b else 'Regular'),z)
    BG=(232,224,206);AL=(222,212,188);SHD=(206,196,174);INK=(46,34,44);MUT=(118,104,98)
    K=16;o=Image.new('RGBA',(2640,3*700+20),BG);d=ImageDraw.Draw(o)
    for n,(t,h,s,p,q) in enumerate(SETS):
        Y=n*700
        if n%2:d.rectangle((0,Y,2640,Y+699),fill=AL)
        d.text((70,Y+190),t,font=ft(130,1),fill=INK);d.text((74,Y+350),h,font=ft(46,1),fill=INK)
        w='';y=Y+415
        for z in s.split():
            if d.textlength(w+z,font=ft(34))>520:d.text((74,y),w,font=ft(34),fill=MUT);y+=44;w=''
            w+=z+' '
        d.text((74,y),w,font=ft(34),fill=MUT)
        for g,(i,a,c) in enumerate(((b15,'15',9),(p,'17',9),(q,'20',8))):
            cx=960+g*600;b=Y+590;d.ellipse((cx-9*K,b-2*K,cx+9*K,b+K),fill=SHD)
            o.alpha_composite(i.resize((i.width*K,i.height*K),0),(cx-c*K,b-i.height*K));d.text((cx,b+30),a,font=ft(44,1),fill=MUT,anchor='mt')
    o.convert('RGB').save(D+'/three-ways-he-grows-v0.1.png')
