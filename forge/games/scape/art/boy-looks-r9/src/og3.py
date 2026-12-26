"""The boy we've had since the start, done in the shapes of the first three looks: the blanket, the big hair, the pack."""
import kit,looks
from looks import *
kit.R.update({k:v.split() for k,v in dict(
 hair='231411 331e18 4a2f24 6a4730 86603f',skin='643a2e b07e65 d2a27f edc196 f3cda6',rust='461f1a 88402b b75f39 cb6c40 dc8450',
 cream='6b4a38 c7ab86 dcc49c f0dab5 fbecd0',denim='1c1d27 2b3241 394253 4b5a70 62728a',shoe='23130d 3c231b 54331f 6b4430 835a37',
 bag='2f1c11 5b3c24 734b2f 8f6338 ab7c4a',gold='5e3a16 9a6226 c48a3a dca858 ecc682',blush='b98165 dc927c',wick='3f2a14 7d5a2c a67c40 c8a058 e0c07c',
 brick='461f1a 88402b b75f39 cb6c40 dc8450',yel='6b4a38 c7ab86 dcc49c f0dab5 fbecd0').items()})
def face(s,g,mouth='dot'):
    hb=g['hb']
    for x in(C-5,C+4):s.p(x,hb-3,'blush',1)
    if mouth=='dot':s.p(C,hb-2,'skin',0)
    if mouth=='up':s.p(C,hb-3,'skin',0)
    if mouth=='two':s.p(C,hb-2,'skin',0);s.p(C+1,hb-2,'skin',0)
    if mouth=='three':
        for x in(C-1,C,C+1):s.p(x,hb-2,'skin',0)
        s.p(C+2,hb-3,'skin',1)
kit.FACE=lambda s,c,hb,f,skin:None
def jacket(s,g,v,strap=True,bag=True,col=True):
    """rust jacket open on a cream shirt, the satchel strap across it, the satchel at his hip"""
    hb,hip=g['hb'],g['hip'];q=g['bw']//2+1
    if v=='front':
        for y in range(hb+1,hip):
            for x in(C-1,C):s.p(x,y,'cream',4 if x<C else 3)
            s.p(C-2,y,'rust',1);s.p(C+1,y,'rust',1)
    n=hip-hb
    if strap and v!='side':
        sg=1 if v=='front' else -1
        for i in range(n+1):
            x=C-q+2+round(i*(2*q-4)/n);x=x if sg>0 else 2*C-1-x
            s.p(x,hb+i,'bag',2);
    if bag:
        x0={'front':C+q-1,'back':C-q-4,'side':C+2}[v];y0=hip-1
        s.shape({y:(x0,x0+4+(g['a']>10)) for y in range(y0,y0+5)},'bag')
        for x in range(x0+1,x0+4+(g['a']>10)):s.p(x,y0+1,'bag',4 if x<x0+3 else 3)
def cow2(s,g,dx=1,big=1,y=None,v='front'):
    """his cowlick: three rows, growing out of the top of whatever hair is there (call it after the hair)"""
    x=C+(1 if v=='front' else 1)+(1 if dx>1 else 0) if v!='back' else C-2
    t=min(yy for (xx,yy),(r,_) in s.g.items() if r=='hair' and xx in(x-1,x,x+1))
    s.rows(x-2,t-2,'..0..\n.020.\n02220\n.222.',{'0':('hair',0),'2':('hair',2)})
    s.p(x-1,t,'hair',3)
# ---- 1 the blanket
PAL=['rust','cream','denim','rust','gold','denim']
def stripes(s,cells,top,off=0):
    for(x,y) in cells:
        r,t=s.at(x,y)
        if t==0 and (x,y) in s.edge:continue
        row=(y-top+off)//4;sh=(row*3)%5;w=5;c=PAL[((x+sh+50)//w+row*2)%6];seam=(y-top+off)%4==3 or (x+sh+50)%w==w-1
        s.p(x,y,c,1 if seam and t<4 else max(t,2))
looks.stripes=stripes
def tail(s,x0,y0,m):
    for i in range(0,9):
        yy=y0+[0,0,1,1,2,3,3,4,4][i];n=[3,4,4,5,5,5,6,6,6][i]
        for j in range(n):
            e=j in(0,n-1) or i==8;c=PAL[(i//2+(j>n//2)*2)%6];s.p(x0+m*i,yy+j,'gold' if e else c,0 if e else 3 if j<n-2 else 2)
    for j in range(1,7,2):s.p(x0+m*9,y0+4+j,'gold',2)
def A(a,v):
    s=S();g=geo(a);hb,hip,ys=g['hb'],g['hip'],g['shoe'];h=g['hw']//2
    legs(s,g,v,'denim','shoe',tall=2 if a==20 else 0)
    if a>10:torso(s,g,v,'rust',bare=0);jacket(s,g,v,strap=a==20,bag=a==20)
    head(s,g,v);bowl(s,g,v);cow2(s,g,v=v,big=2,y=hb-17)
    if a==10:
        n=ys-2-hb
        sp={hb-1+i:((C-5-(i*7)//n-(i>1),C+4+(i*7)//n+(i>1)) if v!='side' else (C-4-(i*4)//n-(i>2),C+4+(i*5)//n+(i>2))) for i in range(0,n+1)}
        cloth(s,sp)
    if a==15:
        if v!='side':
            sg=1 if v=='front' else -1;sp={}
            for y in range(hb-1,hip+2):
                k=y-hb+1;lo,hi=C-5-min(k,6),C+4+min(k,1)-max(0,k-3)
                if y>hb+1:hi=min(hi,C+3-(k-3))
                sp[y]=(lo,hi) if sg>0 else (2*C-1-hi,2*C-1-lo)
            cloth(s,sp)
        else:cloth(s,{hb-1+i:(C-4+max(0,i-4)//2,C+4+min(i,3)) for i in range(0,g['tor']+2)})
    if a==20:
        w=7 if v!='side' else 5
        if v=='side':tail(s,C+3,hb+1,1)
        cloth(s,{hb-2:(C-w+1,C+w-2),hb-1:(C-w,C+w-1),hb:(C-w-1,C+w),hb+1:(C-w-1,C+w),hb+2:(C-w,C+w-1),hb+3:(C-w+2,C+w-3)},off=1,fringe=False)
        if v=='back':tail(s,C-7,hb+1,-1)
        if v=='front':tail(s,C+6,hb+1,1)
    if v=='front':face(s,g,'up') if a<20 else [s.p(x,hb-3,'blush',1) for x in(C-5,C+4)]
    return s
# ---- 2 the hair
def B(a,v):
    s=S();g=geo(a);hb,hip,ys=g['hb'],g['hip'],g['shoe'];h=g['hw']//2
    legs(s,g,v,'denim','shoe',tall=2 if a==20 else 0);torso(s,g,v,'rust');jacket(s,g,v)
    head(s,g,v);keep={k:x for k,x in s.g.items() if hb-7<=k[1]<hb}
    body=dict(s.g)
    if a==10:
        cy=hb-9
        if v=='front':
            cloud(s,C-.5,cy,12.2,8.6,'hair',1);cow2(s,g,1 if v!='side' else 2,v=v)
            for(x,y),c in keep.items():
                q=6 if y>hb-7 else 4
                if C-q<=x<C+q and y>=hb-6:s.p(x,y,*c)
            for x in range(C-4,C+4):
                if x not in(C-1,C+2):s.p(x,hb-7,'skin',2)
            for x in(C-6,C+5):s.p(x,hb-6,'hair',0)
        elif v=='back':cloud(s,C-.5,cy+1,12.2,9.2,'hair',1);cow2(s,g,1 if v!='side' else 2,v=v)
        else:
            cloud(s,C+1.5,cy,10.6,8.8,'hair',2);cow2(s,g,1 if v!='side' else 2,v=v)
            for(x,y),c in keep.items():
                if x<C and y>=hb-6:s.p(x,y,*c)
            for y in range(hb-6,hb-2):s.p(C,y,'hair',0)
    if a==15:
        if v=='side':s.shape({hb-10:(C-4,C+4),hb-9:(C-5,C+5),hb-8:(C-6,C+6),hb-7:(C-6,C+6)},'hair')
        else:s.shape({hb-10:(C-5,C+4),hb-9:(C-6,C+5),hb-8:(C-7,C+6),hb-7:(C-7,C+6)},'hair')
        if v=='back':
            for y in range(hb-7,hb-2):
                for x in range(C-h+1+(y>hb-4),C+h-1-(y>hb-4)):s.p(x,y,'hair',2 if y<hb-5 else 1)
        elif v=='side':
            for y in range(hb-7,hb-2):
                for x in range(C,C+h-1):s.p(x,y,'hair',2 if y<hb-5 else 1)
        else:
            for y in(hb-7,hb-6,hb-5):s.p(C-h+1,y,'hair',1);s.p(C+h-2,y,'hair',0)
            for x in(C-3,C-2,C+1):s.p(x,hb-7,'hair',2)
        o=-.5 if v!='side' else 2
        cloud(s,C+o,hb-11.6,9.4,5.6,'hair',3,bump=1.8);cow2(s,g,1 if v!='side' else 2,v=v)
    if a==20:
        if v=='front':
            cloud(s,C-.5,hb-7,9.8,8.6,'hair',4,n=11,bump=1.5);cow2(s,g,1 if v!='side' else 2,v=v)
            for(x,y),c in keep.items():
                q=5 if y<hb-2 else 4
                if C-q<=x<C+q and y>=hb-6:s.p(x,y,*c)
            for x in range(C-4,C+4):
                if x not in(C,C+1):s.p(x,hb-7,'skin',2)
            for y in range(hb-3,hb+3):          # the locks stop at his ears, his jaw is clear
                for x in range(C-14,C+14):
                    if s.at(x,y) and s.at(x,y)[0]=='hair':s.d(x,y)
            for k,c in body.items():
                if hb-3<=k[1]<=hb+3:s.p(*k,*c)
            for y in range(hb-6,hb-3):s.p(C-6,y,'hair',0);s.p(C+5,y,'hair',0)
            for x in list(range(C-9,C-6))+list(range(C+7,C+10)):
                if s.at(x,hb-4):s.p(x,hb-4,'hair',0)
            for (x,y),c in body.items():
                if hb<=y<=hb+6 and C-5+(y<hb+2)<=x<=C+4-(y<hb+2):s.p(x,y,*c)
        elif v=='back':cloud(s,C-.5,hb-8,10,7.6,'hair',4,n=11,bump=1.5);cow2(s,g,1 if v!='side' else 2,v=v)
        else:
            cloud(s,C+2,hb-8.4,8.6,7.2,'hair',3,n=11,bump=1.5);cow2(s,g,1 if v!='side' else 2,v=v)
            for(x,y),c in keep.items():
                if x<C-1 and hb-6<=y<hb:s.p(x,y,*c)
            for y in range(hb-6,hb):s.p(C-1,y,'hair',0)
    if v=='front':
        face(s,g,'dot')
        if a==20:
            pass
    return s
# ---- 3 the pack
def Cc(a,v):
    s=S();g=geo(a);hb,hip,ys=g['hb'],g['hip'],g['shoe'];h=g['hw']//2
    legs(s,g,v,'denim','shoe',tall={10:1,15:2,20:3}[a]);torso(s,g,v,'rust');jacket(s,g,v,False,False)
    head(s,g,v,'skin',ears=2 if a<20 else 1);crop(s,g,v)
    def merge(T):[s.g.setdefault(k,x) for k,x in T.g.items()]
    if v!='back':cow2(s,g,1 if v=='front' else 2,v=v)
    if v=='front':
        if a==10:basket(s,C-10,C+9,hb-14,hip,under=True);back(s);straps(s,g);T=S();pin(T,C+6,hb-20,hb-14);merge(T)
        if a==15:basket(s,C-9,C+8,hb-8,hip,under=True);back(s);T=S();roll(T,C-13,C+12,hb-13,'denim');pin(T,C+9,hb-20,hb-13);merge(T);straps(s,g)
        if a==20:basket(s,C-9,C+8,hb-4,hip+1,under=True);back(s);T=S();pin(T,C-10,hb-17,hb-4);merge(T);straps(s,g)
        face(s,g,'dot')
    elif v=='back':
        if a==10:basket(s,C-8,C+7,hb-11,hip+1);cow2(s,g,1,2,hb-17,v='back');T=S();pin(T,C-6,hb-20,hb-11);merge(T)
        if a==15:basket(s,C-8,C+7,hb-3,hip+2);cow2(s,g,1,2,hb-17,v='back');roll(s,C-13,C+12,hb-8,'denim');T=S();pin(T,C-10,hb-15,hb-8);merge(T)
        if a==20:cow2(s,g,1,2,hb-17,v='back');basket(s,C-9,C+8,hb-1,hip+2);T=S();pin(T,C+10,hb-14,hb-1);merge(T)
    else:
        T=S()
        if a==10:basket(s,C+5,C+14,hb-12,hip+1);pin(T,C+11,hb-19,hb-13)
        if a==15:basket(s,C+5,C+14,hb-4,hip+2);roll(s,C+5,C+13,hb-9,'denim');pin(T,C+12,hb-16,hb-9)
        if a==20:basket(s,C+5,C+13,hb-1,hip+2);pin(T,C+10,hb-17,hb-1)
        merge(T)
        for x in range(C-2,C+5):s.p(x,hb+1,'bag',2)
    return s
