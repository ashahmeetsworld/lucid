# The new boy with the old boy's calmer face and softer fringe. Only the flagged pixels change.
from sheet import old,new,party
from PIL import Image,ImageDraw,ImageFont
import os
H=os.path.dirname(os.path.abspath(__file__))
C={'a':'2a1710','b':'6e452c','c':'5a3824','e':'462c1d','f':'d8a57a','g':'e8bd92','h':'c08860','i':'1c1216','k':'2a1a18','l':'ab6f4d','S':'bd865c','m':'7a4630','w':'85573a','v':'986a49','p':'dc9a7c'}
h=lambda s:tuple(int(s[k:k+2],16) for k in(0,2,4))+(255,)
def ed(i,rows):
    i=i.copy()
    for y,r in rows.items():
        for x,c in enumerate(r):
            if c not in ' .':i.putpixel((x,y),h(C[c]))
    return i
# 1: fringe in hair colour with a soft shadow under it, no brows, small level mouth
R1={7:'         c    c',8:'  cbbcbcbSbbccb',9:'  ceSSSSfffSSSS',12:'       f  f',13:'        ff',14:''}
M={13:'        fm'}
one=ed(ed(new,R1),M)
# 2: the same, plus the old hair shading: a lit band across the top, darker to the right
R2={3:'     wwwwbb',4:'    vvwwwwbbb',5:'   vwwwwwwbbbb',6:'  wwwwwwbbcbbb',7:' wwwwcbbbc    c'}
two=ed(one,R2)
# 3: the same, plus the old boy's fuller fringe and warm cheeks
R3={8:'  cbbcbbcbbcbbc',9:'  ccScSSSScSSSc',12:'   pp       pp'}
three=ed(two,R3)
V=[one,two,three]
if __name__=='__main__':
    F='/usr/share/fonts/opentype/inter/Inter-%s.otf'; ft=lambda z,b:ImageFont.truetype(F%('Bold' if b else 'Regular'),z)
    BG=(232,224,206);INK=(46,34,44);MUT=(118,104,98)
    K=20;W=5*560+80;o=Image.new('RGBA',(W,1420),BG);d=ImageDraw.Draw(o)
    d.rectangle((40+1120,0,W,860),fill=(224,215,193))
    for n,(i,t,s) in enumerate([(old,'OLD',''),(new,'NOW',''),(one,'1','softer fringe, calm face'),(two,'2','plus the old hair shading'),(three,'3','plus fuller fringe, warm cheeks')]):
        cx=40+280+n*560;b=640;w=i.width*K;d.ellipse((cx-9*K,b-2*K,cx+9*K,b+K),fill=(206,196,174))
        o.alpha_composite(i.resize((w,i.height*K),0),(cx-w//2,b-i.height*K))
        d.text((cx,700),t,font=ft(60,1),fill=INK,anchor='mt');d.text((cx,780),s,font=ft(32,0),fill=MUT,anchor='mt')
    # at a small size, between friends
    K=8;P=[party(q) for q in range(6)];x=0
    for r,i in enumerate(V):
        x=40+r*960;b=1300;d.text((x+20,930),str(r+1),font=ft(60,1),fill=INK)
        L=[P[0],P[1],i,P[2]];g=(900-sum(q.width for q in L)*K)//5//K*K;x+=g
        for q in L:
            w=q.width*K;d.ellipse((x+w//2-9*K,b-2*K,x+w//2+9*K,b+K),fill=(206,196,174));o.alpha_composite(q.resize((w,q.height*K),0),(x,b-q.height*K));x+=w+g
    o.convert('RGB').save(H+'/boy-face-fix-v0.1.png')
