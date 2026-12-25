"""Painting kit for the arenas. 1 art pixel = 4 world units. Shapes are hard-edged and drawn at size;
gradients go through short colour ramps with a light ordered dither; soft light is kept in separate smooth layers."""
import numpy as np, random
from PIL import Image, ImageDraw, ImageFilter
B4=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])/16+1/32
def hx(h): h=h.lstrip('#'); return np.array([int(h[i:i+2],16) for i in(0,2,4)],np.float32)
def bay(h,w): return np.tile(B4,(h//4+1,w//4+1))[:h,:w]
def grid(h,w): return np.mgrid[0:h,0:w].astype(np.float32)
def noise(h,w,sy,sx,rng,octv=4):
    """soft value noise, 0..1"""
    out=np.zeros((h,w),np.float32);amp=1;tot=0
    for _ in range(octv):
        gh,gw=max(2,int(h/sy)+2),max(2,int(w/sx)+2)
        im=Image.fromarray((rng.random((gh,gw))*255).astype(np.uint8)).resize((w,h),Image.BICUBIC)
        out+=np.asarray(im,np.float32)/255*amp;tot+=amp;amp*=.5;sy=max(1.5,sy/2);sx=max(1.5,sx/2)
    return out/tot
def blur(a,r):
    """blur a 0..1 field"""
    return np.asarray(Image.fromarray(np.clip(a*255,0,255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r)),np.float32)/255
class L:
    """a layer: rgb + hard alpha"""
    def __init__(s,w,h,bg=None):
        s.w,s.h=w,h;s.c=np.zeros((h,w,3),np.float32);s.a=np.zeros((h,w),bool);s.b=bay(h,w);s.o=np.ones((h,w),np.float32)
        if bg is not None:s.c[:]=hx(bg);s.a[:]=True
    def rect(s,x,y,w,h,col):
        x0,y0,x1,y1=[int(round(v)) for v in(max(0,x),max(0,y),min(s.w,x+w),min(s.h,y+h))]
        if x1>x0 and y1>y0:s.c[y0:y1,x0:x1]=hx(col) if isinstance(col,str) else col;s.a[y0:y1,x0:x1]=True
    def px(s,x,y,col):s.rect(x,y,1,1,col)
    def mask(s,fn):
        im=Image.new('1',(s.w,s.h));fn(ImageDraw.Draw(im));return np.asarray(im,bool)
    def fill(s,m,col):s.c[m]=hx(col) if isinstance(col,str) else col;s.a|=m
    def poly(s,pts,col):m=s.mask(lambda d:d.polygon([tuple(p) for p in pts],fill=1));s.fill(m,col);return m
    def line(s,pts,col,w=1):m=s.mask(lambda d:d.line([tuple(p) for p in pts],fill=1,width=w));s.fill(m,col);return m
    def cut(s,m):s.a&=~m
    def ramp(s,f,cols,m=None,d=.8):
        """map a 0..1 field onto a colour ramp; d = how much dither (0 = clean bands)"""
        n=len(cols);v=np.clip(np.floor(np.clip(f,0,1)*(n-1)+.5+(s.b-.5)*d),0,n-1).astype(int)
        out=np.stack([hx(c) for c in cols])[v]
        if m is None:s.c[:]=out;s.a[:]=True
        else:s.c[m]=out[m];s.a|=m
    def tint(s,f,col,m=None,n=8,d=.8):
        """move toward a colour by a stepped amount (fog, light on a surface)"""
        q=np.clip(np.floor(np.clip(f,0,1)*n+.5+(s.b-.5)*d),0,n)/n
        if m is not None:q=q*m
        s.c+=(hx(col)-s.c)*q[...,None]
    def add(s,f,col,m=None,n=10,d=.8):
        q=np.clip(np.floor(np.clip(f,0,1)*n+.5+(s.b-.5)*d),0,n)/n
        if m is not None:q=q*m
        s.c+=hx(col)*q[...,None]
    def img(s):
        a=np.dstack([np.clip(s.c,0,255),s.a*s.o*255.]).astype(np.uint8);a[~s.a]=0;return Image.fromarray(a,'RGBA')
    def blit(s,o,x,y):
        x,y=int(x),int(y);x0,y0=max(0,x),max(0,y);x1,y1=min(s.w,x+o.w),min(s.h,y+o.h)
        if x1<=x0 or y1<=y0:return
        sa=o.a[y0-y:y1-y,x0-x:x1-x];s.c[y0:y1,x0:x1][sa]=o.c[y0-y:y1-y,x0-x:x1-x][sa];s.a[y0:y1,x0:x1]|=sa
def light(f,col):
    """smooth light layer: colour with alpha, drawn with 'lighter' in the toy"""
    h,w=f.shape;out=np.zeros((h,w,4),np.uint8);out[...,:3]=hx(col).astype(np.uint8) if isinstance(col,str) else np.clip(col,0,255).astype(np.uint8)
    out[...,3]=(np.clip(f,0,1)*255).astype(np.uint8);return Image.fromarray(out,'RGBA')

def tower(l,cx,base,tiers,rng,pal,fog=0.,lit=.3,up='#5fd8ff',crown='spire',bay_w=4,rim=.5,glow_to=.5,warm=('#ffb347','#ffd27a','#e0862e'),cool='#7fe8ff',beacon=True,side=.3,fins=True,dim=9999,deep='#3f7dff'):
    """deco skyscraper seen a little from one side: a front face with piers and a black side face.
    tiers = [(half width, top y)] widest first. Light comes from below and washes up off each setback."""
    H,W=l.h,l.w;yy,xx=grid(H,W);dark,mid,edge=[hx(p) for p in pal];black=dark*.55
    whole=np.zeros((H,W),bool);top_all=min(t[1] for t in tiers);sd=1 if cx<W/2 else -1
    colr=rng.random(W+8);flo=rng.random(H+8)
    for i,(hw,ty) in enumerate(tiers):
        bot=base if i==0 else tiers[i-1][1]
        m=(np.abs(xx+.5-cx)<hw)&(yy>=ty)&(yy<bot)
        fs=(xx+.5-cx)*sd>hw*(1-2*side)           # the face turned away
        rx=((xx-np.floor(cx-hw)).astype(int))%bay_w
        l.fill(m,dark);l.c[m&(rx==0)]=mid;l.c[m&fs]=black
        l.c[m&fs&(rx==0)]=dark*.8
        cor=np.abs((xx+.5-cx)*sd-hw*(1-2*side))<.6;l.c[m&cor]=mid*1.15
        l.c[m&(yy<ty+1)]=edge;l.c[m&(yy<ty+1)&fs]=mid
        l.c[m&(yy>=ty+2)&(yy<ty+3)]=black
        # corner piers stand up past the setback
        for px in(cx-hw,cx+hw-2):l.rect(px,ty-3,2,3,dark);l.rect(px,ty-3,2,1,edge)
        whole|=m
        if i>0 and up:
            hgt=max(6,(bot-ty)*.8);k=np.clip(1-(bot-yy)/hgt,0,1);fin=(rx!=0)
            l.tint(k**1.7*(.75-.45*fog),up,m&fin&~fs,n=6,d=.6);l.tint(k**2*(.28),deep,m&fs,n=5,d=.6)
        if fins and up and hw>7 and bot-ty>16:      # one lit seam up the middle of the front face
            fx0=int(cx-sd*hw*side);k=np.clip(1-(bot-yy)/(bot-ty),0,1)
            l.tint((.25+.6*k)*(1-fog*.5),up,m&(np.abs(xx-fx0)<.6),n=6,d=.3)
        for wx in range(int(cx-hw)+2,int(cx+hw)-2,bay_w):
            sidew=(wx+.5-cx)*sd>hw*(1-2*side)-1
            for wy in range(int(ty)+5,int(bot)-3,4):
                if not(0<=wx<W and 0<=wy<H):continue
                p=lit*(3. if colr[wx]>.8 else .4)*(2.2 if flo[wy]>.88 else .7)*(.5 if sidew else 1)
                if rng.random()<p*np.clip((dim-wy)/50,0,1):
                    c=hx(warm[int(rng.integers(len(warm)))]) if rng.random()<.86 else hx(cool)
                    l.rect(wx,wy,min(2,bay_w-2) if not sidew else 1,2 if bay_w>3 else 1,(c*(1-fog*.6)+hx('#4a4fd0')*fog*.5)*(.6+.4*rng.random()))
    if up:                                          # light from the deep on the lower part
        k=np.clip((yy-(base-(base-top_all)*glow_to))/((base-top_all)*glow_to),0,1)
        l.tint(k**1.8*.55,deep,whole,n=8,d=.6);l.tint(np.clip(k*1.6-.75,0,1)**1.4*.8,up,whole,n=8,d=.6)
        e=whole&~np.roll(whole,1,1)|whole&~np.roll(whole,-1,1)
        l.tint(np.clip(rim*(.25+.75*np.clip((yy-top_all)/max(1,base-top_all),0,1)),0,1),up,e,n=8,d=0)
    hw,ty=tiers[-1]
    if crown=='spire':
        h=int(hw*2.6+10)
        for k in range(h):
            r=max(.5,hw*.6*(1-k/h)**2.2);l.rect(cx-r,ty-k,max(1,2*r),1,dark if k%5 else mid)
        if beacon:l.rect(cx-.5,ty-h-1,1,2,'#ff3a4a')
    elif crown=='step':
        y=ty
        for r,h in((hw*.72,7),(hw*.46,8),(hw*.24,9)):
            y-=h;l.rect(cx-r,y,2*r,h,dark);l.rect(cx-r,y,2*r,1,edge);l.rect(cx+(r*.35 if sd>0 else -r),y+1,r*.65,h-1,black)
            for k in range(int(cx-r)+1,int(cx+r)-1,3):l.rect(k,y+1,1,h-1,mid)
        l.rect(cx-.5,y-12,1,12,mid)
        if beacon:l.rect(cx-.5,y-13,1,1,'#ff3a4a')
    elif crown=='fan':                              # stepped sunburst crown, lit from inside
        for r,c in[(hw*1.05,black),(hw*.92,edge),(hw*.84,dark),(hw*.6,edge),(hw*.52,dark)]:
            l.fill((np.hypot(xx+.5-cx,(yy-ty)*.62)<r)&(yy<ty),c)
        for k in range(1,8):
            a=np.pi*k/8;l.line([(cx,ty-1),(cx+np.cos(a)*hw*.84,ty-np.sin(a)*hw*1.35)],mid)
        l.rect(cx-1,ty-hw*1.6-14,2,16,dark)
        if beacon:l.rect(cx-1,ty-hw*1.6-16,2,2,'#ff3a4a')
    elif crown=='mast':
        l.rect(cx-1,ty-30,2,30,dark);l.rect(cx-3,ty-12,6,12,dark);l.rect(cx-3,ty-12,6,1,edge);l.rect(cx-4,ty-20,8,1,mid)
        if beacon:l.rect(cx-1,ty-32,2,2,'#ff3a4a')
    return whole
def beam(H,W,x,y,ang,length,w0,w1,a):
    """soft searchlight as a field"""
    yy,xx=grid(H,W);dx,dy=np.sin(ang),-np.cos(ang);t=(xx-x)*dx+(yy-y)*dy;n=np.abs(-(xx-x)*dy+(yy-y)*dx)
    r=w0+(w1-w0)*np.clip(t/length,0,1);return np.clip(1-n/np.maximum(r,1),0,1)**.8*np.clip(1-t/length,0,1)**1.3*(t>0)*a
def cracks(w,h,rng,n,depth=1.,x0=6,x1=None,wide=1):
    """jagged cracks running down through a slab: returns (core mask, opening mask)"""
    x1=x1 or w-6;im=Image.new('L',(w,h));d=ImageDraw.Draw(im);im2=Image.new('L',(w,h));d2=ImageDraw.Draw(im2)
    xs=np.linspace(x0,x1,n+2)[1:-1]+rng.uniform(-6,6,n)
    for x in xs:
        y=0;p=[(x,0)];side=rng.choice([-1,1]);ln=h*depth*rng.uniform(.75,1.1)
        while y<ln:
            st=rng.uniform(1.5,4.5);side=-side;x+=side*rng.uniform(1.5,5);y+=st;p.append((x,y))
            if rng.random()<.35:
                bx,by=x,y;q=[(bx,by)];s2=rng.choice([-1,1])
                for _ in range(int(rng.integers(2,4))):bx+=s2*rng.uniform(2,6);by+=rng.uniform(-.5,3);q.append((bx,by))
                d.line(q,fill=140)
        d.line(p,fill=255)
        if wide>1:
            for a,b in zip(p[:-1],p[1:]):
                k=1-a[1]/max(1,ln);ww=wide*max(.2,k);d2.polygon([(a[0]-ww,a[1]),(a[0]+ww,a[1]),(b[0]+ww*.7,b[1]+1),(b[0]-ww*.7,b[1]+1)],fill=255)
    return np.asarray(im,np.float32)/255,np.asarray(im2)>0

def seams(w,h,rng,n,m0=14):
    """where a floor will come apart: n jagged lines, top to bottom, kept off the ends"""
    xs=np.linspace(0,w,n+2)[1:-1]+rng.uniform(-w/(n+2)*.28,w/(n+2)*.28,n);out=[]
    for x in xs:
        p=[(x,0)];y=0;sd=rng.choice([-1,1])
        while y<h:
            y=min(h,y+rng.uniform(2.5,6));sd=-sd if rng.random()<.8 else sd;x+=sd*rng.uniform(1.5,5);p.append((x,y))
        out.append(p)
    return out
def seam_x(p,h):
    ys=[q[1] for q in p];xs=[q[0] for q in p];return np.interp(np.arange(h)+.5,ys,xs)
def states(base,top,rng,n,core='#f4ffff',hot='#5fd8ff',edge='#ff6bd0',core1='#a6ecff',hot1='#2f86d8'):
    """whole -> cracked -> giving way, all from the same seams, so the crack you see is the break you get.
    base: an L whose walkable surface is at row `top`. Returns dict of images + falling pieces."""
    H,W=base.h,base.w;yy,xx=grid(H,W);bh=H-top;S=seams(W,bh,rng,n);X=np.stack([np.concatenate([np.full(top,seam_x(p,bh)[0]),seam_x(p,bh)]) for p in S])
    solid=base.a.copy()
    # --- cracked
    c=L(W,H);c.blit(base,0,0);line=np.zeros((H,W),bool);fine=np.zeros((H,W),bool)
    im=Image.new('1',(W,H));d=ImageDraw.Draw(im);im2=Image.new('1',(W,H));d2=ImageDraw.Draw(im2)
    for p in S:
        d.line([(x,y+top) for x,y in p],fill=1)
        for q in p[1:]:
            if rng.random()<.34:
                x,y=q[0],q[1]+top;sd=rng.choice([-1,1]);b=[(x,y)]
                for _ in range(int(rng.integers(2,5))):x+=sd*rng.uniform(3,7);y+=rng.uniform(-1.5,2.6);b.append((x,max(top,y)))
                d2.line(b,fill=1)
    line=np.asarray(im)&solid;fine=np.asarray(im2)&solid
    around=(np.roll(line,1,1)|np.roll(line,-1,1))&solid
    c.tint(blur((line|fine).astype(np.float32),3)*1.7,hot1,solid,n=6,d=.6)
    c.fill(around,hot1);c.fill(fine,hot1);c.fill(line,core1)
    g1=blur((line*1.+fine*.5),5)*2.6
    # --- giving way: the seams open, the pieces sag a little
    b=L(W,H);lab=np.zeros((H,W),int)
    for i in range(len(S)):lab+=(xx+.5>X[i][:,None])
    gap=np.zeros((H,W),bool);k=(yy-top)/max(1,bh)
    for i in range(len(S)):gap|=np.abs(xx+.5-X[i][:,None])<1.6+rng.uniform(.4,1.6)*(1-k)
    pieces=[]
    for i in range(len(S)+1):
        m=(lab==i)&solid&~gap
        if not m.any():continue
        dy=0 if i in(0,len(S)) else int(rng.integers(0,3));pc=L(W,H);pc.a=m.copy();pc.c=base.c.copy()
        e=m&(~np.roll(m,1,1)|~np.roll(m,-1,1)|~np.roll(m,2,1)|~np.roll(m,-2,1))
        near=np.zeros((H,W),bool)
        for q in(i-1,i):
            if 0<=q<len(S):near|=np.abs(xx+.5-X[q][:,None])<6
        pc.tint(blur((gap&solid).astype(np.float32),4)*1.5,hot,m,n=6,d=.6)
        e1=m&near&(np.roll(~m,1,1)|np.roll(~m,-1,1));e2=m&near&~e1&(np.roll(e1,1,1)|np.roll(e1,-1,1))
        pc.c[e1]=hx(core);pc.c[e2]=hx(edge if i%2 else hot)
        b.blit(pc,0,dy);ys,xs=np.where(m);pieces.append((pc,(xs.min(),ys.min(),xs.max()+1,ys.max()+1)))
    g2=blur((gap&solid).astype(np.float32),7)*2.4
    low=np.where(yy<top,.3,1.)*np.clip((yy-top+9)/9,0,1)          # keep the light under the feet, not over the fighters
    g1*=low;g2*=low
    # falling pieces, side by side on one sheet
    sw=sum(q[1][2]-q[1][0]+1 for q in pieces);sheet=Image.new('RGBA',(sw,H));x=0;boxes=[]
    for pc,_ in pieces:pc.c*=.66                                    # a falling piece is dim, so nobody tries to land on it
    for pc,(x0,y0,x1,y1) in pieces:sheet.paste(pc.img().crop((x0,y0,x1,y1)),(x,0));boxes.append([int(x),0,int(x1-x0),int(y1-y0),int(x0),int(y0)]);x+=x1-x0+1
    return dict(whole=base.img(),cracked=c.img(),broken=b.img(),g1=light(g1,hot1),g2=light(g2,hx(hot)*(1-np.clip(blur((gap&solid&(np.sin(xx*.05)>0)).astype(np.float32),9)*2.4,0,1)[...,None])+hx(edge)*np.clip(blur((gap&solid&(np.sin(xx*.05)>0)).astype(np.float32),9)*2.4,0,1)[...,None]),bits=sheet),dict(top=top,boxes=boxes)
