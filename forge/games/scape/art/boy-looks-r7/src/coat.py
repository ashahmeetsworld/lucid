# Scape · boy looks r7 · one idea: an ordinary kid from a place we've never been. One coat that never grows; he does.
import sys;sys.path[:0]=['/tmp/boy','/tmp/boy/r5','/tmp/boy/r4']
from kit import *
import kit
from looks import cloud
import g4
kit.R.update({'bark':'1d1311 35231d 50352a 6f4b38 936b4d'.split(),'bone':'5b4a44 a28f7c cfbfa3 eadfc6 faf4e4'.split(),'madder':'4a1719 86291f b53d2a d65c3a f08d62'.split(),
 'indigo':'191d38 28335c 3d4f86 6278b0 95a9d6'.split(),'saffron':'5e3310 9a5a16 cc8420 e8a93a f8d270'.split(),'sage':'22342e 3c5a4c 5f8570 88ad92 b8d4b8'.split()})
def coat(s,g,o,v='front'):
    hb,ys,h=g['hb'],g['shoe'],g['bw']//2+1;cl,tr,ac=o['c'];a=g['a']
    bot={10:ys-1,15:g['hip']-2,20:g['hip']-2}[a];fl={10:3,15:0,20:0}[a];n=bot-hb
    side=v=='side'
    # sleeves first, the body sits over them
    se={10:g['hip']+1,15:hb+5,20:hb+5}[a]
    if not side:
        for sd in(-1,1):
            sp={}
            for y in range(hb+1,se+1):
                w=(y-hb-1)*3//max(1,se-hb-1)
                q=(C-h-2-w//2,C-h+1) if sd<0 else (C+h-2,C+h+1+w//2);sp[y]=q
            if a>10: # forearm and hand below the short sleeve
                x=C-h-2 if sd<0 else C+h
                for y in range(se+1,g['hip']+1):
                    r=tr if a==20 else 'skin';t=2 if a==20 else 4;s.p(x,y,r,0 if sd<0 else t);s.p(x+1,y,r,t+(a==20) if sd<0 else 0)
                    s.p(x-1,y,r,0)
                for i in(-1,0,1):s.p(x+i,g['hip']+1,'skin',0)
            s.shape(sp,cl)
            for x in range(sp[se][0]+1,sp[se][1]):s.p(x,se-1,ac,3 if sd<0 else 2)
            if a==10:s.p(sp[se][0]+1,se+1,'skin',4);s.p(sp[se][0]+2,se+1,'skin',3);s.p(sp[se][0],se+1,'skin',0);s.p(sp[se][0]+3,se+1,'skin',0);s.p(sp[se][0]+1,se+2,'skin',0);s.p(sp[se][0]+2,se+2,'skin',0)
        bd={y:(C-h+(y==hb)-(y-hb)*fl//n,C+h-1-(y==hb)+(y-hb)*fl//n) for y in range(hb,bot+1)}
    else:
        bd={y:(C-4+(y==hb)-(y-hb)*fl//n//2,C+4-(y==hb)+(y-hb)*fl//n) for y in range(hb,bot+1)}
    if a==20: # the cloth that was sewn on when he outgrew it: to the knee, open at the front
        kb=ys-3;lo={}
        for y in range(bot-1,kb+1):
            j=y-bot;lo[y]=(C-h-j//3,C+h-1+j//3) if not side else (C-4-j//3,C+3+j//3)
        s.shape(lo,tr)
        if v=='front':
            for y in range(g['hip']+1,kb+1):
                w=1 if y<g['hip']+3 else 2
                for x in range(C-w,C+w-1+1):s.p(x,y,'boot',1)
                s.p(C-w-1,y,tr,0);s.p(C+w,y,tr,0)
        elif v=='back':
            for y in range(g['hip']+1,kb+1):s.p(C-1,y,tr,0)
    s.shape(bd,cl)
    # woven hem: a band with small blocks, the same marks at every age
    for x in range(bd[bot-1][0]+1,bd[bot-1][1]):s.p(x,bot-1,ac,3 if x<C+1 else 2)
    if n>8:
        for x in range(bd[bot-2][0]+1,bd[bot-2][1]):
            if (x-C)%3==0:s.p(x,bot-2,ac,3 if x<C else 2)
    if v=='front': # a collar band, then it closes down one side, off centre, on one red toggle
        for x in range(C-4,C+4):s.p(x,hb,tr,3 if x<C else 2)
        for x in range(C-2,C+2):s.p(x,hb,'skin',1)
        for x in(C-3,C-2,C-1,C,C+1,C+2):s.p(x,hb+1,tr,3 if x<C else 2)
        for y in range(hb+2,bot-1):s.p(C+2,y,tr,2);s.p(C+3,y,cl,1)
        ty=hb+(4 if a==10 else 3)
        for x in(C,C+1,C+2):s.p(x,ty,ac,3 if x<C+2 else 1)
    elif v=='back':
        for x in range(C-3,C+3):s.p(x,hb,tr,2)
        for i,l in enumerate(('.3.3.','3.2.3','.2.2.')):
            for j,c in enumerate(l):
                if c!='.':s.p(C-2+j,hb+3+i,ac,int(c))
    else:
        for y in range(hb+1,hb+n-1):s.p(C-3,y,tr,2) if y<hb+5 else 0
        w=2
        sp={y:(C-1-(y-hb)//4,C+2+(y-hb)//4) for y in range(hb+2,se+1)};s.shape(sp,cl)
        for x in range(sp[se][0]+1,sp[se][1]):s.p(x,se-1,ac,3)
        for y in range(se+1,g['hip']+2) if a>10 else (se+1,):s.p(C,y,'skin',4);s.p(C+1,y,'skin',3);s.p(C-1,y,'skin',0);s.p(C+2,y,'skin',0)
def jacket(s,g,v,r):
    hb,h=g['hb'],g['bw']//2+1;b=g['hip']+2
    if v=='side':
        s.shape({y:(C-3+(y==hb),C+4-(y==hb)) for y in range(hb,b+1)},r);s.shape({y:(C-1,C+2) for y in range(hb+2,g['hip'])},r)
        for x in(C,C+1):s.p(x,g['hip'],'skin',4)
        return
    for sd in(-1,1):
        s.shape({y:((C-h-3+(y==hb+1),C-h+1) if sd<0 else (C+h-2,C+h+2-(y==hb+1))) for y in range(hb+1,g['hip'])},r)
        for x in range(2):s.p((C-h-2 if sd<0 else C+h)+x,g['hip'],'skin',4 if sd<0 else 3)
    if v=='back':s.shape({y:(C-h+(y==hb),C+h-1-(y==hb)) for y in range(hb,b+1)},r);return
    s.shape({y:(C-h+(y==hb),C-3+(y==hb)) for y in range(hb,b+1)},r);s.shape({y:(C+2-(y==hb),C+h-1-(y==hb)) for y in range(hb,b+1)},r)
def draw(a,v='front',c=('saffron','indigo','madder'),hr='bark',mouth=None):
    s=S();g=geo(a);hb=g['hb'];h=g['hw']//2;m=-1 if v=='back' else 1;o=dict(c=c)
    legs(s,g,v,{10:c[1],15:'night' if 'night' in kit.R else 'indigo',20:'boot'}[a],'boot',bare={10:0,15:0,20:0}[a],tall={10:0,15:1,20:3}[a])
    coat(s,g,o,v)
    if a==15:jacket(s,g,v,'plum')
    head(s,g,v,face='soft')
    if v=='front':g4.express(s,g,({10:'side',15:'flat',20:'side'}[a] if mouth is None else mouth,0,0))
    if v!='front':
        for y in range(hb-7,hb-1):
            for x in range(C-h+1,C+h-1) if v=='back' else range(C+1,C+h-1):s.p(x,y,hr,2 if y<hb-4 else 1)
    keep={k:q for k,q in s.g.items() if hb-8<=k[1]<hb and q[0] in('skin','ink','cream')}
    # thick and wind-blown: heavy on one side, one long lock that always falls the same way
    L={10:[(7,-5.6,4,4.2,1,6,.8),(-6.3,-6.4,3.6,3.4,3,6,.8),(1.4,-10,11.2,7.6,1,9,1.3)],
       15:[(6.4,-6.6,3,3.6,1,6,.8),(-5.8,-7,2.8,3.2,3,6,.7),(1.2,-10,9.2,5.6,1,9,1.3),(6,-14.2,3.4,2.2,2,5,1)],
       20:[(6.2,-5.4,3,4.4,1,7,.9),(-5.8,-6.8,2.8,3.4,3,6,.7),(1.4,-10.2,9.6,6,2,9,1.4),(5,-15,3.4,2,4,5,1)]}[a]
    for dx,cy,rx,ry,sd,n,b in L:
        if v=='side':dx=dx*.35+2;rx*=.9
        cloud(s,C-.5+dx*m,hb+cy,rx,ry,hr,sd,n=n,bump=b)
    if v=='front':
        qL,qR=(6,5) if a==10 else (6,5)
        edge={x:-7 for x in range(-7,7)};edge.update({-1:-6,0:-6,1:-7,3:-6,4:-6,5:-5})
        for (x,y),q in keep.items():
            d=x-C
            if -qL<=d<qR+1 and y-hb>edge.get(d,-6) and not(y>=hb-2 and (d<-qR or d>=qR)):s.p(x,y,*q)
        for d in range(-qL,qR+1):
            y=hb+edge[d]
            if s.at(C+d,y) and s.at(C+d,y)[0]==hr:s.p(C+d,y,hr,0)
        for y in range(hb-6,hb-1):
            for x in(C-qL-1,C+qR+1):
                q=s.at(x,y)
                if q and q[0]==hr:s.p(x,y,hr,0)
    elif v=='side':
        for(x,y),q in keep.items():
            if x<C-1 and y>=hb-6:s.p(x,y,*q)
        for y in range(hb-6,hb-1):
            q=s.at(C-1,y)
            if q and q[0]==hr:s.p(C-1,y,hr,0)
    return s
if __name__=='__main__':
    k=9;o=Image.new('RGBA',(9*40*k//1,46*k),(233,225,205,255))
    o=Image.new('RGBA',(9*34*k//2*1,2*46*k//1),(233,225,205,255));i=0
    for a in(10,15,20):
        for v in('front','side','back'):
            im=draw(a,v).img().crop((7,4,41,50));kk=k if v=='front' else 4
            im=im.resize((34*kk,46*kk),0);x=(10,15,20).index(a)*34*13+(0 if v=='front' else 34*9);y=0 if v!='back' else 46*4;o.alpha_composite(im,(x,y)) if x+im.width<=o.width else None
    o.crop((0,0,34*39,46*9)).convert('RGB').save('prev.png')
