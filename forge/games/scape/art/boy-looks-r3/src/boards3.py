import sys,os;sys.path[:0]=['/tmp/boy','/tmp/boy/r3'];os.chdir('/tmp/boy')
from boards import *
from looks import B as ORIG
import b3
os.chdir('/tmp/boy/r3');V=b3.V
def looksb():
    W,PH=2160,560;o=Image.new('RGBA',(W,150+3*PH),BG);d=ImageDraw.Draw(o)
    d.text((60,44),'The boy: same hair, six versions',font=ft(48,'Bold'),fill=INK);d.text((62,108),'v0.5 draft  ·  10, 15 and 20',font=ft(24),fill=MUT)
    for i,q in enumerate(V):
        x0=60+(i%2)*1050;y=165+(i//2)*PH;d.line((x0,y,x0+990,y),fill=(206,194,170),width=2)
        d.text((x0,y+22),q['n'],font=ft(60,'Bold'),fill=INK);d.text((x0+62,y+26),q['t'],font=ft(36,'SemiBold'),fill=INK);d.text((x0+62,y+72),q['s'],font=ft(25),fill=MUT)
        for j,a in enumerate((10,15,20)):
            cx=x0+130+j*335;b=y+480;shadow(d,cx,b,17,9);put(o,trim(q['fn'](a,'front').img()),cx,b+4,9)
            for v,yy in(('side',b-150),('back',b)):
                shadow(d,cx+165,yy,14,4);put(o,trim(q['fn'](a,v).img()),cx+165,yy+2,4)
            d.text((cx,b+26),str(a),font=ft(27,'SemiBold'),fill=INK,anchor='ma')
    o.convert('RGB').save('boy-hair-v0.5.png')
def gameb():
    g=Image.open('/tmp/boy/cap/ranch.png').convert('RGBA')
    pts=[(152,160),(141,194),(204,150),(272,150),(346,196),(232,168),(296,208),(212,208)]
    L=[crew('boy'),trim(ORIG(10,'front').img())]+[trim(q['fn'](10,'front').img()) for q in V]
    pts=[(152,160),(134,205),(204,152),(240,162),(276,152),(262,204),(300,208),(346,196)]
    for im,(x,y) in sorted(zip(L,pts),key=lambda q:q[1][1]):stand(g,im,x,y)
    o=Image.new('RGBA',(1708,960+90+6*330),BG);d=ImageDraw.Draw(o);o.alpha_composite(up(g,4),(0,0))
    for i,(x,y) in enumerate(pts):
        t=['today','original B'][i] if i<2 else str(i-1);w=d.textlength(t,font=ft(26,'Bold'))+20
        d.rounded_rectangle((x*4-w/2,y*4+10,x*4+w/2,y*4+44),8,fill=BG);d.text((x*4,y*4+11),t,font=ft(26,'Bold'),fill=INK,anchor='ma')
    d.text((40,980),'With the crew, at 10, 15 and 20',font=ft(40,'Bold'),fill=INK);y=1050
    for q in V:
        b=GR.crop((0,14,427,93))
        for im,x in zip([trim(q['fn'](a,'front').img()) for a in(10,15,20)]+[crew(n) for n in('ranger','controller','striker','breaker','trickster')],[34,106,146,190,218,248,282,328]):stand(b,im,x,62)
        o.alpha_composite(up(b,4),(0,y));d.rounded_rectangle((16,y+16,76,y+76),12,fill=BG);d.text((46,y+22),q['n'],font=ft(40,'Bold'),fill=INK,anchor='ma');y+=330
    o.crop((0,0,1708,y-14)).convert('RGB').save('boy-hair-in-game-v0.5.png')
looksb();gameb()
