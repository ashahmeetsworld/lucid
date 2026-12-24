from var22 import *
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
    if d['name'] in PASSED: dr.text((12,CH-28),'PASSED CHECK',font=f,fill=(240,232,214))
    else: dr.text((12,CH-28),'fixed after check, not re-checked yet',font=f,fill=(150,145,170))
    return c
PASSED={'B  Neon runner','C  Gold mask','B  Faceted diver','A  Doorman','B  Velvet rope','A  Shark surfer','Hexer (keeper)','Warden (keeper)'}
rows=[]
for nm,fs in ROWS:
    ds=[fn() for fn in fs]
    r=Image.new('RGBA',(3*CW+4*16,CH+50),(10,9,14,255)); ImageDraw.Draw(r).text((16,12),nm,font=F,fill=(255,42,74))
    for i,d in enumerate(ds): r.alpha_composite(card21(d),(16+i*(CW+16),44))
    if nm=='KEEPERS':
        dr=ImageDraw.Draw(r); x=16+2*(CW+16)+12
        for i,ln in enumerate(["Your keepers: Hexer, Warden, Echo, Assassin.",
                               "Echo and Assassin stay exactly as v2.0.",
                               "Hexer and Warden keep their designs;",
                               "only the medieval material is swapped.","",
                               "Hexer: lacquer coat, black horns, carbon rod.",
                               "Warden: light-bar visor, LED trim, lit tags.","",
                               "Variations: one look per tension each.",
                               "GRIT  worn, scuffed, feral",
                               "GLOSS  slick glow, neon sheen",
                               "SWAGGER / BEAUTY  fun being dangerous,",
                               "or elegant and a little sad"]):
            dr.text((x,60+i*24),ln,font=f,fill=(200,194,214))
        # v2.0 before images
        for j,fn in enumerate(('Hexer','Warden')):
            try:
                im=Image.open('/mnt/project-files/fatal-frenzy/nine-v2.0/native/n9_'+fn+'_native.png').convert('RGBA'); im=up(im,2)
                r.alpha_composite(im,(x+j*150,400)); dr.text((x+j*150,380),'v2.0 '+fn,font=f,fill=(150,145,170))
            except Exception as e: print('no before',fn,e)
    for i,d in enumerate(ds): paint21(d).save(f"/tmp/v22_{nm.replace(' ','_')}_{'ABC'[i]}.png")
    rows.append(r)
W=rows[0].width; H=sum(r.height for r in rows)+80
o=Image.new('RGBA',(W,H),(10,9,14,255)); ImageDraw.Draw(o).text((16,24),'FATAL FRENZY · costumes v2.2 · noir grit with neon swagger, cracked open by psychic paint · draft',font=F,fill=(240,232,214))
y=80
for r in rows: o.alpha_composite(r,(0,y)); y+=r.height
o.convert('RGB').save('/tmp/costumes-v2.2.png'); print(o.size)
