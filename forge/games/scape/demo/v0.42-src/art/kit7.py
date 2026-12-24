# kit7.py · small pixel kit for the round 7 places: everything is set down rect by rect, light from the top left, dark warm outlines
from PIL import Image; import random, math
hx=lambda s:tuple(int(s[i:i+2],16) for i in (1,3,5))+((int(s[7:9],16),) if len(s)>7 else (255,))
class C:
    def __init__(s,w,h,bg=None): s.im=Image.new('RGBA',(w,h),hx(bg) if bg else (0,0,0,0)); s.w,s.h=w,h; s.px=s.im.load(); s.r=random.Random(7)
    def P(s,x,y,w=1,h=1,c='#000000'):
        c=hx(c) if isinstance(c,str) else c
        for j in range(max(0,int(y)),min(s.h,int(y+h))):
            for i in range(max(0,int(x)),min(s.w,int(x+w))):
                if c[3]==255: s.px[i,j]=c
                else:
                    a=c[3]/255; p=s.px[i,j]
                    if p[3]: s.px[i,j]=tuple(round(p[k]*(1-a)+c[k]*a) for k in range(3))+(max(p[3],c[3]),)
                    else: s.px[i,j]=c
    def E(s,cx,cy,rx,ry,c):
        for j in range(-int(ry),int(ry)+1):
            w=int(rx*math.sqrt(max(0,1-(j/max(.1,ry))**2))+.5); s.P(cx-w,cy+j,w*2+1,1,c)
    # stone laid in courses; every stone its own shade, lit lip, dark joint
    def stones(s,x,y,w,h,R,ch=9,cw=(12,24),seed=1,moss=None,skew=0):
        r=random.Random(seed); s.P(x,y,w,h,R[0]); j=y; k=0
        while j<y+h:
            hh=min(ch,y+h-j); i=x-(r.randint(3,cw[0]) if k%2 else 0)
            while i<x+w:
                ww=r.randint(*cw); a=max(x,i); b=min(x+w,i+ww-1); t=r.choice([1,2,2,2,3])
                if b-a>1:
                    s.P(a,j,b-a,hh-1,R[t]); s.P(a,j,b-a,1,R[min(4,t+1)]); s.P(a,j,1,hh-1,R[min(4,t+1)]); s.P(a+1,j+hh-2,b-a-1,1,R[max(0,t-1)])
                    for _ in range(r.randint(0,2)): s.P(a+r.randint(1,max(1,b-a-3)),j+r.randint(1,max(1,hh-3)),r.randint(1,3),1,R[max(0,t-1)])
                    if moss and r.random()<.22: s.P(a+r.randint(0,max(0,b-a-4)),j,r.randint(2,6),1,moss[1]); s.P(a+1,j+1,2,1,moss[0])
                i+=ww
            j+=ch; k+=1
    # a paved floor: flags that shorten towards the back, worn, a few cracked
    def flags(s,x,y,w,h,R,seed=2,moss=None,wear=None):
        r=random.Random(seed); s.P(x,y,w,h,R[0]); j=y; hh=7; k=0
        while j<y+h:
            i=x-(r.randint(4,14) if k%2 else 0); q=min(hh,y+h-j)
            while i<x+w:
                ww=r.randint(14,30); a=max(x,i); b=min(x+w,i+ww-1); t=r.choice([1,2,2,2,2,3])
                if wear and abs((a+b)/2-wear[0])<wear[1]: t=min(3,t+1)
                if b-a>1:
                    s.P(a,j,b-a,q-1,R[t]); s.P(a,j,b-a,1,R[min(4,t+1)]); s.P(a+1,j+q-2,b-a-1,1,R[max(0,t-1)])
                    for _ in range(r.randint(1,4)): s.P(a+r.randint(0,max(0,b-a-3)),j+r.randint(1,max(1,q-3)),r.randint(1,4),1,R[r.choice([max(0,t-1),min(4,t+1)])])
                    if r.random()<.1: 
                        cx=a+r.randint(2,max(2,b-a-3)); 
                        for d in range(q-1): s.P(cx+(d//2),j+d,1,1,R[0])
                    if moss and r.random()<.16: s.P(a,j+q-1,b-a,1,moss[0]); s.P(a+1,j+q-2,max(1,(b-a)//2),1,moss[1])
                i+=ww
            j+=q; hh=min(13,hh+1) if k%2 else hh; k+=1
    def planks(s,x,y,w,h,R,ph=8,seed=3):
        r=random.Random(seed); j=y
        while j<y+h:
            q=min(ph,y+h-j); i=x-r.randint(0,40)
            while i<x+w:
                ww=r.randint(40,80); a=max(x,i); b=min(x+w,i+ww); t=r.choice([1,2,2,3])
                if b>a:
                    s.P(a,j,b-a,q,R[t]); s.P(a,j,b-a,1,R[min(4,t+1)]); s.P(a,j+q-1,b-a,1,R[0]); s.P(b-1,j,1,q,R[0])
                    for _ in range((b-a)//12): s.P(a+r.randint(1,max(1,b-a-8)),j+r.randint(2,max(2,q-3)),r.randint(3,8),1,R[max(0,t-1)])
                    s.P(a+2,j+q//2,1,1,R[0]); s.P(b-4,j+q//2,1,1,R[0])
                i+=ww
            j+=ph
    def shadow(s,x,y,w,h,a=90): s.P(x,y,w,h,(8,6,16,a))
    def crate(s,x,y,w,h,d,R):
        s.shadow(x-1,y-2,w+5,5); s.P(x-1,y-h-d-1,w+2,h+d+2,'#1c1014'); s.P(x,y-h-d,w,d,R[3]); s.P(x,y-h-d,w,1,R[4]); 
        for k in range(3,d-1,3): s.P(x+1,y-h-d+k,w-2,1,R[2])
        s.P(x,y-h,w,h,R[2]); s.P(x,y-h,w,1,R[4]); s.P(x,y-h+1,w,1,R[1]); s.P(x,y-h+2,2,h-2,R[3]); s.P(x+w-2,y-h+2,2,h-2,R[1]); s.P(x+2,y-3,w-4,2,R[1])
        for k in range(min(w,h*2)-6): s.P(x+3+k*(w-6)/(max(1,min(w,h*2)-6)),y-h+3+k*(h-6)/(max(1,min(w,h*2)-6)),2,1,R[3])
    def barrel(s,x,y,R,h=20,w=15):
        s.shadow(x-1,y-2,w+5,4)
        for j in range(h):
            b=1 if 3<j<h-4 else 0; s.P(x-b-1,y-h+j,w+2*b+2,1,'#1c1014'); s.P(x-b,y-h+j,w+2*b,1,R[2])
            s.P(x-b,y-h+j,3,1,R[3]); s.P(x-b+1,y-h+j,1,1,R[4]); s.P(x+w+b-4,y-h+j,4,1,R[1])
            for q in (5,9): s.P(x+q,y-h+j,1,1,R[1])
        for j in (4,h-5): s.P(x-1,y-h+j,w+2,2,'#3a3a46'); s.P(x,y-h+j,5,1,'#7a7a8a')
        s.P(x+1,y-h-2,w-2,3,R[3]); s.P(x+1,y-h-2,w-2,1,R[4]); s.P(x+2,y-h,w-4,1,R[1]); s.P(x,y,w,1,'#140c12')
    def cask(s,cx,cy,r,R,head=None):   # end-on, in a rack
        for j in range(-r-1,r+2):
            for i in range(-r-1,r+2):
                e=math.hypot(i,j)/r
                if e>1.06: continue
                if e>.97: c='#1a0e10'
                elif e>.82: c='#4a4a58' if (i+j)<0 else '#2e2e3a'
                elif e>.76: c='#1a0e10'
                else:
                    st=(i+40)%7; c=R[1] if st==0 else R[3] if (st==1 or i+j<-r*.7) else R[2]
                    if (i*7+j*3)%23==0: c=R[1]
                s.P(cx+i,cy+j,1,1,c)
        s.P(cx-r+4,cy-2,r*2-8,1,R[1]); s.P(cx-r+4,cy-1,r*2-8,1,R[3]); s.P(cx-2,cy+4,4,4,'#1a0e10'); s.P(cx-1,cy+4,2,3,'#8a6a40')
    def sack(s,x,y,R=('#3a2a22','#7a6248','#9a7e5c','#c0a47c')):
        s.shadow(x-1,y-2,16,4); s.E(x+6,y-5,7,5,R[0]); s.E(x+6,y-5,6,4,R[1]); s.E(x+4,y-6,3,2,R[2]); s.P(x+3,y-12,6,3,R[0]); s.P(x+4,y-12,4,2,R[2]); s.P(x+3,y-7,2,1,R[3])
    def vignette(s,x0,y0,x1,y1,m=26,a=150):
        for j in range(s.h):
            for i in range(s.w):
                d=min(i-x0,x1-i,(j-y0)*1.4,(y1-j)*1.2)
                if d<m and s.px[i,j][3]:
                    k=1-max(0,d)/m; k=k*k; q=int(k*8+((i^j)&1)*.5)/8; p=s.px[i,j]; b=1-q*a/255; s.px[i,j]=(int(p[0]*b),int(p[1]*b),int(p[2]*b+4*q),255)
    def tint(s,cx,cy,rx,ry,c,k):
        for j in range(max(0,int(cy-ry)),min(s.h,int(cy+ry))):
            for i in range(max(0,int(cx-rx)),min(s.w,int(cx+rx))):
                d=((i-cx)/rx)**2+((j-cy)/ry)**2
                if d<1:
                    q=int((1-d)*6+(((i&1)*2+(j&1))^1)*.25)/6*k; p=s.px[i,j]
                    if p[3]: s.px[i,j]=tuple(min(255,int(p[z]+c[z]*q*(.35+p[z]/255))) for z in range(3))+(255,)
WOOD=['#1f1216','#4a2c24','#6e4430','#8f5e3c','#b98350']
