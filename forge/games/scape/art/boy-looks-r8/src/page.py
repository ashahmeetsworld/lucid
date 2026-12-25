import sys,os;sys.path[:0]=['/tmp/boy/r8','/tmp/boy'];os.chdir('/tmp/boy')
from boards import *
import boy8
os.chdir('/tmp/boy/r8')
N={1:('Half and half','Mint, cream, red shoes'),2:("Nana's knitting",'Cream, blue, yellow boots'),3:('Jacket too big','Navy, mint, red shoes'),4:('Summer shirt','Yellow, pine green, brown'),
 5:('Buttoned up','Brick red, navy, a frog in a jar'),6:('Jumper round his waist','Cream, orange, navy'),7:('Borrowed T-shirt','Washed blue, a white hen'),8:('Big pocket','Teal, cream, tan')}
Q={i:boy8.im(i) for i in N}
def cut(i):return i.crop((0,i.getbbox()[1],44,i.getbbox()[3]))  # body centre stays at x=20
def pl(o,i,cx,by,k):
    j=up(i,k);o.alpha_composite(j,(cx-20*k,by-j.height))
W=1960;o=Image.new('RGBA',(W,3000),BG);d=ImageDraw.Draw(o)
d.text((60,42),'Eight takes on him at 10',font=ft(54,'Bold'),fill=INK);d.text((62,112),'v1.0 draft. Drawn new, to the crew\'s size and shapes. Things he carries can swap.',font=ft(28),fill=MUT)
for n,i in enumerate(N):
    cx=280+n%4*465;by=600+n//4*560
    shadow(d,cx,by-6,17,12);pl(o,cut(Q[i]),cx,by,12)
    d.text((cx-195,by-395),str(i),font=ft(46,'Bold'),fill=INK)
    d.text((cx,by+28),N[i][0],font=ft(32,'Bold'),fill=INK,anchor='ma');d.text((cx,by+70),N[i][1],font=ft(24),fill=MUT,anchor='ma')
y=1330;d.text((60,y),'With the crew',font=ft(42,'Bold'),fill=INK)
for r in range(2):
    by=y+350+r*300;seq=[1,'trickster',2,'breaker',3,'striker',4] if r==0 else [5,'striker',6,'trickster',7,'breaker',8]
    for n,q in enumerate(seq):
        cx=170+n*270;shadow(d,cx,by-4,17,7)
        if isinstance(q,int):pl(o,cut(Q[q]),cx,by,7)
        else:put(o,crew(q),cx,by,7)
y=2040;d.text((60,y),'In the game',font=ft(42,'Bold'),fill=INK)
g=Image.open('/mnt/project-files/scape/art/outlands-v3/shots/stones-11.png').convert('RGBA');g=g.resize((427,267),0).crop((68,18,388,130)).copy()
spots=[(40,68),(75,84),(112,96),(140,86),(176,94),(206,88),(236,72),(262,92)]
gd=ImageDraw.Draw(g)
for i,(x,yy) in sorted(zip(N,spots),key=lambda q:q[1][1]):
    s=Image.new('RGBA',g.size);ImageDraw.Draw(s).ellipse((x-9,yy-3,x+8,yy+2),fill=(10,30,20,80));g.alpha_composite(s)
    q=cut(Q[i]);g.alpha_composite(q,(x-20,yy-q.height+1))
b=up(g,6).crop((0,0,1840,672));o.paste(b.convert('RGB'),(60,y+70))
o.crop((0,0,W,y+800)).convert('RGB').save('eight-at-ten-v1.0.png')
