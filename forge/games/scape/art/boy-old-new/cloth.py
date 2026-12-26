# 3 B, 3 B flipped (red-orange cloth, purple collar and socks), and the cloth that never turns into a jumper: slung, wrapped, slung again.
# run: PYTHONPATH=/tmp/tn python3 -W ignore cloth.py
import os
from PIL import Image,ImageDraw,ImageFont
from grow import ed,plain,recol,hx,JM,PU,S15,S17,S20,CRIM
from slim import DR as S15R
from him import J as HJ
D=os.path.dirname(os.path.abspath(__file__));CR=['524e45','8e8676','b9af9a','e2d6bc','ebdec4'];ACC=(PU[4],PU[3])
RED={15:HJ['B'],17:HJ['A'],20:HJ['4']}
def tee(i):                       # his white tee again: bare arms from the elbow
    i=i.copy();p=i.load();m={hx(a):hx(b) for a,b in zip(JM,CR)}
    for y in range(17,i.height):
        for x in range(i.width):
            if p[x,y][3] and p[x,y][:3] in m:p[x,y]=m[p[x,y][:3]]+(255,)
    return i
WRAP=ed(tee(S17),{16:'    GEEFFLLLXG',17:'   GEFFFFLLLXXG',18:' Y0GGFFFLLLXXG2Y',19:' Y0YZGGGGGEFLG2Y',20:' Y11Z000GEFLGG2Y',21:' sedZ000GEFLG mas',22:' sedZ000GEFLG mas',23:' sed    GEFLG mas',24:'         GGG'})
SLING=ed(plain(S20),{16:'  GEFG',17:'   GEFFG',18:'    GEFFG',19:'     GEFFG',20:'Y11Y  GEFLG Y22Y',21:'sed    GEFLG mas',22:'sed     GEFLGmasL',23:'sed     GFEFGmasX',24:'sed     GLFLGmas',25:'         GGG'})
S={'3B':{15:S15,17:S17,20:None},'cloth':{15:S15,17:WRAP,20:SLING}}
def ramp(i,k,a):                  # ed() draws in purple; move it to the red-orange when flipped
    i=recol(i,PU,CRIM if k=='purple' else ACC)
    if k=='purple':return i
    i=i.copy();p=i.load();c=9 if a==17 else 8;m={hx(x):hx(y) for x,y in zip(PU,RED[a])};n=set(map(hx,ACC));top=17 if a==17 else 16
    for y in range(i.height):
        for x in range(i.width):
            q=p[x,y][:3]
            if not p[x,y][3] or q not in m:continue
            sock=q in n and y>=i.height-(3 if a!=15 else 4)
            collar=(a==20 or FORM=='3B') and y==top and c-2<=x<=c+1
            if not sock and not collar:p[x,y]=m[q]+(255,)
    return i
def boy(form,k,a):
    global FORM;FORM=form
    if a==15:return recol(S15R if k!='purple' else S15,RED[15] if k!='purple' else PU,ACC if k!='purple' else CRIM)
    if form=='3B':
        if a==17:return ramp(S17,k,17)
        i=plain(S20);p=i.load()                  # the tee with coloured sleeves and the slanted seam
        for y in range(16,27):
            for x in range(18):
                q='%02x%02x%02x'%p[x,y][:3]
                if p[x,y][3] and q in CR and(x<=3 or x>=12 or y==16 or y==17 and x in(4,5,10,11) or y==18 and x in(4,11)):p[x,y]=hx(JM[CR.index(q)])+(255,)
        return ramp(i,k,20)
    return ramp(S['cloth'][a],k,a)
SETS=[('1','3 B','as it was','3B','purple'),('2','3 B flipped','red-orange with purple collar and socks','3B','red'),('3','The cloth','never becomes a jumper: slung, wrapped, slung again','cloth','purple'),('4','The cloth, flipped','same thing in red-orange','cloth','red')]
if __name__=='__main__':
    ft=lambda z,b=0:ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-%s.otf'%('Bold' if b else 'Regular'),z)
    BG=(232,224,206);AL=(222,212,188);SHD=(206,196,174);INK=(46,34,44);MUT=(118,104,98)
    K=15;R=620;o=Image.new('RGBA',(2640,4*R),BG);d=ImageDraw.Draw(o)
    for n,(t,h,s,f,k) in enumerate(SETS):
        Y=n*R
        if n%2:d.rectangle((0,Y,2640,Y+R-1),fill=AL)
        d.text((70,Y+150),t,font=ft(130,1),fill=INK);d.text((74,Y+310),h,font=ft(46,1),fill=INK)
        w='';y=Y+375
        for z in s.split():
            if d.textlength(w+z,font=ft(34))>540:d.text((74,y),w,font=ft(34),fill=MUT);y+=44;w=''
            w+=z+' '
        d.text((74,y),w,font=ft(34),fill=MUT)
        for g,(a,c) in enumerate(((15,9),(17,9),(20,8))):
            i=boy(f,k,a);cx=960+g*600;b=Y+515;d.ellipse((cx-9*K,b-2*K,cx+9*K,b+K),fill=SHD)
            o.alpha_composite(i.resize((i.width*K,i.height*K),0),(cx-c*K,b-i.height*K));d.text((cx,b+28),str(a),font=ft(44,1),fill=MUT,anchor='mt')
    o.convert('RGB').save(D+'/flipped-and-the-cloth-v0.1.png')
