from k2 import *
def hatch(s,l,r,t):s.dots([q for q in l if s.at(*q) and s.at(*q)[0]==r and s.at(*q)[1]>0],r,t)
def sprout(s,x,y):
    s.rows(x-4,y-6,'''
..00...000.
.0430.03430
.03430033.0
..0343043..
..0033330..
...03332...
...00320...
''')
# 1 THE HOOD: the blanket goes over his head
def hood(a):
    s=S()
    if a==10:
        s.leg(C-5,F-4,F,'cream',None,-1,2);s.leg(C+1,F-4,F,'cream',None,1,2)
        # tent, dragging behind him on one side
        body=[(C-5,F-24),(C-9,F-17),(C-10,F-12),(C-12,F-3),(C-4,F-2),(C+7,F-3),(C+18,F),(C+19,F-1),(C+13,F-6),(C+9,F-13),(C+9,F-18),(C+5,F-24),(C+1,F-26)]
        s.poly(body,'lil')
        for P in([(C-6,F-11),(C-8,F-4)],[(C+4,F-10),(C+7,F-4)],[(C+8,F-8),(C+14,F-2)]):strand(s,P,'lil',1)
        patch(s,C-8,F-8,C-4,F-4,'lil','gold');patch(s,C+5,F-12,C+9,F-8,'lil','brick');patch(s,C-1,F-7,C+3,F-3,'lil','cream')
        0
        hb=F-11;x=C-1
        s.dots([(x+i,y) for y in range(hb-9,hb+1) for i in range(-7+(y<hb-7)+(y>hb-2),7-(y<hb-7)-(y>hb-2))],'lil',0)
        for y in range(hb-8,hb):
            q=6 if hb-7<y<hb-1 else 5
            for i in range(x-q,x+q):s.p(i,y,'skin',5 if i<x and y<hb-3 else 4 if i<x+q-2 else 3)
        s.dots([(x+i,hb-8) for i in range(-5,5)]+[(x-4,hb-7),(x-3,hb-7),(x+1,hb-7),(x-3,hb-6)],'hair',2);s.dots([(x-6+i,hb-7) for i in(0,1)]+[(x+5,hb-7)],'hair',1)
        face(s,x,hb,'grin')
        sprout(s,C,F-25)
        s.hand(C-4,F-10+1);s.hand(C+1,F-9)
    if a==15:
        s.leg(C-6,F-8,F,'denim',None,-1,3);s.leg(C+1,F-8,F,'denim',None,1,3)
        hb=F-15;x=C+1
        s.poly([(C-5,hb-1),(C-10,F-9),(C-15,F-3),(C-6,F-5),(C+5,F-6),(C+9,F-8),(C+7,hb+2),(C+4,hb-1)],'lil')
        s.poly([(C-4,hb),(C-4,F-7),(C+4,F-7),(C+5,hb)],'cream');s.dots([(C,F-12),(C,F-11),(C,F-10)],'cream',1)
        s.poly([(C-6,hb-1),(C-9,F-9),(C-14,F-3),(C-6,F-5),(C-3,F-10),(C-2,hb+1)],'lil')
        s.poly([(C+3,hb+1),(C+4,F-9),(C+8,F-7),(C+10,F-9),(C+8,hb+1)],'lil')
        patch(s,C-10,F-8,C-6,F-5,'lil','gold');patch(s,C+5,F-13,C+8,F-10,'lil','brick')
        head(s,x,hb);face(s,x,hb,'smirk')
        hairmop(s,x,hb,'hair')
        s.poly([(C-7,hb-2),(C-5,hb+3),(C,hb+4),(C+6,hb+3),(C+9,hb-2),(C+6,hb),(C,hb+1),(C-4,hb)],'lil')  # hood down
        s.hand(C-2,F-9)
    if a==20:
        s.leg(C-6,F-10,F,'moss',None,-1,3);s.leg(C+1,F-10,F,'moss',None,1,3)
        hb=F-17;x=C-1
        s.poly([(C-6,hb),(C-6,F-8),(C+6,F-8),(C+6,hb)],'cream');strand(s,[(C,hb+6),(C,F-9)],'cream',1)
        s.limb([(C-7,hb+3),(C-9,hb+7),(C-6,hb+10)],'cream');s.limb([(C+6,hb+3),(C+8,hb+7),(C+8,F-9)],'cream');s.hand(C+8,F-8)
        # hood up again: now it only reaches his shoulders
        s.poly([(x-4,hb-13),(x-8,hb-9),(x-9,hb-2),(x-13,hb+5),(x-7,hb+4),(x-1,hb+6),(x+6,hb+4),(x+13,hb+6),(x+10,hb-1),(x+9,hb-8),(x+5,hb-13),(x,hb-14)],'lil')
        patch(s,x+7,hb,x+11,hb+4,'lil','brick');patch(s,x-10,hb,x-6,hb+3,'lil','gold')
        s.dots([(x+i,y) for y in range(hb-9,hb+1) for i in range(-7+(y<hb-7)+(y>hb-2),7-(y<hb-7)-(y>hb-2))],'lil',0)
        for y in range(hb-8,hb):
            q=6 if hb-7<y<hb-1 else 5
            for i in range(x-q,x+q):s.p(i,y,'skin',5 if i<x and y<hb-3 else 4 if i<x+q-2 else 3)
        s.dots([(x+i,hb-8) for i in range(-5,5)]+[(x-5,hb-7),(x-4,hb-7),(x+4,hb-7)],'hair',2)
        s.poly([(x-4,hb-1),(x,hb+5),(x+3,hb-1)],'cream');s.dots([(q,hb-1) for q in range(x-4,x+4)],'skin',1);s.dots([(q,hb-2) for q in range(x-4,x+4)],'skin',4)
        face(s,x,hb,'easy');s.blob({(x+i,hb-13+j) for i in range(-2,5) for j in range(0,3) if not(j==2 and i in(-2,4))},'hair');sprout(s,x+1,hb-13)
    return s
def hairmop(s,x,hb,r,long=0):
    """his own hair: uneven fringe, the sprout that never lies flat"""
    s.poly([(x-6,hb-7),(x-8,hb-5+long*3),(x-9,hb-6),(x-8,hb-11),(x-5,hb-14),(x+1,hb-15),(x+5,hb-13),(x+8,hb-9),(x+8,hb-5+long*3),(x+7,hb-4+long*3),(x+6,hb-7),(x+2,hb-8),(x-1,hb-7)],r)
    s.dots([(x-5,hb-7),(x-4,hb-7),(x+1,hb-7),(x+4,hb-7)],r,2)
    strand(s,[(x-1,hb-13),(x-4,hb-9)],r,2);strand(s,[(x+2,hb-13),(x+4,hb-9)],r,1)
    sprout(s,x,hb-14)
# 2 THE HAT: far too big, he grows into it
def hat(s,x,yb,w,tilt,crown,r='brick',band='gold'):
    cx=x
    s.poly([(cx-7,yb-2),(cx-9,yb-crown+7),(cx-8,yb-crown+3),(cx-4,yb-crown),(cx,yb-crown+2),(cx+4,yb-crown+3),(cx+8,yb-crown+2),(cx+10,yb-crown+6),(cx+8,yb-2)],r)
    s.dots([(cx-3,yb-crown+4),(cx-1,yb-crown+5),(cx,yb-crown+5),(cx+4,yb-crown+5),(cx+5,yb-crown+5)],r,2)
    P=[(cx-w,yb+3+tilt),(cx-w+1,yb+tilt),(cx-w+5,yb-2),(cx-7,yb-3),(cx+7,yb-3),(cx+w-5,yb-2),(cx+w-1,yb-tilt+1),(cx+w,yb+4-tilt),(cx+w-3,yb+4-tilt),(cx+w-6,yb+2),(cx+4,yb+1),(cx-4,yb+1),(cx-w+6,yb+2),(cx-w+3,yb+4+tilt)]
    s.poly(P,r);patch(s,cx+2,yb-crown+5,cx+6,yb-crown+8,r,band)
    strand(s,[(cx-w+3,yb+2+tilt),(cx-7,yb),(cx+7,yb),(cx+w-3,yb+2-tilt)],r,1)
def Hat(a):
    s=S()
    if a==10:
        s.leg(C-5,F-4,F,'blue',None,-1,2);s.leg(C+1,F-4,F,'blue',None,1,2);hb=F-10
        s.poly([(C-5,hb),(C-7,F-3),(C+6,F-3),(C+5,hb)],'cream');strand(s,[(C-1,hb+3),(C-2,F-4)],'cream',2)
        s.limb([(C-6,hb+2),(C-9,hb+4),(C-10,hb+1)],'cream');
        s.limb([(C+5,hb+2),(C+7,hb+5)],'cream');s.hand(C+7,hb+6)
        stripe(s,'cream','sea',hb+2)
        head(s,C,hb,16);face(s,C,hb,'grin',look=1)
        for y in range(hb-7,hb-1):s.dots([(C-8,y),(C+7,y)],'hair',0);s.dots([(C-7,y)],'hair',3);s.dots([(C+6,y)],'hair',1)
        hat(s,C+1,hb-8,16,3,12);s.limb([(C-9,hb+2),(C-11,hb-2)],'cream',2);s.hand(C-11,hb-4)
    if a==15:
        s.leg(C-6,F-7,F,'blue',None,-1,3);s.leg(C+1,F-7,F,'blue',None,1,3);hb=F-15;x=C-1
        s.poly([(C-5,hb),(C-5,F-6),(C+5,F-5),(C+5,hb)],'cream');strand(s,[(C,hb+3),(C,F-7)],'cream',1)
        s.limb([(C-6,hb+2),(C-9,hb+5),(C-6,hb+8)],'cream');s.limb([(C+5,hb+2),(C+8,hb+5),(C+5,hb+8)],'cream')
        stripe(s,'cream','sea',hb+2)
        head(s,x,hb);face(s,x,hb,'tongue',look=-1)
        hat(s,x,hb-9,15,1,12)
        s.poly([(x-7,hb-8),(x-8,hb-3),(x-6,hb-3),(x-5,hb-6),(x-1,hb-6),(x+1,hb-7),(x+5,hb-6),(x+6,hb-3),(x+8,hb-3),(x+7,hb-8)],'hair')
    if a==20:
        s.leg(C-6,F-9,F,'blue',None,-1,2);s.leg(C+1,F-9,F,'blue',None,1,2);hb=F-17;x=C
        s.poly([(C-6,hb),(C-6,F-6),(C+6,F-7),(C+6,hb)],'cream');strand(s,[(C,hb+3),(C+1,F-7)],'cream',1)
        s.limb([(C-7,hb+3),(C-8,hb+7),(C-7,F-9)],'cream');s.hand(C-7,F-8);s.limb([(C+6,hb+3),(C+9,hb+6),(C+6,hb+9)],'cream')
        stripe(s,'cream','sea',hb+2)
        head(s,x,hb);face(s,x,hb,'easy')
        s.poly([(x-7,hb-8),(x-8,hb-3),(x-6,hb-3),(x-5,hb-6),(x-2,hb-6),(x+5,hb-6),(x+6,hb-3),(x+8,hb-3),(x+7,hb-8)],'hair')
        hat(s,x,hb-9,14,-1,12)
    return s
# 3 THE GOWN: a grown-up's dressing gown, worn outside
def slept(s,x,hb,r='hair'):
    """slept-on hair: flat on one side, up on the other"""
    s.poly([(x-6,hb-6),(x-8,hb-4),(x-9,hb-9),(x-7,hb-13),(x-2,hb-15),(x+1,hb-15),(x+3,hb-19),(x+6,hb-18),(x+6,hb-14),(x+11,hb-16),(x+13,hb-14),(x+9,hb-11),(x+12,hb-9),(x+9,hb-8),(x+9,hb-4),(x+7,hb-4),(x+6,hb-7),(x+2,hb-8),(x-2,hb-7)],r)
    strand(s,[(x-1,hb-13),(x-5,hb-9)],r,2);strand(s,[(x+3,hb-9),(x+8,hb-15)],r,2);strand(s,[(x+6,hb-9),(x+10,hb-12)],r,1);strand(s,[(x-7,hb-8),(x-5,hb-12)],r,4);strand(s,[(x+4,hb-12),(x+6,hb-16)],r,4)
def gown(a):
    s=S();cu=lambda l:s.dots(l,'cream',4)
    if a==10:
        s.leg(C-5,F-4,F,'lil',None,-1,2);s.leg(C+1,F-4,F,'lil',None,1,2);hb=F-10
        s.poly([(C-6,hb),(C-9,F-3),(C+8,F-3),(C+9,F-6),(C+6,hb)],'rose')
        s.poly([(C-2,hb),(C-3,F-3),(C+3,F-3),(C+2,hb)],'cream');s.dots([(q,hb+3) for q in range(C-2,C+3)],'blue',3)
        cu([(C-4,hb+j) for j in range(1,7)]+[(C+4,hb+j) for j in range(1,7)])
        s.limb([(C-8,hb+1),(C-11,hb+3),(C-13,hb+6)],'rose',3);cu([(C-13+i,hb+8) for i in range(3)])
        s.limb([(C+6,hb+1),(C+9,hb+3),(C+11,hb+6)],'rose',3);cu([(C+11+i,hb+8) for i in range(3)])
        head(s,C,hb,16);face(s,C,hb,'grin');slept(s,C,hb)
    if a==15:
        s.leg(C-6,F-8,F,'lil',None,-1,3);s.leg(C+1,F-8,F,'lil',None,1,3);hb=F-15;x=C+1
        s.poly([(C-6,hb),(C-10,F-3),(C-4,F-3),(C-3,F-6),(C+4,F-6),(C+5,F-3),(C+11,F-3),(C+6,hb)],'rose')
        s.poly([(C-3,hb),(C-3,F-6),(C+4,F-6),(C+3,hb)],'cream');s.dots([(q,hb+j) for j in(3,6) for q in range(C-2,C+4)],'blue',3)
        s.limb([(C-7,hb+2),(C-9,hb+6),(C-6,hb+9)],'rose');s.limb([(C+6,hb+2),(C+8,hb+6),(C+5,hb+9)],'rose')
        cu([(C-4,hb+j) for j in range(1,11)]+[(C+4,hb+j) for j in range(1,11)]);cu([(C-8,hb+8),(C-7,hb+9),(C+8,hb+8),(C+7,hb+9)])
        s.limb([(C+10,F-6),(C+12,F-2),(C+15,F-1)],'cream',1)
        head(s,x,hb);face(s,x,hb,'wink');slept(s,x,hb)
    if a==20:
        s.leg(C-6,F-9,F,'lil','cream',-1,0);s.leg(C+1,F-9,F,'lil','cream',1,0);hb=F-17;x=C-1
        s.poly([(C-6,hb),(C-9,F-5),(C-4,F-5),(C-3,F-8),(C+4,F-8),(C+5,F-5),(C+12,F-6),(C+7,hb)],'rose')
        s.poly([(C-3,hb),(C-3,F-8),(C+4,F-8),(C+3,hb)],'cream');s.dots([(q,hb+j) for j in(3,6) for q in range(C-2,C+4)],'blue',3)
        s.poly([(C-6,hb-1),(C-6,hb+5),(C-4,hb+9),(C-3,hb+4),(C-3,hb-1)],'cream');s.poly([(C+6,hb-1),(C+7,hb+5),(C+5,hb+9),(C+4,hb+4),(C+4,hb-1)],'cream')
        s.limb([(C-8,hb+3),(C-10,hb+7),(C-8,hb+10)],'rose');s.limb([(C+8,hb+3),(C+10,hb+1),(C+11,hb-3)],'rose');s.hand(C+11,hb-5)   # a lazy wave
        cu([(C-9,hb+10),(C-8,hb+11),(C+11,hb-3),(C+12,hb-3)])
        s.limb([(C-8,F-7),(C-10,F-3),(C-12,F-2)],'cream',1)
        head(s,x,hb);face(s,x,hb,'easy');slept(s,x,hb)
    return s
# 4 THE WIND: his hair always blows one way
def wind(s,x,hb,n,r='cop'):
    s.poly([(x-6,hb-6),(x-8,hb-4),(x-10,hb-8),(x-9,hb-13),(x-5,hb-17),(x+2,hb-18),(x+8,hb-17),(x+11+n,hb-21),(x+13+n,hb-19),(x+8+n,hb-15),(x+15+n,hb-15),(x+16+n,hb-12),(x+7+n,hb-10),(x+12+n,hb-8),(x+12+n,hb-5),(x+5+n//2,hb-6),(x+7,hb-6),(x+6,hb-7),(x+2,hb-9),(x-2,hb-7)],r)
    for q in([(x-7,hb-9),(x-3,hb-14),(x+9+n,hb-16)],[(x-5,hb-8),(x+1,hb-12),(x+13+n,hb-12)]):strand(s,q,r,2)
    strand(s,[(x+3,hb-9),(x+8,hb-10),(x+10+n,hb-9)],r,1);strand(s,[(x-6,hb-12),(x-1,hb-16),(x+7,hb-15)],r,4);strand(s,[(x-7,hb-6),(x-5,hb-9)],r,4)
def Wind(a):
    s=S();T='plum'
    if a==10:
        s.leg(C-5,F-4,F,'cream',None,-1,2);s.leg(C+1,F-4,F,'cream',None,1,2);hb=F-10
        s.poly([(C-5,hb),(C-6,F-3),(C+5,F-3),(C+11,F-5),(C+7,F-7),(C+5,hb)],'plum');strand(s,[(C+2,hb+3),(C+5,F-5)],'plum',1)
        s.limb([(C-6,hb+2),(C-9,hb+4),(C-12,hb+1)],'plum');s.hand(C-13,hb-1);s.limb([(C+5,hb+2),(C+9,hb+3),(C+12,hb-1)],'plum');s.hand(C+13,hb-3)
        head(s,C,hb,16);face(s,C,hb,'grin',br='cop');wind(s,C,hb,1)
    if a==15:
        s.leg(C-6,F-8,F,'cream',None,-1,4);s.leg(C+1,F-8,F,'cream',None,1,3);hb=F-15;x=C-1
        s.poly([(C-5,hb),(C-6,F-6),(C+4,F-6),(C+12,F-8),(C+7,F-11),(C+5,hb)],'plum');strand(s,[(C+2,hb+4),(C+5,F-8)],'plum',1)
        s.limb([(C-6,hb+2),(C-8,hb+6),(C-5,hb+8)],'plum');s.limb([(C+5,hb+2),(C+6,hb+6),(C+3,hb+8)],'plum')
        head(s,x,hb);face(s,x,hb,'tongue',br='cop',look=-1);wind(s,x,hb,4)
    if a==20:
        s.leg(C-6,F-9,F,'cream',None,-1,2);s.leg(C+1,F-9,F,'cream',None,1,2);hb=F-17;x=C-1
        s.poly([(C-6,hb),(C-7,F-6),(C+4,F-6),(C+14,F-8),(C+8,F-12),(C+6,hb)],'plum');strand(s,[(C+2,hb+5),(C+8,F-9)],'plum',1);strand(s,[(C-1,hb+4),(C-1,F-7)],'plum',2)
        s.limb([(C-7,hb+3),(C-9,hb+7),(C-7,F-9)],'plum');s.hand(C-7,F-8);s.limb([(C+6,hb+3),(C+8,hb+7),(C+5,hb+9)],'plum')
        s.poly([(C-3,hb),(C,hb+4),(C+2,hb)],'skin')
        head(s,x,hb);wind(s,x,hb,8);face(s,x,hb,'easy',br='cop',look=-1)
    return s
# 5 THE WINGS: he made them himself
def curls(s,x,hb,r='hair',k=0):
    s.poly([(x-6,hb-7),(x-8,hb-4+k),(x-10,hb-6),(x-10,hb-10),(x-8,hb-13),(x-7,hb-16),(x-3,hb-16),(x,hb-18),(x+4,hb-17),(x+8,hb-15),(x+9,hb-12),(x+11,hb-10),(x+10,hb-6),(x+8,hb-4+k),(x+6,hb-7),(x+3,hb-7),(x+1,hb-8),(x-2,hb-7)],r)
    for a,b,l in((-7,-10,0),(-4,-13,0),(1,-14,0),(5,-12,1),(0,-10,0),(8,-9,1),(-4,-9,0)):
        hatch(s,[(x+a,hb+b),(x+a+1,hb+b+1),(x+a+2,hb+b+1),(x+a+3,hb+b)],r,1 if l else 2);hatch(s,[(x+a+1,hb+b-1),(x+a+2,hb+b-1)],r,3 if l else 4)
def ribs(s,c,ends):
    for e in ends:
        n=max(abs(e[0]-c[0]),abs(e[1]-c[1]),1)
        for i in range(n+1):
            x,y=round(c[0]+(e[0]-c[0])*i/n),round(c[1]+(e[1]-c[1])*i/n)
            if s.at(x,y) and s.at(x,y)[0] in('sea','gold','cream') :s.p(x,y,'sea',0)
def quiff(s,x,hb,r='hair',k=0):
    """pushed up off his face, like he's always just landed"""
    s.poly([(x-6,hb-6),(x-8,hb-4+k),(x-9,hb-5),(x-12,hb-6),(x-10,hb-8),(x-9,hb-12),(x-6,hb-15),(x-1,hb-16),(x+2,hb-18),(x+5,hb-17),(x+5,hb-15),(x+8,hb-13),(x+9,hb-9),(x+12,hb-8),(x+12,hb-5),(x+9,hb-6),(x+8,hb-4+k),(x+6,hb-7),(x+3,hb-8),(x,hb-7),(x-4,hb-8)],r)
    for q in([(x-1,hb-14),(x-5,hb-10)],[(x-6,hb-12),(x-10,hb-11)],[(x+1,hb-14),(x+4,hb-9)],[(x+5,hb-12),(x+10,hb-11)]):strand(s,q,r,2 if q[0][0]<x else 1)
    strand(s,[(x-3,hb-13),(x+1,hb-13)],r,4)
def wings(a):
    s=S()
    if a==10:
        hb=F-10;s.leg(C-5,F-4,F,'moss',None,-1,2);s.leg(C+1,F-4,F,'moss',None,1,2)
        for m in(-1,1):
            q=lambda x,y:(C+(x if m>0 else -x-1),y)
            tp=0 if m<0 else -4
            s.poly([q(5,hb+1),q(12,hb-3+tp),q(20,hb-5+tp),q(21,hb-1+tp),q(19,hb+4+tp),q(16,hb+2+tp//2),q(14,hb+7+tp//2),q(10,hb+4),q(7,hb+8),q(5,hb+6)],'sea')
            e=q(13,hb+1+tp//2);patch(s,min(e[0],e[0]+3*m),e[1]-1,max(e[0],e[0]+3*m),e[1]+2,'sea','gold')
            ribs(s,q(6,hb+2),[q(14,hb+6+tp//2)]);s.limb([q(6,hb+2),q(12,hb-1+tp),q(19,hb-4+tp)],'wood',1)
        s.poly([(C-5,hb),(C-6,F-3),(C+5,F-3),(C+4,hb)],'brick');s.dots([(C-3,hb+j) for j in(1,2,3)]+[(C+2,hb+j) for j in(1,2,3)],'boot',3)
        s.dots([(C-1,hb+2),(C,hb+2),(C-1,hb+4),(C,hb+4)],'brick',1)
        head(s,C,hb,16);face(s,C,hb,'grin');quiff(s,C,hb)
    if a==15:
        hb=F-15;x=C-1
        # folded on his back, tips up past the shoulders, tails near the ground
        s.poly([(C-5,hb+1),(C-13,hb-6),(C-15,hb),(C-12,hb+8),(C-13,F-3),(C-9,F-5),(C-6,F-2),(C-4,F-7)],'sea')
        s.poly([(C+4,hb+1),(C+13,hb-8),(C+15,hb-1),(C+12,hb+7),(C+14,F-4),(C+9,F-5),(C+6,F-2),(C+4,F-7)],'sea')
        patch(s,C-12,hb+1,C-9,hb+5,'sea','gold');patch(s,C+8,hb+6,C+11,hb+9,'sea','cream')
        ribs(s,(C-13,hb-4),[(C-8,F-5)]);ribs(s,(C+13,hb-6),[(C+9,F-5)])
        s.leg(C-6,F-7,F,'moss',None,-1,3);s.leg(C+1,F-7,F,'moss',None,1,3)
        s.poly([(C-5,hb),(C-5,F-6),(C+5,F-6),(C+4,hb)],'brick');s.dots([(C-3,hb+j) for j in range(1,8)]+[(C+3,hb+j) for j in range(1,8)],'boot',3)
        s.dots([(q,hb+4) for q in range(C-4,C+5)],'boot',3);s.limb([(C-6,hb+2),(C-7,hb+6),(C-5,hb+8)],'cream');s.limb([(C+5,hb+2),(C+7,hb+6),(C+5,hb+8)],'cream')
        head(s,x,hb);face(s,x,hb,'wink');quiff(s,x,hb)
    if a==20:
        hb=F-17;x=C
        # one is left: he wears it as half a cloak
        s.leg(C-6,F-9,F,'moss',None,-1,2);s.leg(C+1,F-9,F,'moss',None,1,2)
        s.poly([(C-6,hb),(C-6,F-7),(C+6,F-7),(C+6,hb)],'brick');s.dots([(C,hb+j) for j in range(4,10)],'brick',1)
        s.limb([(C-7,hb+3),(C-8,hb+7),(C-7,F-9)],'cream');s.hand(C-7,F-8)
        s.poly([(C-3,hb),(C+5,hb-1),(C+11,hb-5),(C+13,hb+1),(C+12,hb+6),(C+15,F-4),(C+10,F-6),(C+7,F-2),(C+4,F-6),(C+1,F-5),(C+1,hb+4)],'sea')
        patch(s,C+4,hb+4,C+8,hb+8,'sea','gold');strand(s,[(C+10,hb+2),(C+10,F-7)],'sea',1)
        s.limb([(C+7,hb+1),(C+12,hb-6),(C+11,hb-11)],'wood',1);s.limb([(C+12,hb-6),(C+16,hb-9)],'wood',1);s.dots([(C-5,hb+2),(C-4,hb+3),(C-3,hb+4),(C-2,hb+5),(C-1,hb+6),(C,hb+7)],'boot',3)
        head(s,x,hb);face(s,x,hb,'easy');quiff(s,x,hb,k=2)
    return s
# 6 THE JUMPER: comes undone as he goes
def stripe(s,frm,to,y0,n=2,gap=2,sl=0):
    for (x,y),(r,t) in list(s.g.items()):
        if r==frm and (y-y0+(abs(x-C)//5)*sl)%(n+gap)<n and y>=y0:s.p(x,y,to,t)
def thread(s,P):
    for (a,b),(c,d) in zip(P,P[1:]):
        n=max(abs(c-a),abs(d-b),1)
        for i in range(n+1):x,y=round(a+(c-a)*i/n),round(b+(d-b)*i/n);s.p(x,y-1,'brick',4);s.p(x,y,'brick',2)
def bed(s,x,hb,k=0):
    s.poly([(x-6,hb-6),(x-8,hb-4),(x-12,hb-7),(x-9,hb-9),(x-13,hb-13),(x-8,hb-13),(x-8,hb-18),(x-3,hb-15),(x+1,hb-20),(x+4,hb-15),(x+10,hb-17),(x+9,hb-12),(x+13,hb-10),(x+9,hb-8),(x+9,hb-4+k),(x+7,hb-5+k),(x+6,hb-7),(x+3,hb-8),(x-1,hb-6),(x-3,hb-8)],'hair')
    for q in([(x-6,hb-9),(x-10,hb-12)],[(x-3,hb-10),(x-6,hb-15)],[(x+1,hb-10),(x+1,hb-17)],[(x+4,hb-10),(x+8,hb-14)]):strand(s,q,'hair',2)
    strand(s,[(x-2,hb-14),(x+0,hb-17)],'hair',4)
def jump(a):
    s=S()
    if a==10:
        s.leg(C-5,F-4,F,'denim',None,-1,2);s.leg(C+1,F-4,F,'denim',None,1,2);hb=F-10
        s.poly([(C-6,hb-1),(C-9,F-3),(C-1,F-3),(C+9,F-3),(C+6,hb-1)],'brick')
        s.poly([(C-7,hb+1),(C-13,hb+4),(C-13,hb+10),(C-9,hb+10),(C-6,hb+6)],'brick');s.poly([(C+6,hb+1),(C+12,hb+3),(C+13,hb+9),(C+9,hb+9),(C+5,hb+6)],'brick')
        stripe(s,'brick','gold',hb+2)
        head(s,C,hb,16);face(s,C,hb,'grin')
        s.poly([(C-6,hb-1),(C-7,hb+2),(C+6,hb+2),(C+6,hb-1)],'brick')
        curls(s,C,hb);thread(s,[(C+6,F-2),(C+10,F),(C+14,F-1),(C+18,F),(C+22,F-1)])
    if a==15:
        s.leg(C-6,F-8,F,'denim','cream',-1,2);s.leg(C+1,F-8,F,'denim','cream',1,2);hb=F-15;x=C+1
        s.poly([(C-6,hb),(C-7,F-6),(C-3,F-7),(C+1,F-5),(C+4,F-7),(C+7,F-6),(C+6,hb)],'brick')
        s.limb([(C-7,hb+2),(C-10,hb+6),(C-10,hb+10)],'brick',3);s.limb([(C+6,hb+2),(C+9,hb+5),(C+6,hb+8)],'brick')
        stripe(s,'brick','gold',hb+2)
        head(s,x,hb);face(s,x,hb,'smirk');curls(s,x,hb)
        s.poly([(C-4,hb-1),(C-5,hb+1),(C+5,hb+1),(C+5,hb-1)],'brick');thread(s,[(C+1,F-5),(C+7,F-2),(C+10,F),(C+14,F-1),(C+17,F)])
    if a==20:
        s.leg(C-6,F-9,F,'denim','cream',-1,1);s.leg(C+1,F-9,F,'denim','cream',1,1);hb=F-17;x=C
        s.poly([(C-6,hb),(C-6,F-7),(C+6,F-7),(C+6,hb)],'cream');strand(s,[(C-1,hb+5),(C-1,F-8)],'cream',1)
        s.limb([(C-7,hb+3),(C-9,hb+6),(C-10,hb+9)],'cream')
        # one sleeve and a corner is all that's left
        s.poly([(C-4,hb),(C-2,hb+3),(C,hb+4),(C+2,hb+7),(C+4,hb+7),(C+7,hb+10),(C+7,hb+2),(C+6,hb)],'brick')
        s.limb([(C+7,hb+3),(C+10,hb+7),(C+9,hb+11)],'brick',3);stripe(s,'brick','gold',hb+2)
        # the rest, wound into a ball under his arm
        X,Y=C-14,hb+9
        s.blob({(X+i,Y+k) for i in range(-6,7) for k in range(-6,7) if i*i+k*k<=30},'gold')
        for q in([(X-4,Y-1),(X,Y-4)],[(X-4,Y+2),(X+3,Y-4)],[(X-2,Y+4),(X+4,Y-2)],[(X-3,Y-3),(X+1,Y+1)],[(X+1,Y+4),(X+4,Y+1)]):strand(s,q,'gold',1)
        for q in([(X-3,Y+1),(X+2,Y-4)],[(X-1,Y+3),(X+4,Y-1)]):
            strand(s,q,'gold',4)
        s.hand(X+4,Y)
        head(s,x,hb);face(s,x,hb,'wink');curls(s,x,hb,k=1)
        s.poly([(C-4,hb-1),(C-5,hb+1),(C+5,hb+1),(C+4,hb-1)],'brick');thread(s,[(C+7,hb+11),(C+5,F-4),(C-1,F-2),(C-7,F-1),(C-13,F-1),(C-15,hb+15)])
    return s
def solid(f):
    def g(a):
        s=f(a);hb=F-{10:10,15:15,20:17}[a]
        for _ in range(2):
            for y in range(hb-8,hb+4):
                for x in range(C-10,C+11):
                    if not s.at(x,y):
                        n=[s.at(x+i,y+j) for i,j in((1,0),(-1,0),(0,1),(0,-1))];n=[q for q in n if q]
                        if len(n)>=3:s.p(x,y,n[0][0],0)
        return s
    return g
OPT=[('1','The hood',hood),('2','The hat',Hat),('3','The gown',gown),('4','The wind',Wind),('5','The wings',wings),('6','The jumper',jump)]
OPT=[(n,t,solid(f)) for n,t,f in OPT]
if __name__=='__main__':
    o=Image.new('RGBA',(3*72*7,6*60*5),(233,225,205,255)) if 0 else Image.new('RGBA',(6*72*5,3*56*5),(233,225,205,255))
    for i,(_,_,f) in enumerate(OPT):
        for j,a in enumerate((10,15,20)):
            im=f(a).img().resize((360,300),0);o.alpha_composite(im,(i*360,j*280))
    o.convert('RGB').save('prev.png')
