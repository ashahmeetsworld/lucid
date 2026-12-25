# Scape · boy looks r5 · nine different kids in the same drawing style. Front view at 10, 15 and 20.
import sys,math;sys.path[:0]=['/tmp/boy','/tmp/boy/r3']
from kit import *
import kit
from looks import cloud
import b3
kit.R.update({'coal':'15131f 221f31 332f49 4a4668 676390'.split(),'pine':'10201f 18302f 25474a 356365 508a86'.split(),'nut':'2a1512 45231b 683828 8c5136 b07048'.split(),
 'sand':'4a3220 6f4c2c 98703f bd9458 dcb97c'.split(),'white':'5c6076 a3a8b8 ccd0d8 eceef0 ffffff'.split(),'red':'4c141c 831f2a b8323a d8504c f08070'.split(),'navy':'161a30 222a4a 313c66 465589 6878ac'.split(),'ice':'2c4058 4c6c8c 74a0bc a4cadc d4ecf0'.split()})
def poly(P):
    pts=set()
    for y in range(-40,12):
        for x in range(-24,24):
            c=False;px,py=x+.5,y+.5;j=len(P)-1
            for i in range(len(P)):
                (a,b),(d,e)=P[i],P[j]
                if (b>py)!=(e>py) and px<(d-a)*(py-b)/(e-b)+a:c=not c
                j=i
            if c:pts.add((x,y))
    return pts
def cap(w,t,sides,fr,face,rnd=3):
    """w half width, t height above chin line, sides (left,right) how low it hangs, fr fringe digits: rows below hb-8"""
    pts=set();n=len(fr)
    for x in range(-w,w):
        u=(x+.5)/w;top=round(-t+(rnd+2)*(1-math.sqrt(max(0,1-u*u*.97))))
        if -face<=x<face:i=int((x+face)*n/(2*face));bot=-9+int(fr[i])
        else:bot=sides[0] if x<0 else sides[1]
        for y in range(top,bot+1):pts.add((x,y))
    return pts
def hair(s,g,pts,r,slant=0,gap=4,shine=True):
    hb=g['hb'];ys=[y for _,y in pts];xs=[x for x,_ in pts];y0,y1,x0,x1=min(ys),max(ys),min(xs),max(xs)
    for x,y in pts:
        e=any((x+i,y+j) not in pts for i,j in((1,0),(-1,0),(0,1),(0,-1)))
        u=(x-x0)/max(1,x1-x0);v=(y-y0)/max(1,y1-y0);l=1-u*.75-v*.8
        t=0 if e else 3 if l>.42 else 2 if l>-.02 else 1
        if not e and shine and l>.55 and (x+int(y*slant))%5<3 and .1<v<.45:t=4
        if not e and (x+int(y*slant))%gap==0 and v>.3:t=max(1,t-1)
        s.p(C+x,hb+y,r,t)
def tri(*P):return poly(P)
def arm(s,g,r,sd,pose,sk,cuff=None):
    """sk rows of bare skin above the hand"""
    hb,hip=g['hb'],g['hip'];h=g['bw']//2+1;e=C-h if sd<0 else C+h-1;lit=3 if sd<0 else 2
    def px(o,y,rr,t):s.p(e+sd*o,y,rr,t)
    n=hip-hb
    if pose=='behind':
        for y in range(hb+1,hip-1):px(0,y,r,0);px(1,y,r,0 if y in(hb+1,) else lit);px(2,y,r,0) if y>hb+1 else 0
        px(1,hip-1,r,0);return
    for y in range(hb+1,hip+1):
        o=0
        if pose=='wide':o=min(2,(y-hb)//3)
        if pose=='hips':o=[0,1,2,2,1,0,0][min(6,(y-hb-1)*6//max(1,n-2))]
        if pose=='hips' and y>hip-1:break
        rr='skin' if y>hip-sk and pose!='pockets' else r;t=lit+(rr=='skin')
        if cuff and y==hip-sk:rr=cuff
        px(o,y,rr,0);
        if y==hb+1:px(o+1,y,rr,0);continue
        px(o+1,y,rr,t);px(o+2,y,rr,0)
        if pose=='hips' and o==0:px(-1,y,'skin',3);px(-2,y,'skin',0)
        if pose=='pockets' and y==hip:px(1,y,r,1)
    if pose in('down','wide'):
        o=min(2,(hip-hb)//3) if pose=='wide' else 0
        px(o+1,hip,'skin',4 if sd<0 else 3);px(o+2,hip,'skin',0);px(o,hip,'skin',0);px(o+1,hip+1,'skin',0)
    if pose=='sleeves':px(1,hip+1,r,lit);px(0,hip+1,r,0);px(2,hip+1,r,0);px(1,hip+2,r,0)
    if pose=='fist':
        for o,y,t in((0,hip,0),(1,hip,4 if sd<0 else 3),(2,hip,3),(3,hip,0),(1,hip+1,0),(2,hip+1,0),(2,hip-1,0)):px(o,y,'skin',t)
    if pose=='folded':
        for y in(hip-2,hip-1,hip):px(1,y,r,1);
def body(s,g,o):
    hb,hip,h=g['hb'],g['hip'],g['bw']//2+1;r=o['top'];k=o.get('kind','tee')
    legs(s,g,'front',o['pants'],o['shoe'],bare=o.get('lb',0),tall=o.get('tall',0))
    if o.get('sock'):
        for y in range(g['shoe']-o['sock'],g['shoe']):
            for x in range(C-h,C+h):
                q=s.at(x,y)
                if q and q[0] in('skin',o['pants']):s.p(x,y,o.get('sk','cream'),q[1])
    hem=o.get('hem',0);fl=o.get('flare',0)
    s.shape({y:(C-h+(y==hb)-(fl if y>hip-1 else 0),C+h-1-(y==hb)+(fl if y>hip-1 else 0)) for y in range(hb,hip+hem+1)},r)
    P=o.get('pat')
    if P=='stripe':
        for y in range(hb+2,hip+hem,3):
            for x in range(C-h+1,C+h-1):s.p(x,y,o['c2'],s.at(x,y)[1])
    if P=='band':
        y=hb+g['tor']//2
        for yy in(y,y+1):
            for x in range(C-h+1,C+h-1):s.p(x,yy,o['c2'],s.at(x,yy)[1])
    if P=='ring':
        for x in range(C-h+1,C+h-1):s.p(x,hip+hem-1,o['c2'],2)
    for sd in(-1,1):arm(s,g,o.get('sl',r),sd,o['pose'],o.get('bare',0),o.get('cuff'))
    if k=='open': # open jacket over something
        for y in range(hb,hip+hem+1):
            for x in range(C-2,C+2):s.p(x,y,o['in'],0 if y==hip+hem and hem==0 else 3 if x<C else 2)
            s.p(C-3,y,r,0);s.p(C+2,y,r,0)
        if hem:
            for y in range(hip+1,hip+hem+1):
                for x in range(C-2,C+2):s.p(x,y,o['pants'],0 if x in(C-1,C) else 2)
    if P=='puff':
        for y in range(hb+3,hip+hem,3):
            for x in range(C-h+1,C+h-1):
                q=s.at(x,y)
                if q and q[0]==r:s.p(x,y,r,1)
            for sd in(-1,1):s.p(C+(h if sd>0 else -h-1),y,s.at(C+(h if sd>0 else -h-1),y)[0],1) if s.at(C+(h if sd>0 else -h-1),y) else 0
    if P=='lit': # a reflective band, for a city that runs on light
        y=hip-2
        for x in range(C-h-2,C+h+2):
            q=s.at(x,y)
            if q and q[0]==r and q[1]:s.p(x,y,o['c2'],4)
    if k=='wrap':
        for i in range(0,g['tor']-2):
            x=C+2-i*4//max(1,g['tor']-3);s.p(x,hb+i,r,0)
            if i<3:
                for xx in range(C-2+i,x):s.p(xx,hb+i,'skin',3)
                s.p(C-3+i,hb+i,r,0)
        for x in range(C-h,C+h):
            e=x in(C-h,C+h-1);s.p(x,hip-2,o['c2'],0 if e else 3 if x<C else 2);s.p(x,hip-1,o['c2'],0 if e else 1)
        s.p(C-3,hip,o['c2'],2);s.p(C-3,hip+1,o['c2'],0)
    if k=='coat':
        for y in range(hb+1,hip+hem):s.p(C,y,r,0)
        for y in range(hb+2,hip+hem-1,3):s.p(C-1,y,o['c2'],4)
        for x in range(C-h-fl,C+h+fl):
            if s.at(x,hip+hem) :pass
    c=o.get('collar')
    if c:
        if c[1]=='shirt':s.rows(C-3,hb,'0440440'.replace('0','.')+'\n.0..0.',{'4':(c[0],4),'0':(c[0],0)});s.p(C-1,hb+1,'skin',2)
        if c[1]=='shirt':
            for y in range(hb+3,hip,2):s.p(C-1,y,r,1)
        if c[1]=='pop':
            for sd in(-1,1):
                for i,j,t in((3,-1,0),(3,0,3),(2,0,0),(4,-2,0),(4,-1,4),(4,0,3),(5,-2,0),(5,-1,2),(5,0,0),(4,1,0),(3,1,0)):s.p(C+(i if sd>0 else -i-1),hb+j,c[0],t)
        if c[1]=='high':
            for y in(hb-1,hb,hb+1):
                for x in range(C-5,C+5):s.p(x,y,c[0],0 if x in(C-5,C+4) or y==hb+1 else 3 if x<C+1 else 2)
def face(s,g,o):
    hb=g['hb'];f=o['f'];m=f[0]
    for x in range(C-4,C+4):
        for y in(hb-3,hb-2):s.p(x,y,'skin',4 if x<C+3 else 3)
    MO=dict(flat='...00...',tiny='...0....',serious='..0000..')
    D=lambda L:[s.p(C+x,hb+y,'skin',0) for x,y in L]
    if m in('flat',):D([(-1,-2),(0,-2)])
    if m=='tiny':D([(-1,-2)])
    if m=='line':D([(-2,-2),(-1,-2),(0,-2),(1,-2)])
    if m=='smirk':D([(-1,-2),(0,-2),(1,-2),(2,-3)])
    if m=='soft':D([(-2,-3),(-1,-2),(0,-2),(1,-3)])
    if m=='pout':D([(-2,-1),(-1,-2),(0,-2),(1,-1)])
    if m=='wob':D([(-2,-2),(-1,-3),(0,-2),(1,-3)])
    if m=='grin':s.rows(C-3,hb-3,'0wwww0\n.0000.',{'0':('skin',0),'w':('white',4)})
    if m=='gap':s.rows(C-3,hb-3,'0wwmw0\n.0000.',{'0':('skin',0),'w':('white',4),'m':('brick',1)})
    if m=='lop':s.rows(C-2,hb-3,'..0w0\n0000.',{'0':('skin',0),'w':('white',4)})
    ey=f[1]
    for x in(C-3,C+2):
        for y in(hb-5,hb-4):s.p(x,y,'skin',4)
        if ey=='o':s.p(x,hb-5,'ink',0);s.p(x,hb-4,'ink',0)
        if ey=='half':s.p(x,hb-4,'ink',0);s.p(x,hb-5,'skin',0);s.p(x-1 if x<C else x+1,hb-5,'skin',0)
        if ey=='calm':s.p(x,hb-4,'ink',0);s.p(x-1 if x<C else x+1,hb-4,'ink',0)
        if ey=='wide':
            for i in(0,1):
                for j in(-6,-5,-4):s.p(x+(-i if x<C else i),hb+j,'white',4)
            s.p(x,hb-5,'ink',0);s.p(x,hb-4,'ink',0)
        if ey=='side':s.p(x,hb-5,'skin',4);s.p(x+1,hb-5,'ink',0);s.p(x+1,hb-4,'ink',0)
    b=f[2] if len(f)>2 else None;br=o['h'][0]
    if b=='low':
        for x in(-4,-3):s.p(C+x,hb-7+(x==-3),br,0)
        for x in(3,2):s.p(C+x,hb-7+(x==2),br,0)
    if b=='up':
        for x in(-4,-3):s.p(C+x,hb-7,br,0)
        s.p(C+2,hb-8,br,0);s.p(C+3,hb-8,br,0)
    if b=='worry':s.p(C-3,hb-7,br,0);s.p(C-4,hb-6,br,0);s.p(C+2,hb-7,br,0);s.p(C+3,hb-6,br,0)
    if b=='flat':
        for x in(-4,-3,2,3):s.p(C+x,hb-7,br,0)
    for e in o.get('ex',()):
        if e=='plaster':
            for x,t in((-1,3),(0,4),(1,2)):s.p(C+x,hb-4,'cream',t)
        if e=='cheek':
            s.p(C-5,hb-3,'skin',2);s.p(C+4,hb-3,'skin',2)
        if e=='bruise':s.p(C+4,hb-3,'plum',4);s.p(C+3,hb-3,'plum',4)
        if e=='wrap':
            w=g['bw']//2+1
            for sd in(-1,1):
                for y in range(g['hip']-3,g['hip']):s.p(C+(w if sd>0 else -w-1),y,'white',3 if y%2 else 2)
        if e=='knee':s.p(C+2,g['shoe']-1,'cream',4);s.p(C+3,g['shoe']-1,'cream',3)
def draw(a,o):
    s=S();g=geo(a);hr=o['h'][0]
    for B in o.get('hbk',()):hair(s,g,B,hr,shine=False);[s.g.__setitem__(k,(hr,min(v[1],2))) for k,v in list(s.g.items())]
    T=S();body(T,g,o);s.g.update(T.g);
    T=S();head(T,g,'front',face='soft',ears=o.get('ears',0));s.g.update(T.g);face(s,g,o)
    for y in range(g['hb']-10,g['hb']-7):
        for x in range(C-g['hw']//2+1,C+g['hw']//2-1):s.p(x,y,'skin',2)
    if o['h'][1]=='curl':
        k={q:c for q,c in s.g.items() if q[1]<g['hb'] and c[0] in('skin','ink','white','brick','cream')}
        for L in o['h'][2]:cloud(s,C-.5+L[0],g['hb']+L[1],L[2],L[3],hr,L[4],n=L[5],bump=L[6])
        q=o['h'][3];top=g['hb']-6
        for(x,y),c in k.items():
            w=q[0] if y<g['hb']-3 else q[1]
            if C-w<=x<C+w and y>=top:s.p(x,y,*c)
        for y in range(top,g['hb']-1):
            w=q[0] if y<g['hb']-3 else q[1]
            for x in(C-w-1,C+w):
                c=s.at(x,y)
                if c and c[0]==hr:s.p(x,y,hr,0)
    else:hair(s,g,o['h'][1],hr,*(o['h'][2:] or ()))
    if o.get('brow2'):face(s,g,o)
    if o.get('scarfhigh'):pass
    return s
F10,F15=6,5
U=lambda *a:set().union(*a)
def bolt(a,w,t,L):  # hair blown back to his left, in long flat spikes
    b=cap(w,t,(-7,-6),'2100012110' if a==10 else '210001210',w-2)
    return U(b,tri((-w+2,-t+1),(L-3,-t-4),(L+1,-t-2),(w-1,-t+5)),tri((0,-t+2),(L+2,-t+1),(w,-t+7)),tri((2,-t+4),(L,-t+6),(w,-4)))
def spik(w,t,n,up,sd=0):
    b=cap(w,t,(-6,-6),'312021302',w-2)
    for i in range(n):
        x=-w+1+i*(2*w-2)/(n-1);b|=tri((x-3,-t+3),(x*1.45+sd,-t-up+abs(i-(n-1)/2)*1.6),(x+3,-t+3))
    return U(b,tri((-w+2,-12),(-w-4,-9),(-w+1,-7)),tri((w-2,-13),(w+4,-9),(w-1,-7)))
def quiff(w,t,hh,ln):
    return U(cap(w,t,(-6,-6),'100000001',w-2),poly([(-w+1,-t+3),(-w-1,-t-hh+3),(-w+3,-t-hh),(2,-t-hh+1),(ln,-t-hh+4),(ln+1,-t-1),(w-2,-t+4)]),tri((-w,-t+4),(-w-3,-t-hh+6),(-w+4,-t)))
def tuft(w,t,fr,face,sides,*T):
    b=cap(w,t,sides,fr,face,4)
    for x,dx,n in T:
        y=min(q[1] for q in b if q[0]==x);b|=poly([(x-3.4,y+4),(x+dx-.8,y-n*.6),(x+dx+1,y-n*.6),(x+3.4,y+4)])
    return b
def bolt(a,w,t,L):
    b=cap(w,t,(-7,-6),'2100012110' if a==10 else '210001210',w-2,4)
    return U(b,poly([(-w+3,-t+3),(1,-t-3),(L-1,-t-3),(L-4,-t+1),(L+1,-t+2),(L-4,-t+5),(L-1,-t+7),(w-1,-t+9)]))
def spik(w,t,L):
    b=cap(w,t,(-6,-6),'21301203',w-2,4)
    for x0,x1,y1 in L:b|=poly([(x0-4.4,-t+6),(x1-.8,y1+1),(x1+.8,y1+1),(x0+4,-t+6)])
    return b
IN='in'
K=[
 dict(n='1',t='Never stops moving',s="Runs first, thinks later. His hair can't keep up.",th='red',
  a10=dict(h=('cocoa',bolt(10,9,15,14),1.2,4),top='white',c2='red',pat='ring',sl='red',pants='red',shoe='teal',lb=1,bare=4,pose='wide',f=('gap','o'),ex=('cheek',)),
  a15=dict(h=('cocoa',bolt(15,8,15,15),1.2,4),top='red',kind='coat',pat='lit',c2='white',pants='navy',shoe='white',lb=2,pose='wide',collar=('red','high'),f=('smirk','side')),
  a20=dict(h=('cocoa',bolt(20,8,15,12),1.2,4),top='white',kind='open',**{IN:'red'},hem=1,flare=2,pants='navy',shoe='boot',tall=2,pose='wide',f=('lop','o'))),
 dict(n='2',t='Says nothing, sees everything',s='Dead quiet. Funnier than anyone notices.',th='ice',
  a10=dict(h=('coal',cap(10,17,(-3,-3),'333333333333',7,5),0,4),top='ice',pat='stripe',c2='white',hem=2,pants='navy',shoe='coal',pose='sleeves',f=('flat','o')),
  a15=dict(h=('coal',cap(9,17,(-1,-4),'5554333333',6,5),0,4),top='ice',kind='coat',pat='lit',c2='white',hem=3,flare=1,pants='coal',shoe='white',pose='pockets',collar=('coal','high'),f=('flat','o')),
  a20=dict(h=('coal',cap(8,16,(-3,-3),'2210013555',6,5),0,4),top='lil',kind='open',**{IN:'ice'},hem=4,pants='coal',shoe='coal',pose='behind',f=('smirk','o'))),
 dict(n='3',t='Ten going on forty',s='Buttoned up and very serious. Slowly comes undone.',th='white',
  a10=dict(h=('nut',tuft(8,14,'000111222333',7,(-7,-6),(-3,-1,2)),.6,4),top='white',collar=('white','shirt'),pants='navy',shoe='boot',lb=2,sock=1,sk='white',pose='behind',f=('line','o','flat')),
  a15=dict(h=('nut',tuft(7,14,'0011122233',6,(-6,-5),(-3,-1,3)),.6,4),top='coal',sl='white',kind='open',**{IN:'white'},pants='coal',shoe='coal',pose='hips',f=('line','o','low')),
  a20=dict(h=('nut',tuft(8,15,'0011123234',6,(-6,-4),(-1,1,4)),.6,4),top='white',hem=2,collar=('white','shirt'),pants='sand',shoe='boot',tall=1,bare=5,cuff='white',pose='pockets',f=('lop','o'))),
 dict(n='4',t='It was definitely him',s='Cheeky. Already has his excuse ready.',th='gold',
  a10=dict(h=('coal',U(tuft(9,15,'100112210111',7,(-5,-5),(2,5,5)),poly([(6,-14),(13,-12),(8,-8)])),0,4),top='gold',pat='band',c2='coal',pants='coal',shoe='red',lb=1,bare=4,pose='hips',f=('gap','o','up'),ex=('plaster',)),
  a15=dict(h=('coal',U(tuft(8,15,'1001122112',6,(-5,-5),(2,6,5)),poly([(5,-14),(12,-12),(7,-8)])),0,4),top='plum',kind='open',**{IN:'gold'},pants='coal',shoe='white',pose='pockets',f=('lop','side','up')),
  a20=dict(h=('coal',U(tuft(8,15,'1001122112',6,(-6,-6),(1,4,4)),poly([(5,-14),(11,-13),(7,-8)])),0,4),top='coal',kind='open',**{IN:'gold'},hem=4,flare=1,pants='plum',shoe='boot',tall=1,pose='hips',f=('lop','o','up'))),
 dict(n='5',t='Older than he looks',s='Calm and a bit strange. Animals come to him.',th='teal',
  a10=dict(h=('pine',cap(9,14,(-6,1),'100111222234',7,5),0,3),top='white',pat='ring',c2='teal',hem=2,collar=('teal','shirt'),pants='teal',shoe='sand',pose='behind',f=('soft','o')),
  a15=dict(h=('pine',cap(8,15,(-6,3),'1001122234',6,5),0,3),top='teal',kind='coat',pat='lit',c2='white',hem=2,pants='coal',shoe='white',pose='down',collar=('teal','high'),f=('flat','o')),
  a20=dict(h=('pine',cap(8,14,(-6,3),'0001112223',6,5),0,3),top='white',kind='wrap',c2='teal',hem=4,flare=1,pants='pine',shoe='boot',pose='behind',f=('soft','o'))),
 dict(n='6',t='All elbows',s="Picks fights he can't win, always for someone else.",th='bandage',
  a10=dict(h=('nut',tuft(8,13,'010000100010',7,(-7,-7),(2,1,3)),0,9),ears=1,top='teal',sl='skin',pants='red',shoe='coal',lb=1,bare=9,pose='wide',f=('line','o','low'),ex=('bruise',)),
  a15=dict(h=('nut',tuft(7,14,'0110010010',6,(-7,-7),(-1,2,4)),0,9),ears=1,top='ice',pat='puff',kind='open',**{IN:'coal'},sl='skin',pants='coal',shoe='red',bare=9,pose='hips',f=('line','o','low'),ex=('wrap','bruise')),
  a20=dict(h=('nut',tuft(8,15,'1021012010',6,(-6,-6),(-2,-1,2),(1,4,4)),0,5),ears=1,top='teal',sl='skin',pants='sand',shoe='boot',tall=2,bare=9,pose='hips',f=('smirk','o','flat'))),
 dict(n='7',t='What if it rains?',s='Worries about everything. Comes anyway.',th='coat',
  a10=dict(h=('sand',tuft(9,15,'111211121112',7,(-5,-5),(-1,1,5)),0,3),top='red',kind='coat',c2='gold',hem=2,flare=1,pants='navy',shoe='gold',tall=1,pose='sleeves',collar=('red','high'),f=('flat','o','worry')),
  a15=dict(h=('sand',tuft(8,15,'1112111211',6,(-5,-5),(-1,2,5)),0,3),top='gold',kind='coat',pat='puff',c2='red',hem=1,flare=1,pants='navy',shoe='red',tall=1,pose='pockets',collar=('gold','high'),f=('flat','side','worry')),
  a20=dict(h=('sand',tuft(8,15,'1101211011',6,(-6,-6),(-1,1,5)),0,3),top='red',kind='open',**{IN:'white'},hem=4,flare=1,pants='navy',shoe='gold',tall=1,pose='down',f=('flat','o','worry'))),
 dict(n='8',t='Goes and has a look',s="Cocoa's hair, cleaned up. No farm in his clothes.",th='navy',
  a10=dict(h=('cocoa','curl',[(0,-9.5,11.4,8,1,9,1.3)],(6,5)),top='navy',pat='band',c2='white',pants='red',shoe='white',lb=1,sock=1,sk='white',bare=4,pose='down',f=('gap','o')),
  a15=dict(h=('cocoa','curl',[(0,-11,9.6,7,3,9,1.6)],(6,5)),top='navy',kind='open',**{IN:'white'},pat='lit',c2='ice',pants='red',shoe='white',lb=1,pose='pockets',f=('flat','side')),
  a20=dict(h=('cocoa','curl',[(0,-10.5,10.8,7,1,10,1.3)],(6,5)),top='gold',kind='open',**{IN:'navy'},pants='navy',shoe='red',tall=1,pose='pockets',f=('grin','o')))]
for o in K:o['fn']=(lambda q:lambda a,v='front':draw(a,q['a%d'%a]))(o)
if __name__=='__main__':
    k=7;o=Image.new('RGBA',(6*46*k,4*46*k),(233,225,205,255))
    for i,q in enumerate(K):
        for j,a in enumerate((10,15,20)):
            im=q['fn'](a).img().crop((1,4,47,50)).resize((46*k,46*k),0);o.alpha_composite(im,((i%2*3+j)*46*k,i//2*46*k))
    o.convert('RGB').resize((o.width*2//3,o.height*2//3)).save('prev.png')
