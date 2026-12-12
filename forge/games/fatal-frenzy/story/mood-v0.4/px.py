import numpy as np, sys
from PIL import Image
W,H=320,180
OUT=sys.argv[1]
def hx(h): h=h.lstrip('#'); return np.array([int(h[i:i+2],16) for i in (0,2,4)],np.uint8)
FIG=[
"......##........",".....####.......",".....####.......",".....####.......","......##........",".....####.......",
"....######......","...########.....","...#########....","...##.######....","..##..######....","..##..######....",
"..#...######.#..","..#...#######...","......#######...",".....########...",".....#########..","....##########..",
"....###########.","....####.######.","...#####..#####.","...####....####.","..#####.....###.","..####.......##.",
"..####.........#","..###...........","..###....##.....","..###....##.....","..##.....##.....","..##.....##.....",
"..##.....##.....","..##......##....","..##......##....","..##......##....","..##.......##...",".###.......###..",".####......####.",]
BAYER=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])/16.0

def render(seed,P):
    rnd=np.random.default_rng(seed)
    img=np.zeros((H,W),np.int16)  # palette index
    # palette indices
    SKY0,SKY1,SKY2,T0,T1,T2,T3,WIN,BEAM,E0,E1,E2,E3,RED=range(14)
    pal=[hx(P[k]) for k in ['sky0','sky1','sky2','t0','t1','t2','t3','win','beam','e0','e1','e2','e3','red']]
    yy,xx=np.mgrid[0:H,0:W]
    # sky: banded with dither
    t=yy/H
    img[:]=np.where(t+BAYER[yy%4,xx%4]*0.12<0.45,SKY0,np.where(t+BAYER[yy%4,xx%4]*0.12<0.75,SKY1,SKY2))
    # searchlight beams from street, hard 1-colour wedges
    for bx,ang in [(40,0.42),(285,-0.4),(160,0.0)]:
        for y in range(H):
            cx=bx+ang*(H-y); half=1+ (H-y)*0.05
            x0,x1=int(cx-half),int(cx+half)
            seg=img[y,max(0,x0):max(0,min(W,x1))]
            seg[(seg==SKY1)|(seg==SKY0)|(seg==SKY2)]=BEAM
    # worm's-eye towers converging to a vanishing point high above
    VX,VY=160,-330; STREET=168
    def xat(xb,y): return VX+(xb-VX)*(y-VY)/(STREET-VY)
    towers=[]
    # far to near: (bottom x0, bottom x1, top y, layer)
    spec=[(118,138,58,0),(176,196,50,0),(146,168,40,0),(92,110,66,0),(206,224,62,0),
          (60,96,28,1),(226,262,22,1),(132,178,8,1),
          (-40,40,-10,2),(286,366,-14,2)]
    for (b0,b1,top,lay) in spec:
        lit=[0.55,0.75,1.0][lay]
        # stepped deco crown: widths shrink at setbacks near the top
        steps=[(top,0.0),(top+18,0.0)]
        for y in range(max(0,top-30),STREET+1):
            x0=xat(b0,y); x1=xat(b1,y)
            w=x1-x0
            # setbacks: above top+18 inset 12%, above top+6 inset 28%, spire above top
            if y<top-18:
                ins=0.47
            elif y<top-6: ins=0.30
            elif y<top: ins=0.14
            else: ins=0.0
            if y<top-18 and abs((x0+x1)/2-(x0+x1)/2)>0: pass
            a=int(round(x0+w*ins)); b=int(round(x1-w*ins))
            if y<top-26: a=int((x0+x1)/2)-1; b=a+2   # spire
            a=max(a,0); b=min(b,W)
            if b<=a: continue
            # up-light: bright near street, hard bands, dithered edges
            u=((y-(top-30))/(STREET-(top-30)))**2.2*lit
            d=BAYER[y%4,np.arange(a,b)%4]*0.10
            idx=np.where(u+d>0.62,T3,np.where(u+d>0.40,T2,np.where(u+d>0.20,T1,T0)))
            img[y,a:b]=idx
            # ribs: vertical lines converging (every ~5 px at the base)
            n=max(2,int((b1-b0)/6))
            for k in range(1,n):
                rx=int(round(xat(b0+(b1-b0)*k/n,y)))
                if a<rx<b and y>=top:
                    img[y,rx]= T0 if u<0.4 else T1
            # lit edge (rim) on both sides
            if u>0.15: img[y,a]=T3; img[y,b-1]=T2
            # setback ledge lines catch light
            if y in (top,top-6,top-18): img[y,a:b]=T3 if u>0.05 else T2
        # windows: sparse amber in the upper shadow
        for _ in range(int((b1-b0)*1.2)):
            y=int(rnd.integers(max(0,top+4),STREET-30));
            fx=rnd.random(); x=int(round(xat(b0+(b1-b0)*fx,y)))
            if 0<=x<W and img[y,x] in (T0,T1) and rnd.random()<0.35: img[y,x]=WIN
        # aircraft warning light
        if top>-20:
            cy=top-30 if top-30>=0 else None
            if cy is not None: img[cy,int(xat((b0+b1)/2,cy))]=RED
        towers.append((b0,b1,top,lay))
    # skybridges between near towers, undersides lit
    for (y,xa,xb) in [(118,60,250),(78,90,230),(140,20,300)]:
        a=int(xat(xa,y)); b=int(xat(xb,y))
        img[y-3:y,max(0,a):min(W,b)]=T0; img[y,max(0,a):min(W,b)]=T3; img[y-1,max(0,a):min(W,b):3]=T1
    # street: broken pavement, black slabs
    img[STREET:,:]=T0
    # energy: flat, wobbly, hard-edged psychic flames rising from the cracks
    E=np.zeros((H,W))
    for _ in range(24):
        cx=rnd.integers(0,W)
        if 128<cx<188: continue
        base=STREET+rnd.integers(0,10); hgt=rnd.integers(14,64); w0=rnd.integers(6,14); ph=rnd.random()*6
        ys=np.arange(H)
        prog=(base-ys)/hgt
        valid=(prog>=-0.15)&(prog<=1)
        for y in ys[valid]:
            p=max(0,prog[y])
            ccx=cx+np.sin(p*5+ph)*6*p
            wid=w0*(1-p)**0.8+1
            dx=np.abs(np.arange(W)-ccx)/wid
            v=np.clip(1-dx,0,1)*(1-p*0.8)
            E[y]=np.maximum(E[y],v)
    # glowing cracks in the street
    for _ in range(9):
        x=rnd.integers(0,W); y=STREET+rnd.integers(1,11)
        for k in range(rnd.integers(15,50)):
            x+=rnd.integers(-1,3); y+=rnd.integers(-1,2); y=min(max(y,STREET+1),H-1)
            if 0<=x<W: E[y,x]=1.0;
            if 0<=x<W and y+1<H: E[y+1,x]=max(E[y+1,x],0.7)
    band=np.where(E>0.82,E3,np.where(E>0.55,E2,np.where(E>0.28,E1,np.where(E>0.08,E0,-1))))
    m=band>=0; img[m]=band[m]
    # psychic lift: chunks of pavement floating up, undersides lit
    for _ in range(11):
        cx=int(rnd.integers(0,W)); cy=int(rnd.integers(STREET-90,STREET-12)); w=int(rnd.integers(7,18)); h=int(rnd.integers(3,7))
        if 128<cx<190 and cy>STREET-50: continue
        for r in range(h):
            sk=int(rnd.integers(0,2))
            img[cy+r,max(0,cx-w//2+sk):min(W,cx+w//2+sk)]=T0
        img[cy+h,max(0,cx-w//2):min(W,cx+w//2)]=E2
        img[cy+h+1,max(0,cx-w//2+1):min(W,cx+w//2-1)]=E0
    # energy spill onto the lowest tower faces: tint lit zones near street
    # fighter silhouette, rim-lit from below, standing on a slab in the street
    fx,fy=150,STREET-1
    fh=len(FIG)
    msk=np.array([[c=='#' for c in r] for r in FIG])
    for r in range(fh):
        for c2 in range(len(FIG[0])):
            if msk[r,c2]:
                y=fy-fh+r; x=fx+c2
                if 0<=y<H and 0<=x<W:
                    img[y,x]=T0
                    below=r+1>=fh or not msk[r+1,c2]
                    side=(c2+1>=16 or not msk[r,c2+1]) or (c2-1<0 or not msk[r,c2-1])
                    if below or (side and r>fh*0.55): img[y,x]=E3 if below else E2
    img[fy-fh+2,fx+6:fx+9]=RED  # emblem visor
    img[fy-1:fy+2,fx-6:fx+24]=np.where(img[fy-1:fy+2,fx-6:fx+24]<E0,T0,img[fy-1:fy+2,fx-6:fx+24])
    # rain: sparse white slashes (noir)
    for _ in range(70):
        x=rnd.integers(0,W); y=rnd.integers(0,STREET-20)
        for k in range(4):
            if 0<=x-k//2<W and y+k<H and img[y+k,x-k//2] in (SKY0,SKY1,SKY2,T0,T1): img[y+k,x-k//2]=BEAM
    rgb=np.stack([pal[i] for i in range(len(pal))])[img]
    return Image.fromarray(rgb.astype(np.uint8))

PALS={
 'A':dict(sky0='#262850',sky1='#171833',sky2='#0d0d1f',t0='#07060c',t1='#14152a',t2='#2a3f73',t3='#7fe9ff',win='#ffb85a',beam='#3a4070',e0='#ff2fa0',e1='#2fd6ff',e2='#c6fbff',e3='#ffffff',red='#ff2a3d'),
 'B':dict(sky0='#3a3a44',sky1='#24242b',sky2='#141418',t0='#060607',t1='#18181d',t2='#4a4a55',t3='#f1ece0',win='#ffcf7a',beam='#55555f',e0='#7b2bff',e1='#ff3fd0',e2='#ffe45c',e3='#ffffff',red='#ff2a3d'),
 'C':dict(sky0='#1d3346',sky1='#12212f',sky2='#0a131c',t0='#05070b',t1='#10202e',t2='#1f5a5f',t3='#c8ff5a',win='#ffb85a',beam='#2c4a5e',e0='#2b4dff',e1='#2fffb3',e2='#e8ff6b',e3='#ffffff',red='#ff2a3d'),
}
for k,P in PALS.items():
    im=render(7,P); im.save(f'{OUT}/px-{k}-native.png'); im.resize((W*4,H*4),Image.NEAREST).save(f'{OUT}/px-{k}-x4.png')
