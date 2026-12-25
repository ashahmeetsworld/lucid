# Scape · boy looks r4 · Cocoa is the default. Six ways he grows up: hair and clothes change shape, the mint stripe stays with him.
import sys;sys.path[:0]=['/tmp/boy','/tmp/boy/r3']
from kit import *
import kit
from looks import cloud,daisy,freck,bib
import b3
H='cocoa'
kit.AG[20]=dict(hw=14,leg=7,tor=10,bw=10,arm=2)
def tee(s,y0,y1,a,b):
    for(x,y),(r,t) in list(s.g.items()):
        if r==a and y0<=y<=y1 and (y-y0)%3==2:s.p(x,y,b,max(t,1) if t else 0)
def body(s,g,v,o):
    a,hb,hip,ys=g['a'],g['hb'],g['hip'],g['shoe'];h=g['bw']//2;P=o['pants'];top=o.get('top','mint');ov=o.get('over');K=o.get('oc')
    legs(s,g,v,P,o['shoe'],bare=o.get('lb',0),tall=o.get('tall',0))
    if ov in('coat','jacket'):torso(s,g,v,K,bare=o.get('bare',0))
    elif ov=='vest':torso(s,g,v,K,arm=top,bare=o.get('bare',0));
    else:torso(s,g,v,top,bare=o.get('bare',1))
    if o.get('st',1):tee(s,hb,hip,top,'cream')
    hem=o.get('hem',0)
    if ov in('coat','vest','jacket'):
        if hem: # skirts of the coat, over the trousers
            for y in range(hip,hip+hem+1):
                sp=range(C-h-1,C+h+1) if v!='side' else range(C-4,C+5)
                for x in sp:
                    if v=='front' and C-2<=x<C+2:continue
                    e=x in(sp[0],sp[-1]) or y==hip+hem;s.p(x,y,K,0 if e else 3 if x<C-1 else 2 if x<C+3 else 1)
                    if v=='back' and x in(C-1,) and y>hip+1:s.p(x,y,K,0)
            for sd in(-1,1): # hands stay on top
                if v!='side':
                    q=C-h-2 if sd<0 else C+h+1
                    s.p(q,hip,'skin',3);s.p(q,hip+1,'skin',0)
            if v=='side':s.p(C,hip,'skin',4);s.p(C+1,hip,'skin',3);s.p(C,hip+1,'skin',0);s.p(C+1,hip+1,'skin',0)
        if v=='front':
            for y in range(hb,hip+1):
                w=2
                for x in range(C-w,C+w):s.p(x,y,'cream' if o.get('st',1) and (y-hb)%3==2 else top,3 if x<C else 2)
                for x in(C-w-1,C+w):s.p(x,y,K,0)
                if y<hb+4:s.p(C-w-2,y,K,4);s.p(C+w+1,y,K,3)
    if ov=='bib':
        bib(s,g,v,K)
        if v=='back':
            for y in range(hb+1,hip+1):
                k=(y-hb-1)//2
                for x in(C-4+min(k,2),C+3-min(k,2)):s.p(x,y,K,3)
            for x in range(C-h,C+h):s.p(x,hip,K,3 if x<C else 2);s.p(x,hip-1,K,0)
    if o.get('long'):  # a tee two sizes too big
        for y in range(hip,hip+o['long']+1):
            r=range(C-h-1,C+h+1) if v!='side' else range(C-4,C+5);bt=y==hip+o['long']
            for x in r:
                e=x in(r[0],r[-1]) or bt
                s.p(x,y,top if e or (y-hb)%3!=2 else 'cream',0 if e else 3 if x<C-1 else 2)
    if o.get('waist'):
        K=o['waist']
        if v!='side':
            for x in range(C-h-1,C+h+1):s.p(x,hip,K,0 if x in(C-h-1,C+h) else 3 if x<C else 2);s.p(x,hip-1,K,0 if x in(C-h-1,C+h) else 4 if x<C-1 else 3)
            if v=='front':s.rows(C+1,hip-1,'0340\n0330\n0320\n.030\n..0.',{'0':(K,0),'3':(K,3),'2':(K,2),'4':(K,4)})
            else:s.shape({hip+i:(C-h-1,C+h) for i in range(-1,5)},K)
        else:s.shape({hip+i:(C-1+(i>0),C+5) for i in range(-1,4)},K)
    if o.get('roll'):  # rolled cuffs
        for x in range(C-h-2,C+h+2):
            q=s.at(x,ys-1-o.get('lb',0)-1)
            if q and q[0]==P and q[1]:s.p(x,ys-2-o.get('lb',0),'cream',2)
def hair(s,g,v,o):
    hb=g['hb'];h=g['hw']//2;fq=o.get('q',(6,5,4));keep={k:c for k,c in s.g.items() if hb-7<=k[1]<hb and c[0] in('skin','ink','cream','brick')}
    m=-1 if v=='back' else 1;sh=2 if v=='side' else 0
    for L in o['hair']:
        dx,cy,rx,ry,sd,n,bp=L[:7];under=len(L)>7
        if v=='side':dx=dx*.4;rx=rx*.92
        if v=='back' and under:under=False
        cloud(s,C-.5+dx*m+sh,hb+cy,rx,ry,H,sd,n=n,bump=bp,under=under)
    if v=='front':
        top=o.get('ft',hb-6-hb)
        for(x,y),c in keep.items():
            q=fq[0] if y<hb-3 else fq[1] if y<hb-1 else fq[2]
            if C-q<=x<C+q and y>=hb+top:s.p(x,y,*c)
        fr=o.get('fringe',(1,3,6))
        for i,x in enumerate(range(C-fq[0]+1,C+fq[0]-1)):
            if i not in fr:s.p(x,hb+top-1,'skin',3)
        for y in range(hb-6,hb-1):
            q=fq[0] if y<hb-3 else fq[1]
            for x in(C-q-1,C+q):
                c=s.at(x,y)
                if c and c[0]==H:s.p(x,y,H,0)
    elif v=='side':
        for(x,y),c in keep.items():
            if x<C-1+o.get('ear',0) and y>=hb-6:s.p(x,y,*c)
        for y in range(hb-6,hb-1):
            c=s.at(C-1+o.get('ear',0),y)
            if c and c[0]==H:s.p(C-1+o.get('ear',0),y,H,0)
def band(s,g,v,y,r,w=7,tails=1):
    hb=g['hb'];off=1 if v=='side' else 0
    for x in range(C-w+off,C+w+off):
        s.p(x,hb+y-1,r,0 if x in(C-w+off,C+w-1+off) else 4 if x<C-1 else 3);s.p(x,hb+y,r,0 if x in(C-w+off,C+w-1+off) else 2 if x<C+3 else 1)
    if tails:
        x=(C+w) if v!='back' else C-w-1;m=1 if v!='back' else -1
        for i,j,t in((0,0,3),(1,1,3),(2,1,0),(1,2,2),(2,3,2),(3,3,0),(0,1,0),(0,2,0),(1,3,0),(2,4,0),(1,0,0)):s.p(x+i*m,hb+y+j,r,t)
def scarf(s,g,v,r):
    hb=g['hb']+(1 if g['hw']>14 or g['tor']<9 else 0);w=5 if v!='side' else 4
    s.shape({hb-1:(C-w+1,C+w-2),hb:(C-w-1,C+w),hb+1:(C-w-1,C+w),hb+2:(C-w+1,C+w-2)},r)
    if v=='front':s.rows(C+1,hb+2,'0340\n0320\n.030\n..0.',{'0':(r,0),'3':(r,3),'2':(r,2),'4':(r,4)})
BIG=[(0,-9,12.2,8.6,1,9,1.3)]
CAP=[(0,-9.5,8.2,4.6,3,11,1)]
D10=dict(pants='blue',shoe='brick',lb=1,bare=1,face='grin',hair=BIG,x='daisy')
# mouths: dx,dy from centre, y counted up from the chin
M=dict(tiny=[(-1,-2),(0,-2)],flat=[(-1,-2),(0,-2),(1,-2)],sulk=[(-2,-1),(-1,-2),(0,-2),(1,-2)],side=[(-2,-2),(-1,-2),(0,-2),(1,-3)],soft=[(-2,-3),(-1,-2),(0,-2),(1,-3)],oh=[(-1,-2),(0,-2),(-1,-1),(0,-1)])
def express(s,g,ex):
    hb=g['hb'];m,ey,br=ex
    if m!='grin':
        for x in range(C-4,C+4):
            for y in(hb-3,hb-2):s.p(x,y,'skin',4 if x<C+3 else 3)
        if m=='open':s.rows(C-3,hb-3,'0wwww0\n.0000.',{'0':('skin',0),'w':('cream',4)})
        else:
            for x,y in M[m]:s.p(C+x,hb+y,'skin',0)
    if ey: # eyes slide: he is looking at something over there
        for x in(C-3,C+2):
            for y in(hb-5,hb-4):s.p(x,y,'skin',4);s.p(x+ey,y,'ink',0)
    if br=='low':s.p(C-2,hb-6,'skin',1);s.p(C-3,hb-6,'skin',1);s.p(C+1,hb-6,'skin',1);s.p(C+2,hb-6,'skin',1)
W=[
 dict(n='1',t='He starts hiding behind it',s="Open at 10, hiding at 15. At 20 you see his face again.",
  a10=dict(D10,long=2,bare=0,x='freck',hair=[(-7,-2,4.2,5.4,2,7,1),(7,-2,4.2,5.4,4,7,1),(0,-8.6,11,8.4,1,9,1.3)],q=(5,5,4)),
  a15=dict(pants='moss',shoe='brick',lb=2,bare=0,face='soft',ex=('flat',0,0),hair=[(-6.5,-2,3.4,4.6,1,7,1),(6.5,-2,3.4,4.6,4,7,1),(0,-8.6,9.6,7.4,2,10,1.6)],q=(5,5,4),veil=[(0,-6,-6,3),(1,-6,-5,3),(2,-6,-3,2),(3,-6,-4,3),(4,-6,-2,1)]),
  a20=dict(pants='denim',shoe='boot',tall=2,over='jacket',oc='cream',bare=3,face='soft',ex=('open',0,0),hair=[(7.5,0,3.4,4.6,2,8,1,'u'),(0,-9.4,9.4,6.2,3,11,1.4)],q=(6,6,5),tie=1)),
 dict(n='2',t='He cuts it all off',s="Stubborn. Did it himself, badly. It grows back.",
  a10=dict(D10,over='bib',oc='blue',pants='blue',lb=0,bare=1,x='freck',ex=('side',0,0)),
  a15=dict(pants='blue',shoe='brick',lb=1,over='bib',oc='blue',bare=3,face='soft',ex=('sulk',0,'low'),hair=[(0,-9.4,7.8,3.8,5,11,1.7),(-5.8,-6,2.4,2.8,1,5,.8),(3,-12.5,3.4,2.4,1,5,1)],q=(6,6,5),fringe=(0,1,2,6,9),x='freck'),
  a20=dict(pants='denim',shoe='boot',tall=2,over='jacket',oc='gold',bare=0,face='soft',ex=('side',0,0),hair=[(0,-10.5,9.2,6.2,1,10,1.3)],q=(6,6,5))),
 dict(n='3',t='Nana used to tie it',s="Looks after people. Later he ties it himself.",
  a10=dict(D10,long=2,lb=1,x='top',hair=[(0,-9,10.4,6.4,1,10,1.1),(0,-17.5,5,3.6,2,7,1.4)]),
  a15=dict(pants='moss',shoe='brick',lb=2,bare=5,face='soft',ex=('flat',0,0),hair=[(0,-10,11,8,3,9,2.2)],q=(6,5,4)),
  a20=dict(pants='blue',shoe='boot',lb=2,roll=1,over='vest',oc='brick',bare=1,face='soft',ex=('soft',0,0),hair=[(0,-9.6,8.6,4.8,3,13,1),(1,-15.4,5.8,3.8,2,8,1.2)],q=(6,6,5),x='bun')),
 dict(n='4',t='He acts braver than he is',s="Shows the cloth off, hides it, then just wears it.",
  a10=dict(D10,bare=0,x='scarf'),
  a15=dict(pants='denim',shoe='brick',lb=2,bare=3,face='soft',ex=('side',0,0),hair=[(0,-11,9,7,3,9,2.4),(-6.5,-6,1.8,2.6,1,5,.6)],q=(6,6,5),x='wrist'),
  a20=dict(pants='moss',shoe='boot',tall=2,over='coat',oc='stone',hem=3,bare=0,face='soft',ex=('soft',0,0),hair=[(0,-9.5,9.8,7.4,4,11,1.5)],q=(6,5,4),x='scarf')),
 dict(n='5',t='He is somewhere else',s="A daydreamer. Slept on that side once, and it stayed.",
  a10=dict(D10,x=None,ex=('tiny',-1,0),over='jacket',oc='plum',bare=0,hair=[(-3,-9.6,10.4,8.4,2,9,1.4)],q=(6,5,4),fringe=(0,1,2,4)),
  a15=dict(pants='blue',shoe='brick',lb=2,bare=2,over='jacket',oc='plum',face='soft',ex=('flat',-1,0),hair=[(0,-9.4,8.2,4,5,9,1.5),(-4.5,-10.5,7.4,6.4,2,9,1.5)],q=(6,6,5),fringe=(0,1,2,4)),
  a20=dict(pants='denim',shoe='boot',tall=2,over='coat',oc='plum',hem=3,bare=0,face='soft',ex=('side',-1,0),hair=[(0,-9.6,8.6,4.6,5,9,1.4),(-4.5,-8.5,6.8,8,2,10,1.4)],q=(5,5,4),fringe=(0,1,3))),
 dict(n='6',t='He stays himself',s="Gentle, and not embarrassed. The daisy comes back.",
  a10=D10,
  a15=dict(pants='blue',shoe='brick',lb=3,bare=4,face='soft',ex=('soft',0,0),hair=[(0,-6.5,12.6,5.6,3,8,1.3),(0,-11,9.4,7.6,1,9,1.4)],q=(6,5,4)),
  a20=dict(pants='moss',shoe='boot',tall=2,over='coat',oc='brick',hem=3,bare=0,face='soft',ex=('open',0,0),hair=[(0,-9.5,11.8,9,1,10,1.5)],q=(6,5,4),x='daisy')),
]
def mk(o):
    def f(a,v):
        q=o['a%d'%a];s=S();g=geo(a);hb=g['hb'];h=g['hw']//2;body(s,g,v,q);head(s,g,v,face=q['face'])
        if v=='front' and q.get('ex'):express(s,g,q['ex'])
        if v=='back' and a>10:   # nape
            for y in range(hb-7,hb-1):
                for x in range(C-h+1,C+h-1):s.p(x,y,H,2 if y<hb-4 else 1)
        if v=='side' and a>10:
            for y in range(hb-7,hb-2):
                for x in range(C+1,C+h-1):s.p(x,y,H,2 if y<hb-4 else 1)
        hair(s,g,v,q);x=q.get('x')
        if v=='front' and a==10:
            for y in range(hb-7,hb-2):
                for X in(C-h,C-h+1,C+h-2,C+h-1):
                    c=s.at(X,y);n=[s.at(X-1,y),s.at(X+1,y)]
                    if c and c==(H,0) and y>=hb-5 and not(s.at(X,y-1) and s.at(X,y-1)[0]==H and s.at(X,y+1) and s.at(X,y+1)[0]==H) and any(k and k[0]=='skin' for k in n) and q.get('x')=='top':s.p(X,y,'skin',2)
        if x=='daisy':daisy(s,*((C+7,hb-13) if v=='front' else (C-8,hb-12) if v=='back' else (C+4,hb-13)))
        if v=='front' and a<20:freck(s,g,v,'skin')
        if x=='tie':band(s,g,v,-10,'mint',4,0)
        if x=='bun':
            w=2;cx=C+(1 if v!='back' else -2)
            for i in range(cx-w,cx+w+1):s.p(i,hb-12,'mint',3 if i<cx+1 else 2)
        for dx,y0,y1,t in(q.get('veil',()) if v=='front' else ()):
            for y in range(y0,y1+1):s.p(C+dx,hb+y,H,t if y<y1 or y1<-4 else 0)
        if x=='top':
            for i in range(C-3,C+3):s.p(i+(1 if v=='side' else 0),hb-15,'mint',3 if i<C else 2);
        if x=='wrist':
            y=g['hip']-1;w=g['bw']//2;X=C+w if v=='front' else C-w-2 if v=='back' else C
            for i in(0,1):s.p(X+i,y-1,'gold',3);s.p(X+i,y,'gold',1)
        if x=='sash':
            y=g['hip']-1;w=g['bw']//2
            if v=='front':
                for i in range(C-w-1,C+w+1):s.p(i,y,'gold',4 if i<C-1 else 3 if i<C+3 else 2);s.p(i,y+1,'gold',2 if i<C+3 else 1)
                s.rows(C+3,y+2,'030\n020\n.0.',{'0':('gold',0),'3':('gold',3),'2':('gold',2)})
            else:
                r=range(C-4,C+5) if v=='side' else range(C-w-1,C+w+1)
                for i in r:s.p(i,y,'gold',3 if i<C+2 else 2);s.p(i,y+1,'gold',2 if i<C+2 else 1)
        if x=='band':band(s,g,v,-9,'mint',9 if v!='side' else 8,0)
        if x=='cloth':band(s,g,v,-7,'gold',7,1);[s.p(i+(1 if v=='side' else 0),hb-9,'gold',3 if i<C else 2) for i in range(C-6,C+6)]
        if x=='scarf':scarf(s,g,v,'gold')
        if q.get('tie'):
            X=C+6 if v=='front' else C-8 if v=='back' else C+5
            for y in(hb-4,hb-3):s.p(X,y,'mint',3);s.p(X+1,y,'mint',2)
        if v=='back' and q.get('tie'):pass
        return s
    return f
for o in W:o['fn']=mk(o)
if __name__=='__main__':
    k=6;o=Image.new('RGBA',(9*32*k,6*43*k),(233,225,205,255))
    for r,q in enumerate(W):
        for i,(a,v) in enumerate((a,v) for a in(10,15,20) for v in('front','side','back')):
            im=q['fn'](a,v).img().crop((8,7,40,50)).resize((32*k,43*k),0);o.alpha_composite(im,(i*32*k,r*43*k))
    o.convert('RGB').save('prev.png')
