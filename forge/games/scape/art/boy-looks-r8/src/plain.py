import sys,os;sys.path[:0]=['/tmp/boy/r8','/tmp/boy'];os.chdir('/tmp/boy')
from boards import *
import boy8 as b
os.chdir('/tmp/boy/r8')
body0,face0=b.body,b.face
b.body=lambda *a,**k:body0(*((a[:5]+(8,)+a[6:]) if a[5]==9 else a),**{**k,'hold':0})
def grin(*a,**k):
    k.update(mouth='tooth',brow='up');return face0(*a,**k)
def mk(i,g=False):
    b.face=grin if g else face0
    return b.im(i,False)
def cut(i):return i.crop((0,i.getbbox()[1],44,i.getbbox()[3]))
def pl(o,i,cx,by,k):
    j=up(i,k);o.alpha_composite(j,(cx-20*k,by-j.height))
W=1500;o=Image.new('RGBA',(W,1890),BG);d=ImageDraw.Draw(o)
d.text((60,42),'6, 7 and 8, nothing in their hands',font=ft(48,'Bold'),fill=INK)
d.text((62,104),'v1.1 draft',font=ft(26),fill=MUT)
A={i:mk(i) for i in(6,7,8)};G={i:mk(i,True) for i in(6,7,8)}
for n,i in enumerate((6,7,8)):
    cx=270+n*480
    shadow(d,cx,620-6,17,14);pl(o,cut(A[i]),cx,620,14)
    d.text((cx-215,170),str(i),font=ft(46,'Bold'),fill=INK)
    shadow(d,cx,1150-6,17,11);pl(o,cut(G[i]),cx,1150,11)
d.text((60,715),"The same three with a little of 4's grin",font=ft(36,'Bold'),fill=INK)
d.text((60,1235),'With the crew and in the game',font=ft(36,'Bold'),fill=INK)
for n,q in enumerate(['trickster',6,'breaker',7,'striker',8]):
    cx=160+n*240;by=1530;shadow(d,cx,by-4,17,6)
    if isinstance(q,int):pl(o,cut(A[q]),cx,by,6)
    else:put(o,crew(q),cx,by,6)
g=Image.open('/mnt/project-files/scape/art/outlands-v3/shots/stones-11.png').convert('RGBA').resize((427,267),0).crop((106,78,336,123)).copy()
for i,x,y in((6,60,38),(7,112,40),(8,160,38)):
    s=Image.new('RGBA',g.size);ImageDraw.Draw(s).ellipse((x-9,y-3,x+8,y+2),fill=(10,30,20,80));g.alpha_composite(s)
    q=cut(A[i]);g.alpha_composite(q,(x-20,y-q.height+1))
o.alpha_composite(up(g,6),(60,1580))
o.convert('RGB').save('three-plain-v1.1.png')
