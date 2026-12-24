from var21 import *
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
rows=[]
for nm,fs in ROWS:
    ds=[fn() for fn in fs]
    r=Image.new('RGBA',(3*CW+4*16,CH+50),(10,9,14,255)); ImageDraw.Draw(r).text((16,12),nm,font=F,fill=(255,42,74))
    for i,d in enumerate(ds): r.alpha_composite(card21(d),(16+i*(CW+16),44))
    if nm=='WARDEN':
        dr=ImageDraw.Draw(r); x=16+CW+40
        for i,ln in enumerate(["Your keepers stay as they are: Assassin, Echo, Bouncer, Warden.",
                               "Warden keeps its look (hood, cage mask, hex barrier);",
                               "only the medieval read is swapped for lit tech.","",
                               "Each fighter: one look per tension.",
                               "GRIT  worn, scuffed, feral",
                               "GLOSS  slick glow, neon sheen",
                               "BEAUTY / SWAGGER  elegant, a little sad, or having fun being dangerous",
                               "","Mostly black, one accent each, grain on solids, glow on powered things."]):
            dr.text((x,80+i*24),ln,font=f if i not in (4,) else F,fill=(200,194,214))
    for i,d in enumerate(ds): paint21(d).save(f"/tmp/v21_{nm.replace(' ','_')}_{'ABC'[i]}.png")
    rows.append(r)
W=rows[0].width; H=sum(r.height for r in rows)+80
o=Image.new('RGBA',(W,H),(10,9,14,255)); ImageDraw.Draw(o).text((16,24),'FATAL FRENZY · costumes v2.1 · noir grit with neon swagger, cracked open by psychic paint · draft',font=F,fill=(240,232,214))
y=80
for r in rows: o.alpha_composite(r,(0,y)); y+=r.height
o.convert('RGB').save('/tmp/costumes-v2.1.png'); print(o.size)
