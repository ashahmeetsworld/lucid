"""Pictures for the page, from the approved drawings. Run from forge/games/fatal-frenzy: python3 design/eight-essentials-v1.0/tools/pictures.py <folder of match shots>"""
import sys,numpy as np
from PIL import Image
exec(open('design/eight-essentials-v1.0/tools/measure.py').read().split('out={}')[0])
P=D+'page/';W,H=84,78
def put(im,m):
    ys,xs=np.where(m);o=Image.new('RGBA',(W,H));o.paste(im,(W//2-(int(xs.min())+int(xs.max()))//2,H-2-int(ys.max())));return o
sil={}
for k in K:
    im=frame(k);a,m=body(im,k);al=a[...,3]>30
    put(im,al).save(P+f'c-{k}.png')
    blk=lambda m,c=(11,9,16):Image.fromarray(np.dstack([np.full(m.shape,v,np.uint8) for v in c]+[(m*255).astype(np.uint8)]))
    sil[k]=put(blk(m),m);sil[k].save(P+f'b-{k}.png')

r,s=(np.array(sil[k])[...,3]>0 for k in('rush','ass'))
o=np.zeros((H,W,4),np.uint8);o[r&~s]=(140,200,30,255);o[s&~r]=(30,150,180,255);o[r&s]=(11,9,16,255);Image.fromarray(o).save(P+'overlap.png')
S1=sys.argv[1]
Image.open(S1+'/m1-1000.jpg').crop((400,180,1040,500)).save(P+'crowd-holders-twisters.jpg',quality=90)
Image.open(S1+'/m0-330.jpg').crop((320,180,960,500)).save(P+'crowd-hunters-anchor.jpg',quality=90)
