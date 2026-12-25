# Scape · boy looks r8 (v1.0 draft) · eight takes on the boy at 10, built to the crew's proportions (14 px head, flat clean
# hair shapes, a face with brows), every pixel drawn new. Front view only. Nothing here touches the game.
from PIL import Image
W,H=44,46;C=20
def hx(s):return tuple(int(s[i:i+2],16) for i in(0,2,4))
def ramp(b,o=None,l=None):
    r,g,bl=hx(b);f=lambda k,a=0:'%02x%02x%02x'%tuple(max(0,min(255,int(v*k+a))) for v in(r,g,bl))
    L='%02x%02x%02x'%tuple(int(v+(w-v)*.32) for v,w in zip((r,g,bl),(255,242,214)))
    return [o or f(.34,6),f(.62,2),f(.82),b,l or L]
SK={'fair':['7a4432','c98c6e','dba382','edbf9c','f6d3b2'],'tan':['643421','ab6f4d','c08860','d8a57a','e8bd92'],'brown':['45210f','7f4a2e','94593a','ad704c','c48a62'],'rose':['7a3f36','c78472','da9c88','efbca6','f8d3c0'],'olive':['54361f','9c7652','b38c66','cda77f','dfbf98']}
class S:
    def __init__(s):s.g={}
    def p(s,x,y,c):
        if c is None:s.g.pop((x,y),None)
        elif 0<=x<W and 0<=y<H:s.g[x,y]=c
    def map(s,x,y,rows,pal,under=False):
        for j,r in enumerate(rows):
            for i,ch in enumerate(r):
                if ch in pal and not(under and (x+i,y+j) in s.g):s.p(x+i,y+j,pal[ch])
    def img(s):
        i=Image.new('RGBA',(W,H));q=i.load()
        for k,c in s.g.items():q[k]=hx(c)+(255,)
        return i
R=lambda r:{'o':r[0],'1':r[1],'2':r[2],'3':r[3],'4':r[4]}
CH=26  # chin row
def head(s,sk,ears=False):
    s.map(C-6,CH-12,['444333322221']*3,R(sk))
    s.map(C-7,CH-9,['o43333333322o'.ljust(14,'o')[:14]]*0+['o4433333332221'[:13]+'o']*7+['.o44333333221o'[:13]+'.','..o443333322o.'[:14],'...oooooooo...'],R(sk))
    s.map(C-7,CH-2,['.o4433333221o.','..o33333322o..','....1122211...'],R(sk))
    if ears:s.map(C-8,CH-5,['oo............oo','o3............2o','.o............o.'],R(sk))
def face(s,sk,h,brow='flat',mouth='flat',look=0,eye='2a1a18',x=()):
    y=CH-5
    for ex in(C-3,C+2):s.p(ex+look,y,'1c1216');s.p(ex+look,y+1,eye)
    b=h[0];L,Q=(C-3,C-4),(C+2,C+3)
    by={'flat':((0,0),(0,0)),'up':((-1,-1),(-1,-1)),'soft':((-1,0),(-1,0)),'quirk':((-1,-1),(0,0)),'low':((0,-1),(0,-1))}[brow]
    for (xs,o) in((L,by[0]),(Q,by[1])):
        for xx,d in zip(xs,o):s.p(xx,y-1+d,b)
    m=sk[0];my=CH-2
    M={'flat':[(-1,0),(0,0)],'small':[(0,0)],'side':[(0,0),(1,0),(2,-1)],'smile':[(-2,-1),(-1,0),(0,0),(1,-1)],'o':[(-1,0),(0,0),(-1,-1),(0,-1)]}
    if mouth in M:
        for a,c in M[mouth]:s.p(C+a,my+c,m)
    if mouth=='o':s.p(C-1,my-1,'8c3c38');s.p(C,my-1,'8c3c38')
    if mouth=='tooth':
        for a in(-2,-1,0,1):s.p(C+a,my-1,m)
        s.p(C-1,my-1,'f8f0e2');s.p(C-1,my,m);s.p(C,my,m)
    if 'freck' in x:
        for a in(-5,-2,1,4):s.p(C+a,y+2,sk[1])
    if 'blush' in x:
        for a in(-5,-4,3,4):s.p(C+a,y+2,'e08a78')
    if 'plaster' in x:s.map(C+1,y+2,['.ww','ww.'],{'w':'f2e2c0'})
def body(s,sk,top,pat=None,sleeve='short',length=7,wide=0,neck='round',pants=None,bare=1,shoe=None,sock=None,hold=0,flare=0,tall=0,soft=0):
    b0=CH+1;hip=b0+7
    # legs and shoes
    for y in range(hip,hip+2):
        r=pants if y<hip+2-bare else sk
        for a in(C-5,C):
            for i in range(5):
                t=0 if i in(0,4) else (4 if r is sk and i==1 else 3 if i==1 else 2 if i==2 else 1)
                q=r[t]
                if y==hip+1 and sock and bare:q=sock[0 if i in(0,4) else 4 if i<3 else 2]
                if y>=hip+2-tall:q=shoe[0 if i in(0,4) else 3 if i<3 else 2]
                s.p(a+i,y,q)
    s.map(C-6,hip+2,['o43322o3322o'.replace('o3322o','4332oo')[:12],'oooooooooooo'],{**R(shoe),'o':shoe[0]})
    s.map(C-6,hip+2,['o43321o43321'[:11]+'o','oo111ooo111o'],R(shoe))
    # arms
    se={'short':3,'long':7,'over':8,'rolled':4,'none':1}[sleeve]
    for sd in(-1,1):
        n=8 if sleeve!='over' else 9
        if sd==hold:n=5
        for j in range(n):
            y=b0+j;r=top if j<se else sk;w=wide if j<se else 0
            X=[C-7-w+i for i in range(3+w)] if sd<0 else [C+4+i for i in range(3+w)]
            if j==0:X=X[1:] if sd<0 else X[:-1]
            for i,x in enumerate(X):
                ed=(i==0) if sd<0 else (i==len(X)-1)
                t=0 if ed else (4 if sd<0 and i==1 else 1 if sd>0 else 2)
                if r is sk:t=0 if ed else (4 if sd<0 else 2)
                if j==n-1:t=0
                if j==se-1 and sleeve in('short','rolled'):t=max(0,t-1)
                c=r[t]
                if not ed and pat and j<se and j<n-1:c=pat(x-C,j,c) or c
                if sleeve=='rolled' and j==se-1 and not ed:c=top[4]
                s.p(x,y,c)
        if sleeve in('long',) and sd!=hold:s.p(C-6 if sd<0 else C+5,b0+7,sk[3]);s.p(C-6 if sd<0 else C+5,b0+8,sk[0]);s.p(C-7-wide if sd<0 else C+6+wide,b0+7,sk[0])
    # trunk
    for j in range(length):
        y=b0+j;e=flare*j//max(1,length-1)
        for x in range(C-5-e,C+5+e):
            ed=x in(C-5-e,C+4+e)
            t=(1 if soft else 0) if ed and (j>0) else (4 if x<C-3 else 3 if x<C+1 else 2 if x<C+3 else 1)
            if j==length-1:t=0
            c=top[t]
            if pat and (soft or not ed) and j<length-1:c=pat(x-C,j,c) or c
            s.p(x,y,c)
    if neck=='round':
        for x in range(C-2,C+2):s.p(x,b0,sk[1])
    if neck=='vee':
        for x in range(C-2,C+2):s.p(x,b0,sk[2])
        for x in range(C-1,C+1):s.p(x,b0+1,sk[1])
def hair(s,rows,h,y=None):
    s.map(C-11,CH-17,rows,R(h))
# --- hair: 22 wide, head box = columns 4..17, eyes at 8 and 13, rows from CH-17; row 11 = brow line ---
HA={
'cowlick':[
'..............ooo.....',
'.............o33o.....',
'.......oooooo332oo....',
'.....oo44333333222o...',
'....o443333333332221o.',
'...o44333333333322221o',
'...o4333333323332221o.',
'..oo33333332133332221o',
'.o43333233321333322o1o',
'..oo332o332oo332o221o.',
'...o32oo32o.o32oo.21o.',
'...o21o.oo...oo...o1o.',
'...o1o............o1o.',
'....o..............o..'],
'shaggy':[
'......................',
'........ooo..ooo......',
'......oo433oo333oo....',
'....oo443333333322oo..',
'...o4433333333333221o.',
'..o443333333333332221o',
'..o433332333333232221o',
'..o433332333332132221o',
'..o33321333321332122oo',
'..o332oo3332oo332o21o.',
'..o321o.o32o..o32o21o.',
'..o321o..oo....oo.o1oo',
'.o321o............o11o',
'.o31oo.............o1o',
'..oo...............oo.'],
'sideblown':[
'......................',
'..............oooo....',
'.........ooooo3322oo..',
'......ooo433333332221o',
'....oo43333333333222oo',
'...o4433333333332221o.',
'...o433333333332221ooo',
'...o43333333332221221o',
'...o333333333222112oo.',
'...o33333332oo2211oo..',
'...o3333oooo..oo2211o.',
'...o211o.........o1o..',
'...o1o............oo..',
'....o.................'],
'tufts':[
'.......oo.............',
'......o3o...oo........',
'....o.o33ooo3o..oo....',
'...o3oo43333333o3o....',
'....o33333333333322o..',
'...o443333333333322oo.',
'..oo43333333333332221o',
'...o4333333333333221o.',
'..o433323332333233221o',
'...o321o32o1o32o32oo..',
'...o31o.oo.o.oo.oo1o..',
'...o1o............1o..',
'....o.............o...'],
'mopback':[
'......................',
'.......oo...ooo.......',
'......o33ooo333oo.....',
'....oo44333333322oo...',
'...o44333333333322221o',
'...o4333333333333322o.',
'..oo3333333333333222oo',
'..o4333323333233332221',
'..o333o3323332o332221o',
'..o32oo.o32oo..oo2221o',
'..o21o...oo......o21o.',
'...oo............o21o.',
'..................oo..'],
'bedhead':[
'...........oo.........',
'..........o3o.oo......',
'.....ooooo33oo3o......',
'....o4433333333oo.....',
'...o4433333333322o....',
'..o443333333333322ooo.',
'..o43333333333332222oo',
'.oo333333333333322221o',
'o433333333323333322oo.',
'.oo33332332132332221o.',
'...o332oo321o32oo221o.',
'...o21o..oo..oo..o1o..',
'....oo............o...'],
'windy':[
'......................',
'.............oo..oo...',
'........oo..o3o.o3o...',
'......oo33oo332o32o...',
'....oo4333333333322oo.',
'...o4433333333332221o.',
'...o43333333333322221o',
'..o443333333333322oo..',
'..o4333333323332221o..',
'..o33332333o1332o21o..',
'...o33oo32o.o32oo1o...',
'...o2o..oo...oo..1o...',
'...oo.............o...'],
'curls':[
'......................',
'.......ooo..ooo.......',
'.....oo433oo433oo.....',
'....o43333333333o2oo..',
'...o443332333323332o..',
'..o443332333323333222o',
'..o4332233332233322o1o',
'...oo33333233333222oo.',
'..o43332333323333221o.',
'..o332oo332o3322oo21o.',
'...ooo.oo2o.o2o..o1o..',
'...o1o...o...o...o1o..',
'....o.............o...'],
'curtain':[
'......................',
'.......ooooooooo......',
'.....oo433333332oo....',
'....o44333332333221o..',
'...o443333321333322o..',
'...o433333321333322oo.',
'..o433333321o13333221o',
'..o43333321o.o1333221o',
'..o4333321o...o1332221',
'..o333321o.....o13221o',
'..o33321o.......o3221o',
'...o321o.........o21o.',
'...o32o..........o21o.',
'....oo............oo..'],
'choppy':[
'....................',
'.......oo..oo.........',
'......o33oo33oo.......',
'....oo433333333ooo....',
'...o44333333333322o...',
'..oo43333333333332oo..',
'.o44333333333333222oo.',
'..o4333333333333322221',
'...o333323333323322oo.',
'...o33oo332o332o221o..',
'..o33o..o3o.oo..o21o..',
'..o2o....o.......o1o..',
'...o..............o...'],
}
def lamp(s,x,y):
    s.map(x-4,y,['..ooooo..','.o.....o.','o..ooo..o','o.o343o.o','.ooooooo.','.oywwyyo.','.oywwyyo.','.oyyyyyo.','.ooooooo.','o3443322o','ooooooooo'],{'o':'2c2420','3':'8a7a68','4':'c0ae92','2':'5e5046','y':'f2b840','w':'fff2b0'})
def grip(s,x,y,sk):  # the hand that carries it
    s.p(x,y,sk[3]);s.p(x+1,y,sk[2]);s.p(x,y+1,sk[0]);s.p(x+1,y+1,sk[0])
def stick(s,x,y):
    for i in range(15):
        for a,c in((-1,'2e1c12'),(0,'c49862' if i%5 else '8a5f38'),(1,'2e1c12')):s.p(x+a,y+i,c)
    s.p(x,y-1,'2e1c12');s.map(x+1,y+1,['.oo','o3o','oo.'],{'o':'2e1c12','3':'a87848'})
def jar(s,x,y):
    s.map(x,y,['.ooooo.','.o343o.','ooooooo','owgggwo','ogkgkgo','ogggggo','ovgggvo','ooooooo'],{'o':'2c3a40','3':'c89048','4':'ecc078','w':'d4ecec','g':'6cb04a','k':'16241a','v':'a8d4d4'})
def hen(s,x,y):
    s.map(x,y,['....rr.....','...orro....','...oWWo....','..yoWkWo...','...rWWWo.oo','..oWWWWWoWo','..oWWwwWWWo','..oWWWwwwWo','...oWWWWwo.','....ooooo..'],{'o':'4a3630','W':'f6ecd8','w':'cdb89c','r':'cc4038','k':'241818','y':'e8a030'})
def radio(s,x,y):
    s.map(x,y,['.......o','......o.','ooooooo.','o4333332o'[:8],'o3kk3cco'[:8],'o3kk3cco'[:8],'o3222221o'[:8],'oooooooo'],{'o':'2a2024','3':'c84a3c','4':'ec8468','2':'9a3430','1':'6e2428','k':'3a2c30','c':'f0dcae'})
def bucket(s,x,y):
    s.map(x,y,['..ooooo..','.o.....o.','o.......o','ooooooooo','o4ggggg2o','o4433322o','.o43322o.','.o43322o.','..ooooo..'],{'o':'28303a','4':'c0ccd4','3':'8e9ca8','2':'647280','g':'5a90b8'})
T={}
def mk(f):T[len(T)+1]=f;return f
def base(sk,h):
    s=S();return s,SK[sk],h
def fin(s,sk,h,hk,**f):
    head(s,sk,f.pop('ears',False));hair(s,HA[hk],h);face(s,sk,h,**f)
@mk
def tee():
    'Half and half, and a lamp'
    s,sk,h=base('tan',ramp('4e3226',o='1c1010'));m=ramp('6cc0a0');c=ramp('f0e8cc')
    pat=lambda x,j,q:None if j<3 or abs(x+.5)>5 else (c[4] if x<1 else c[3] if x<3 else c[2])
    body(s,sk,m,pat,'short',7,0,'round',ramp('3c4f86'),1,ramp('c8402e'),hold=-1)
    fin(s,sk,h,'cowlick',brow='soft',mouth='small',x=('blush',));lamp(s,C-9,CH+1);grip(s,C-9,CH+1,sk);return s
@mk
def jumper():
    'The jumper Nana knitted'
    s,sk,h=base('fair',ramp('8a6440',o='38241a'));w=ramp('e6d6b4');b=ramp('3f6ea6')
    def pat(x,j,q):
        if j in(3,5):return b[3 if x<1 else 2]
        if j==4:return b[3 if x<1 else 2] if x%2 else None
        if j==1 and x%3==0:return w[2]
    body(s,sk,w,pat,'over',9,1,'none',ramp('70463a'),1,ramp('d8942c'),tall=1,flare=1,soft=1)
    for x in range(C-3,C+3):s.p(x,CH+1,w[2 if x%2 else 4])
    fin(s,sk,h,'shaggy',brow='flat',mouth='flat',x=('freck',));return s
@mk
def jacket():
    'His dad-sized jacket'
    s,sk,h=base('olive',ramp('2e2226',o='100b10'));n=ramp('34476e');m=ramp('74c4a4')
    def pat(x,j,q):
        if -2<=x<=1:return m[4 if x<-1 else 3 if x<1 else 2] if j<7 else None
        if x in(-3,2):return n[0]
    body(s,sk,n,pat,'over',9,1,'round',ramp('8a6a4c'),1,ramp('c8402e'),flare=1)
    fin(s,sk,h,'bedhead',brow='quirk',mouth='smile');return s
@mk
def shirt():
    'Summer shirt'
    s,sk,h=base('brown',ramp('241a1c',o='0c080c'));n=ramp('f0c25a');d=ramp('f6ead0')
    def pat(x,j,q):
        if (x*3+j*5)%7==0:return d[4]
        if x==0 and j>1:return n[1]
    body(s,sk,n,pat,'short',7,1,'vee',ramp('4a7a72'),1,ramp('7a4c30'),flare=0,hold=1)
    s.map(C-4,CH+1,['ww....ww','.w....w.'],{'w':d[4]})
    fin(s,sk,h,'tufts',brow='up',mouth='tooth',ears=True);return s
@mk
def coat():
    'Buttoned to the top'
    s,sk,h=base('tan',ramp('5e3a2a',o='241412'));n=ramp('d4583e');k=ramp('f4e4c0')
    def pat(x,j,q):
        if x==0:return n[1]
        if x==-1 and j in(2,4,6):return k[4]
        if j==6 and abs(x) in(3,4):return n[1]
    body(s,sk,n,pat,'long',9,0,'none',ramp('35456a'),1,ramp('34476e'),sock=None,flare=1,tall=0,hold=-1)
    s.map(C-4,CH+1,['44333322'],R(n));s.p(C,CH+1,n[0])
    fin(s,sk,h,'mopback',brow='quirk',mouth='flat',x=('blush',));return s
@mk
def tied():
    'Jumper round his waist'
    s,sk,h=base('tan',ramp('6e452c',o='2a1710'));w=ramp('f0e6d0');n=ramp('35456a')
    ring=ramp('3f7f8c')
    pat=lambda x,j,q:ring[3 if x<1 else 2] if (j==2 and abs(x)>4) else None
    body(s,sk,w,pat,'short',7,0,'round',n,0,ramp('c8402e'),flare=0,hold=1)
    for x in range(C-2,C+2):s.p(x,CH+1,ring[2])
    j=ramp('e08a3c')
    s.map(C-5,CH+6,['o43333222o'],R(j));s.map(C-3,CH+7,['o3oo2o','o3oo2o','oo..oo'],R(j))
    fin(s,sk,h,'windy',brow='soft',mouth='smile',x=('freck',));return s
@mk
def bigtee():
    'Borrowed T-shirt'
    s,sk,h=base('fair',ramp('b08a54',o='4c3420'));b=ramp('5b7fb4');y=ramp('f4c860')
    sun={(-1,3),(0,3),(-1,4),(0,4),(-2,2),(1,2),(-2,5),(1,5),(-3,3),(2,4)}
    pat=lambda x,j,q:y[4 if x<0 else 3] if (x,j) in () else None
    body(s,sk,b,pat,'rolled',9,1,'round',ramp('4a3a4a'),2,ramp('e8e0d0'),sock=ramp('c8584a'),flare=1,hold=-1)
    fin(s,sk,h,'choppy',brow='flat',mouth='side',x=('freck',),look=1);return s
@mk
def smock():
    'Pullover with a big pocket'
    s,sk,h=base('olive',ramp('6a4434',o='2a1612'));g=ramp('4f8f86');k=ramp('f0dcae')
    def pat(x,j,q):
        if j<2:return k[4 if x<0 else 2]
        if j in(4,) and -4<=x<=3:return g[1]
        if j in(5,6) and x in(-4,3):return g[1]
        if x==0 and j<4:return g[1]
    body(s,sk,g,pat,'long',8,0,'none',ramp('a8683e'),0,ramp('5a4034'),hold=1)
    s.map(C-3,CH+1,['443322'],R(k))
    fin(s,sk,h,'curls',brow='soft',mouth='small',ears=True);return s
def im(i,prop=True):
    s=T[i]()
    if prop:
        pass
        if i==4:stick(s,C+8,CH-3);grip(s,C+7,CH+3,SK['brown'])
        if i==5:jar(s,C-11,CH+3);grip(s,C-7,CH+5,SK['tan'])
        if i==6:radio(s,C+6,CH+3);grip(s,C+6,CH+4,SK['tan'])
        if i==7:
            hen(s,C-8,CH-1);k=SK['fair']
            for a in range(9):s.p(C-7+a,CH+6,k[3 if a<6 else 4]);s.p(C-7+a,CH+7,k[0])
            s.p(C-8,CH+6,k[0]);s.p(C+2,CH+6,k[0])
        if i==8:bucket(s,C+4,CH+2);grip(s,C+7,CH+2,SK['olive'])
    return s.img()
if __name__=='__main__':
    k=10;o=Image.new('RGBA',(4*34*k,2*42*k),(233,225,205,255))
    for i in T:
        q=im(i).crop((4,4,38,42)).resize((340,380),0);o.alpha_composite(q,((i-1)%4*340,(i-1)//4*420+20))
    o.convert('RGB').save('prev.png')
