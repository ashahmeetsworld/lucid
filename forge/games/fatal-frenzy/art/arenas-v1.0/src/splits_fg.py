"""SPLITS: the street, the stalls, the awnings and the sign."""
from kit import *
from splits_bg import icon
import os,json
OUT='../out/splits/';os.makedirs(OUT,exist_ok=True)
K,D,D2,M,E='#050310','#100a24','#191034','#2a1c52','#5a44a8';BR,BR2='#6e4c2c','#a87c48';AM='#ffb860'
def street(w=400):
    """cobbles on a stone arch bridge"""
    top=8;h=top+76;l=L(w,h);rng=np.random.default_rng(2);yy,xx=grid(h,w)
    l.rect(0,top,w,1,'#a9a0e8');l.rect(0,top+1,w,1,'#54489c')
    l.rect(0,top+2,w,6,D2)
    for j in range(2):
        x=-int(rng.integers(8))
        while x<w:
            n=int(rng.integers(5,10));l.rect(x,top+2+j*3,n-1,2,['#2a1e54','#221846','#33265f'][int(rng.integers(3))]);x+=n
    l.rect(0,top+8,w,1,K);l.rect(0,top+9,w,4,M);l.rect(0,top+9,w,1,E);l.rect(0,top+13,w,1,K)
    for x in range(6,w-6,12):l.rect(x,top+10,2,2,E)
    # voussoirs and spandrels of the big arches underneath
    m=np.zeros((h,w),bool);ring=m.copy()
    for a in range(0,w,100):
        r=np.hypot((xx+.5-a-50)/44,(yy-(top+78))/56);q=(xx>=a)&(xx<a+100)&(yy>=top+14)
        m|=q&(r>1);ring|=q&(r>1)&(r<1.13)
    l.fill(m,D)
    br=m&~ring&((((yy-top)%5)<1)|(((xx+((yy-top)//5%2)*5)%10)<1));l.c[br]=hx(K)
    lt=m&~ring&~br&(noise(h,w,3,6,rng,2)>.6);l.c[lt]=hx('#150e30');l.fill(ring,D2)
    ang=np.degrees(np.arctan2(yy-(top+78),((xx%100)-50)));l.c[ring&((ang%9)<1.6)]=hx(K);l.c[ring&np.roll(~m,-1,0)]=hx('#6a6af0')
    for a in range(0,w,100):
        l.rect(a-3,top+14,6,62,D2);l.rect(a-3,top+14,1,62,M);l.rect(a+2,top+14,1,62,K)
        l.rect(a+49,top+13,3,8,M);l.rect(a+47,top+22,7,9,K);l.rect(a+48,top+23,5,6,AM);l.rect(a+49,top+24,3,3,'#ffe0a0') # keystone lamp
        l.rect(a+20,top+18,9,7,K);l.rect(a+21,top+19,7,5,'#0f0a2a');l.rect(a+71,top+18,9,7,K);l.rect(a+72,top+19,7,5,'#a8642e' if a%200 else '#0f0a2a')
    l.tint(np.clip((yy-top-20)/56,0,1)**1.3*.5,'#4f7dff',l.a,n=7,d=.6);return l,top
def awning(l,x,y,w,c1,c2,dep=9,scal=True):
    for i in range(w):
        c=c1 if (i//5)%2 else c2;hh=dep+(1 if (i%5 in(1,2,3)) and scal else 0);l.rect(x+i,y,1,hh,c)
    l.rect(x,y,w,1,'#c06a80' if c1.startswith('#7') else '#5a9a98');l.rect(x,y+dep-2,w,1,K)
def lantern(l,x,y,c='#ff8a4a',h='#ffd890'):l.rect(x+1,y,3,1,K);l.rect(x,y+1,5,5,c);l.rect(x+1,y+2,3,3,h);l.rect(x+1,y+6,3,1,K)
def stall(k,w=44,h=36):
    """five stalls. All kept low and dim: the light sits inside, behind the fighters"""
    l=L(w,h);rng=np.random.default_rng(80+k);cl=[('#5e1a34','#2c1024'),('#1c5456','#10282c'),('#5a3a1c','#2a1a18'),('#3c2a78','#1c1440'),('#5e1a34','#1c1440')][k]
    l.rect(4,8,36,28,'#120a22');l.rect(3,6,2,30,BR);l.rect(39,6,2,30,BR);l.rect(5,12,34,12,['#6a3a22','#1c4a4a','#7a4a20','#2c1e58','#5a2444'][k]);l.rect(5,12,34,3,['#a8642e','#2f7a74','#c08038','#4a349a','#9a3a68'][k])
    if k==0:                                          # noodles: pots and steam pipes
        for x in(9,18,28):l.rect(x,19,7,5,K);l.rect(x,19,7,1,'#8a7ac8');l.rect(x+2,17,3,2,K)
        for x in(8,14,20,26,32):l.rect(x,14,1,3,'#3a1a24')
    if k==1:                                          # jars and roots
        for x in range(7,37,5):l.rect(x,17,3,7,'#0f2a30');l.rect(x,19,3,4,['#45e0d0','#7aff9a','#a07cff'][x%3]);l.rect(x,16,3,1,BR2)
    if k==2:                                          # lamps
        for x,y in((8,15),(14,13),(20,16),(26,13),(33,15)):l.rect(x,y-1,1,1,K);l.rect(x-1,y,4,4,'#ffb860');l.rect(x,y+1,2,2,'#fff0c8')
    if k==3:                                          # masks on a board
        for x in(7,15,23,31):l.poly([(x,14),(x+5,14),(x+5,18),(x+2.5,22),(x,18)],['#d8cce8','#c0408a','#d8cce8','#45b0c8'][(x//8)%4]);l.rect(x+1,16,1,1,K);l.rect(x+4,16,1,1,K)
    if k==4:                                          # radios and little screens
        for x,y,a,b in((7,16,9,8),(17,18,7,6),(25,15,12,9)):l.rect(x,y,a,b,K);l.rect(x+1,y+1,a-3,b-3,['#45e0d0','#ff5aa8','#6ab4ff'][x%3])
    l.rect(2,24,40,2,BR);l.rect(3,26,38,10,D2);l.rect(3,26,38,1,K)
    for x in range(5,40,9):l.rect(x,28,7,7,'#22163f');l.rect(x,28,7,1,'#33265f')
    awning(l,0,4,44,cl[0],cl[1],7);l.rect(1,3,42,1,BR)
    for x in(2,37):lantern(l,x,12,'#e0683a' if k%2 else '#d84a78','#ffc890')
    l.c*=.8
    return l
def awnplat():
    """canvas over a steel frame, hung from the towers on cables: the side platforms"""
    w,top=65,8;l=L(w,top+22);l.rect(0,top,w,1,'#e08a98');l.rect(0,top+1,w,2,'#3a1a34')
    for i in range(w):
        c='#7a1f3c' if (i//6)%2 else '#d8c8c0';c=c if (i//6)%2 else '#8a7a94';l.rect(i,top+3,1,9+(1 if i%6 in(1,2,3,4) else 0),c)
    l.rect(0,top+3,w,2,'#3a1428');l.rect(0,top+10,w,1,'#2a0f20')
    for x in range(4,w-4,11):l.rect(x+2,top+12,1,2,K);lantern(l,x,top+14,'#e0683a' if (x//11)%2 else '#d84a78')
    l.c[top+3:]*=.8
    for x in(2,w-4):l.rect(x,top-2,2,3,BR2)
    return l
G={'M':'10001 11011 10101 10101 10001 10001 10001','A':'01110 10001 10001 11111 10001 10001 10001','R':'11110 10001 10001 11110 10100 10010 10001','K':'10001 10010 10100 11000 10100 10010 10001','E':'11111 10000 10000 11110 10000 10000 11111','T':'11111 00100 00100 00100 00100 00100 00100'}
def sign():
    """the sign over the middle: the top platform"""
    w,top=65,8;l=L(w,top+27);g=np.zeros((top+27,w),bool)
    l.rect(0,top,w,1,'#a9a0e8');l.rect(0,top+1,w,2,M);l.rect(2,top+3,w-4,21,K);l.rect(2,top+3,w-4,1,E);l.rect(2,top+23,w-4,1,E);l.rect(4,top+5,w-8,17,'#120a22')
    for i,c in enumerate('MARKET'):
        for j,r in enumerate(G[c].split()):
            for q,b in enumerate(r):
                if b=='1':g[top+10+j,20+i*6+q+(0)]=True
    l.fill(g,'#ff8ac0');m=icon(l,'moon',7,top+10,1,'#ffd890','#fff');g|=m
    for x in range(5,w-5,5):l.px(x,top+6,'#ffb860');l.px(x,top+20,'#ffb860')
    for x in(6,w-8):l.rect(x,top-2,2,3,BR2)
    return l,light(blur(g.astype(np.float32),4)*1.5,'#ff5aa8')
if __name__=='__main__':
    s,top=street();s.img().save(OUT+'street.png');s.c*=.66;s.img().save(OUT+'chunk.png')
    for k in range(5):stall(k).img().save(f'{OUT}stall{k}.png')
    awnplat().img().save(OUT+'awning.png');a,b=sign();a.img().save(OUT+'sign.png');b.save(OUT+'sign_g.png')
    l=L(9,9);lantern(l,2,1);l.img().save(OUT+'lantern.png')
    # the torn edge, row by row: how far the stone sticks out past the lip (art pixels)
    rng=np.random.default_rng(6);jag=[];v=0
    for y in range(s.h-top):
        if y>1:v=int(np.clip(v+rng.integers(-2,3),-5,2)) if rng.random()<.6 else v
        jag.append(v)
    json.dump(dict(street=dict(top=top,h=s.h),jag=jag),open(OUT+'meta.json','w'))
    v=Image.new('RGB',(420,230),(60,40,120));v.paste(s.img(),(5,2),s.img())
    for k in range(5):i=stall(k).img();v.paste(i,(5+k*50,95),i)
    for i,x in((awnplat().img(),260),(a.img(),335)):v.paste(i,(x,95),i)
    v.resize((1260,690),Image.NEAREST).save('/tmp/f.png')
