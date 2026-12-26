from rend import *
import json
main=open('src/main.js','rb').read()
def meta(k):
    i=main.find(b'"%s": {'%k);d=json.loads(main[i+len(k)+4:main.find(b'}',i)+1]);return d
PM,MM=meta(b'heroPunch'),meta(b'heroMoves')
OW=np.array(Image.open('img/hero-day.png'));OP=np.array(Image.open('img/heroPunch-day.png'));OM=np.array(Image.open('img/heroMoves-day.png'))
c3=lambda s:tuple(int(s[i:i+2],16) for i in(0,2,4))
PANT={c3('1c1d27'):0,c3('222632'):1,c3('2b3241'):1,c3('2c3342'):1,c3('394253'):2,c3('3e495c'):3,c3('55647a'):4}
SHOE={c3('3c231b'):3,c3('23130d'):0,c3('241618'):1}
SATC={c3('2f1c11'),c3('835a37'),c3('a27448'),c3('5b3c24')}
def cell(A,w,h,f,d):return A[d*h:d*h+h,f*w:f*w+w]
def headoff(A,M,f,d):
    """how far the old head moved from standing, in this frame"""
    t=cell(OW,16,28,0,d)[1:13];c=cell(A,M['w'],M['h'],f,d);best=None
    for dy in range(-6,9):
        for dx in range(-9,10):
            y0,x0=M['oy']-27+1+dy,M['ox']-8+dx
            if y0<0 or x0<0 or y0+12>M['h'] or x0+16>M['w']:continue
            w=c[y0:y0+12,x0:x0+16];m=t[...,3]>0;sc=(w[m]==t[m]).all(1).sum()
            if best is None or sc>best[0]:best=(sc,dx,dy)
    return best[1],best[2],best[0]/(t[...,3]>0).sum()
def legs(A,M,f,d,cfg,hy,kick=False):
    """his legs and shoes in the same stance, in the new colours: {(x,y):c}, page coordinates"""
    c=cell(A,M['w'],M['h'],f,d);o={};shoe=[];sat=[];out_=[]
    hb=M['oy']-27+hy+15       # last row of the head
    for y in range(M['h']):
        for x in range(M['w']):
            p=tuple(int(v) for v in c[y,x])
            if not p[3] or y<=hb-(5 if kick and d in(1,6,7) else 1):continue
            q=p[:3];X,Y=x-M['ox']+C,y-M['oy']+CH+11
            if q in PANT:o[X,Y]=cfg['pants'][PANT[q]]
            elif q in SHOE and (y>hb+3 or kick and d in(1,6,7) and q!=c3('241618')):o[X,Y]=cfg['shoe'][SHOE[q]];shoe.append((X,Y)) if SHOE[q]==3 else out_.append((X,Y))
            elif q in SATC:sat.append((X,Y))
    if shoe:
        lo,hi=min(x for x,y in shoe),max(x for x,y in shoe);bot=max(y for x,y in shoe)
        for X,Y in sat:
            if lo<=X<=hi and Y<=bot-2 and any((X+a,Y+2) in o or (X+a,Y+1) in o for a in(-1,0,1)):o[X,Y]=cfg['pants'][1]
        for k in out_:
            if not lo-1<=k[0]<=hi+1:o.pop(k,None)
    # loose specks (bits of the old satchel) go
    left=set(o)
    while left:
        st=[left.pop()];comp=set(st)
        while st:
            x,y=st.pop()
            for a in(-1,0,1):
                for b in(-1,0,1):
                    if (x+a,y+b) in left:left.discard((x+a,y+b));st.append((x+a,y+b));comp.add((x+a,y+b))
        if len(comp)<7:
            for k in comp:o.pop(k)
    return o
def limb(s,a,b,r,cfg,fist=4,skinfrom=None,trim=None):
    """a sleeve from shoulder a to fist b (page coordinates), with an outline and light from above"""
    n=max(abs(b[0]-a[0]),abs(b[1]-a[1]),1);core={}
    L=np.hypot(b[0]-a[0],b[1]-a[1])
    for i in range(n*2+1):
        t=i/(n*2);x,y=a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t
        d=t*L
        if L-d<2.2 and L>3:continue
        rr=r if skinfrom is None or d<skinfrom else trim if d<skinfrom+1.2 else SKT
        for ox in(-1,0,1):
            for oy in(-1,0,1):
                if abs(ox)+abs(oy)==2 and i in(0,):continue
                k=(int(np.floor(x+.5))+ox,int(np.floor(y+.5))+oy);core.setdefault(k,rr) if rr is r else core.__setitem__(k,rr)
    out={}
    for (x,y),rr in core.items():
        for ax,ay in((1,0),(-1,0),(0,1),(0,-1)):
            if (x+ax,y+ay) not in core:out[x+ax,y+ay]=rr[0]
    for k,c in out.items():s.p(*k,c)
    for (x,y),rr in core.items():
        s.p(x,y,rr[4 if (x,y-1) not in core else 2 if (x,y+1) not in core else 3])
    # fist
    x0,y0=b[0]-fist//2,b[1]-(fist-1)//2-0;hgt=fist-1 if fist>3 else 3
    F={(x0+i,y0+j) for i in range(fist) for j in range(hgt)}
    for (x,y) in F:
        for ax,ay in((1,0),(-1,0),(0,1),(0,-1)):
            if (x+ax,y+ay) not in F:s.p(x+ax,y+ay,SKT[0])
    for (x,y) in F:s.p(x,y,SKT[4 if y==y0 else 3 if y<y0+hgt-1 else 2])
    if fist>3:
        for i in range(1,fist,2):s.p(x0+i,y0+hgt-1,SKT[1])
P2=lambda x,y:(C+x,CH+11+y)
GUARD={ # where the resting fist sits: (shoulder, fist) for his right arm R and left arm L, per direction
 0:dict(R=((-6,-8),(-4,-7)),L=((6,-8),(4,-7))),1:dict(R=((6,-8),(6,-7)),L=((-6,-8),(-6,-7))),
 2:dict(R=((-1,-8),(-6,-8)),L=((1,-8),(-4,-6))),3:dict(R=((-1,-8),(4,-6)),L=((1,-8),(6,-8))),
 4:dict(R=((-6,-8),(-6,-7)),L=((5,-8),(2,-7))),5:dict(R=((-6,-8),(-3,-7)),L=((6,-8),(5,-7))),
 6:dict(R=((6,-8),(5,-6)),L=((-6,-8),(-7,-7))),7:dict(R=((6,-8),(7,-7)),L=((-6,-8),(-5,-6)))}
def fight(no,h,kind,f,d):
    cfg=CFG[no];A,M=(OP,PM) if kind=='p' else (OM,MM);v=VIEW[d];s=G()
    hx_,hy_,sc=headoff(A,M,f,d)
    m=M['meta'][d][f];kick=kind=='m' and f in(2,3,4)
    arm_='R' if kind=='p' or f==5 else 'L' if not kick else None
    if arm_ and d not in(2,3) and abs(m[0])>=2:arm_=min('RL',key=lambda q:abs(GUARD[d][q][0][0]-m[0]))   # the arm is the one whose shoulder it comes from
    dn=min(hy_,3);bx=int(np.trunc(hx_/2)) if v not in('l','r') else hx_ if abs(hx_)<3 else hx_-int(np.sign(hx_))
    lg=legs(A,M,f,d,cfg,hy_,kick)
    tied=cfg.get('tied');kw=dict(skinfrom=2.6,trim=cfg['trim']) if tied else {}
    def arms():
        for side in('R','L'):
            if side==arm_:continue
            a,b=GUARD[d][side]
            if kick:a,b=(a[0],a[1]-1),(b[0]-(1 if d==3 else -1 if d==2 else 0),b[1]-2)
            limb(s,(P2(*a)[0]+bx,P2(*a)[1]+dn),(P2(*b)[0]+bx,P2(*b)[1]+dn),cfg[side],cfg,3,**kw)
        if arm_:
            a=P2(m[0],m[1]);b=P2(m[2],m[3]);limb(s,a,b,cfg[arm_],cfg,4,**kw)
    paste(s,lg)
    up=v in('b','ul','ur')
    if up:arms()
    t=G();torso(t,cfg,v,dn);paste(s,t.g,bx,0)
    foot=P2(m[2],m[3]);kl={}
    if kick:kl={k:c for k,c in lg.items() if k[1]<CH+9 or abs(k[0]-foot[0])<4}
    if up:paste(s,kl)
    paste(s,headpix(v,cfg,h),hx_,hy_)
    if not up:arms();paste(s,kl)
    if kick and up and f==3:                    # the foot at full stretch from behind: his shoe, sole towards us
        S=cfg['shoe'];sd=1 if foot[0]>C else -1;ox,oy=foot[0]-sd,foot[1]+1
        for (x,y),q in {(a,b):(0 if a in(-2,2) or b in(-2,2) else 3 if b==-1 else 1 if (a,b)==(0,0) else 2) for a in range(-2,3) for b in range(-2,3) if abs(a)+abs(b)<4}.items():s.p(ox+x,oy+y,S[q])
    return s,sc
def fsheet(no,hi,kind):
    M=PM if kind=='p' else MM;o=Image.new('RGBA',(CW[kind][0]*6,CW[kind][1]*8));w=[]
    for d in range(8):
        for f in range(6):
            s,sc=fight(no,H[hi][1],kind,f,d);o.paste(image(s,*CW[kind]),(f*CW[kind][0],d*CW[kind][1]));w.append(sc)
    return o,min(w)
def kneel(no,h,f):
    """down on one knee facing left, a hand out to the dog"""
    cfg=CFG[no];s=G();dn=3;p,sh=cfg['pants'],cfg['shoe']
    for x in range(C-4,C+7):
        for y in(CH+9,CH+10,CH+11):
            s.p(x,y,p[0] if y==CH+11 or x in(C-4,C+6) else p[3 if y==CH+9 else 2])
    for x in range(C+5,C+10):
        for y in(CH+9,CH+10,CH+11):s.p(x,y,sh[0] if y==CH+11 or x in(C+5,C+9) else sh[3 if y==CH+9 else 2])
    t=G();torso(t,dict(cfg,tied=None) if False else cfg,'l',dn-1);paste(s,t.g,0,0)
    paste(s,headpix('l',cfg,h),-1,dn)
    kw=dict(skinfrom=2.6,trim=cfg['trim']) if cfg.get('tied') else {}
    a=P2(0,-6);b=P2(*((-12,-5),(-15,-3),(-13,-3))[f]);limb(s,a,b,cfg['L'],cfg,3,**kw);return s
KW=(38,30,24,28)
def ksheet(no,hi):
    o=Image.new('RGBA',(KW[0]*3,KW[1]))
    for f in range(3):o.paste(image(kneel(no,H[hi][1],f),*KW),(f*KW[0],0))
    return o
CW={'p':(38,38,19,34),'m':(44,42,22,35)}
if __name__=='__main__':
    k=4;os.makedirs('out',exist_ok=True)
    for no in five:
        hi=NOW[no];walksheet(no,hi).save(f'out/walk{no}.png')
        for t in 'pm':fsheet(no,hi,t)[0].save(f'out/{"punch" if t=="p" else "moves"}{no}.png')
        ksheet(no,hi).save(f'out/kneel{no}.png')
    B=Image.new('RGBA',(12*44*k//2,8*42*k),(110,130,110,255));B=Image.new('RGBA',(44*9*k,42*8*k),(110,130,110,255))
    p=Image.open('out/punch8.png');m=Image.open('out/moves6.png');p2=Image.open('out/punch2.png')
    for d in range(8):
        for i,(sh,f,w,h) in enumerate(((p,0,38,38),(p,2,38,38),(p,5,38,38),(p2,1,38,38),(p2,4,38,38),(m,0,44,42),(m,2,44,42),(m,3,44,42),(m,5,44,42))):
            B.alpha_composite(sh.crop((f*w,d*h,f*w+w,d*h+h)).resize((w*k,h*k),0),(i*44*k,d*42*k))
    B.save('g3.png');Image.open('out/kneel3.png').resize((38*3*6,180),0).save('g4.png')
