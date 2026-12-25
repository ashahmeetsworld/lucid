import sys,os,random;sys.path[:0]=['/tmp/boy','/tmp/boy/r5'];os.chdir('/tmp/boy')
from boards import *
import g5
os.chdir('/tmp/boy/r5');V=g5.K
PW,PH=50,60
def h(c):return tuple(int(c[i:i+2],16) for i in(0,2,4))+(255,)
def world(a,seed=0):
    R=random.Random(seed*7+a);o=Image.new('RGBA',(PW,PH));d=ImageDraw.Draw(o);p=o.load()
    if a==10: # home: morning grass, fence, path
        d.rectangle((0,0,PW,PH),fill=h('7fae4c'));d.rectangle((0,0,PW,13),fill=h('4f8a3f'))
        for i in range(-3,PW,9):d.ellipse((i,-5+R.randint(0,3),i+12,11+R.randint(0,3)),fill=h('3c7538'));d.ellipse((i+1,-6+R.randint(0,2),i+8,5),fill=h('5b9a45'))
        for y,c in((17,'a9793f'),(18,'8a5c30'),(22,'a9793f'),(23,'8a5c30')):d.line((0,y,PW,y),fill=h(c))
        for x in range(4,PW,14):d.rectangle((x,14,x+2,27),fill=h('8a5c30'));d.line((x,14,x,27),fill=h('b98a4e'));d.line((x,28,x+3,28),fill=h('5c8a3a'))
        d.ellipse((4,44,46,58),fill=h('d3b06a'));d.ellipse((7,45,43,56),fill=h('dcbc7a'))
        for _ in range(26):
            x,y=R.randrange(PW-1),R.randrange(29,PH);
            if p[x,y]==h('7fae4c'):p[x,y]=h('93c25a' if R.random()<.7 else 'f3efd6')
    if a==15: # the city: night wall, signs, light on wet ground
        d.rectangle((0,0,PW,PH),fill=h('1b1c33'))
        for y in range(0,30,4):
            for x in range(-(y%8)//2,PW,8):d.rectangle((x,y,x+6,y+2),fill=h('24264a'))
        d.rectangle((3,4,13,25),fill=h('12132a'));d.rectangle((5,6,11,22),fill=h('ff5c93'));d.rectangle((6,7,10,21),fill=h('4a1f4a'))
        for y in(9,13,17):d.rectangle((7,y,9,y+2),fill=h('ffb3cf'))
        d.rectangle((34,2,48,11),fill=h('58e0d6'));d.rectangle((35,3,47,10),fill=h('174a58'))
        for x in(37,41,44):d.line((x,5,x+1,8),fill=h('c6fff6'))
        d.rectangle((35,16,47,30),fill=h('ffcf6b'));d.rectangle((41,16,41,30),fill=h('8a5b34'));d.rectangle((35,23,47,23),fill=h('8a5b34'))
        d.rectangle((0,31,PW,PH),fill=h('2b2d4d'));d.line((0,31,PW,31),fill=h('43466e'))
        for x0,c in((5,'8a3f70'),(38,'8f7048')):
            for y in range(33,PH):
                if R.random()<.72:d.line((x0+R.randint(-1,1),y,x0+6+R.randint(-1,1),y),fill=h(c) if y<46 else h('4d3b60'))
        for y in range(34,PH,9):d.line((0,y,PW,y),fill=h('23253f'))
    if a==20: # the far lands: pale sand, long dusk, too many stars
        for y in range(PH):
            c=['2a2350','3a2c62','573a74','7d4d83','a9688a','d08d8c'][min(5,y//5)];d.line((0,y,PW,y),fill=h(c))
        for _ in range(16):p[R.randrange(PW),R.randrange(16)]=h('f6e7ff')
        d.ellipse((31,4,41,14),fill=h('f7d9b0'));d.ellipse((34,3,43,12),fill=h('3a2c62'))
        for x0,w,y0 in((-4,16,15),(17,9,20),(38,18,17)):
            d.polygon([(x0,30),(x0+2,y0),(x0+w-3,y0),(x0+w,30)],fill=h('6d3f66'));d.line((x0+2,y0,x0+3,30),fill=h('9a5a78'))
        d.rectangle((0,29,PW,PH),fill=h('e3bd93'));d.line((0,29,PW,29),fill=h('f3d9b0'))
        for y in range(33,PH,6):
            x=R.randrange(-8,8)
            for k in range(x,PW,24):d.arc((k,y,k+18,y+5),200,340,fill=h('c99a7c'))
    return o
def looksb():
    k=6;W=60+2*(3*PW*k+2*8)+70+60;RH=PH*k+150;o=Image.new('RGBA',(W,170+4*RH+10),BG);d=ImageDraw.Draw(o)
    d.text((60,40),'Eight different boys, each growing up',font=ft(50,'Bold'),fill=INK);d.text((62,106),'v0.7 draft  ·  10 at home, 15 in the city, 20 in the far lands',font=ft(26),fill=MUT)
    for i,q in enumerate(V):
        x0=60+(i%2)*(3*PW*k+16+70);y=170+(i//2)*RH
        d.text((x0,y+8),q['n'],font=ft(58,'Bold'),fill=INK);d.text((x0+58,y+10),q['t'],font=ft(34,'SemiBold'),fill=INK);d.text((x0+58,y+53),q['s'],font=ft(25),fill=MUT)
        for j,a in enumerate((10,15,20)):
            g=world(a,i);stand(g,trim(q['fn'](a).img()),PW//2,PH-7);o.alpha_composite(up(g,k),(x0+j*(PW*k+8),y+100))
    o.convert('RGB').save('boy-eight-v0.7.png')
def shapes():
    o=Image.new('RGBA',(1960,900),BG);d=ImageDraw.Draw(o);d.text((60,36),'Shape only',font=ft(44,'Bold'),fill=INK)
    for i,q in enumerate(V):
        x0=60+(i%4)*470;y=430+(i//4)*400;d.text((x0,y-280),q['n'],font=ft(44,'Bold'),fill=INK)
        for j,a in enumerate((10,15,20)):put(o,sil(trim(q['fn'](a).img())),x0+70+j*142,y,5)
    o.convert('RGB').save('boy-eight-shapes-v0.7.png')
def gameb():
    g=Image.open('/tmp/boy/cap/ranch.png').convert('RGBA')
    pts=[(152,160),(190,160),(222,164),(254,160),(286,160),(230,208),(264,206),(298,208),(346,196)]
    for im,(x,y) in sorted(zip([crew('boy')]+[trim(q['fn'](10).img()) for q in V],pts),key=lambda q:q[1][1]):stand(g,im,x,y)
    o=Image.new('RGBA',(1708,960+90+8*330),BG);d=ImageDraw.Draw(o);o.alpha_composite(up(g,4),(0,0))
    for i,(x,y) in enumerate(pts):
        t='today' if i<1 else str(i);w=d.textlength(t,font=ft(26,'Bold'))+20;d.rounded_rectangle((x*4-w/2,y*4+10,x*4+w/2,y*4+44),8,fill=BG);d.text((x*4,y*4+11),t,font=ft(26,'Bold'),fill=INK,anchor='ma')
    d.text((40,980),'With the crew, at 10, 15 and 20',font=ft(40,'Bold'),fill=INK);y=1050
    for q in V:
        b=GR.crop((0,14,427,93))
        for im,x in zip([trim(q['fn'](a).img()) for a in(10,15,20)]+[crew(n) for n in('ranger','controller','striker','breaker','trickster')],[34,106,146,190,218,248,282,328]):stand(b,im,x,62)
        o.alpha_composite(up(b,4),(0,y));d.rounded_rectangle((16,y+16,76,y+76),12,fill=BG);d.text((46,y+22),q['n'],font=ft(40,'Bold'),fill=INK,anchor='ma');y+=330
    o.crop((0,0,1708,y-14)).convert('RGB').save('boy-eight-in-game-v0.7.png')
looksb();shapes();gameb()
