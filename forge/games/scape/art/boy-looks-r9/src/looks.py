from kit import *
import kit
def brow(s,g,r,kind):
    hb=g['hb']
    if kind=='cheek' and g['a']==15:
        for x in(C+2,C+3):s.p(x,hb-6,r,0)
    if kind=='low':
        for x in(C-4,C-3,C+2,C+3):s.p(x,hb-7,r,0)
def freck(s,g,v,skin):
    if v=='front':
        for x in(C-5,C+4):s.p(x,g['hb']-3,skin,2)
def rnd(cx0,cx1,y0,y1,r=2):
    """rounded box spans, corners cut by r"""
    sp={}
    for y in range(y0,y1+1):
        k=min(y-y0,y1-y);c=max(0,r-k)
        if r>3:c=[4,2,1,1,0,0,0,0][min(k,7)]+(r-4)
        sp[y]=(cx0+c,cx1-c)
    return sp
# ------------------------------------------------------------------ A · THE BLANKET
STR=['gold','gold','teal','teal','cream','brick','gold','gold','gold','teal','cream','brick','gold']
Q=['gold','teal','cream','brick','gold','lil','teal','gold','cream','brick','teal','gold','lil','cream','gold']
def stripes(s,cells,top,off=0):
    """sewn squares, no two rows lined up; dark stitches between them, one mend"""
    for(x,y) in cells:
        r,t=s.at(x,y)
        if t==0 and (x,y) in s.edge:continue
        row=(y-top+off)//4;sh=(row*3)%5;w=5;col=(x+sh+50)//w
        c=['teal','gold','brick','cream','gold','lil'][(col+row*2)%6];seam=(y-top+off)%4==3 or (x+sh+50)%w==w-1
        s.p(x,y,c,1 if seam and t<4 else max(t,2))
def cloth(s,sp,top=None,off=0,fringe=True):
    s.shape(sp,'gold');inside=lambda x,y:y in sp and sp[y][0]<=x<=sp[y][1]
    s.edge={(x,y) for y in sp for x in range(sp[y][0],sp[y][1]+1) if not all(inside(x+i,y+j) for i,j in((1,0),(-1,0),(0,1),(0,-1)))}
    stripes(s,[(x,y) for y in sp for x in range(sp[y][0],sp[y][1]+1)],top if top is not None else min(sp),off=off)
    if fringe:
        yb=max(sp);a,b=sp[yb]
        for x in range(a,b+1):
            if (x-a)%2==0:s.p(x,yb+1,'gold',2)
            s.p(x,yb,'gold',0 if x in(a,b) else 1)
def bowl(s,g,v,r='hair',fr=0,top=5):
    """today's boy's hair: same bowl and cowlick, now messier"""
    hb,h=g['hb'],g['hw']//2;top=3;t=hb-9-top
    if v=='side':
        f=C-h;s.shape({**{t+i:(f+o,C+h-1-q) for i,(o,q) in enumerate([(5,3),(3,1),(2,0),(1,0),(0,0),(0,0),(0,0)][:max(4,top)+1])},},r)
        y=max(4,top)+1+t
        for yy in range(y,hb-1):
            for x in range(C-0,C+h):s.p(x,yy,r,0 if x==C+h-1 or yy==hb-2 else 3 if x==C+h-2 else 2)
        for x in(C+1,C+4,C+5):s.p(x,hb-1,r,0)
        for x in range(f+1,C+2):s.p(x,y-1,r,0 if x in(f+1,) else 2)
        for x in(f+3,f+4,f+7):s.p(x,y,r,2)
    else:
        n=max(4,top)
        sp=rnd(C-h,C+h-1,t,t+n+(7 if v=='back' else 9),4)
        if v=='front':sp={y:q for y,q in sp.items() if y<=t+n+1}
        s.shape(sp,r)
        y=t+n+1
        if v=='back':
            for x,q in((C-5,4),(C-2,6),(C+1,3),(C+4,5)):
                for yy in range(hb-3-q,hb-2):s.p(x,yy,r,1)
            for x in(C-4,C-1,C+3):s.p(x,hb-1,r,0);s.p(x,hb-2,r,2)
        if v=='front':
            for x in range(C-h+1,C+h-1):s.p(x,y,r,2 if x<C+3 else 1);s.d(0,0)
            for i,x in enumerate(range(C-h+1,C+h-1)):
                if i in(0,1,4) or i>g['hw']-5:s.p(x,y+1,r,2 if i%4 else 1)
            for yy in range(y,hb-3):
                s.p(C-h,yy,r,0);s.p(C+h-1,yy,r,0);s.p(C-h+1,yy,r,3);s.p(C+h-2,yy,r,1)
            s.p(C-h-1,hb-4,r,0);s.p(C-h,hb-4,r,3);s.p(C+h,hb-5,r,0);s.p(C+h-1,hb-5,r,2)
def cow(s,x,y,r='hair',big=1):
    s.rows(x,y,'.00..00\n0340030\n.033030\n.032220\n..0220.',{'0':(r,0),'1':(r,1),'2':(r,2),'3':(r,3),'4':(r,4)})
def tail(s,x0,y0,m):
    """the loose end, caught by the wind: bands run across it, fringe at the tip"""
    pts={}
    for i in range(0,9):
        yy=y0+[0,0,1,1,2,3,3,4,4,4,5,5,6][i];n=[3,4,4,5,5,5,6,6,6,7,7,7,7][i]
        for j in range(n):pts[x0+m*i,yy+j]=(i,j,n)
    for (x,y),(i,j,n) in pts.items():
        e=j in(0,n-1) or i==8;c=[['gold','teal','teal','brick','brick','cream','gold','gold','gold'],['gold','cream','cream','gold','gold','lil','lil','teal','gold']][j>n//2][i]
        s.p(x,y,'gold' if e else c,0 if e else 4 if j==1 else 3 if j<n-2 else 2)
    for j in range(1,7,2):s.p(x0+m*9,y0+4+j,'gold',2)
def A(a,v):
    s=S();g=geo(a);hb,hip,ys=g['hb'],g['hip'],g['shoe'];h=g['hw']//2
    if a==10:
        legs(s,g,v,'plum','brick',tall=2)
        head(s,g,v,face='grin');bowl(s,g,v);cow(s,C-1,hb-16)
        n=ys-1-hb
        if v!='side':sp={hb-1+i:(C-5-(i*7)//n-(i>1),C+4+(i*7)//n+(i>1)) for i in range(0,n+1)}
        else:sp={hb-1+i:(C-4-(i*4)//n-(i>2),C+4+(i*5)//n+(i>2)) for i in range(0,n+1)}
        cloth(s,sp,off=0)
        if v=='front':freck(s,g,v,'skin');brow(s,g,'hair','cheek')
    if a==15:
        legs(s,g,v,'denim','brick',bare=2);torso(s,g,v,'cream',bare=3)
        head(s,g,v,face='smirk');bowl(s,g,v,top=5);cow(s,C-1,hb-16)
        # half of it thrown back over one shoulder: a slant hem
        if v!='side':
            sg=1 if v=='front' else -1;sp={}
            for y in range(hb-1,hip+2):
                k=y-hb+1;lo,hi=C-5-min(k,6),C+4+min(k,1)-max(0,k-3)*1
                if y>hb+1:hi=min(hi,C+3-(k-3))
                sp[y]=(lo,hi) if sg>0 else (2*C-1-hi,2*C-1-lo)
            cloth(s,sp)
            for y in range(hb+4,hip+1):
                x=C-4 if sg>0 else C+3
                if s.at(x,y):s.p(x,y,s.at(x,y)[0],1)
        else:
            cloth(s,{hb-1+i:(C-4+max(0,i-4)//2,C+4+min(i,3)) for i in range(0,g['tor']+2)})
        if v=='front':brow(s,g,'hair','cheek')
    if a==20:
        legs(s,g,v,'denim','brick',tall=2);torso(s,g,v,'plum',bare=3)
        for (x,y),(r,t) in list(s.g.items()):
            if r=='plum' and t and y==hip-1:s.p(x,y,'plum',1)
        head(s,g,v,face='soft');bowl(s,g,v,top=5);cow(s,C-1,hb-16)
        # hair long enough to tie
        if v=='back':s.rows(C-2,hb-3,'0000\n0320\n0320\n.00.',{'0':('hair',0),'2':('hair',2),'3':('hair',3)})
        if v=='side':s.rows(C+h-1,hb-6,'00..\n0320\n.030\n..0.',{'0':('hair',0),'2':('hair',2),'3':('hair',3)})
        # the same blanket, wound round the neck, one end down
        w=7 if v!='side' else 5
        if v=='side':
            tail(s,C+3,hb+1,1)
        cloth(s,{hb-2:(C-w+1,C+w-2),hb-1:(C-w,C+w-1),hb:(C-w-1,C+w),hb+1:(C-w-1,C+w),hb+2:(C-w,C+w-1),hb+3:(C-w+2,C+w-3)},off=1,fringe=False)
        if v=='back':tail(s,C-7,hb+1,-1)
        if v=='front':
            tail(s,C+6,hb+1,1);brow(s,g,'hair','low')
    return s
# ------------------------------------------------------------------ B · THE HAIR
import math
def cloud(s,cx,cy,rx,ry,r,seed=0,under=False,bump=1.3,n=9):
    sp={}
    pts=set()
    for y in range(int(cy-ry-3),int(cy+ry+4)):
        for x in range(int(cx-rx-3),int(cx+rx+4)):
            dx,dy=x-cx,y-cy;an=math.atan2(dy,dx);q=1+bump/max(rx,ry)*(abs(math.sin(an*n/2+seed))*2-1)
            if (dx/(rx*q))**2+(dy/(ry*q))**2<=1:pts.add((x,y))
    for x,y in pts:
        if under and (x,y) in s.g:continue
        edge=any((x+i,y+j) not in pts for i,j in((1,0),(-1,0),(0,1),(0,-1)))
        dx,dy=(x-cx)/rx,(y-cy)/ry;l=-dx*.6-dy*.9
        # curls: a scalloped second light so the mass has locks in it
        cu=math.sin(x*1.05+seed)*math.sin(y*1.05+x*.35)
        t=0 if edge else 4 if l>.62 else 3 if l>.1 else 2 if l>-.55 else 1
        if not edge and cu>.55:t=max(1,t-1)
        if not edge and cu<-.72 and l>-.2:t=min(4,t+1)
        s.p(x,y,r,t)
    return pts
def tee(s,g,v,y0,y1,a='mint',b='cream'):
    """stripe whatever is ramp a: two rows on, one off"""
    for(x,y),(r,t) in list(s.g.items()):
        if r==a and y0<=y<=y1 and (y-y0)%3==2:s.p(x,y,b,max(t,1) if t else 0)
def daisy(s,x,y):
    s.rows(x-1,y-1,'.w.\nwyw\n.w.',{'w':('cream',4),'y':('yel',3)})
def B(a,v):
    s=S();g=geo(a);hb,hip,ys=g['hb'],g['hip'],g['shoe'];h=g['hw']//2
    if a==10:
        legs(s,g,v,'blue','brick',bare=1);torso(s,g,v,'mint',bare=1);tee(s,g,v,hb,hip)
        if v!='side':
            for x in(C+1,C+2,C+3):s.p(x,ys-1,'cream',3)
        head(s,g,v,face='grin')
        keep={k:x for k,x in s.g.items() if k[1]>=hb-7 and k[1]<hb}
        cy=hb-9
        if v=='front':
            cloud(s,C-.5,cy,12.2,8.6,'cop',1);
            for(x,y),c in keep.items():
                q=6 if y>hb-7 else 4
                if C-q<=x<C+q and y>=hb-6:s.p(x,y,*c)
            for x in range(C-4,C+4):
                if x not in(C-1,C+2):s.p(x,hb-7,'skin',3)
            for x in(C-6,C+5):s.p(x,hb-6,'cop',0)
            freck(s,g,v,'skin');brow(s,g,'cop','cheek');daisy(s,C+7,cy-4)
        elif v=='back':cloud(s,C-.5,cy+1,12.2,9.2,'cop',1);daisy(s,C-8,cy-3)
        else:
            cloud(s,C+1.5,cy,10.6,8.8,'cop',2)
            for(x,y),c in keep.items():
                if x<C-0 and y>=hb-6:s.p(x,y,*c)
            for y in range(hb-6,hb-2):s.p(C,y,'cop',0)
            daisy(s,C+4,cy-4)
    if a==15:
        legs(s,g,v,'moss','brick',bare=2);torso(s,g,v,'mint',bare=5);tee(s,g,v,hb,hip)
        # shirt tied round the waist
        if v!='side':
            for x in range(C-5,C+5):s.p(x,hip,'blue',0 if x in(C-5,C+4) else 3 if x<C else 2);s.p(x,hip-1,'blue',0 if x in(C-5,C+4) else 2)
            if v=='front':s.rows(C-1,hip-1,'0340\n0330\n0320\n.030\n..0.',{'0':('blue',0),'3':('blue',3),'2':('blue',2),'4':('blue',4)})
            else:s.shape({hip+i:(C-5,C+4) for i in range(-1,5)},'blue')
        else:s.shape({hip+i:(C-1+(i>0),C+5) for i in range(-1,4)},'blue');
        head(s,g,v,face='smirk')
        # sides cropped, everything else tied up on top
        hh=h
        if v=='side':s.shape({hb-10:(C-4,C+4),hb-9:(C-5,C+5),hb-8:(C-6,C+6),hb-7:(C-6,C+6)},'cop')
        else:s.shape({hb-10:(C-5,C+4),hb-9:(C-6,C+5),hb-8:(C-7,C+6),hb-7:(C-7,C+6)},'cop')
        if v=='back':
            for y in range(hb-7,hb-2):
                for x in range(C-h+1+(y>hb-4),C+h-1-(y>hb-4)):s.p(x,y,'cop',2 if y<hb-5 else 1)
        elif v=='side':
            for y in range(hb-7,hb-2):
                for x in range(C+0,C+h-1):s.p(x,y,'cop',2 if y<hb-5 else 1)
        else:
            for y in(hb-7,hb-6,hb-5):s.p(C-h+1,y,'cop',1);s.p(C+h-2,y,'cop',0)
            for x in(C-3,C-2,C+1):s.p(x,hb-7,'cop',2)
        cloud(s,C+(-.5 if v!='side' else 2),hb-13.2,8.6,5.4,'cop',3,bump=2)
        for x in range(C-3+(3 if v=='side' else 0),C+3+(3 if v=='side' else 0)):s.p(x,hb-9,'mint',3 if x<C+1 else 2)
        q=0 if v!='side' else 2
        for x,y in((C-7+q,hb-8),(C-8+q,hb-7),(C+7+q,hb-9),(C+8+q,hb-8)):s.p(x,y,'cop',2);s.p(x,y+1,'cop',0)
        if v=='front':brow(s,g,'cop','cheek');freck(s,g,v,'skin')
    if a==20:
        legs(s,g,v,'moss','boot',tall=3);torso(s,g,v,'cream',bare=4)
        if v=='back':pass
        if v=='front':
            for y in range(hb,hip+1):
                w=2 if y<hip-1 else 1
                for x in range(C-w,C+w):s.p(x,y,'mint' if (y-hb)%3!=2 else 'cream',3 if x<C else 2)
                for x in(C-w-1,C+w):s.p(x,y,'cream',0)
        head(s,g,v,face='soft');keep={k:x for k,x in s.g.items() if hb-7<=k[1]<=hb+0}
        if v=='front':
            cloud(s,C-.5,hb-7,9.8,8.6,'cop',4,n=11,bump=1.5)
            for(x,y),c in keep.items():
                q=5 if y<hb-2 else 4
                if C-q<=x<C+q and y>=hb-6:s.p(x,y,*c)
            for x in range(C-4,C+4):
                if x not in(C,C+1):s.p(x,hb-7,'skin',3)
            for y in(hb,hb+1,hb+2):
                for x in range(C-3+(y-hb),C+3-(y-hb)):s.p(x,y,'skin' if y==hb else 'mint',2 if y==hb else 3)
            for y in range(hb-6,hb):
                q=5 if y<hb-2 else 4 if y<hb-1 else 3
                s.p(C-q-1,y,'cop',0);s.p(C+q,y,'cop',0)
            brow(s,g,'cop','low')
        elif v=='back':
            cloud(s,C-.5,hb-5.5,10,10,'cop',4,n=11,bump=1.5)
            for x in range(C-4,C+4):s.p(x,hb-10,'mint',3 if x<C else 2)
            s.p(C-1,hb-9,'mint',2);s.p(C,hb-9,'mint',1)
        else:
            cloud(s,C+2.5,hb-6,8.4,9.4,'cop',3,n=11,bump=1.5)
            for(x,y),c in keep.items():
                if x<C-1 and hb-6<=y<hb:s.p(x,y,*c)
            for y in range(hb-6,hb):s.p(C-1,y,'cop',0)
    return s
# ------------------------------------------------------------------ C · THE PACK
def basket(s,x0,x1,y0,y1,under=False):
    s.shape({y:(x0+(y>y1-2),x1-(y>y1-2)) for y in range(y0,y1+1)},'wick',under=under)
    for y in range(y0+2,y1):
        for x in range(x0+1,x1):
            if s.at(x,y) and s.at(x,y)[0]=='wick' and ((x-x0)//2+(y-y0)//2)%2:s.p(x,y,'wick',2 if s.at(x,y)[1]>2 else 1)
    for x in range(x0-1,x1+2):
        if not(under and (x,y0) in s.g):s.p(x,y0,'wick',4 if x<(x0+x1)//2 else 3);
        if not(under and (x,y0-1) in s.g):s.p(x,y0-1,'wick',0)
        if not(under and (x,y0+1) in s.g):s.p(x,y0+1,'wick',0)
    s.p(x0-2,y0,'wick',0) if not(under and (x0-2,y0) in s.g) else 0;s.p(x1+2,y0,'wick',0) if not(under and (x1+2,y0) in s.g) else 0
def back(s):
    """the pack is behind him: a dark line wherever it meets him, weave and pale rim kept"""
    for (x,y),(r,t) in list(s.g.items()):
        if r=='wick' and any(s.at(x+i,y+j) and s.at(x+i,y+j)[0] in('skin','hair','cream','lil','blue') for i,j in((1,0),(-1,0),(0,1),(0,-1))):s.p(x,y,'wick',0)
def straps(s,g):
    for y in range(g['hb'],g['hip']-1):
        for x in(C-4,C+3):s.p(x,y,'boot',4);
        s.p(C-3,y,'boot',1);s.p(C+4,y,'boot',1)
def pin(s,x,y,yb,c1='brick',c2='yel',n=4):
    """a paper pinwheel, four folded sails; (x,y) = the hub"""
    pts={}
    for d in range(0,n+1):
        for e in range(0,d+1):
            lit=4 if e==d or d==n else 3
            pts[x-e,y-d]=(c1,lit if d else 4);pts[x+e,y+d]=(c1,2 if d<n else 3)
            pts[x+d,y-e]=(c2,lit);pts[x-d,y+e]=(c2,2 if d<n else 3)
    for yy in range(y+1,yb):
        for i,t in((0,3),(1,0)):s.p(x+i,yy,'wick',t)
    for k,c in pts.items():s.p(*k,*c)
    for(px,py) in pts:
        for i,j in((1,0),(-1,0),(0,1),(0,-1)):
            if (px+i,py+j) not in pts:s.p(px+i,py+j,c1 if 0 else 'brick',0)
    s.p(x,y,'cream',4)
def roll(s,x0,x1,y,r='teal'):
    s.shape({y:(x0+1,x1-1),y+1:(x0,x1),y+2:(x0,x1),y+3:(x0,x1),y+4:(x0+1,x1-1)},r)
    for x in(x0+4,x1-4):
        for yy in range(y,y+5):s.p(x,yy,'boot',2)
def crop(s,g,v,r='hair',skin='skin'):
    hb,h=g['hb'],g['hw']//2;t=hb-13
    if v=='side':
        s.shape({t:(C-3,C+3),t+1:(C-5,C+5),t+2:(C-6,C+h-2),t+3:(C-6,C+h-1),t+4:(C-6,C+h-1),t+5:(C-6,C+h-1),t+6:(C-6,C+h-1)},r)
        for y in range(t+7,hb-2):
            for x in range(C+2,C+h):s.p(x,y,r,0 if x==C+h-1 or y==hb-3 else 2)
        for x in(C-5,C-3,C-2):s.p(x,t+7,r,1)
        ear_side(s,g,skin)
    else:
        s.shape(rnd(C-h,C+h-1,t,t+(9 if v=='back' else 6),4),r)
        if v=='front':
            for i,x in enumerate(range(C-h+1,C+h-1)):s.p(x,t+6,r,2 if i%3 else 1)
            for x in(C-h+2,C-h+3,C-1,C,C+h-4):s.p(x,t+7,r,1)
def spikes(s,x,y,r='hair'):
    s.rows(x,y,'.0..0..0.\n030030030\n032032020',{'0':(r,0),'3':(r,3),'2':(r,2)})
def bib(s,g,v,r='blue'):
    hb,hip=g['hb'],g['hip'];q=g['bw']//2
    if v=='front':
        for y in range(hip-4,hip+1):
            for x in range(C-q,C+q):s.p(x,y,r,0 if x in(C-q,C+q-1) or y==hip-4 else 3 if x<C else 2)
        for y in range(hb,hip-4):s.p(C-3,y,r,3)
        s.p(C-3,hip-4,'yel',3)
        s.rows(C+1,hip-4,'00.\n.30\n.30',{'0':(r,0),'3':(r,4)})      # one strap undone, bib corner flops
        s.p(C-1,hip-2,r,1);s.p(C,hip-2,r,1)
    elif v=='side':
        for y in range(hip-3,hip+1):
            for x in(C-3,C-2,C+3):s.p(x,y,r,3 if x<C else 1)
def Cc(a,v):
    s=S();g=geo(a);hb,hip,ys=g['hb'],g['hip'],g['shoe'];h=g['hw']//2
    if a==10:
        legs(s,g,v,'blue','yel',tall=2);torso(s,g,v,'cream',skin='skin',bare=3);bib(s,g,v)
        head(s,g,v,'skin',ears=2,face='grin');crop(s,g,v);
        if v!='back':spikes(s,C-5 if v=='front' else C-4,hb-15)
        if v=='front':
            basket(s,C-10,C+9,hb-14,hip,under=True);back(s)
            straps(s,g)
            T=S();pin(T,C+6,hb-20,hb-14);[s.g.setdefault(k,x) for k,x in T.g.items()]
            brow(s,g,'hair','cheek')
        elif v=='back':
            basket(s,C-8,C+7,hb-11,hip+1);spikes(s,C-5,hb-15);T=S();pin(T,C-6,hb-20,hb-11);[s.g.setdefault(k,x) for k,x in T.g.items()]
        else:
            basket(s,C+5,C+14,hb-12,hip+1)
            T=S();pin(T,C+11,hb-19,hb-13);[s.g.setdefault(k,x) for k,x in T.g.items()]
            for x in range(C-2,C+5):s.p(x,hb+1,'boot',3)
    if a==15:
        legs(s,g,v,'blue','yel',tall=3);torso(s,g,v,'cream',skin='skin',bare=4)
        head(s,g,v,'skin',ears=2,face='smirk');crop(s,g,v)
        if v!='back':spikes(s,C-5 if v=='front' else C-4,hb-15)
        if v!='side': # overalls now worn off the shoulders, straps hanging
            for sd in(-1,1):
                for i,y in enumerate(range(hip,hip+4)):s.p(C+sd*5-(sd>0),y,'blue',4 if i<3 else 0)
        if v=='front':
            for x in range(C-4,C+4):s.p(x,hip,'blue',3 if x<C else 2)
            basket(s,C-9,C+8,hb-8,hip,under=True);back(s);T=S();roll(T,C-13,C+12,hb-13);pin(T,C+9,hb-20,hb-13)
            [s.g.setdefault(k,x) for k,x in T.g.items()]
            straps(s,g)
            brow(s,g,'hair','cheek')
        elif v=='back':
            basket(s,C-8,C+7,hb-3,hip+2);roll(s,C-13,C+12,hb-8);T=S();pin(T,C-10,hb-15,hb-8);[s.g.setdefault(k,x) for k,x in T.g.items()]
        else:
            basket(s,C+5,C+14,hb-4,hip+2);roll(s,C+5,C+13,hb-9)
            T=S();pin(T,C+12,hb-16,hb-9);[s.g.setdefault(k,x) for k,x in T.g.items()]
            for x in range(C-2,C+5):s.p(x,hb+1,'boot',3)
    if a==20:
        legs(s,g,v,'blue','yel',tall=4);torso(s,g,v,'lil',skin='skin',bare=3)
        if v=='front':
            for y in range(hb,hip+1):
                for x in(C-1,C):s.p(x,y,'cream',3 if x<C else 2)
        head(s,g,v,'skin',ears=1,face='soft');crop(s,g,v)
        spikes(s,C-5 if v!='side' else C-4,hb-15) if v!='back' else spikes(s,C-5,hb-15)
        # the basket hasn't grown: it only reaches his shoulders now, and it's full
        def fan(cx,yb,m=1):
            T=S();pin(T,cx-10*m,yb-13,yb);pin(T,cx+9*m,yb-9,yb,'teal','cream',3)
            return T
        def merge(T):[s.g.setdefault(k,x) for k,x in T.g.items()]
        if v=='front':
            basket(s,C-9,C+8,hb-4,hip+1,under=True);back(s);merge(fan(C,hb-4))
            straps(s,g)
            brow(s,g,'hair','low')
        elif v=='back':basket(s,C-9,C+8,hb-1,hip+2);merge(fan(C,hb-1,-1))
        else:
            basket(s,C+5,C+13,hb-1,hip+2)
            T=S();pin(T,C+13,hb-7,hb-1,'teal','cream',3);pin(T,C+10,hb-17,hb-1);merge(T)
            for x in range(C-2,C+5):s.p(x,hb+1,'boot',3)
    return s
def roll_u(s,x,y):
    s.rows(x,y,'.000.\n0444.\n0230.\n0230.\n0230.'.replace('444.','4430'),{'0':('cream',0),'4':('cream',4),'3':('cream',3),'2':('cream',2)},under=True)
