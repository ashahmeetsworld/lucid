# look.py k [k..]: approved stance, then each pose, in colour and in black, big, for the maker's own eye
import sys; from poses import *
from PIL import Image, ImageDraw
K=int(4)
def cell(im,bg,sil=False):
    c=Image.new('RGBA',im.size,bg); 
    if sil: a=im.split()[3].point(lambda v:255 if v>200 else 0); im=Image.new('RGBA',im.size,(8,8,10,255)); im.putalpha(a)
    c.alpha_composite(im); return c
rows=[]; H_='-h' in sys.argv; K=3 if H_ else 4
for k in [a for a in sys.argv[1:] if a!='-h']:
    P,post=SET[k][:2]; P={n:v for n,v in P.items() if (n[0]=='h')==H_}; r=[paint(make(k,None),ghost=None)]
    for n in P:
        d=make(k,P[n],post); g=SET[k][2](n) if len(SET[k])>2 else None; r.append(paint(d,g))
    x0=min(i.getbbox()[0] for i in r)-3; x1=max(i.getbbox()[2] for i in r)+3; y0=min(i.getbbox()[1] for i in r)-3; y1=max(i.getbbox()[3] for i in r)+3
    r=[i.crop((x0,y0,x1,y1)) for i in r]; w,h=r[0].size
    o=Image.new('RGBA',(w*len(r),h*2))
    for n,i in enumerate(r): o.paste(cell(i,(44,52,104,255)),(n*w,0)); o.paste(cell(i,(236,232,222,255),1),(n*w,h))
    rows.append(o.resize((o.width*K,o.height*K),0))
W=max(r.width for r in rows); o=Image.new('RGB',(W,sum(r.height for r in rows))); y=0
for r in rows: o.paste(r.convert('RGB'),(0,y)); y+=r.height
o.save('/tmp/w/look.png'); print(o.size)
