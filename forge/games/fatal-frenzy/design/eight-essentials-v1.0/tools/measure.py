"""Eight essentials: measure every approved fighter, standing (frame idle0), and make the blind sheets.
python3 design/eight-essentials-v1.0/tools/measure.py   (run from forge/games/fatal-frenzy)"""
import json,base64,io,colorsys,math,random,itertools
import numpy as np
from PIL import Image,ImageDraw
D='design/eight-essentials-v1.0/'
S=json.load(open('design/essence-v2.0/spr.json'))
COL=dict(rush='#b6ff3a',grap='#ff2a4a',ass='#3ae8ff',anch='#2affc0',boun='#ffc02a',ward='#4a8aff',hex='#b066ff',echo='#ff3ad0')
K=list(COL);rgb=lambda c:tuple(int(c[i:i+2],16) for i in(1,3,5))
def frame(k,f='idle0'):
    v=S[k];n=v['fr'][f];im=Image.open(io.BytesIO(base64.b64decode(v['src'].split(',')[1]))).convert('RGBA').crop((n*v['fw'],0,(n+1)*v['fw'],v['fh']));return im
def body(im,k):
    a=np.array(im);m=a[...,3]>200
    return a,m
out={}
masks={}
for k in K:
    im=frame(k);a,m=body(im,k);allm=a[...,3]>30
    ys,xs=np.where(m);px=a[m][:,:3]/255
    hsv=np.array([colorsys.rgb_to_hsv(*p) for p in px]);h0=colorsys.rgb_to_hsv(*[c/255 for c in rgb(COL[k])])[0]
    dh=np.abs((hsv[:,0]-h0+.5)%1-.5)*360
    dark=hsv[:,2]<.35;sig=~dark&(dh<32)&(hsv[:,1]>.25);sup=~dark&~sig
    xc,yc=xs-xs.mean(),ys-ys.mean();w,ve=np.linalg.eigh(np.cov(xc,yc));v=ve[:,1];lean=math.degrees(math.atan2(v[0]*np.sign(-v[1]),abs(v[1])))
    crop=m[ys.min():ys.max()+1,xs.min():xs.max()+1];mir=crop[:,::-1]
    out[k]=dict(h=int(np.ptp(ys)+1),w=int(np.ptp(xs)+1),area=int(m.sum()),fill=round(float(crop.mean()),2),lean=round(lean),mirror=round(float((crop&mir).sum()/(crop|mir).sum()),2),dark=round(float(dark.mean())*100),signature=round(float(sig.mean())*100),other=round(float(sup.mean())*100),ghost=int(allm.sum()-m.sum()))
    masks[k]=m
def iou(a,b):
    best=0
    def place(m,dx):
        c=np.zeros((130,260),bool);ys,xs=np.where(m);c[ys-ys.max()+125,xs-int(xs.mean())+130+dx]=1;return c
    A=place(a,0)
    for dx in range(-14,15,2):
        B=place(b,dx);best=max(best,(A&B).sum()/(A|B).sum())
    return float(best)
pairs=sorted(((round(iou(masks[a],masks[b])*100),a,b) for a,b in itertools.combinations(K,2)),reverse=True)
json.dump(dict(fighters=out,pairs=pairs),open(D+'check/measure.json','w'),indent=1)
for k in K:print(k,out[k])
print(pairs)
if __name__=='__main__':
    r=random.Random(8126);o1=K[:];r.shuffle(o1);o2=K[:];r.shuffle(o2)
    sh=Image.new('RGB',(1640,900),(238,238,238));d=ImageDraw.Draw(sh)
    for i,k in enumerate(o1):
        a,m=body(frame(k),k);im=Image.fromarray(np.dstack([np.zeros((*m.shape,3),np.uint8),(m*255).astype(np.uint8)])).crop(Image.fromarray(m).getbbox());im=im.resize((im.width*4,im.height*4),0)
        x,y=i%4*410,i//4*450;sh.paste(im,(x+205-im.width//2,y+410-im.height),im);d.text((x+12,y+8),'ABCDEFGH'[i],fill=(200,0,0),font_size=40)
    sh.save(D+'check/blind-black.png')
    # native size and half size, on the arena's window violet: about what a player sees on a laptop, then on a small window
    sm=Image.new('RGB',(1000,330),(110,72,190));d=ImageDraw.Draw(sm)
    for i,k in enumerate(o2):
        im=frame(k);im=im.crop(im.getbbox());d.text((i*124+8,4),str(i+1),fill='white',font_size=24)
        for z,y in((1,170),(.5,290)):
            t=im.resize((max(1,round(im.width*z)),max(1,round(im.height*z))),Image.BOX);sm.paste(t,(i*124+62-t.width//2,y-t.height),t)
    sm.save(D+'check/blind-small.png')
    json.dump(dict(black=dict(zip('ABCDEFGH',o1)),small={str(i+1):k for i,k in enumerate(o2)}),open(D+'check/key.json','w'),indent=1)
    # solid colour: how many bright pixels sit in an area at least two pixels thick (an edge line scores 0)
    M=json.load(open(D+'check/measure.json'))
    for k in K:
        a,m=body(frame(k),k);b=m&(a[...,:3].max(2)>=115)
        c=b[:-1,:-1]&b[1:,:-1]&b[:-1,1:]&b[1:,1:];M['fighters'][k]['solid']=int(c.sum());print(k,'solid',int(c.sum()))
    json.dump(M,open(D+'check/measure.json','w'),indent=1)
