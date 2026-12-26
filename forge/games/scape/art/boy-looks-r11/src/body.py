import sys;sys.path[:0]=['/tmp/og11']
import five as F, j as J
from j import *
from place import *
os.chdir('/tmp/og11')
D=F.D
G='''......OO..........
.....OHO..........
.....OHOOOOOO.....
....OhHHHHHjjO....
...OhhHHHHHHjjO...
..OhhHHHHHHHHjjO..
..OhHHHHHHHHHjjO..
..OhHHHHHHHHHjjOO.
..OHHHjHHHjHHjjjkO
..OHHOaOHHOHHjkOO.
..OHOaaaOObOHOkO..
..OOaaxbbbbxcOOO..
...eaaxbbbbxcce...
...eadabbbbcdce...
....eaabmmbcde....
....eebbbbccee....
...044333332210...
.0430433333221020.
.0330433333221020.
.tw004333332210ut.
.twv00000000000ut.
.eabtwwwwwvvutcde.
.eabttttttttttcde.
.eeenppqnnqqrneee.
....nppqnnqqrn....
....nppqnnqqrn....
....nppqnnqqrn....
....nppqnnqqrn....
...ZsSSzZZSSzzZ...
...ZzzzZZZzzzZZ...'''.split('\n')
def h(c):
    c=c.lstrip('#') if isinstance(c,str) else c
    return tuple(int(c[k:k+2],16) for k in(0,2,4))+(255,)
def boy(jm):
    pal={}
    for ch,r in(('Okj Hh'.replace(' ',''),J.HB),('edcba',SKT),('01234',jm),('n rqp'.replace(' ',''),J.NV2)):
        for k,c in enumerate(ch):pal[c]=r[min(k+(0 if len(ch)>4 or k==0 else 0),4)]
    pal.update(t=HW[0],u=HW[1],v=HW[2],w=HW[4],Z=J.WS[0],z=J.WS[2],S=J.WS[3],s=J.WS[4],x='2a1710',m=SKT[0])
    i=Image.new('RGBA',(18,len(G)),(0,0,0,0))
    for y,r in enumerate(G):
        assert len(r)==18,(y,len(r))
        for x,c in enumerate(r):
            if c!='.':i.putpixel((x,y),h(pal[c]))
    return i
def bare():
    'the Ranger with bow, arrows and lantern taken off, for the shape only'
    r=F.fr('ranger').crop(F.fr('ranger').getbbox());i=r.copy()
    for y in range(r.height):
        for x in range(r.width):
            if (y>=22 and x<8) or (y>=22 and x>17) or (y in range(10,15) and x>18) or (y==7 and x>19):
                if not(y in(22,) and x>=5 and x<8):i.putpixel((x,y),(0,0,0,0))
    return i
def blk(i):
    s=Image.new('RGBA',i.size,(30,26,40,255));s.putalpha(i.getchannel('A'));return s
def drop(i,rows):
    i=i.crop(i.getbbox());k=[y for y in range(i.height) if y not in rows];o=Image.new('RGBA',(i.width,len(k)))
    for n,y in enumerate(k):o.paste(i.crop((0,y,i.width,y+1)),(0,n))
    return o
def trio(jm,a=(),b=()):
    M=(D[0],jm,J.NV2,J.WS,D[4],None)
    return drop(J.F4[0](M).img(),a),drop(J.F4[1](M).img(),b),boy(jm)
if __name__=='__main__':
    r=F.fr('ranger');r=r.crop(r.getbbox())
    W=1800;o=Image.new('RGBA',(W,1990),BG);d=ImageDraw.Draw(o)
    d.rectangle((0,1330,W,1990),fill=(224,215,193))
    def put(i,x,b,K,sh=1,off=0):
        if sh:shadow(d,x,b-6,17,K)
        u=up(i,K);o.alpha_composite(u,(int(x-u.width//2+off*K),b-u.height))
    def t(x,y,s,z=38):d.text((x,y),s,font=ft(z,'Bold'),fill=INK,anchor='mt')
    X=(350,900,1450);n=boy(J.RU)
    for x,q in zip(X,('The Ranger at 20','The boy at 20','In blue')):t(x,40,q)
    for x,i in zip(X,(r,n,boy(J.WB))):put(i,x,680,18,1,-1 if i is r else 0)
    for x,i in zip(X[:2],(bare(),n)):put(blk(i),x,1280,18,0,-1 if x==350 else 0)
    a,b,c=trio(J.RU,(5,),(5,24,28))
    for x,i,q in zip((270,690,1110,1530),(a,b,c,r),('10','15','20','The Ranger')):put(i,x,1890,14,1,-1 if i is r else 0);t(x,1370,q)
    o.convert('RGB').save('same-build-v0.2.png')
