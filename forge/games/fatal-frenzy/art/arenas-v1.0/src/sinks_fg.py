"""SINKS: a grand old hotel with its front torn off, lights still on."""
from kit import *
import os,json
OUT='../out/sinks/';os.makedirs(OUT,exist_ok=True)
K='#070410';WOOD,WOOD2='#160914','#26101f';BR,BR2,BR3='#6e4c2c','#a87c48','#3c2820';ST,ST2='#120f2e','#231d52'
def slab(w,main=False,seed=1):
    """carpet on boards over a plaster ceiling (upper floors), marble terrace (ground)"""
    top=8;h=top+(42 if main else 19);l=L(w,h);rng=np.random.default_rng(seed)
    if main:
        l.rect(0,top,w,1,'#c9a878');l.rect(0,top+1,w,1,'#7a5a48');l.rect(0,top+2,w,4,'#2a2148')
        for x in range(0,w,20):l.rect(x,top+2,10,4,'#1a1436')
        l.rect(0,top+6,w,1,K);l.rect(2,top+7,w-4,1,BR);l.rect(2,top+8,w-4,17,ST)
        for x in range(8,w-12,24):                       # sunburst frieze
            for k in range(5):
                a=np.pi*(k+.5)/5;l.line([(x+10,top+22),(x+10+np.cos(a)*9,top+22-np.sin(a)*11)],ST2)
            l.rect(x+8,top+21,5,2,BR);l.rect(x+22,top+9,1,15,K)
        l.rect(2,top+25,w-4,1,BR);l.rect(5,top+26,w-10,6,'#0d0a24');l.rect(5,top+26,w-10,1,ST2)
        for x in range(8,w-10,8):l.rect(x,top+32,4,4,'#0d0a24');l.rect(x,top+32,4,1,ST2)
        l.rect(12,top+36,w-24,4,K);l.rect(12,top+39,w-24,1,ST2)
    else:
        l.rect(0,top,w,1,'#d0605c');l.rect(0,top+1,w,2,'#6a1a30');l.rect(0,top+3,w,1,BR);l.rect(0,top+4,w,4,'#23101c')
        for x in range(3,w,13):l.rect(x,top+4,1,4,K)
        l.rect(3,top+8,w-6,1,K);l.rect(3,top+9,w-6,5,'#2c1a30');l.rect(3,top+9,w-6,1,'#4c3048')
        for x in range(6,w-6,5):l.rect(x,top+12,3,3,'#3a243c')
        l.rect(8,top+15,w-16,2,'#1a0f22');l.rect(8,top+16,w-16,1,BR)
    for sx,dr in((0,-1),(w-1,1)):                        # torn ends: boards and pipe
        for k in range(4):
            n=int(rng.integers(0,5));l.a[top+4+k*3:top+7+k*3,(slice(0,n) if dr<0 else slice(w-n,w))]=False
    return l,top
def fan(l,x,y):
    """wall light: a small brass fan, warm rather than white"""
    y-=1;l.rect(x-1,y+3,3,3,BR3);l.poly([(x-3,y+2),(x+3,y+2),(x+2,y-1),(x-2,y-1)],'#c98a4a');l.rect(x-1,y,3,2,'#ffcf80');l.rect(x-3,y+3,7,1,BR)
def room(v,w=290,h=50):
    l=L(w,h);rng=np.random.default_rng(70+v);yy,xx=grid(h,w);cx=w//2;x0,x1=5,w-5
    base,pat,lite={0:('#1e0f2a','#271438','#3a2050'),1:('#2a0d1e','#341226','#4c1c34'),2:('#1a1030','#221640','#32225a'),3:('#0f1c30','#142640','#1f3a5c'),4:('#240f20','#2e142a','#44203c')}[v]
    l.rect(x0,0,x1-x0,h,base)
    ix,iy=xx.astype(int),yy.astype(int)
    m=l.a&(((ix%8==4)&(iy%8<5))|((ix%8==3)&(iy%8==2))|((ix%8==5)&(iy%8==2))|((ix%8==0)&(iy%8==6)))&(yy>4)&(yy<h-13);l.c[m]=hx(pat)
    l.rect(x0,h-13,x1-x0,13,WOOD);l.rect(x0,h-13,x1-x0,1,BR);l.rect(x0,h-1,x1-x0,1,K)
    for x in range(x0+3,x1-12,14):l.rect(x,h-10,11,7,WOOD2);l.rect(x,h-10,11,1,'#381a2c');l.rect(x+1,h-9,9,5,WOOD)
    l.rect(x0,0,x1-x0,3,WOOD);l.rect(x0,3,x1-x0,1,BR3)
    def pil(x):
        l.rect(x-4,3,9,h-3,'#130a1c');l.rect(x-4,3,1,h-3,lite);l.rect(x+4,3,1,h-3,K)
        for k in(-2,0,2):l.rect(x+k,9,1,h-20,'#22122c')
        l.rect(x-5,3,11,4,WOOD2);l.rect(x-5,6,11,1,BR);l.rect(x-5,h-6,11,6,WOOD2);l.rect(x-5,h-6,11,1,BR3)
    def win(x,wd,sill=h-14,arch=True,top=8):
        """a real hole: the city shows through"""
        m=(np.abs(xx+.5-x)<wd/2)&(yy<sill)&(yy>=top+ (wd/2 if arch else 0))
        if arch:m|=(np.hypot(xx+.5-x,yy-(top+wd/2))<wd/2)&(yy<=top+wd/2)
        fr=np.zeros_like(m)
        for a in range(-2,3):
            for b in range(-2,3):fr|=np.roll(np.roll(m,a,0),b,1)
        l.fill(fr&~m,WOOD);l.c[fr&~m&np.roll(m,1,0)]=hx(BR);l.a[m]=False
        for k in np.arange(-wd/2+wd/4,wd/2-1,wd/4):l.rect(x+k,top,1,sill-top,WOOD)
        l.rect(x-wd/2,top+wd/2 if arch else top+10,wd,1,WOOD);l.a[(yy<top+wd/2)&(np.hypot(xx+.5-x,yy-(top+wd/2))>=wd/2+2)&False]=False
        for i in range(int(wd*sill*.06)):                 # panes gone, some still there
            pass
    def door(x,op=False):
        l.rect(x-7,12,14,h-12,WOOD);l.rect(x-7,11,14,1,BR);l.rect(x-7,12,1,h-12,BR3)
        l.rect(x-5,14,10,h-14,K if op else '#2a121f')
        if not op:
            for y in(16,31):l.rect(x-3,y,6,12,'#1c0c17');l.rect(x-3,y,6,1,'#3c1c2c')
            l.rect(x+3,h-17,1,2,'#e0a860')
        else:l.rect(x-5,14,3,h-14,'#2a121f');l.rect(x-1,h-18,6,18,'#0d0718')
        l.rect(x-1,8,3,2,'#e0a860')
    def frame(x,y,a,b,t=0):l.poly([(x,y),(x+a,y+t),(x+a-t,y+b+t),(x-t,y+b)],BR3);l.poly([(x+1,y+1),(x+a-1,y+t+1),(x+a-t-1,y+b+t-1),(x-t+1,y+b-1)],'#0f0a20')
    def drape(x,s):
        for k in range(7):l.rect(x+s*k,5,1,30-k*3 if k<5 else 12,'#5a1428' if k%2 else '#3a0c1c')
    if v==0:                                              # lobby: great fan window, stairs, the key wall
        win(cx,58,h-14);drape(cx-35,1);drape(cx+35,-1)
        for x in(cx-52,cx+52,cx-118,cx+118):pil(x)
        l.rect(cx-109,13,42,24,BR3);l.rect(cx-108,14,40,22,WOOD);l.rect(cx-109,13,42,1,BR)
        for a in range(6):
            for b in range(3):l.rect(cx-106+a*6+(a//3)*1,17+b*6,5,5,'#2e1a24');l.rect(cx-106+a*6+(a//3)*1,17+b*6,5,1,K);l.rect(cx-104+a*6,18+b*6,1,3 if (a+b)%3 else 0,'#8a6438')
        l.rect(cx-112,h-15,50,15,'#1c0c17');l.rect(cx-113,h-16,52,2,BR);l.rect(cx-70,h-19,3,3,'#e0a860')
        for k in range(8):l.rect(cx+66+k*5,h-4-k*4,45-k*5+3,4+k*4,'#150915' if k%2 else '#1b0c1a');l.rect(cx+66+k*5,h-4-k*4,5,1,'#5a1428')
        fan(l,cx-52,18);fan(l,cx+52,18)
    if v==1:                                              # corridor of doors
        for i,x in enumerate((cx-112,cx-68,cx-24,cx+24,cx+68,cx+112)):door(x,i==4)
        for x in(cx-90,cx-46,cx+46,cx+90):fan(l,x,18)
        frame(cx-6,13,13,16,2)
        l.rect(cx+84,h-14,14,2,BR);l.rect(cx+85,h-12,1,10,BR3);l.rect(cx+96,h-12,1,10,BR3);l.rect(cx+87,h-18,8,4,'#3a243c');l.rect(cx+90,h-20,2,2,BR2)
    if v==2:                                              # ballroom: three tall windows, a piano
        for x in(cx-84,cx,cx+84):win(x,40,h-13);drape(x-25,1);drape(x+25,-1)
        for x in(cx-122,cx-42,cx+42,cx+122):pil(x);fan(l,x,20)
        l.poly([(cx+96,h-14),(cx+126,h-14),(cx+126,h-9),(cx+96,h-9)],'#0a0612');l.poly([(cx+100,h-14),(cx+126,h-27),(cx+127,h-26),(cx+104,h-14)],'#0a0612');l.rect(cx+96,h-14,30,1,BR3)
        for x in(cx+99,cx+122):l.rect(x,h-9,2,9,'#0a0612')
    if v==3:                                              # two suites and the wall between them torn open
        l.rect(cx-4,3,8,h-3,K);l.poly([(cx-10,14),(cx+9,8),(cx+13,34),(cx-6,40)],K)
        for k in range(9):l.rect(cx-9+(k%2)*3+int(rng.integers(3)),10+k*3,6,2,'#4a2034')
        win(cx-70,34,h-14);drape(cx-92,1);drape(cx-48,-1);win(cx+86,34,h-14);drape(cx+64,1);drape(cx+108,-1)
        for s,x in((1,cx-136),(-1,cx+22)):
            l.rect(x,h-15,34,12,'#3a1028');l.rect(x,h-15,34,3,'#6a5a78');l.rect(x+(0 if s>0 else 32),h-25,2,25,BR3);l.rect(x+(2 if s>0 else 24),h-18,8,3,'#8a7a98')
        for x in(cx-32,cx+60):l.rect(x,h-22,1,10,BR);l.poly([(x-4,h-20),(x+5,h-20),(x+3,h-26),(x-2,h-26)],'#c98a4a')
        frame(cx-32,12,11,14,-1)
    if v==4:                                              # lounge under the roof
        win(cx,84,h-13,False,10)
        for x in(cx-48,cx+48,cx-120,cx+120):pil(x);fan(l,x,20)
        l.rect(cx-110,h-15,52,15,'#1c0c17');l.rect(cx-112,h-16,56,2,BR)
        for k in range(12):l.rect(cx-108+k*4,h-34+(k%3),2,6-(k%3),['#7a3a50','#3f6a8c','#a87c48'][k%3])
        l.rect(cx-110,h-28,52,1,BR);l.rect(cx-110,h-36,52,1,BR3)
        for x in(cx+70,cx+92):l.rect(x,h-12,10,2,'#5a1428');l.rect(x+4,h-10,2,10,BR3)
        frame(cx+72,13,24,14,2)
    # plaster fallen off, brick behind; then the torn outer walls
    for _ in range(3):
        px,py=int(rng.integers(x0+20,x1-20)),int(rng.integers(6,26));m=(np.hypot((xx-px)/9,(yy-py)/5)+.35*noise(h,w,4,4,rng,2)<1.05)&l.a&(l.c.sum(-1)<170)&(yy<h-14)
        l.c[m]=hx('#1a0a18');l.c[m&((iy%3==0)|((ix+(iy//3%2)*4)%8==0))]=hx('#0c0612')
    for s in(0,1):
        e=3+4*noise(h,1,5,3,rng,2)[:,0]*2;m=(xx<e[:,None]) if s==0 else (xx>w-1-e[:,None]);l.a[m]=False
        b=(xx<e[:,None]+7) if s==0 else (xx>w-8-e[:,None]);b&=l.a;l.c[b]=hx('#2c1730');l.c[b&((iy%4==0)|((ix+(iy//4%2)*3)%6==0))]=hx('#130a1c');l.c[l.a&((np.abs(xx-np.ceil(e)[:,None])<.6) if s==0 else (np.abs(xx-(w-1-np.ceil(e)[:,None]))<.6))]=hx('#6a4a78')
    return l
def lampmap(v):
    """where the lights are, so the toy can make them glow"""
    cx=145;return {0:[(cx-52,17),(cx+52,17)],1:[(cx-90,17),(cx-46,17),(cx+46,17),(cx+90,17)],2:[(cx-122,19),(cx-42,19),(cx+42,19),(cx+122,19)],3:[(cx-32,24),(cx+60,24)],4:[(cx-48,19),(cx+48,19),(cx-120,19),(cx+120,19)]}[v]
def facade(w=330,h=150):
    """the hotel's lower storeys, front still on, going down into the light"""
    l=L(w,h);rng=np.random.default_rng(12);yy,xx=grid(h,w);l.rect(8,0,w-16,h,'#120c2a')
    for x in range(8,w-10,26):l.rect(x,0,6,h,'#1c1440');l.rect(x,0,1,h,'#33286a');l.rect(x+5,0,1,h,K)
    for y in range(18,h,36):l.rect(5,y,w-10,4,'#1c1440');l.rect(5,y,w-10,1,'#4a3a86');l.rect(5,y+4,w-10,1,K)
    for x in range(18,w-22,26):
        for y in range(-10,h,36):
            on=rng.random()<.5;l.rect(x,y+2,12,22,K);l.rect(x+1,y+3,10,20,'#d08a44' if on else '#0d0a24')
            if on:l.rect(x+1,y+3,10,6,'#ffc878')
            l.rect(x+6,y+3,1,20,K);l.rect(x+1,y+12,10,1,K)
    l.tint(np.clip(yy/h,0,1)**1.2*.85,'#5fb8ff',l.a,n=9,d=.6);return l
def chandelier():
    l=L(40,40);l.rect(20,0,1,14,BR)
    l.rect(17,12,7,2,BR2);l.line([(20,13),(5,22)],BR);l.line([(20,13),(35,22)],BR);l.rect(4,22,33,2,BR2);l.rect(10,29,21,1,BR);l.line([(5,23),(20,36)],BR3);l.line([(35,23),(20,36)],BR3)
    for x in range(5,37,6):l.rect(x,19,1,3,'#b8885a');l.rect(x,18,1,1,'#ffd890')
    for x in range(6,36,3):l.rect(x,24,1,2+(x%2)*2,'#5a5a98' if x%2 else '#a87c48')
    for x in range(12,30,4):l.rect(x,26,2,3,'#a87c48');l.rect(x,30,1,2,'#5a5a98')
    l.rect(19,33,3,3,'#a87c48');return l
F={'H':'10001 10001 10001 11111 10001 10001 10001','O':'01110 10001 10001 10001 10001 10001 01110','T':'11111 00100 00100 00100 00100 00100 00100','E':'11111 10000 10000 11110 10000 10000 11111','L':'10000 10000 10000 10000 10000 10000 11111'}
def letter(l,c,x,y,s,col,hot):
    m=np.zeros((l.h,l.w),bool)
    for j,r in enumerate(F[c].split()):
        for i,b in enumerate(r):
            if b=='1':m[y+j*s:y+j*s+s,x+i*s:x+i*s+s]=True
    l.fill(m,col)
    if s>2:
        c=m&np.roll(m,1,0)&np.roll(m,-1,0)&np.roll(m,1,1)&np.roll(m,-1,1);l.fill(c,hot)
    return m
def blade(on=True,w=30,h=128):
    """the sign down the side"""
    l=L(w,h);l.rect(3,0,24,h,'#0c0718');l.rect(3,0,24,1,BR);l.rect(3,h-1,24,1,BR);l.rect(3,0,1,h,BR3);l.rect(26,0,1,h,BR3);l.rect(6,3,18,h-6,'#160c26');m=np.zeros((h,w),bool)
    for i,c in enumerate('HOTEL'):
        dead=c=='T';mm=letter(l,c,8,8+i*23,3,'#3a1c34' if dead or not on else '#ff5a6a','#4a2440' if dead or not on else '#ffd0c8')
        if not dead:m|=mm
    for y in(12,h-20):l.rect(0,y,4,3,BR3) if 0 else l.rect(26,y,4,3,BR3)
    return l,m
def roof(w=300,h=96):
    """what everyone is climbing for: the parapet and the big letters on their scaffold"""
    l=L(w,h);cx=w//2;m=np.zeros((h,w),bool)
    for x in range(cx-92,cx+93,23):l.rect(x,42,2,h-42,'#0d0a26');l.rect(x+1,42,1,h-42,'#2f35a0')
    for x in range(cx-92,cx+80,23):l.line([(x,h-8),(x+23,60)],'#0d0a26')
    l.rect(cx-94,44,190,2,'#0d0a26');l.rect(cx-94,60,190,2,'#0d0a26')
    for i,c in enumerate('HOTEL'):
        mm=letter(l,c,cx-90+i*38,8,6,'#ff5a6a' if c!='T' else '#3a1c34','#ffd0c8' if c!='T' else '#4a2440')
        if c!='T':m|=mm
    l.rect(8,h-12,w-16,12,'#120c2a');l.rect(6,h-13,w-12,2,'#4a3a86')
    for x in range(10,w-10,9):l.rect(x,h-9,5,6,'#1c1440')
    return l,m
if __name__=='__main__':
    meta={}
    for nm,w,mn,n in(('main',400,True,8),('floor',260,False,6),('floorb',260,False,5)):
        s,top=slab(w,mn);im,mt=states(s,top,np.random.default_rng({'main':13,'floor':21,'floorb':33}[nm]),n);meta[nm]=mt
        for k,i in im.items():i.save(f'{OUT}{nm}_{k}.png')
    for v in range(5):room(v).img().save(f'{OUT}room{v}.png')
    facade().img().save(OUT+'facade.png');chandelier().img().save(OUT+'chand.png')
    b,m=blade();b.img().save(OUT+'blade.png');light(blur(np.pad(m.astype(np.float32),((12,12),(12,12))),7)*1.8,'#ff4a68').save(OUT+'blade_g.png')
    b,m=roof();b.img().save(OUT+'roof.png');light(blur(m.astype(np.float32),8)*1.7,'#ff4a68').save(OUT+'roof_g.png')
    meta['lamps']=[lampmap(v) for v in range(5)];json.dump(meta,open(OUT+'meta.json','w'))
    v=Image.new('RGB',(700,420),(50,90,200))
    for k in range(5):i=Image.open(f'{OUT}room{k}.png');v.paste(i,(5,5+k*54),i)
    for n,x,y in(('roof',300,5),('blade',610,5),('chand',650,5),('facade',300,110),('main_whole',300,270),('main_broken',300,325),('floor_whole',5,290),('floor_cracked',5,320),('floor_broken',5,350)):i=Image.open(f'{OUT}{n}.png');v.paste(i,(x,y),i)
    v.resize((1400,840),Image.NEAREST).save('/tmp/f.png')
