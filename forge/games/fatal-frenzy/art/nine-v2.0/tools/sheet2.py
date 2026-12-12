# Hunters v2.0 sheet: skeleton (x-ray rig) + 3 costume designs, silhouette above painted, board pins named
from hunters2 import *
from skel import RUSH, GRAP, ASSN
from PIL import Image, ImageDraw, ImageFont
import glob
PIN='/home/claude/lucid/forge/games/fatal-frenzy/qa/pinterest-read-v1.0/pins/'
REF='/mnt/project-files/fatal-frenzy/refs-v1.0/sprite-north-star/12dec-1925-h-heavy-flame.png'
try: F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',22); f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',13)
except: F=f=ImageFont.load_default()
K=5
def backdrop(w,h):
    b=Image.new('RGBA',(w,h)); d=ImageDraw.Draw(b)
    for y in range(h): d.line([(0,y),(w,y)],fill=(22+y*14//h,26+y*16//h,58+y*20//h,255))
    d.ellipse((w//2-w//3,-h//3,w//2+w//3,h//2),fill=(34,48,100,255))
    d.rectangle((0,h-14,w,h),fill=(12,14,30,255)); d.line([(0,h-14),(w,h-14)],fill=(60,80,150,255),width=2)
    return b
def thumbs(pins,hgt=90):
    ims=[]
    for p in pins.split(' · '):
        fn=PIN+p+'.png' if p.startswith('p') else REF
        try: im=Image.open(fn).convert('RGBA'); im.thumbnail((140,hgt)); ims.append(im)
        except: pass
    return ims
def panel(d):
    S=d['S']; w,h=S['W']*K,S['H']*K
    im=paint_one(d); sil=silhouette(d['P'],S['W'],S['H'])
    PW=max(w,380); c=Image.new('RGBA',(PW,h*2+200),(16,15,24,255)); dr=ImageDraw.Draw(c)
    dr.text((10,8),d['name'],font=F,fill=(240,232,214)); dr.text((10,36),d['note'],font=f,fill=(170,165,190))
    s=Image.new('RGBA',(w,h),(200,196,186,255)); s.alpha_composite(up(sil,K)); c.alpha_composite(s,((PW-w)//2,64))
    bd=backdrop(w,h); bd.alpha_composite(up(im,K)); c.alpha_composite(bd,((PW-w)//2,64+h+8))
    x=10; y=64+2*h+20; dr.text((10,y),'board: '+d['pins'],font=f,fill=(255,90,110))
    for t in thumbs(d['pins']): c.alpha_composite(t,(x,y+22)); x+=t.width+6
    return c
def skel_panel(S,ghostd):
    sil=silhouette(ghostd['P'],S['W'],S['H'])
    sk=skeleton_img(S['J'],S['W'],S['H'],K,ghost=sil)
    c=Image.new('RGBA',(sk.width+20,sk.height*2+200),(16,15,24,255)); dr=ImageDraw.Draw(c)
    dr.text((10,8),'Skeleton v1.0',font=F,fill=(240,232,214)); dr.text((10,36),'drives every pose, hit, frenzy + x-ray',font=f,fill=(170,165,190))
    c.alpha_composite(sk,(10,64))
    hs=(S['J']['toe_f'][1]-S['J']['head'][1]+S['Wd']['hry'])/ (2*S['Wd']['hry'])
    dr.text((10,64+sk.height+10),f"{hs:.1f} heads tall",font=f,fill=(170,165,190))
    return c
if __name__ == "__main__":
    rows=[]
    for nm,fs,S in (('RUSHDOWN',ALL['Rushdown'],RUSH),('GRAPPLER',ALL['Grappler'],GRAP),('ASSASSIN',ALL['Assassin'],ASSN)):
        ds=[fn() for fn in fs]; ps=[skel_panel(S,ds[0])]+[panel(d) for d in ds]
        W=sum(p.width for p in ps)+20*len(ps)+20; H=max(p.height for p in ps)+60
        r=Image.new('RGBA',(W,H),(10,9,14,255)); ImageDraw.Draw(r).text((20,14),nm,font=F,fill=(255,42,74))
        x=20
        for p in ps: r.alpha_composite(p,(x,50)); x+=p.width+20
        rows.append(r)
    W=max(r.width for r in rows); H=sum(r.height for r in rows)+80
    o=Image.new('RGBA',(W,H),(10,9,14,255)); ImageDraw.Draw(o).text((20,24),'FATAL FRENZY · Hunters v2.0 · skeleton first, costumes from the board · draft',font=F,fill=(240,232,214))
    y=80
    for r in rows: o.alpha_composite(r,(0,y)); y+=r.height
    o.convert('RGB').save('/tmp/hunters-v2.0.png')
    for nm,fs in ALL.items():
        for i,fn in enumerate(fs): paint_one(fn()).save(f'/tmp/v20_{nm}_{"ABC"[i]}_native.png')
    print(o.size)
    