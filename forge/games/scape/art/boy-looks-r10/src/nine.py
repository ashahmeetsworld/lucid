"""Nine boys in one drawing style (the big hair way): soft head on a small body, light broken into little curls, own dark tone for every line.
Each has his own hair, face, build, skin and clothes, and grows up from 10 to 15 to 20 in his own way. Empty hands, matching sleeves."""
import math
from kit import *
import kit
from PIL import ImageDraw,ImageFont
kit.R.update({k:v.split() for k,v in dict(
 h_dark='1a1316 2b1f22 40302f 5b4540 7a6054',h_brown='26150f 3f2619 5c3a25 7d5434 9d7149',h_chest='2c170e 4b2b1a 6e4229 93603b b5814f',h_sand='4a3018 7a5228 a87a3e cda058 e8c680',h_coil='160f12 261a1d 38282a 503a38 6d524b',h_cocoa='2a1613 472820 674032 885a44 a97a5c',
 s_a='6b3d2c b4815f d8a67f efc598 f7d8b0',s_b='5b3223 9a6442 bf8559 d9a272 eabb8b',s_c='43241b 74472f 98623f b57c51 cc9767',s_d='74432f be8565 e2ac86 f5cba4 fcdcbc',
 mint='1f4a42 357565 57a084 86c8a5 b7e4c4',plum='33182f 54274a 77395f 985176 b87392',blue='23324f 3a5478 5779a0 7f9fc0 a9c3d8',jean='1c2438 2c3a57 41547a 5c7199 7f93b5',navy='141a2c 212b46 303e60 45567c 63759a',
 rust='43190f 7c3422 a84c2e c86740 de8a5c',orange='5a2410 9a4417 cf6a24 ea8f3c f8b466',butter='5f4012 a07424 d3a63c eec963 f9e198',teal='12393f 1d5a60 2f7f82 52a5a0 86c6b8',cream='6b5140 bba382 dcc7a0 f1e2c0 fcf3dc',red='46131a 7c2229 ad3634 cd5545 e47f68',
 white='5b5866 a3a2ad cfccd0 ebe8e4 fbf9f3',cocoa='24140f 3b241a 573626 755038 947050',olive='262a1a 3c4327 58603a 78804f 9ca26d',ink='1c1520 1c1520 1c1520 1c1520 1c1520',blush='d98a72 d98a72 d98a72 d98a72 d98a72',tooth='fbf3e0 fbf3e0 fbf3e0 fbf3e0 fbf3e0').items()})
def res(l,n):return [l[min(len(l)-1,int(i*len(l)/n))] for i in range(n)]
def draw(c,a):
    s=S();k={10:0,15:1,20:2}[a];q=lambda key,d=None:(lambda v:v[k] if isinstance(v,tuple) else v)(c.get(key,d))
    h=q('h',(8,7,7));hh=q('hh',9);w=q('w',(5,5,6));leg=q('leg',(3,5,7));tor=q('tor',(7,9,10));sk=c['skin']
    ys=BOT-1;hip=ys-leg;hb=hip-tor
    # ---- legs
    pr,sr=q('pants'),q('shoe');bt=q('boot',(0,0,2))
    for lo,hi,m in((C-w,C-1,-1),(C,C+w-1,1)):
        for y in range(hip,ys):
            r=sr if y>=ys-bt else pr
            for x in range(lo,hi+1):s.p(x,y,r,0 if x in(lo,hi) else 3 if x==lo+1 else 2 if m<0 or x<hi-1 else 1)
            if q('cuff') and y==ys-1:
                for x in range(lo+1,hi):s.p(x,y,pr,4)
        for x in range(lo-(m<0),hi+1+(m>0)):
            e=x in(lo-1,hi+1);s.p(x,ys,sr,0 if e else 3 if x<=lo+1 else 2);s.p(x,ys+1,sr,0 if e or x in(C-1,C) else 1)
    # ---- body + arms
    tr=q('top');jk=q('jacket');ar=jk or tr;bw=w+(q('puff',0))
    s.shape({y:(C-bw+(y==hb),C+bw-1-(y==hb)) for y in range(hb,hip+1)},ar)
    if jk:
        g=q('gap',2)
        for y in range(hb,hip+1):
            for x in range(C-g,C+g):s.p(x,y,tr,4 if x<C-1 else 3 if x<C+1 else 2)
            for x in(C-g-1,C+g):s.p(x,y,jk,0 if y>hb+1 else 4 if x<C else 3)
            if y==hip:
                for x in range(C-g,C+g):s.p(x,y,tr,1)
    if not jk:
        for x,y in((C-bw+2,hip-2),(C-bw+3,hip-2),(C+bw-4,hb+3),(C+bw-3,hb+3),(C+bw-4,hip-2)):s.p(x,y,ar,2 if x<C else 1)
    bd=q('band')
    if bd and not jk:
        yy=hb+tor//2
        for x in range(C-bw+1,C+bw-1):s.p(x,yy,bd,3 if x<C+2 else 2)
        if a>10 or q('band2'):
            for x in range(C-bw+1,C+bw-1):s.p(x,yy+1,bd,2)
    if q('hem') and not jk:
        for x in range(C-bw+1,C+bw-1):s.p(x,hip-1,q('hem'),3 if x<C+1 else 2)
    bare=q('bare',0)
    for m in(-1,1):
        for y in range(hb+1,hip+1):
            r=sk if y>=hip-1-bare+(1 if not bare else 0)-(0) else ar
            xs=[C-bw-i if m<0 else C+bw-1+i for i in range(3)]
            s.p(xs[0],y,ar if y<hip-bare else sk,0)
            if y==hb+1:s.p(xs[1],y,ar,0);continue
            s.p(xs[1],y,r,3 if m<0 else 2);s.p(xs[2],y,r,0)
            if q('cuffc') and y==hip-1-bare:s.p(xs[1],y,q('cuffc'),3)
        s.p(C-bw-1 if m<0 else C+bw,hip+1,sk,0)
    if q('tied'):                                                    # jumper round the waist, sleeves knotted
        r=q('tied')
        for x in range(C-w-1,C+w+1):
            e=x in(C-w-1,C+w);s.p(x,hip-1,r,0 if e else 4 if x<C else 3);s.p(x,hip,r,0 if e else 3 if x<C else 2);s.p(x,hip+1,r,0) if not e else 0
        s.rows(C-w-1,hip-1,'.0330\n04430\n03030\n03030\n.0.0.',{'0':(r,0),'3':(r,3),'4':(r,4)})
    # ---- collar
    cl=q('collar')
    if cl:
        for x in range(C-4,C+4):s.p(x,hb,cl,0 if x in(C-4,C+3) else 4 if x<C else 3)
        if q('ctype')=='polo':
            for x,t in((C-3,3),(C-2,4),(C+1,3),(C+2,2)):s.p(x,hb+1,cl,t)
            s.p(C-1,hb+1,tr,1);s.p(C,hb+1,tr,1)
        if q('ctype')=='roll':
            for x in range(C-5,C+5):s.p(x,hb,cl,0 if x in(C-5,C+4) else 4 if x<C else 3);s.p(x,hb+1,cl,0 if x in(C-5,C+4) else 2)
    # ---- head
    top=hb-hh;jaw=q('jaw',[1,3]);cut=[4,2,1,1,0]
    sp={}
    for y in range(top,hb):
        i=y-top;j=hb-1-y;o=cut[i] if i<4 else 0
        if j<len(jaw):o=max(o,jaw[::-1][j])
        sp[y]=(C-h+o,C+h-1-o)
    s.shape(sp,sk)
    for(x,y),(r,t) in list(s.g.items()):
        if r==sk and y in sp and sp[y][0]<x<sp[y][1]:s.p(x,y,sk,4 if x<C-h+4 and y<hb-2 else 3 if x<C+h-4 else 2)
    er=q('ears',0)
    ey=hb-q('ey',5)
    if er:
        for m in(-1,1):
            x=C-h if m<0 else C+h-1
            s.p(x,ey,sk,2);s.p(x,ey+1,sk,2)
            for y in(ey,ey+1):s.p(x+m,y,sk,0)
            if er>1:
                for y in(ey,ey+1):s.p(x+2*m,y,sk,0);s.p(x+m,y,sk,3 if m<0 else 2)
                s.p(x+m,ey-1,sk,0);s.p(x+m,ey+2,sk,0)
    # ---- face
    sx=q('sx',3);et=q('eye','dot')
    for x,m in((C-sx,-1),(C+sx-1,1)):
        if et=='dot':s.p(x,ey,'ink');s.p(x,ey+1,'ink')
        if et=='tall':[s.p(x,ey+i,'ink') for i in(-1,0,1)]
        if et=='wide':s.p(x,ey,'ink');s.p(x,ey+1,'ink');s.p(x+m,ey,'tooth');s.p(x+m,ey+1,'tooth')
        if et=='sleepy':s.p(x,ey+1,'ink');[s.p(x+i,ey,sk,0) for i in(0,m)]
        if et=='happy':s.p(x,ey,'ink');s.p(x-1,ey+1,'ink');s.p(x+1,ey+1,'ink')
        b=q('brow')
        if b:
            for i in(0,m):s.p(x+i,ey-2-(1 if (b=='up' and i==0 and m>0) else 0),c['hair'],1)
    my=hb-2;mt=q('mouth','small');mx=q('mx',0)
    if mt=='small':s.p(C+mx,my,sk,0)
    if mt=='line':s.p(C-1+mx,my,sk,0);s.p(C+mx,my,sk,0)
    if mt=='grin':
        for x,r_ in((C-2,'tooth'),(C-1,'ink'),(C,'tooth'),(C+1,'tooth')):s.p(x,my,r_)
    if mt=='smile':
        for x,y,k_ in((C-2,my-1,1),(C-1,my,0),(C,my,0),(C+1,my-1,1)):s.p(x,y,sk,k_)
    if mt=='smileL':
        for x,y in((C-2,my-1),(C-1,my),(C,my)):s.p(x,y,sk,0)
    if mt=='side':s.p(C,my,sk,0);s.p(C+1,my,sk,0);s.p(C+2,my-1,sk,2)
    if mt=='open':s.p(C-1,my,'ink');s.p(C,my,'ink');s.p(C-1,my-1,'tooth');s.p(C,my-1,'tooth')
    ch=q('cheek','blush')
    if ch=='blush':
        for x in(C-h+2,C+h-3):s.p(x,hb-3,'blush')
    if ch=='freck':
        for x,y in((C-h+2,hb-4),(C-h+3,hb-3),(C+h-3,hb-4),(C+h-4,hb-3)):s.p(x,y,sk,1)
    if q('nose'):s.p(C,ey+1,sk,1)
    if q('plaster'):s.p(C+h-4,hb-3,'cream',4);s.p(C+h-3,hb-3,'cream',3)
    # ---- hair: clumps joined into one mass, scruffy edge, curls of light
    r=c['hair'];P=set();sd=q('seed',1);tp=top+1;bu=q('bump',1.0);n=q('n',11)
    for dx,dy,rx,ry in q('blobs'):
        cx=C-.5+dx*h/8;cy=tp+dy;rx=rx*h/8
        for y in range(int(cy-ry-3),int(cy+ry+4)):
            for x in range(int(cx-rx-3),int(cx+rx+4)):
                X,Y=x-cx,y-cy;an=math.atan2(Y,X);z=1+bu/max(rx,ry)*(abs(math.sin(an*n/2+sd))*2-1)
                if (X/(rx*z))**2+(Y/(ry*z))**2<=1:P.add((x,y))
    fr=res(q('fringe'),2*h);line=top+2;hide=q('hide',[])
    for m,x in((0,C-sx),(1,C+sx-1)):
        if m not in hide:
            for X in(x-1,x,x+1):
                i=X-(C-h)
                if 0<=i<2*h:fr[i]=min(fr[i],(ey-(1 if et=='tall' else 0))-line-(0 if X==x else -1)-(1 if q('brow') else 0))
    F=set()
    for i,x in enumerate(range(C-h,C+h)):
        for y in list(range(top,hb+3)):
            if y>=line+fr[i]:P.discard((x,y))
            elif y>=top+1:P.add((x,y));F.add((x,y))
    if not q('low'):P={(x,y) for x,y in P if y<=hb-2 or C-h<=x<C+h}
    for _ in(0,1):P|={(x,y) for x in range(4,44) for y in range(2,line) if (x,y) not in P and sum((x+i,y+j) in P for i,j in((1,0),(-1,0),(0,1),(0,-1)))>2}
    # locks standing off the crown: (offset, height, lean, width) and off the sides: (side, row below the crown, length)
    keep=set()
    for dx,nn,ln,wd in q('tuft',[]):
        prof={1:[wd],2:[wd+1,1],3:[wd+1,wd,1]}[nn]
        x=C+round(dx*h/8);ys_=[y for X,y in P if X==x]
        if not ys_:continue
        y0=min(ys_)
        for i,ww in enumerate(prof):
            for j in range(ww):
                k_=(x+(ln*(i+1))//2+j-(1 if ln<0 and i else 0),y0-1-i);P.add(k_);keep.add(k_)
    P|={(x,y) for x in range(4,44) for y in range(2,line) if (x,y) not in P and sum((x+i,y+j) in P for i,j in((1,0),(-1,0),(0,1),(0,-1)))>2 and (x,y+1) in P and (x,y-1) in P}
    for m,yy,nn in q('side',[]):
        y=line-2+yy;xs=[X for X,Y in P if Y==y]
        if not xs:continue
        x=min(xs) if m<0 else max(xs)
        nn=1
        for i in range(1,nn+1):P.add((x+m*i,y+1));P.add((x+m*i,y));keep.add((x+m*i,y+1));keep.add((x+m*i,y))
    # drop single stray pixels
    P={(x,y) for x,y in P if (x,y) in keep or sum((x+i,y+j) in P for i,j in((1,0),(-1,0),(0,1),(0,-1)))>1 or ((x,y-1) in P and C-h<=x<C+h)}
    # nothing floats and nothing shows through: keep one connected mass, fill every hole
    st=[(C,line-1)] if (C,line-1) in P else [max(P,key=lambda q_:-abs(q_[0]-C)-abs(q_[1]-line))];M=set(st)
    while st:
        x,y=st.pop()
        for i,j in((1,0),(-1,0),(0,1),(0,-1)):
            if (x+i,y+j) in P and (x+i,y+j) not in M:M.add((x+i,y+j));st.append((x+i,y+j))
    P=M;st=[(0,0)];O={(0,0)}
    while st:
        x,y=st.pop()
        for i,j in((1,0),(-1,0),(0,1),(0,-1)):
            k_=(x+i,y+j)
            if -1<=k_[0]<=W and -1<=k_[1]<=H and k_ not in P and k_ not in O:O.add(k_);st.append(k_)
    P|={(x,y) for x in range(W) for y in range(line) if (x,y) not in O}
    X0=min(x for x,_ in P);X1=max(x for x,_ in P);Y0=min(y for _,y in P);cx=(X0+X1)/2;cy=line-1;RX=(X1-X0)/2+.5;RY=cy-Y0+2
    for x,y in P:
        up=(x,y-1) not in P;sdv=(x-1,y) not in P or (x+1,y) not in P;dn=(x,y+1) not in P
        inface=C-h<x<C+h-1 and y>=line-1
        d,e=(x-cx)/RX,(y-cy)/RY;l=-d*.6-e*.9;cu=math.sin(x*1.05+sd)*math.sin(y*1.05+x*.35)
        t=4 if l>.7 else 3 if l>.15 else 2 if l>-.5 else 1
        if cu>.5:t=max(1,t-1)
        if cu<-.65 and l>-.25:t=min(4,t+1)
        if inface:t=1 if dn else min(t,2)
        elif up or sdv or dn:t=0
        s.p(x,y,r,t)
    ck=q('cow')
    if ck:
        x,m=ck;t=min(y for X,y in P if X==C+x);s.rows(C+x-(2 if m>0 else 3),t-2,'...0..\n..030.\n.03320\n.3322.' if m>0 else '..0...\n.030..\n03320.\n.3322.',{'0':(r,0),'3':(r,3),'2':(r,2)})
    return s
RND=[1,2]
B=[
 # boy 1
 dict(name='Mint and plum',hair='h_dark',skin='s_a',blobs=([(0,.8,8.4,4.2)],[(0,.8,8.4,4.2)],[(0,1,8.4,3.8)]),cow=[3,1],fringe=[4,3,2,1,1,2,2,1,0,1,1,2,3,4],
  mouth=('line','side','line'),brow=(None,'flat','flat'),cheek=('blush',None,None),top='mint',jacket=(None,'plum','plum'),collar=('cream',None,None),pants=('jean','navy','navy'),shoe=('red','red','cocoa'),bare=(3,0,0),tuft=([(-5,1,-1,2),(-1,1,-1,2)],[(-5,2,-1,2),(-1,1,-1,2)],[(-4,1,-1,2),(-1,2,-1,2),(5,1,1,2)]),side=[(-1,1,1),(1,3,1)]),
 # boy 2
 dict(name='Washed blue',hair='h_sand',skin='s_d',seed=2,blobs=([(0,.8,8.4,4)],[(0,.8,8.6,4.2)],[(0,.8,9,4.4)]),fringe=([3,2,1,2,1,0,2,1,0,1,2,1,2,3],[3,3,1,2,2,0,1,2,0,1,2,1,3,3],[2,2,1,1,0,1,0,1,0,1,1,0,2,2]),
  h=(7,7,6),w=(4,4,5),leg=(5,6,8),mouth=('open','line','smile'),eye='dot',sx=3,cheek='freck',nose=1,top=('blue','white','blue'),jacket=(None,None,None),collar=('red','red','white'),ctype=(None,None,'polo'),tied=('butter','blue',None),hem=(None,None,None),pants=('navy','navy','cocoa'),shoe=('red','red','red'),bare=(3,0,4),n=13,bump=1.6,tuft=([(-6,1,-1,2),(-3,2,-1,3),(1,1,-1,2),(4,2,-1,2)],[(-6,2,-1,2),(-2,2,-1,3),(2,1,-1,2),(5,2,1,2)],[(-5,1,-1,2),(-1,2,-1,2),(4,2,1,2)]),side=([(-1,2,1),(1,1,1)],[(-1,1,2),(1,2,1)],[(-1,2,1)])),
 # boy 3
 dict(name='Orange jumper',hair='h_chest',skin='s_d',seed=4,bump=1.5,n=9,blobs=([(0,.8,8.6,4.2)],[(0,.8,8.8,4.2)],[(0,1,8.4,3.8)]),fringe=[4,4,2,1,0,0,1,2,1,0,0,1,3,4],
  h=(8,8,7),leg=(4,5,7),mouth=('grin','grin','line'),cheek='freck',eye=('dot','dot','dot'),top=('cream','orange','cream'),jacket=(None,None,'orange'),collar=('teal','cream',None),tied=('orange',None,None),cuffc=(None,'cream',None),hem=(None,'cream',None),pants='navy',shoe=('red','red','cocoa'),bare=(3,0,0),tuft=([(-4,1,1,2),(-1,2,1,3),(3,2,1,2),(6,1,1,2)],[(-5,1,1,2),(-2,2,1,3),(2,3,1,3),(6,1,1,2)],[(-4,1,1,2),(0,2,1,3),(4,1,1,2)]),side=([(1,1,2),(-1,3,1),(1,4,1)],[(1,1,2),(-1,3,2),(1,4,1)],[(1,2,2),(-1,3,1)])),
 # boy 4
 dict(name='Teal pullover',hair='h_brown',skin='s_b',seed=1,n=9,bump=1.7,blobs=([(0,.8,8.4,4)],[(0,.8,8.6,4.2)],[(0,1,8.4,3.8)]),fringe=[4,3,1,2,1,0,1,2,0,1,2,1,3,4],
  h=(9,8,8),jaw=[1,2,4],w=(6,6,7),leg=(3,4,6),mouth=('small','small','smile'),sx=(4,4,3),eye='dot',top='teal',collar='cream',ctype='polo',pants=('cocoa','jean','jean'),shoe=('butter','cocoa','cocoa'),cuffc=('cream','cream',None),bare=(0,0,4),tuft=([(-4,1,-1,2),(0,2,-1,2),(4,1,1,2)],[(-5,1,-1,2),(-1,2,-1,3),(4,1,1,2)],[(-4,2,-1,2),(1,1,0,2),(5,1,1,2)]),side=([(-1,1,1),(1,2,1)],[(-1,1,1)],[(1,2,1)])),
 # boy 5
 dict(name='Butter yellow',hair='h_dark',skin='s_a',seed=3,bump=1.1,blobs=([(0,.8,8.6,4),(-7,3,2,2.6)],[(0,.8,8.6,4.2)],[(0,1,8.6,3.8)]),low=1,fringe=([3,3,3,2,2,1,1,2,1,0,0,1,2,3],[3,3,3,2,2,1,1,0,0,1,1,1,2,3],[3,2,2,1,0,0,1,1,1,2,2,1,2,3]),
  h=(8,7,7),w=(5,4,5),leg=(3,6,8),mouth='small',eye=('dot','dot','dot'),hide=([],[],[]),cheek=(None,None,None),puff=(1,0,0),top=('butter','butter','butter'),jacket=(None,None,None),collar=('butter','butter','white'),ctype=('roll','roll','polo'),pants=('jean','navy','cocoa'),shoe=('red','white','cocoa'),n=11,tuft=([(-3,1,-1,2),(1,2,1,2)],[(-4,2,-1,2),(0,1,1,2),(3,2,1,2)],[(-3,1,-1,2),(1,2,1,3)]),side=([(-1,4,1),(1,3,1)],[(1,3,1),(-1,2,1)],[(1,3,1)])),
 # boy 6
 dict(name='Orange and blue',hair='h_coil',skin='s_c',seed=5,n=15,bump=1,blobs=([(0,1.2,8,3.4)],[(0,1.2,8,3.8)],[(0,1.6,7.8,3)]),fringe=[3,2,1,1,0,1,1,0,1,1,0,1,2,3],ears=1,
  h=(8,7,7),mouth=('smile','side','smile'),brow=(None,'flat','flat'),eye='dot',cheek=None,nose=1,top=('orange','orange','blue'),jacket=(None,'blue',None),band=(None,None,'orange'),band2=1,collar=('blue',None,'orange'),pants=('blue','jean','jean'),shoe=('white','white','cocoa'),cuff=(1,1,0),bare=(3,0,4),tuft=([(-6,1,0,2),(-3,1,0,2),(0,2,0,2),(3,1,0,2),(5,1,0,2)],[(-5,1,0,2),(-2,2,0,2),(2,1,0,2),(5,1,0,2)],[(-5,1,0,2),(-2,1,0,2),(1,1,0,2),(4,1,0,2)]),side=([(-1,1,1),(1,2,1)],[(-1,1,1),(1,2,1)],[])),
 # boy 7
 dict(name='Mint and red',hair='h_brown',skin='s_d',seed=6,n=7,bump=1.1,blobs=([(-2,.6,8.2,3.8),(3,.2,6.6,3.8)],[(-2,.6,8.4,4),(3,0,6.8,4.2),(7,4,2.2,3)],[(-2,.4,8,4),(3,0,6.4,4)]),fringe=([4,4,3,2,2,1,0,0,1,1,2,2,3,4],[4,4,3,3,2,1,0,1,2,2,3,3,4,4],[3,3,2,1,1,0,0,1,1,2,2,2,3,3]),
  h=(7,6,6),hh=(9,9,9),jaw=[0,1,3],w=(4,4,5),leg=(5,7,9),tor=(7,9,10),mouth=('line','small','line'),eye=('wide','dot','dot'),sx=(2,2,2),cheek='blush',ears=(1,0,0),top=('mint','mint','red'),jacket=(None,None,'mint'),collar=('red','cream',None),hem=('cream',None,None),pants=('jean','jean','cocoa'),shoe='red',tuft=([(0,1,-1,2)],[(0,2,-1,2),(4,1,1,2)],[(-3,1,-1,2),(1,2,1,2)])),
 # boy 8
 dict(name='Rust, blue, plum',hair='h_cocoa',skin='s_b',seed=7,n=11,bump=1.1,blobs=([(0,1.2,8.2,3.8)],[(0,1.2,8.4,3.8)],[(0,1.4,8.2,3.4)]),fringe=[4,2,2,1,2,1,0,1,2,1,0,1,2,4],
  h=(8,8,7),jaw=[0,1],w=(5,6,6),mouth=('open','side','side'),brow='up',cheek=None,top=('rust','blue','rust'),jacket=(None,'rust',None),collar=('blue',None,'blue'),ctype=(None,None,'roll'),pants=('plum','plum','navy'),shoe=('cream','cocoa','cocoa'),bare=(0,0,0),tuft=([(-6,2,-1,2),(-3,1,0,2),(0,3,1,2),(4,2,1,2)],[(-6,2,-1,2),(-3,3,-1,2),(1,2,1,2),(5,3,1,2)],[(-5,1,-1,2),(-2,2,0,2),(2,1,1,2),(5,1,1,2)]),side=([(-1,2,2),(1,1,1)],[(-1,2,1),(1,1,2)],[(1,2,1)]),sx=(4,3,3)),
 # boy 9
 dict(name='Navy and white',hair='h_dark',skin='s_a',seed=8,n=15,bump=1.5,blobs=([(0,1.2,7.8,3.6),(-3,-.6,4.4,2.4)],[(0,1,8,3.8),(-3,-.8,4.4,2.6)],[(0,.4,8.2,4.4),(-3,-1.4,4.6,2.8)]),cow=[-3,-1],fringe=[3,2,1,0,1,1,0,0,1,0,0,1,2,3],ears=(2,1,1),
  h=(7,7,7),w=(5,5,6),leg=(3,5,7),mouth=('smile','open','line'),eye='dot',cheek=('blush','freck','freck'),top=('navy','navy','white'),band=('white','white',None),jacket=(None,None,'navy'),collar=('white','white',None),pants=('rust','rust','rust'),shoe=('white','white','cocoa'),bare=(0,0,0),cuff=(1,0,0),tuft=([(3,1,1,2)],[(2,1,1,2),(5,1,1,2)],[(1,1,1,2),(4,2,1,2)])),
]
