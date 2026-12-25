# Scape · boy looks r3 · option B kept: same hair shapes and growing-up steps as v0.2; colour, clothes and one small thing change per version.
import sys;sys.path.insert(0,'/tmp/boy')
from kit import *
import kit
from looks import cloud,daisy,brow,freck,bib
R.update({k:v.split() for k,v in dict(
 cocoa='23130f 3b2119 5a3426 7e4d35 a56d49', chest='32130f 52211a 733325 954a33 bd7050', night='0d0e18 191b2b 262b41 3a4263 5f6c96',
 straw='5a3a1a 8f6428 bf9040 dfb962 f3dc94', ash='3f3f52 6d6e84 989bad c3c7d1 e8eaee', sea2='0e2c33 17484d 23706d 3f9c8d 78c8ae',
 rust='4b1d14 7a3320 a64c2b c96d3f e29a68', navy='171d35 26315a 3a4a80 5a6fa8 8a9ccb').items()})
V=[ # key, name, vibe, hair, fit, colours, extra
 dict(n='1',t='Cocoa',s="Goes and has a look. Closest to the original.",h='cocoa',fit='tee',top='mint',st='cream',pants=('blue','moss','moss'),shoe='brick',x='daisy',f=('grin','smirk','soft'),tie='mint',coat='cream'),
 dict(n='2',t='Chestnut',s="Been up a tree. The pack boy's clothes.",h='chest',fit='bib',top='cream',st=None,pants=('blue',)*3,shoe='yel',x='plaster',f=('grin','smirk','soft'),tie='blue',coat='lil'),
 dict(n='3',t='Night',s="Watches first. Then does it anyway.",h='night',fit='tee',top='rust',st='cream',pants=('denim',)*3,shoe='boot',x='feather',f=('smirk','smirk','soft'),tie='rust',coat='gold'),
 dict(n='4',t='Straw',s="Half listening, happy about it.",h='straw',fit='bib',top='cream',st=None,pants=('moss',)*3,shoe='brick',x='grass',f=('soft','smirk','grin'),tie='brick',coat='teal'),
 dict(n='5',t='Ash',s="A kid with an old soul.",h='ash',fit='tee',top='navy',st='cream',pants=('plum',)*3,shoe='brick',x='freck',f=('smirk','soft','soft'),tie='gold',coat='brick'),
 dict(n='6',t='Sea green',s="Not from round here, and fine with it.",h='sea2',fit='bib',top='cream',st=None,pants=('rust',)*3,shoe='yel',x='daisy',f=('grin','smirk','soft'),tie='gold',coat='plum'),
]
def tee(s,y0,y1,a,b):
    for(x,y),(r,t) in list(s.g.items()):
        if r==a and y0<=y<=y1 and (y-y0)%3==2:s.p(x,y,b,max(t,1) if t else 0)
def body(s,g,v,a,o):
    hb,hip,ys=g['hb'],g['hip'],g['shoe'];P=o['pants'][(10,15,20).index(a)];T=o['top'];bibb=o['fit']=='bib'
    if a==10:
        if bibb:legs(s,g,v,P,o['shoe'],tall=2);torso(s,g,v,T,bare=3);bib(s,g,v,P)
        else:legs(s,g,v,P,o['shoe'],bare=1);torso(s,g,v,T,bare=1);tee(s,hb,hip,T,o['st'])
    if a==15:
        if bibb:
            legs(s,g,v,P,o['shoe'],tall=3);torso(s,g,v,T,bare=4);bib(s,g,v,P)
        else:
            legs(s,g,v,P,o['shoe'],bare=2);torso(s,g,v,T,bare=5);tee(s,hb,hip,T,o['st'])
        K='blue' if o['n']=='1' else o['coat']  # the coat he wears at 20, tied round his waist
        if bibb:pass
        elif v!='side':
            for x in range(C-5,C+5):s.p(x,hip,K,0 if x in(C-5,C+4) else 3 if x<C else 2);s.p(x,hip-1,K,0 if x in(C-5,C+4) else 4 if x<C-1 else 3)
            if v=='front':s.rows(C+1,hip-1,'0340\n0330\n0320\n.030\n..0.',{'0':(K,0),'3':(K,3),'2':(K,2),'4':(K,4)})
            else:s.shape({hip+i:(C-5,C+4) for i in range(-1,5)},K)
        else:s.shape({hip+i:(C-1+(i>0),C+5) for i in range(-1,4)},K)
    if bibb and a<20 and v=='back':
        for y in range(hb+1,hip+1):
            k=(y-hb-1)//2
            for x in(C-4+min(k,2),C+3-min(k,2)):s.p(x,y,P,3)
        for x in range(C-g['bw']//2,C+g['bw']//2):s.p(x,hip,P,3 if x<C else 2);s.p(x,hip-1,P,0)
    if a==20:
        legs(s,g,v,P,o['shoe'] if bibb else 'boot',tall=3);K=o['coat'];torso(s,g,v,K,bare=4)
        if v=='front':
            I=T;J=o['st']
            for y in range(hb,hip+1):
                w=2 if y<hip-1 else 1
                for x in range(C-w,C+w):s.p(x,y,J if J and (y-hb)%3==2 else I,3 if x<C else 2)
                for x in(C-w-1,C+w):s.p(x,y,K,0)
def look(o):
    H=o['h'];ti=o['tie']
    def f(a,v):
        s=S();g=geo(a);hb,hip,ys=g['hb'],g['hip'],g['shoe'];h=g['hw']//2;F=o['f'][(10,15,20).index(a)]
        body(s,g,v,a,o);head(s,g,v,face=F)
        if a==10:
            keep={k:x for k,x in s.g.items() if hb-7<=k[1]<hb};cy=hb-9
            if v=='front':
                cloud(s,C-.5,cy,12.2,8.6,H,1)
                for(x,y),c in keep.items():
                    q=6 if y>hb-7 else 4
                    if C-q<=x<C+q and y>=hb-6:s.p(x,y,*c)
                for x in range(C-4,C+4):
                    if x not in(C-1,C+2):s.p(x,hb-7,'skin',3)
                for x in(C-6,C+5):s.p(x,hb-6,H,0)
            elif v=='back':cloud(s,C-.5,cy+1,12.2,9.2,H,1)
            else:
                cloud(s,C+1.5,cy,10.6,8.8,H,2)
                for(x,y),c in keep.items():
                    if x<C and y>=hb-6:s.p(x,y,*c)
                for y in range(hb-6,hb-2):s.p(C,y,H,0)
            X,Y=(C+7,cy-4) if v=='front' else (C-8,cy-3) if v=='back' else (C+4,cy-4)
            if o['x']=='daisy':daisy(s,X,Y)
            if o['x']=='feather':[s.p(X+i,Y-i,'cream',4 if i>0 else 2) for i in range(-2,3)];[s.p(X+1+i,Y-i,'cream',3) for i in range(-1,2)];s.p(X-3,Y+3,'cream',0)
            if o['x']=='grass':[s.p(X+i,Y+j,'mint',t) for i,j,t in((-1,1,0),(0,0,1),(1,0,3),(1,-1,3),(2,-1,4),(2,-2,3),(0,-1,3),(3,-2,1),(2,0,1))]
        if a==15:
            if v=='side':s.shape({hb-10:(C-4,C+4),hb-9:(C-5,C+5),hb-8:(C-6,C+6),hb-7:(C-6,C+6)},H)
            else:s.shape({hb-10:(C-5,C+4),hb-9:(C-6,C+5),hb-8:(C-7,C+6),hb-7:(C-7,C+6)},H)
            if v=='back':
                for y in range(hb-7,hb-2):
                    for x in range(C-h+1+(y>hb-4),C+h-1-(y>hb-4)):s.p(x,y,H,2 if y<hb-5 else 1)
            elif v=='side':
                for y in range(hb-7,hb-2):
                    for x in range(C,C+h-1):s.p(x,y,H,2 if y<hb-5 else 1)
            else:
                for y in(hb-7,hb-6,hb-5):s.p(C-h+1,y,H,1);s.p(C+h-2,y,H,0)
                for x in(C-3,C-2,C+1):s.p(x,hb-7,H,2)
            cloud(s,C+(-.5 if v!='side' else 2),hb-13.2,8.6,5.4,H,3,bump=2);q=3 if v=='side' else 0
            for x in range(C-3+q,C+3+q):s.p(x,hb-9,ti,3 if x<C+1 else 2)
            q=0 if v!='side' else 2
            for x,y in((C-7+q,hb-8),(C-8+q,hb-7),(C+7+q,hb-9),(C+8+q,hb-8)):s.p(x,y,H,2);s.p(x,y+1,H,0)
        if a==20:
            keep={k:x for k,x in s.g.items() if hb-7<=k[1]<=hb}
            if v=='front':
                cloud(s,C-.5,hb-7,9.8,8.6,H,4,n=11,bump=1.5)
                for(x,y),c in keep.items():
                    q=5 if y<hb-2 else 4
                    if C-q<=x<C+q and y>=hb-6:s.p(x,y,*c)
                for x in range(C-4,C+4):
                    if x not in(C,C+1):s.p(x,hb-7,'skin',3)
                for y in(hb,hb+1,hb+2):
                    for x in range(C-3+(y-hb),C+3-(y-hb)):s.p(x,y,'skin' if y==hb else o['top'],2 if y==hb else 3)
                for y in range(hb-6,hb):
                    q=5 if y<hb-2 else 4 if y<hb-1 else 3
                    s.p(C-q-1,y,H,0);s.p(C+q,y,H,0)
            elif v=='back':
                cloud(s,C-.5,hb-5.5,10,10,H,4,n=11,bump=1.5)
                for x in range(C-4,C+4):s.p(x,hb-10,ti,3 if x<C else 2)
                s.p(C-1,hb-9,ti,2);s.p(C,hb-9,ti,1)
            else:
                cloud(s,C+2.5,hb-6,8.4,9.4,H,3,n=11,bump=1.5)
                for(x,y),c in keep.items():
                    if x<C-1 and hb-6<=y<hb:s.p(x,y,*c)
                for y in range(hb-6,hb):s.p(C-1,y,H,0)
        if v=='front':
            br=H if H not in('straw','ash') else H
            if a==20:brow(s,g,br,'low')
            if F=='smirk':s.p(C+1,hb-2,'skin',0);s.p(C+2,hb-3,'skin',0)
            if a==15:
                for x in range(C+1,C+6):
                    for y in(hb-6,hb-7):
                        if s.at(x,y) and s.at(x,y)[0]==H and y==hb-6 and x<C+5:s.p(x,y,'skin',4 if x<C+3 else 3)
                if o['fit']=='bib':
                    for y in range(hb,hip-4):s.p(C+2,y,o['pants'][1],3)
                    s.p(C+2,hip-4,'yel',3);s.p(C+3,hip-4,o['pants'][1],0)
            if o['x'] in('freck','daisy') and a<20:freck(s,g,v,'skin')
            if o['x']=='plaster' and a<20:s.p(C+3,hb-3,'cream',4);s.p(C+4,hb-3,'cream',3)
            if o['x']=='plaster' and a<20 and o['fit']=='bib':pass
        return s
    return f
for o in V:o['fn']=look(o)
if __name__=='__main__':
    k=6;o=Image.new('RGBA',(9*32*k,6*42*k),(233,225,205,255))
    for r,q in enumerate(V):
        for i,(a,v) in enumerate((a,v) for a in(10,15,20) for v in('front','side','back')):
            im=q['fn'](a,v).img().crop((8,8,40,50)).resize((32*k,42*k),0);o.alpha_composite(im,(i*32*k,r*42*k))
    o.convert('RGB').save('prev.png')
