"""SPLITS: a street that is a bridge, strung between two towers. Behind it the avenue runs away into the city, bridge after bridge."""
from kit import *
from sinks_bg import bridge
import os
OUT='../out/splits/';os.makedirs(OUT,exist_ok=True)
def far():
    W,H=640,470;cx,vy=320,250;l=L(W,H);rng=np.random.default_rng(41);yy,xx=grid(H,W);t=yy/H
    n=noise(H,W,30,120,rng,5);r=np.hypot((xx-cx)/1.5,(yy-vy-90))
    l.ramp(.10+.55*np.exp(-(r/95)**1.5)+.30*np.clip((t-.45)/.55,0,1)**1.3+.16*(n-.5),['#040310','#080518','#100829','#1c0c42','#2c1260','#43207f','#4a3aac','#3f62d6','#4f97f2','#86d8ff'],d=.55)
    l.tint(np.exp(-(r/60)**2)*.55*(.5+n),'#ff7ad0',n=6,d=.6)
    # depth by depth, far to near: two rows of towers with streets between them
    D=[(16,.92,.05),(30,.8,.08),(50,.62,.11),(80,.42,.14),(122,.22,.16),(182,.08,.16)]
    for k,(gap,f,lit) in enumerate(D):
        c=[hx(q)*(1-f)+hx(m)*f for q,m in(('#070417','#3a2a86'),('#120b36','#46349c'),('#3a34a8','#6a5ad0'))];p=tuple('#%02x%02x%02x'%tuple(int(v) for v in q) for q in c)
        w=int(9+k*9);bw=3 if k<3 else 4
        for sd in(-1,1):
            for j in range(3 if k<5 else 2):
                x=cx+sd*(gap+w+j*w*2.05);top=vy-int(rng.integers(30,80)*(1+k*.75))-j*int(6+k*9)-(34 if sd*(k%2*2-1)>0 else 0)
                tr=[(w,top+int(w*2.4)),(w*.72,top+int(w*1.1)),(w*.45,top)]
                tower(l,x,H,tr,rng,p,fog=f*.8,lit=lit,up='#6fb4ff' if k%2 else '#a07cff',crown=['step','spire','fan','mast'][int(rng.integers(4))],bay_w=bw,rim=.55-f*.3,glow_to=.5,fins=k>2,dim=vy+120)
        # the streets at this depth
        for y in([vy+6-k*7,vy+30+k*15] if k<2 else [[vy+98],[vy+92],[vy+128],[vy-150]][k-2]):
            h=max(2,int(1.5+k*1.6));a,b=(cx-gap-2,cx+gap+2) if k<5 else (0,W);d=c[0]*.8;l.rect(a,y,b-a,h,d);e=.3 if y>vy else .75;l.rect(a,y,b-a,1,c[2]*e+d*(1-e));l.rect(a,y+h,b-a,1,hx('#5a7ae0')*(1-f*.3)*e+d*(1-e))
            for q in range(int(b-a)):
                s=np.sin(np.pi*(q+.5)/(b-a));l.rect(a+q,y+h+1,1,max(0,(1-s)*(4+k*5)),d)
            step=max(3,3+k*2);q=a+2
            while q<b-step:
                hh=max(1,int(1+k*1.5*rng.uniform(.7,1.3)));col=hx(['#ffb860','#ff5aa8','#45e0d0','#ffd890','#ff8a4a'][int(rng.integers(5))])
                if k>1:l.rect(q,y-hh-1,step-1,hh+1,d)
                l.rect(q+(k>1),y-hh+(k>1),max(1,step-2-(k>1)),max(1,hh-(k>1)),col*(.55+.3*rng.random())*(.7 if y>vy else .85)+c[2]*f*.25);q+=step+int(rng.integers(0,2+k))
        l.tint(np.clip((yy-vy-10)/170,0,1)**1.4*(.16+.1*f),'#4f8dff',l.a,n=8,d=.6)
    l.tint(np.clip((yy-vy-95)/110,0,1)**1.3*.75,'#5fb8ff',n=9,d=.6);l.tint(np.clip((yy-vy-150)/70,0,1)*np.exp(-((xx-cx)/150)**2)*.8,'#c8f4ff',n=8,d=.6)
    return l
ICON={'moon':['..####..','.##.....','##......','##......','##......','.##...#.','..####..'],
 'bowl':['..#..#..','.#..#...','..#..#..','########','.######.','..####..','.######.'],
 'key':['.###....','#...#...','#...####','#...#.##','.###....','........','........'],
 'eye':['..####..','.#....#.','#..##..#','#..##..#','.#....#.','..####..','........'],
 'bolt':['...###..','..###...','.#####..','...###..','..##....','.##.....','.#......']}
def icon(l,k,x,y,s,c,h):
    m=np.zeros((l.h,l.w),bool)
    for j,r in enumerate(ICON[k]):
        for i,b in enumerate(r):
            if b=='#':m[y+j*s:y+j*s+s,x+i*s:x+i*s+s]=True
    l.fill(m,c)
    if s>2:q=m&np.roll(m,1,0)&np.roll(m,-1,0)&np.roll(m,1,1)&np.roll(m,-1,1);l.fill(q,h)
    return m
def side(flip,W=300,H=300):
    """the tower the street grows out of: shutters, stairs, pipes, big signs. Repeats up and down"""
    l=L(W,H);rng=np.random.default_rng(50+flip);K,D,M,E='#050310','#0c0720','#1d1240','#43308a';l.rect(0,0,W,H,D);g=np.zeros((H,W),bool)
    for y in range(0,H,4):
        for x in range((y//4%2)*4,W,8):
            if rng.random()<.25:l.rect(x,y,7,3,'#110a2a')
    for y in range(0,H,60):
        l.rect(0,y,W,5,K);l.rect(0,y,W,1,E)
        for x in range(14,W-26,34):
            r=rng.random();l.rect(x,y+14,20,30,K)
            if r<.28:l.rect(x+1,y+15,18,28,'#a8642e');l.rect(x+1,y+15,18,8,'#ffb860');l.rect(x+9,y+15,2,28,'#3a1a24');l.rect(x+1,y+28,18,1,'#3a1a24')
            elif r<.42:l.rect(x+1,y+15,18,28,'#5a1c50');l.rect(x+1,y+15,18,8,'#c0408a');l.rect(x+9,y+15,2,28,K)
            elif r<.7:
                for q in range(y+15,y+43,3):l.rect(x+1,q,18,2,'#160e34')
            else:l.rect(x+1,y+15,18,28,'#0f0a2a');l.rect(x+9,y+15,2,28,K)
            l.rect(x-2,y+44,24,2,M)
    for y in range(0,H,60):                            # stairs zigzag on the outside
        l.rect(W-62,y+34,40,2,M);l.rect(W-62,y+26,40,1,M)
        for q in range(0,40,4):l.rect(W-62+q,y+26,1,8,M)
        l.line([(W-60,y+34),(W-26,y+94)] if (y//60)%2 else [(W-26,y+34),(W-60,y+94)],M,2)
    e=W-1;l.rect(e-12,0,13,H,K);l.rect(e,0,1,H,'#6a6af0');l.rect(e-13,0,1,H,M)
    for k,x,y,s,c,h in((('bowl',150,74,4,'#ff5aa8','#ffd8ea'),('eye',70,196,4,'#45e0d0','#d8fff8')) if not flip else (('moon',150,20,4,'#ffb048','#fff0c8'),('key',80,134,4,'#a07cff','#ece4ff'))):
        l.rect(x-7,y-7,8*s+14,7*s+14,K);l.rect(x-7,y-7,8*s+14,1,E);l.rect(x-7,y+7*s+6,8*s+14,1,E);g|=icon(l,k,x,y,s,c,h)
    G=blur(np.pad(g.astype(np.float32),8,mode='wrap'),7)[8:-8,8:-8]*1.7;col=np.zeros((H,W,3),np.float32)+hx('#ff5aa8');col[H//2:]=hx('#45e0d0')
    if flip:col[:H//3]=hx('#ffb048');col[H//3:]=hx('#a07cff')
    if flip:l.c=l.c[:,::-1].copy();l.a=l.a[:,::-1].copy();G=G[:,::-1].copy()
    return l,light(G,col)
if __name__=='__main__':
    far().img().save(OUT+'far.png')
    for i,n in((0,'L'),(1,'R')):a,b=side(i);a.img().save(OUT+'side'+n+'.png');b.save(OUT+'side'+n+'_g.png')
