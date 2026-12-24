# folkviews.py · the townsfolk seen from the side and from behind (v0.42). Every person's own front frame gives the hat, the hair, the
# skin and the coat; the side and back are then set down pixel by pixel on the same skeleton (head x4-18, body x5-17, feet at y30).
# columns: 0,1 side (steps) · 2,3 back (steps) · 4 side, shoulders up, eyes down · 5 back, shoulders up · 6 back, looking round · 7 side, sleeve to the nose
import sys, colorsys; from collections import Counter
from PIL import Image
from cells import S
W,H,N=24,31,8
hexc=lambda s:tuple(int(s[i:i+2],16) for i in (0,2,4))+(255,)
lum=lambda p:.3*p[0]+.59*p[1]+.11*p[2]
def mul(p,k): return tuple(max(0,min(255,round(v*k))) for v in p[:3])+(255,)
def skinny(p):
    h,s,v=colorsys.rgb_to_hsv(*[c/255 for c in p[:3]]); return p[3] and .02<h<.115 and .28<s<.6 and v>.55
def make(c):
    g=lambda x,y:c.getpixel((x,y)); face=Counter(g(x,y) for y in range(13,18) for x in range(7,15) if skinny(g(x,y))); skin=face.most_common(1)[0][0]
    sd=mul(skin,.78); sl=mul(skin,1.1); ol=Counter(g(x,y) for y in range(5,12) for x in range(4,19) if g(x,y)[3] and lum(g(x,y))<62).most_common(1)[0][0]
    hr=[p for y in range(11,15) for x in (5,6,7,8,15,16) for p in [g(x,y)] if p[3] and not skinny(p) and lum(p)>14]; hc=Counter(hr).most_common(); hair=max([p for p,n in hc[:3]],key=lum); 
    if lum(hair)<34: hair=mul(tuple(v+16 for v in hair[:3]),1.25)
    hd=mul(hair,.72); hl=mul(tuple(min(255,v+10) for v in hair[:3]),1.22)
    sv=Counter(g(x,y) for y in range(20,25) for x in (6,7,8) if g(x,y)[3] and not skinny(g(x,y)) and lum(g(x,y))>30).most_common(3); coat=max([p for p,n in sv[:2]],key=lambda p:colorsys.rgb_to_hsv(*[v/255 for v in p[:3]])[1]*lum(p)) if sv else (90,80,70,255)
    cd=mul(coat,.74); cl=mul(coat,1.18); cc=mul(coat,.5)
    sh=Counter(g(x,y) for y in range(20,25) for x in range(9,14) if g(x,y)[3]).most_common(1)[0][0]
    pant=Counter(g(x,y) for y in (26,27,28) for x in range(8,15) if g(x,y)[3] and lum(g(x,y))>20).most_common(1)[0][0]; pd=mul(pant,.7); boot=Counter(g(x,y) for x in range(6,16) for y in (29,30) if g(x,y)[3]).most_common(1)[0][0]
    apron=lum(sh)>150 and not skinny(sh); tie=mul(sh,.92)
    hat=c.crop((0,0,W,12)).copy()
    for y in range(12):                                   # drop whatever they're holding: the right half is the left half, a shade darker
        for x in range(12,24):
            p=g(22-x,y) if 0<=22-x else (0,0,0,0); hat.putpixel((x,y),mul(p,.9) if p[3] else (0,0,0,0))
    side_out=[(x,y,g(x,y)) for y in range(11,18) for x in (1,2,3) if g(x,y)[3]]        # ears of hair, buns
    def head(kind):
        im=Image.new('RGBA',(W,H),(0,0,0,0)); im.paste(hat,(0,0)); P=lambda x,y,p:im.putpixel((x,y),p)
        rows={11:(4,18),12:(4,18),13:(4,18),14:(4,18),15:(4,18),16:(5,17),17:(5,17),18:(6,16)}
        for y,(a,b) in rows.items():
            for x in range(a,b+1):
                if x in (a,b): P(x,y,ol); continue
                k=1 if x in (9,13) and y>12 else 0; P(x,y,hd if x>=b-2 or k or y>=17 else hl if (x in (7,8) and y<15) else hair)
        for x in range(8,15): P(x,19,ol)
        for x in range(9,14): P(x,18,sd if kind=='b' else hd)
        for (x,y,p) in side_out:
            P(x,y,p); 
            if kind=='b': P(22-x,y,mul(p,.9) if p[3] else p)
        if kind=='b':
            for y in range(12,17): P(11,y,hd)
            return im
        for (x,y,p) in side_out: P(x,y,(0,0,0,0)); P(min(23,22-x),y,mul(p,.9))
        # the face, looking left
        for y in range(12,19):
            a=5 if y<16 else 6 if y<18 else 7; b=10 if y<14 else 9 if y<17 else 10
            for x in range(a,b+1): P(x,y,skin if x<b else sd)
            P(a-1,y,ol)
        for x in range(5,11): P(x,12,hd if x%2 else hair)
        P(9,13,hair); P(3,15,ol); P(4,15,sl); P(4,16,ol); P(5,13,sl); P(11,15,skin); P(11,16,sd); P(12,15,sd)
        for y in (13,14,15) if kind=='s' else (15,): P(6,y,mul(ol,.9))
        if kind=='d':
            for x in (5,6,7): P(x,14,sd)
        P(7,16,mul(skin,.92)); P(6,17,sd)
        return im
    def body(kind,step):
        im=Image.new('RGBA',(W,H),(0,0,0,0)); P=lambda x,y,p:im.putpixel((x,y),p); R=lambda x,y,w,h,p:[P(i,j,p) for i in range(x,x+w) for j in range(y,y+h)]
        if kind=='b':
            R(7,19,9,7,ol); R(8,19,7,7,coat); R(8,19,7,1,cl); R(13,20,2,6,cd); R(11,21,1,5,cd); R(8,25,7,1,cd)
            for q,(x0,sx) in enumerate(((5,1),(17,-1))):
                X=lambda i:x0+sx*i
                for y in range(20,26): P(X(0),y,ol); P(X(1),y,coat if q==0 else cd); P(X(2),y,cd if q==0 else cc)
                P(X(1),19,ol); P(X(0),25,ol); P(X(1),25,skin if q==0 else sd); P(X(1),26,ol)
            if apron: R(8,22,7,1,tie); P(10,23,tie); P(12,23,tie); P(10,24,tie); P(12,24,tie); P(9,20,tie); P(13,20,tie); P(10,21,tie); P(12,21,tie); P(11,22,mul(tie,.7))
            for (x,q) in ((7,0),(12,1)):
                l=1 if step==q+1 else 0; R(x,26,4,4-l,ol); R(x+1,26,2,3-l,pant if q==0 else pd); R(x,29-l,4,2,boot); R(x,29-l,3,1,mul(boot,1.5))
        else:
            R(7,19,9,8,ol); R(8,19,7,7,coat); R(13,19,2,7,cd); R(9,19,4,1,cl); R(8,25,7,1,cd)
            if lum(sh)>lum(coat)*1.2 or apron: R(8,20,2,5,sh); P(8,24,mul(sh,.8))
            if step in (0,1,2):
                o={0:0,1:-1,2:1}[step]
                for y in range(20,26): d=round(o*(y-20)/4); R(10+d,y,3,1,cd); P(10+d,y,cc); P(12+d,y,cc)
                R(10+o,25,3,1,cc); P(11+o,25,skin); P(11+o,26,sd)
            if step==9:                                   # the sleeve up over the nose
                R(9,21,4,3,cc); R(9,21,3,2,coat); R(7,19,4,3,cc); R(7,19,3,2,coat); R(5,17,4,3,cc); R(5,17,3,2,cl); P(5,16,skin); P(6,16,skin); P(7,16,sd)
            f={0:(0,0),1:(-2,2),2:(1,-1),9:(0,0)}[step]
            R(10+f[1],26,4,4,ol); R(11+f[1],26,2,3,pd); R(9+f[1],29,5,2,boot); R(8+f[0],26,5,4,ol); R(9+f[0],26,3,3,pant); R(7+f[0],29,5,2,boot); R(7+f[0],29,4,1,mul(boot,1.5))
        return im
    def put(h,b,dy,hx=0,top=False):
        im=Image.new('RGBA',(W,H),(0,0,0,0))
        if top: im.alpha_composite(b); hh=Image.new('RGBA',(W,H)); hh.paste(h,(hx,dy)); im=Image.alpha_composite(im,hh); 
        else: im.alpha_composite(b); hh=Image.new('RGBA',(W,H)); hh.paste(h,(hx,dy)); im=Image.alpha_composite(im,hh)
        return im
    s,b,d=head('s'),head('b'),head('d'); out=[put(s,body('s',1),0),put(s,body('s',2),0),put(b,body('b',1),0),put(b,body('b',2),0),put(d,body('s',0),2,-1),put(b,body('b',0),2),put(s,body('b',0),0)]
    q=put(d,body('s',0),1); arm=body('s',9); 
    for y in range(16,24):
        for x in range(4,13):
            p=arm.getpixel((x,y)); 
            if p[3] and (y<19 or x<13) and (y>=19 or x<9): q.putpixel((x,y),p)
    return out+[q]
sheet=Image.new('RGBA',(W*N,H*29),(0,0,0,0)); r=0
for n,k in (('folk1',10),('folk2',12),('folk40',3),('folk41',4)):
    for i in range(k):
        c=S[n].crop((0,i*31,24,i*31+31)); 
        for j,im in enumerate(make(c)): sheet.paste(im,(j*W,r*H))
        r+=1
sheet.save('folkviews.png')
bg=Image.new('RGBA',(W*(N+1)*2+20,H*15),(0x5a,0x62,0x70,255)); r=0
for n,k in (('folk1',10),('folk2',12),('folk40',3),('folk41',4)):
    for i in range(k):
        X,Y=(0,r*H) if r<15 else (W*(N+1)+20,(r-15)*H); c=S[n].crop((0,i*31,24,i*31+31)); bg.alpha_composite(c,(X,Y)); bg.alpha_composite(sheet.crop((0,r*H,W*N,r*H+H)),(X+W,Y)); r+=1
bg.resize((bg.width*3,bg.height*3),0).save('fv.png')

# the children: the same heads on a body five rows shorter. rows: 0 a girl in yellow, 1 a boy in teal. cols: front, front, side, side, back, back, sleeve
kid=Image.new('RGBA',(W*7,H*2),(0,0,0,0))
def short(im,cut=(21,26)):
    o=Image.new('RGBA',(W,H),(0,0,0,0)); d=cut[1]-cut[0]; o.paste(im.crop((0,cut[1],W,H)),(0,cut[1])); o.alpha_composite(im.crop((0,0,W,cut[0])),(0,d)) if False else None
    t=im.crop((0,0,W,cut[0])); o.paste(t,(0,d)); b=im.crop((0,cut[1],W,H)); o.paste(b,(0,cut[1])); return o
for r,(n,i,sr) in enumerate((('folk1',4,4),('folk2',2,12))):
    fr=[S[n].crop((0,i*31,24,i*31+31)),S[n].crop((24,i*31,48,i*31+31))]
    for q in fr:                                # hands empty
        for y in range(18,31):
            for x in range(18,24): q.putpixel((x,y),(0,0,0,0))
    v=[sheet.crop((j*W,sr*H,j*W+W,sr*H+H)) for j in (0,1,2,3,7)]
    for j,im in enumerate(fr+v): kid.paste(short(im),(j*W,r*H))
kid.save('kid7.png'); kid.resize((W*28,H*8),0).save('kv.png')
