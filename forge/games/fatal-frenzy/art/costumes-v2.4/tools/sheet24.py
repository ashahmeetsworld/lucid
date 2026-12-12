from var24 import *
from sheet2 import backdrop, F, f
from PIL import Image, ImageDraw
import textwrap
K=4; CW,CH=440,560
def card21(d):
    S=d['S']; w,h=S['W'],S['H']; im=paint21(d)
    c=Image.new('RGBA',(CW,CH),(16,15,24,255)); dr=ImageDraw.Draw(c)
    dr.text((12,10),d['name'],font=F,fill=(240,232,214)); dr.text((CW-12,14),d['lean'].upper(),font=f,fill=(255,42,74),anchor='ra')
    bd=backdrop(CW-24,300); spr=up(im,K)
    bd.alpha_composite(spr,((CW-24-spr.width)//2,300-14-spr.height+2*K)); c.alpha_composite(bd,(12,44))
    sc=2 if h<=64 else 1.75
    sil=silhouette(d['P'],w,h).resize((int(w*sc),int(h*sc)),Image.NEAREST); sb=Image.new('RGBA',(sil.width+8,sil.height+8),(200,196,186,255)); sb.alpha_composite(sil,(4,4))
    c.alpha_composite(sb,(12,354))
    yy=360
    for ln in textwrap.wrap(d['note'],28): dr.text((24+sb.width,yy),ln,font=f,fill=(170,165,190)); yy+=16
    yy+=8
    for ln in textwrap.wrap('board: '+d['pins'],30): dr.text((24+sb.width,yy),ln,font=f,fill=(255,90,110)); yy+=16
    return c
PASSED={'B  Neon runner','C  Gold mask','B  Faceted diver','A  Doorman','B  Velvet rope','A  Shark surfer','Hexer (keeper)','Warden (keeper)'}
rows=[]
for nm,fs in ROWS:
    ds=[fn() for fn in fs]
    r=Image.new('RGBA',(3*CW+4*16,CH+50),(10,9,14,255)); ImageDraw.Draw(r).text((16,12),nm,font=F,fill=(255,42,74))
    for i,d in enumerate(ds): r.alpha_composite(card21(d),(16+i*(CW+16),44))
    for i,d in enumerate(ds): paint21(d).save(f"/tmp/v24_{nm.replace(' ','_')}_{'ABC'[i]}.png")
    rows.append(r)
# keepers strip: his pinned v2.0 fighters, unchanged
kp=Image.new('RGBA',(3*CW+4*16,330),(10,9,14,255)); kd=ImageDraw.Draw(kp); kd.text((16,12),'KEEPERS (your pins on v2.0, unchanged)',font=F,fill=(255,42,74))
x=16
for nm_ in ('Assassin','Grappler','Warden','Hexer','Echo'):
    im_=Image.open('/mnt/project-files/fatal-frenzy/nine-v2.0/native/n9_%s_native.png'%nm_).convert('RGBA'); im_=up(im_,3)
    kp.alpha_composite(im_,(x,60)); kd.text((x,40),nm_,font=f,fill=(200,194,214)); x+=im_.width+12
rows.append(kp)
W=rows[0].width; H=sum(r.height for r in rows)+80
o=Image.new('RGBA',(W,H),(10,9,14,255)); ImageDraw.Draw(o).text((16,24),'FATAL FRENZY · costumes v2.4 · new looks born from the abyss city · draft',font=F,fill=(240,232,214))
y=80
for r in rows: o.alpha_composite(r,(0,y)); y+=r.height
o.convert('RGB').save('/tmp/costumes-v2.4.png'); print(o.size)
