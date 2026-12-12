from nine import *
from sheet2 import backdrop, thumbs, F, f
from PIL import Image, ImageDraw
import textwrap, sys
K=4; CW,CH=440,600
def card(d):
    S=d['S']; w,h=S['W'],S['H']; im=paint9(d)
    c=Image.new('RGBA',(CW,CH),(16,15,24,255)); dr=ImageDraw.Draw(c)
    dr.text((12,10),d['name'].upper(),font=F,fill=(240,232,214)); dr.text((CW-12,14),d['bucket'],font=f,fill=(255,42,74),anchor='ra')
    y=40
    for ln in textwrap.wrap(d['line'],58): dr.text((12,y),ln,font=f,fill=(200,194,214)); y+=16
    bd=backdrop(CW-24,300); spr=up(im,K)
    bd.alpha_composite(spr,((CW-24-spr.width)//2,300-14-spr.height+2*K)); c.alpha_composite(bd,(12,80))
    sc=2 if h<=64 else 1.75
    sil=silhouette(d['P'],w,h).resize((int(w*sc),int(h*sc)),Image.NEAREST); sb=Image.new('RGBA',(sil.width+8,sil.height+8),(200,196,186,255)); sb.alpha_composite(sil,(4,4))
    sk=skeleton_img(S['J'],w,h,2,ghost=silhouette(d['P'],w,h)); sk=sk.resize((int(sk.width*sc/2),int(sk.height*sc/2)),Image.NEAREST)
    c.alpha_composite(sb,(12,390)); c.alpha_composite(sk,(24+sb.width,394))
    yy=CH-66
    for ln in textwrap.wrap(d['note'],54): dr.text((12,yy),ln,font=f,fill=(170,165,190)); yy+=16
    dr.text((12,CH-30),'board: '+d['pins'],font=f,fill=(255,90,110))
    return c
ds=[fn() for fn in NINE]
W=3*CW+4*16; Hh=3*(CH+40)+80
o=Image.new('RGBA',(W,Hh),(10,9,14,255)); dr=ImageDraw.Draw(o)
dr.text((16,24),'FATAL FRENZY · the nine v2.0 · one mock-up each · skeleton first · costumes from the board · draft',font=F,fill=(240,232,214))
for i,d in enumerate(ds):
    x=16+(i%3)*(CW+16); y=80+(i//3)*(CH+40)
    o.alpha_composite(card(d),(x,y))
o.convert('RGB').save('/tmp/nine-v2.0.png')
for d in ds: paint9(d).save(f"/tmp/n9_{d['name'].replace(' ','_')}_native.png")
print(o.size)
