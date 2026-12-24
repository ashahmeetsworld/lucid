from kit7 import *; import json
from rooms7 import mark, MARK
ENT=Image.open('shots/ent_paint.png').convert('RGBA')
HY=[('#1e2450','#34408a','#5060b0'),('#143c44','#2a7080','#4aa0a8'),('#1c3c22','#346a34','#5a9a48')]
def bush(c,x,y,s,r,k=None):
    A=HY[r.choice([0,0,1,2]) if k is None else k]
    for q in range(s): 
        a=x+r.randint(-s*2,s*2); b=y-r.randint(0,s+2); c.E(a,b,r.randint(2,4),2,A[0]); c.E(a,b-1,r.randint(1,3),1,A[1]); c.P(a-1,b-2,r.randint(1,2),1,A[2])
        if r.random()<.35: c.P(a,b-1,2,2,'#c8d0ff'); c.P(a,b-1,1,1,'#ffffff')
# ===== the view from the gap in the wall ==============================================================================================
def vista():
    W,H=1100,300; c=C(W,H); r=random.Random(3); SK=['#6fa6c8','#86b6cc','#a2c6cc','#c2d4c4','#e2dcb4','#f4dca0']
    for y in range(H):
        for x in range(0,W):
            t=y/128*5; i=min(5,int(t)); f=t-i; b=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]][y&3][x&3]/16
            c.px[x,y]=hx(SK[min(5,i+(f>b))])
    for x,y,w in ((120,34,70),(300,60,50),(520,26,90),(700,52,60),(930,38,80),(420,84,40),(820,86,46)):
        for k in range(6): a=r.randint(0,w//2); c.E(x+a-w//4,y+r.randint(-3,3),r.randint(12,22),r.randint(3,6),'#f4f0dc')
        c.P(x-w//3,y+4,w,2,'#d8dcc8')
    # far range, with the mountain they came through on the left; sea on the right
    def ridge(y0,amp,col,lip,sd,x0=0,x1=W,step=4):
        q=random.Random(sd); y=y0
        for x in range(x0,x1):
            if x%step==0: y+=q.choice([-1,-1,0,1,1]); y=max(y0-amp,min(y0+amp,y))
            c.P(x,y,1,H-y,col); c.P(x,y,1,2,lip)
    for x in range(0,360): 
        y=int(122-max(0,(1-abs(x-150)/200))*66+math.sin(x*.21)*2+math.sin(x*.07)*4); c.P(x,y,1,H-y,'#5c7494'); c.P(x,y,1,1,'#7e94ac'); 
        if (x*7)%13<3: c.P(x,y+6,1,18,'#4e6484')
    c.P(790,121,310,40,'#3f86a0'); ridge(118,6,'#6f8a98','#8fa6a8',4,300,803); 
    for k in range(60): c.P(800+r.randint(0,290),121+r.randint(0,34),r.randint(5,20),1,r.choice(['#5aa2b4','#8cc4c4','#357892']))
    for x in range(800,890): y=min(140,116+int((x-800)*(x-800)/330)); c.P(x,y,1,max(0,152-y),"#6f8a98"); c.P(x,y,1,1,'#8fa6a8')
    ridge(140,7,'#7c8a4c','#9aa65a',8,0,W,3); ridge(152,5,'#a88a34','#c8a848',9,0,W,3)
    for k in range(120): x=r.randint(0,W); y=r.randint(158,200); c.P(x,y,r.randint(8,30),1,r.choice(['#c8a440','#8f7428','#d8b850']))
    # rust-coloured dead trees and round green ones over the ochre
    def dead(x,y,h):
        for k in range(h): c.P(x+(k//5)%2,y-k,1 if k>h*.5 else 2,1,'#4a2418')
        for q in range(5): 
            s=1 if q%2 else -1; yy=y-h+q*3
            for k in range(6): c.P(x+s*k,yy-k//2,1,1,'#7a3a20')
        for q in range(14): c.P(x+r.randint(-7,7),y-h+r.randint(-3,9),2,1,r.choice(['#d8742c','#e89a3c','#a84a20']))
    def tree(x,y,s): c.P(x-1,y-4,3,5,'#4a2c1c'); c.E(x,y-7-s//2,s,s*.8,'#1e4420'); c.E(x-1,y-8-s//2,s-1,s*.8-1,'#3a7030'); c.E(x-2,y-10-s//2,s//2,s//3,'#6a9a40')
    for k in range(46):
        x=r.randint(6,W-6); y=r.randint(166,214)
        if 560<x<800: continue
        (dead if k%3 else tree)(x,y,r.randint(12,18) if k%3 else r.randint(5,8))
    # the hill of blue flowers, stepped, and the dome on it: small, gold, a long way off
    cx,by=684,146
    for j in range(11):
        w=int(30+118*math.sin(min(1,(j+.6)/11)*1.45))+r.randint(-7,7); y=by+j*7; c.P(cx-w,y+1,w*2,6,'#16241e'); c.E(cx-w,y+4,5,3,'#143c44'); c.E(cx+w,y+4,5,3,'#1e2450'); 
        for q in range(w//5): bush(c,cx+r.randint(-w+4,w-4),y+5,2,r)
        [c.P(cx-w+q,y,r.randint(6,20),1,'#b8a840' if j%2 else '#8c8a3c') for q in range(r.randint(0,12),w*2-14,26)]
        c.P(cx-4,y,8,7,'#efe6c0'); c.P(cx-4,y+3,8,1,'#b8ac84'); c.P(cx+3,y,1,7,'#b8ac84')
    D=ENT.crop((344,156,456,272)).resize((56,58),Image.LANCZOS).convert('RGBA'); px=D.load()
    for j in range(58):
        for i in range(56):
            p=px[i,j]; 
            if p[3]<120 or (p[0]+p[1]+p[2]<165 and (j<30 and (i<14 or i>42 or j<8))) : px[i,j]=(0,0,0,0)
            else: px[i,j]=tuple(min(255,(v//14)*14+4) for v in p[:3])+(255,)
    # redrawn small, by hand, from the shrine's own colours
    G=['#5a3c14','#b87c20','#e8b43c','#f8dc7a','#fff4c0']; bx,byy=cx,by+2
    c.P(bx-22,byy-3,45,6,'#5a5440'); c.P(bx-21,byy-3,43,4,'#efe6c0'); c.P(bx-21,byy-3,43,1,'#fffbe0')
    for x in (-19,-12,11,18): c.P(bx+x-2,byy-22,5,20,'#3c3c5c'); c.P(bx+x-1,byy-22,3,19,'#a8a8cc'); c.P(bx+x-1,byy-22,1,19,'#dcdcf0'); c.P(bx+x-3,byy-24,7,2,'#efe6c0')
    c.P(bx-9,byy-20,19,17,'#0a0c10'); 
    for j in range(20):
        w=int(math.sqrt(max(0,1-((19-j)/20)**2))*17)
        for i in range(-w-1,w+2): 
            t=2 if abs(i)<w*.6 else 1; t=3 if -w*.7<i<-w*.2 and j<15 else t; t=0 if abs(i)>w or i in (round(w*.35),round(-w*.75)) else t; c.P(bx+i,byy-43+j,1,1,G[t])
    c.P(bx-18,byy-24,37,2,G[0]); c.P(bx-17,byy-24,35,1,G[3]); c.P(bx-1,byy-50,3,7,G[1])
    # near ground: meadow, the broken edge of the town wall on both sides
    ridge(224,3,'#5e7a2c','#8aa63c',12,0,W,3)
    for k in range(260): x=r.randint(0,W); y=r.randint(230,298); c.P(x,y,1,r.randint(2,5),r.choice(['#7c9c38','#48641f','#a0b84a']))
    for k in range(80):   # a line of blue flowers, from his feet to the hill
        t=k/80; x=550+math.sin(t*5)*26*(1-t)+t*134; y=296-t*78; bush(c,int(x),int(y),1 if t>.5 else 3,r,k%2)
    c.im.convert('RGB').save('art/vista7.png')
vista()
# ===== things that stand in the world =================================================================================================
def spr(name,w,h,fn): c=C(w,h); fn(c); c.im.save(f'art/{name}.png')
WS=['#6a4420','#a8743a','#d8a850','#ecc878','#fae4a0']
def gap(c):   # a stretch of the outer wall that's come down, flowers coming in over it. 110 x 76, stands on y 70
    r=random.Random(6); X=55
    c.P(14,8,82,44,'#7c8a3c'); 
    for y in range(8,52): 
        for x in range(14,96): 
            t=(y-8)/44; c.px[x,y]=hx('#a2c6cc' if t<.3 else '#c8a848' if t<.5 else '#8a9c40')
    [c.P(65-w,y,w*2,2,k) for w,y,k in ((6,24,'#4aa0a8'),(10,26,'#34408a'),(15,28,'#2a7080'),(19,30,'#34408a'),(23,32,'#1c3c22'))]; c.P(64,24,2,10,'#efe6c0'); c.P(65,16,3,6,'#e8b43c'); c.E(66,20,3,2,'#f8dc7a')
    for s in (-1,1):    # torn edges
        for j in range(0,56):
            k=30+int(j*.0)+r.randint(-2,2)-(j//9)*2; 
            if s<0: c.P(0,j,max(0,X-k-8),1,WS[2]); 
            else: c.P(X+k+8,j,110,1,WS[2])
        for q in range(7):
            j=q*8; k=30-q*2; L=0 if s<0 else X+k+6; w=X-k-8 if s<0 else 110-L; c.P(L,j,w,8,WS[2]); c.P(L,j,w,1,WS[4]); c.P(L,j+7,w,1,WS[0]); 
            for z in range(L+(q%2)*7,L+w,14): c.P(z,j,1,8,WS[0]); c.P(z+1,j+1,1,6,WS[3])
            e=X-k-9 if s<0 else L; c.P(e,j,2,8,'#4a2c14')
    for k in range(34):
        x=r.randint(8,100); y=r.randint(50,70)-(4 if abs(x-X)>28 else 0); 
        if abs(x-X)<13: continue
        w=r.randint(7,14); h=r.randint(5,9); t=r.choice([1,2,2,3]); c.P(x-1,y-h-1,w+2,h+2,'#4a2c14'); c.P(x,y-h,w,h,WS[t]); c.P(x,y-h,w,1,WS[min(4,t+1)]); c.P(x,y-1,w,1,WS[t-1])
    for k in range(20): 
        x=r.choice([r.randint(12,38),r.randint(72,98)]); bush(c,x,r.randint(48,74),3,r,k%2)
    for y in range(52,76): c.P(X-12+r.randint(-1,1),y,24,1,r.choice(['#8a9c40','#7c8e38','#94a648']))
spr('gap7',110,78,gap)
for k in range(5):
    spr(f'hyd{k}',34,22,lambda c: [bush(c,17,19,5+k%3,random.Random(k*7+j),(k+j)%2 if j<3 else 2) for j in range(3)])
# her mum's cooking stall idea dropped: a bun cart on two wheels. front: buns and an awning. back: plain boards, a lamp hook, nothing for you
def cart(c,back):
    c.shadow(4,66,64,5,100); W=WOOD
    for x in (14,54): c.E(x,60,8,8,'#120b0e'); c.E(x,60,6,6,W[2]); c.E(x,60,4,4,'#120b0e'); c.P(x-6,60,13,1,W[3]); c.P(x,54,1,13,W[3]); c.E(x,60,1,1,'#c8a048')
    c.P(3,34,64,24,'#120b0e')
    for x in range(4,66,8): c.P(x,35,7,22,W[2 if (x//8)%2 else 1]); c.P(x,35,1,22,W[3]); c.P(x+6,35,1,22,W[0])
    for x in (5,62): c.P(x-1,10,5,26,'#120b0e'); c.P(x,10,3,26,W[3]); c.P(x,10,1,26,W[4])
    if not back:
        c.P(8,16,54,18,'#2a1814'); c.P(2,30,66,6,'#120b0e'); c.P(3,31,64,4,W[4]); c.P(3,34,64,1,W[1])
        for k in range(7): x=9+k*8; c.E(x+2,28,3,2,'#5a2c14'); c.E(x+2,27,3,2,'#d8924a'); c.P(x+1,26,2,1,'#fce0a0')
        for k in range(5): x=13+k*9; c.E(x+2,20,3,2,'#5a2c14'); c.E(x+2,19,3,2,'#c8803c'); c.P(x+1,18,2,1,'#f4c880')
        c.P(10,22,50,2,W[3]); c.P(24,42,24,12,'#120b0e'); c.P(25,43,22,10,'#e8d8b0'); c.E(36,48,4,2,'#c8803c'); c.P(34,46,3,1,'#fce0a0')
    else:
        for x in range(6,64,8): c.P(x,12,7,24,W[1 if (x//8)%2 else 2]); c.P(x,12,1,24,W[3]); c.P(x+6,12,1,24,W[0])
        c.P(6,20,58,3,W[3]); c.P(6,22,58,1,W[0]); c.P(6,46,58,3,W[3]); c.P(6,48,58,1,W[0]); c.P(33,24,4,3,'#3a3a46'); c.P(34,27,2,6,'#8a8a9a')
    for k in range(9):
        a='#e8dcc0' if k%2 else '#c8503c'; b='#b8a888' if k%2 else '#8a3028'
        if back: a,b=('#a89c88','#8a3a30')[k%2==0],('#7a6e5e','#5e2620')[k%2==0]
        c.P(k*8-1,2,8,10,a); c.P(k*8-1,10,8,2,b); c.P(k*8,12,6,2,a); c.P(k*8+1,14,4,1,b)
    c.P(0,1,71,1,'#120b0e'); c.P(0,2,71,1,'#f4e8cc' if not back else '#b8ac98')
spr('cart7f',72,72,lambda c:cart(c,0)); spr('cart7b',72,72,lambda c:cart(c,1))
# the hatch beside the house: two slanting doors in a stone kerb. shut and open
def hatch(c,op):
    S=['#241c22','#5a4c46','#7c6a5c','#9c8874','#c0aa8c']; c.stones(0,8,52,26,S,7,(8,14),3); c.P(0,8,52,1,S[4]); c.P(0,33,52,1,'#120b0e'); c.P(0,8,1,26,'#120b0e'); c.P(51,8,1,26,'#120b0e')
    c.P(5,11,42,20,'#120b0e')
    if op:
        c.P(6,12,40,18,'#07060a'); 
        for k in range(4): c.P(10,14+k*4,32,3,['#5a4c46','#463a38','#30282a','#1c181c'][k]); c.P(10,14+k*4,32,1,['#9c8874','#6a5a50','#443a38','#282226'][k])
        for x in (0,46): c.P(x-2 if x else 0,0,7,30,'#120b0e'); c.P(x-1 if x else 1,1,5,28,WOOD[2]); c.P(x-1 if x else 1,1,1,28,WOOD[4]); c.P(x-1 if x else 1,8,5,2,'#3a3a46'); c.P(x-1 if x else 1,20,5,2,'#3a3a46')
    else:
        for x in (6,26): 
            for q in range(3): c.P(x+q*6.5,12,6,18,WOOD[2+(q%2)]); c.P(x+q*6.5,12,1,18,WOOD[4]); c.P(x+q*6.5+5,12,1,18,WOOD[1])
            for y in (15,25): c.P(x,y,19,2,'#3a3a46'); c.P(x,y,19,1,'#6a6a7a')
        c.P(25,12,1,18,'#120b0e'); c.P(21,20,3,2,'#c8a048'); c.P(27,20,3,2,'#c8a048')
spr('hatch7a',52,36,lambda c:hatch(c,0)); spr('hatch7b',52,36,lambda c:hatch(c,1))
# carved panels in the inner wall, 40 x 26, and the ivy that's over them
def relief(c,k):
    A=['#7a5228','#b8843c','#d8a850','#f0cc80','#fff0b8']; c.P(0,0,40,27,A[0]); c.P(1,1,38,25,A[1]); c.P(1,1,38,1,A[4]); c.P(2,24,36,1,A[2])
    def man(x,y,up=1): c.P(x,y,3,3,A[4]); c.P(x-1,y+3,5,7,A[3]); c.P(x+3,y+4,1,6,A[0]); c.P(x-2,y+(1 if up else 4),1,4,A[3]); c.P(x+4,y+(1 if up else 4),1,4,A[3]); c.P(x-1,y+10,5,1,A[0])
    if k==0:
        for j in range(16): c.P(4+j*.6,22-j,18-j*1.1,1,A[2]); c.P(4+j*.6,22-j,1,1,A[4])
        c.P(9,16,6,7,A[0]); man(20,12); man(28,12); 
        for x in (18,24,26,32): c.P(x,10,2,3,'#ffb040'); c.P(x,9,1,1,'#fff0b0')
    if k==1:
        for j in range(12): w=int(math.sqrt(1-((11-j)/12)**2)*10); c.P(20-w,6+j,w*2,1,A[3]); c.P(20-w,6+j,2,1,A[4])
        c.P(10,18,20,2,A[4]); c.P(12,20,3,4,A[3]); c.P(25,20,3,4,A[3]); c.P(16,20,8,4,A[0]); c.P(19,2,2,4,'#ffb040'); man(4,13); man(33,13)
    if k==2:
        for j in range(12): w=int(math.sqrt(1-((11-j)/12)**2)*10); c.P(20-w,6+j,w*2,1,A[2])
        c.P(10,18,20,2,A[2]); r=random.Random(2)
        for q in range(26): x=r.randint(4,30); y=r.randint(3,20); [c.P(x+d,y+d//2,1,1,A[0]) for d in range(r.randint(4,9))]
        for q in range(12): x=r.randint(4,30); y=r.randint(3,20); [c.P(x+d,y+d//2+1,1,1,A[4]) for d in range(r.randint(3,6))]
for k in range(3): spr(f'relief{k}',40,27,lambda c:relief(c,k))
def ivy(c):
    r=random.Random(8)
    for k in range(150): x=r.randint(0,42); y=int(abs(r.gauss(0,1))*13); c.P(x,min(y,29),3,2,r.choice(['#1e3a22','#2e5a2e','#3f7334'])); c.P(x,min(y,29),1,1,r.choice(['#6a9a44','#8ab850','#3f7334']))
    for k in range(9): c.P(r.randint(2,40),r.randint(3,26),2,2,r.choice(['#5060b0','#8090d8']))
spr('ivy7',46,32,ivy)
import glob
fs=sorted(f for f in glob.glob('art/*.png') if not any(k in f for k in ('room','cellar7','road7','hollow7','vista','_'))); o=Image.new('RGB',(1100,560),(0x7a,0x8a,0x48)); x=y=0; o.paste(Image.open('art/vista7.png'),(0,0)); x=4;y=306
for f in fs:
    i=Image.open(f); i=i.resize((i.width*2,i.height*2),0)
    if x+i.width>1096: x=4;y+=100
    o.paste(i,(x,y),i); x+=i.width+6
o.save('art/_props.png')
