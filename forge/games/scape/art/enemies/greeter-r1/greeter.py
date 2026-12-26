"""The greeter (Smell). Shadow size, 62 tall. One breath: curl, face, two folded arms round nothing, tail.
Five flat colours. Body strokes are laid at game size with hard steps; faces, folds and lights are set square by square."""
from PIL import Image, ImageDraw
GREEN=dict(k='08161a',d='1c4442',m='3a7a62',l='9acb98',b='8df25c')
BLUE=dict(k='0d1630',d='28508a',m='569bd0',l='cdeef5',b='ffffff')
W,H,SHIFT=86,74,26
class Pad:
    def __init__(s): s.g={}
    def put(s,x,y,c):
        if c=='.': s.g.pop((x,y),None)
        else: s.g[(x,y)]=c
    def lay(s,part):
        """a new piece goes on top of what's there, with its own dark edge"""
        for (x,y) in part:
            for u,v in((1,0),(-1,0),(0,1),(0,-1)):
                if (x+u,y+v) not in part: s.g[(x+u,y+v)]='k'
        s.g.update(part)
    def rows(s,x,y,txt):
        for j,r in enumerate(txt.strip('\n').split('\n')):
            for i,c in enumerate(r):
                if c!=' ': s.put(x+i,y+j,c)
    def trim(s,rows):
        """take whole rows out, to land on shadow size; the feet stay where they are"""
        s.g={(x,y+sum(r>y for r in rows)):c for (x,y),c in s.g.items() if y not in rows};return s
    def tidy(s):
        """no square stands on its own; no nubs; no edge with nothing behind it"""
        N=((1,0),(-1,0),(0,1),(0,-1))
        for _ in range(3):
            new=dict(s.g)
            for (x,y),c in s.g.items():
                n=[s.g.get((x+u,y+v)) for u,v in N];same=n.count(c)
                if c!='k' and (same==0 or (same==1 and n.count('k')==3)):
                    o=[q for q in n if q and q!=c]; new[(x,y)]=max(set(o),key=o.count) if o else 'k'
            s.g=new
        for (x,y),c in list(s.g.items()):
            if c=='k' and not any(s.g.get((x+u,y+v),'k')!='k' for u in(-1,0,1) for v in(-1,0,1)): s.g.pop((x,y)) if any((x+u,y+v) not in s.g for u,v in N) else None
    def img(s,pal):
        s.tidy();i=Image.new('RGBA',(W+SHIFT,H))
        for (x,y),c in s.g.items():
            x+=SHIFT
            if 0<=x<W+SHIFT and 0<=y<H:i.putpixel((x,y),tuple(bytes.fromhex(pal[c]))+(255,))
        return i
def ribbon(pts,lit=.25,dark=-.3):
    """pts: (x,y,half width). Light comes from the top left."""
    P=[pts[0]]+pts+[pts[-1]];path=[]
    for a,b,c,e in zip(P,P[1:],P[2:],P[3:]):
        for n in range(24):
            t=n/24;path.append([.5*(2*b[i]+(c[i]-a[i])*t+(2*a[i]-5*b[i]+4*c[i]-e[i])*t*t+(3*b[i]-a[i]-3*c[i]+e[i])*t**3) for i in range(3)])
    best={}
    for i,(x,y,r) in enumerate(path):
        r=max(r,.55)
        for v in range(int(y-r-1),int(y+r+2)):
            for u in range(int(x-r-1),int(x+r+2)):
                q=((u-x)**2+(v-y)**2)**.5
                if q<=r and (q/r)<best.get((u,v),(9,))[0]: best[(u,v)]=(q/r,(-(u-x)*.75-(v-y)*.66)/r)
    return {k:('l' if s>lit else 'd' if s<dark else 'm') for k,(q,s) in best.items()}
def blob(poly):
    i=Image.new('1',(W,H));ImageDraw.Draw(i).polygon(poly,fill=1);return {(x,y) for x in range(W) for y in range(H) if i.getpixel((x,y))}
def flat(pts,c='m'): return {k:c for k in ribbon(pts)}
def on(part,pts,c):
    """a patch or a fold, only where the piece already is"""
    for k in ribbon(pts):
        if k in part: part[k]=c
FACE='''
k     k    k     k
kkkkkkk    kkkkkkk
 kkkkk      kkkkk


        k k
'''
def head(p,dx=0,dy=0,mouth=True):
    """a mask of breath: pale face, one hard shadow side, hair of vapour cut by two black wedges"""
    t=lambda P:[(q[0]+dx,q[1]+dy)+tuple(q[2:]) for q in P]
    back={k:'d' for k in blob(t([(29,16),(35,12),(41,12),(46,17),(46,25),(43,31),(37,36),(33,36),(27,28)]))}
    back.update(flat(t([(41,20,5),(43,11,4.6),(38,4,3.4),(30,1.5,2.4),(23,2.5,1.7),(20,6.5,1.1),(22,9,.6)]),'m'))
    on(back,t([(37,34,.8),(41,27,2),(41,17,2.6)]),'m')
    on(back,t([(22,2,.6),(27,.6,1),(33,.8,1.3),(39,3,1.2),(44,9,.6)]),'l')
    on(back,t([(47,14,2.2),(46,22,2),(42,30,1.2),(38,35,.6)]),'d')
    on(back,t([(35,12,1.8),(39,15,1.6),(40.5,21,1),(40,27,.5)]),'k')
    on(back,t([(45,31,1.6),(45,25,1.2),(44.6,18,.8),(43,11,.5)]),'k')
    on(back,t([(28,2.6,.5),(35,4.4,1),(41,9,1.3),(43.5,16,.8)]),'k')
    p.lay(back)
    f={k:'l' for k in blob(t([(21,19),(24,16),(29,14),(34,15),(37,19),(37,25),(35,31),(31,36),(28,37),(24,33),(21,27),(20,23)]))}
    for (x,y) in f:
        if x-dx>=(35 if y-dy<24 else 36-(y-dy-24)*.5): f[(x,y)]='m'
    p.lay(f)
    p.rows(20+dx,22+dy,FACE)
    if mouth: p.rows(27+dx,32+dy,'kkkk\n mm')
def still():
    p=Pad()
    tail=flat([(44,55,2),(46,59,3),(41,64,3.8),(31,67,3),(20,67,2),(11,65,1.2),(5,61,.7)])
    on(tail,[(48,56,1),(48,60,1.8),(42,67,2),(31,70,1.2)],'d');on(tail,[(38,62,.6),(30,65.5,1.1),(20,66,.8),(11,64,.5)],'l');on(tail,[(45,55,2.4),(43,59,1.4),(38,61,.5)],'k');on(tail,[(44,63,.5),(38,67,1.1),(28,68,.9),(18,67,.5)],'k');p.lay(tail)
    far=flat([(34,41,1),(42,40,1.8),(49,43,2.6),(51,49,2.8),(46,54,2)],'d')
    on(far,[(41,39,.6),(47,41,1.1),(51,45,.7)],'m');p.lay(far)
    near=flat([(30,41,1),(22,41,2.6),(15,45,4.6),(16,52,5.4),(26,56,4.4),(37,57,2.6),(46,60,.8)])
    on(near,[(27,40,.6),(18,41,1.6),(12,45,2.2),(11,50,1)],'l');on(near,[(21,52,.6),(27,54,1.4),(35,55.5,1),(42,57,.5)],'l')
    on(near,[(13,56,1),(24,60,1.6),(36,59,.8)],'d');on(near,[(28,43,.5),(21,44.5,1.1),(18,48.5,1.6),(24,51,.5)],'k')
    on(near,[(12,50,.5),(17,55,1.3),(27,58,1),(38,58.5,.5)],'k')
    p.lay(near); head(p); return p.trim((8,10,18,48,50,62))
LOW='''
k     k    k     k
kkkkkkk    kkkkkkk
 kkkkk      kkkkk


        k k
'''
def bow():
    """it leans right over; the curl on its head IS the breath, and it runs out along the floor at you"""
    p=Pad()
    arch=flat([(38,49,.8),(46,44,2.4),(53,32,4),(59,20,4.8),(69,15,5.4),(77,23,5.6),(77,37,5.6),(76,49,4.4),(71,59,3.2),(62,65,2.2),(53,66,1.4),(47,63,.7)])
    on(arch,[(50,33,.6),(55,20,1.6),(62,12.5,1.8),(70,10.5,1.7),(77,16,.8)],'l');on(arch,[(82,36,1.4),(80,49,2),(75,60,2),(63,68,1.2)],'d')
    on(arch,[(50,45,.6),(56,34,1.5),(62,24,1.2),(68,20,.5)],'k');on(arch,[(72,18,.5),(77.5,32,1.5),(75.5,47,1.3),(69,59,.5)],'k');p.lay(arch)
    wave=flat([(17,44,2.4),(17,52,2.7),(14,59,3.4),(5,64,3.6),(-6,64,3),(-13,59,2.3),(-13,53,1.6),(-8,51,1.1),(-6,54,.7)],'b')
    wave.update(flat([(8,66,3),(-3,69,2.4),(-13,69,1.8),(-21,66,1.4),(-23,61,1),(-20,59,.6)],'b'))
    on(wave,[(12,63,.8),(4,67,1),(-7,66.5,1),(-15,66,.5)],'k')
    on(wave,[(99,72,1)],'m');p.lay(wave)
    back={k:'d' for k in blob([(38,26),(46,28),(50,36),(47,43),(41,49),(38,46)])};p.lay(back)
    f={k:'l' for k in blob([(26,34),(29,30),(34,28),(40,30),(43,35),(43,41),(40,47),(36,51),(33,51),(29,47),(26,41)])}
    for (x,y) in f:
        if x>=(41 if y<40 else 42-(y-40)*.5): f[(x,y)]='m'
    p.lay(f)
    hair=flat([(43,48,.7),(47,41,2.2),(47,32,4),(40,25,5.2),(30,22,5),(21,26,4),(16.5,35,2.8),(17,48,2.2)])
    on(hair,[(50,38,1),(50,30,1.4),(45,25,.6)],'d');on(hair,[(17,31,.5),(20,25,1.2),(28,19,1.5),(38,20.5,.7)],'l')
    on(hair,[(47,38,.5),(44,30,1.3),(35,26.4,1.2),(27,25.6,.5)],'k')
    on(hair,[(17,49,3),(16.7,44,1.5),(16.3,38,.6)],'b');p.lay(hair)
    for x in(15,16,17,18): p.put(x,49,'b');p.put(x,50,'b')
    p.rows(25,40,LOW);p.rows(33,48,'kkk')
    return p
def spent():
    """just after: only scraps of it are still holding on. Hit it now"""
    p=Pad()
    coil=flat([(31,41,.5),(23,42,1.8),(15,46,3),(16,52,3),(26,56,2.4),(37,58,2),(45,61,2),(42,66,2),(31,69,1.6),(20,68,1.2),(11,66,.8)])
    on(coil,[(24,40,.6),(15,44,1.4),(13,50,1)],'l');on(coil,[(22,57,.6),(34,60,1),(46,64,1.4),(34,71,.8)],'d')
    for x0,x1,y0,y1 in((20,23,50,60),(38,42,53,62),(25,28,64,72)):
        for k in list(coil):
            if x0<=k[0]+(k[1]-y0)//3<=x1 and y0<=k[1]<=y1: coil.pop(k)
    p.lay(coil)
    head(p,0,3); return p.trim((11,13,21,49,63))
def beaten():
    """clean again: it stands up, and it's smiling"""
    p=still();p.rows(27,35,'llll\nllll');p.rows(27,35,'k  k\n kk');return p
if __name__=='__main__':
    for n,f,c in(('still',still,GREEN),('bow',bow,GREEN),('spent',spent,GREEN),('beaten',beaten,BLUE)): f().img(c).save(n+'.png')
