import sys,os;sys.path[:0]=['/tmp/boy','/tmp/boy/r4'];os.chdir('/tmp/boy')
from boards import *
from looks import B as ORIG
import g4
os.chdir('/tmp/boy/r4');V=g4.W
def looksb():
    W,PH=2160,560;o=Image.new('RGBA',(W,150+3*PH),BG);d=ImageDraw.Draw(o)
    d.text((60,44),'One boy, six ways he grows up',font=ft(48,'Bold'),fill=INK);d.text((62,108),'v0.6 draft  ·  10, 15 and 20',font=ft(24),fill=MUT)
    for i,q in enumerate(V):
        x0=60+(i%2)*1050;y=165+(i//2)*PH;d.line((x0,y,x0+990,y),fill=(206,194,170),width=2)
        d.text((x0,y+22),q['n'],font=ft(60,'Bold'),fill=INK);d.text((x0+62,y+26),q['t'],font=ft(36,'SemiBold'),fill=INK);d.text((x0+62,y+72),q['s'],font=ft(25),fill=MUT)
        for j,a in enumerate((10,15,20)):
            cx=x0+125+j*342;b=y+480;shadow(d,cx,b,17,9);put(o,trim(q['fn'](a,'front').img()),cx,b+4,9)
            for v,yy in(('side',b-150),('back',b)):
                shadow(d,cx+170,yy,14,4);put(o,trim(q['fn'](a,v).img()),cx+170,yy+2,4)
            d.text((cx,b+26),str(a),font=ft(27,'SemiBold'),fill=INK,anchor='ma')
    o.convert('RGB').save('boy-grows-v0.6.png')
def gameb():
    g=Image.open('/tmp/boy/cap/ranch.png').convert('RGBA')
    pts=[(152,160),(141,194),(204,150),(272,150),(346,196),(232,168),(296,208),(212,208)]
    L=[crew('boy')]+[trim(q['fn'](10,'front').img()) for q in V]
    pts=[(152,160),(204,152),(240,162),(276,152),(262,204),(300,208),(346,196)]
    for im,(x,y) in sorted(zip(L,pts),key=lambda q:q[1][1]):stand(g,im,x,y)
    o=Image.new('RGBA',(1708,960+90+6*330),BG);d=ImageDraw.Draw(o);o.alpha_composite(up(g,4),(0,0))
    for i,(x,y) in enumerate(pts):
        t='today' if i<1 else str(i);w=d.textlength(t,font=ft(26,'Bold'))+20
        d.rounded_rectangle((x*4-w/2,y*4+10,x*4+w/2,y*4+44),8,fill=BG);d.text((x*4,y*4+11),t,font=ft(26,'Bold'),fill=INK,anchor='ma')
    d.text((40,980),'With the crew, at 10, 15 and 20',font=ft(40,'Bold'),fill=INK);y=1050
    for q in V:
        b=GR.crop((0,14,427,93))
        for im,x in zip([trim(q['fn'](a,'front').img()) for a in(10,15,20)]+[crew(n) for n in('ranger','controller','striker','breaker','trickster')],[34,106,146,190,218,248,282,328]):stand(b,im,x,62)
        o.alpha_composite(up(b,4),(0,y));d.rounded_rectangle((16,y+16,76,y+76),12,fill=BG);d.text((46,y+22),q['n'],font=ft(40,'Bold'),fill=INK,anchor='ma');y+=330
    o.crop((0,0,1708,y-14)).convert('RGB').save('boy-grows-in-game-v0.6.png')
looksb();gameb()
def silb():
    o=Image.new('RGBA',(1710,900),BG);d=ImageDraw.Draw(o);d.text((60,40),'Shape only, and the colours he wears',font=ft(42,'Bold'),fill=INK)
    for i,q in enumerate(V):
        x0=60+(i%3)*550;y=400+(i//3)*400;d.text((x0,y-270),q['n'],font=ft(44,'Bold'),fill=INK)
        for j,a in enumerate((10,15,20)):
            im=trim(q['fn'](a,'front').img());put(o,sil(im),x0+75+j*165,y,5)
            seen={}
            for (x,yy),(r,t) in q['fn'](a,'front').g.items():
                if r not in('skin','ink','hair','cocoa') and t:seen[r]=seen.get(r,0)+1
            from kit import R,hx
            for k,r in enumerate(sorted(seen,key=seen.get,reverse=True)[:4]):d.rectangle((x0+22+j*165+k*26,y+16,x0+44+j*165+k*26,y+38),fill=R[r][3] if not isinstance(R[r][3],str) else hx(R[r][3]))
    o.convert('RGB').save('boy-shapes-v0.6.png')
silb()
