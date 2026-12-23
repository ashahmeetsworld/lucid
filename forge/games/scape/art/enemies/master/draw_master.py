# Scape monster MASTER sheet. One living document: keep, fix, remove, add. Never replace.
import sys
from PIL import Image, ImageDraw, ImageFont
A='/mnt/project-files/scape/art/'; V=A+'enemies/d2-d3-v0.2/'; OUT=A+'enemies/master/'
LUCID=sys.argv[1] if len(sys.argv)>1 else '/home/claude/lucid'
S=4; BLACK=(5,5,9,255); EDGE=(27,25,48,255); EYE=(242,244,255,255)
def L(p): return Image.open(p).convert('RGBA')
def up(im,s=S): return im.resize((im.width*s,im.height*s),Image.NEAREST)
def native8(path,box):
    im=L(path).crop(box); im=im.resize((im.width//8,im.height//8),Image.NEAREST); return im.crop(im.getbbox())
BOY=native8(LUCID+'/forge/decks/scape/img/hero.png',(0,0,224,312))
RANGER=native8(LUCID+'/forge/games/scape/devlog/dev-log-3.0/art/images/ranger-turnaround.png',(0,0,280,336))
def to_black(im,glow):
    """True-black shadow: body -> #050509, parting lines -> v0.2 edge, glow -> v0.2 white eyes."""
    px=im.load()
    for y in range(im.height):
        for x in range(im.width):
            r,g,b,a=px[x,y]
            if a==0: continue
            h='#%02x%02x%02x'%(r,g,b)
            px[x,y]=EYE if h in glow else (EDGE if h=='#2e2238' and glow.get('_edge') else BLACK)
    return im
def r3(fr): return to_black(L(A+f'style-test-r3/shadow-{fr}.png'),{'#4ff0dc':1,'#fde9b8':1,'#ff5c8a':1,'_edge':1})
def r1(fr): return to_black(L(A+f'style-test-r1/shadow-{fr}.png'),{'#fde9b8':1})
def v2(n,fr): return L(V+f'{n}-{fr}.png')
F=lambda s: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',s)
F2=lambda s: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',s)
KEEP=(120,220,140); WORK=(250,200,90); NEW=(120,190,255); MAYBE=(230,160,230)
def tile(name,frames,tag,col,note,bg):
    fr=[up(f) for f in frames]; sc=[up(BOY),up(RANGER)]
    h=max(f.height for f in fr+sc)+70; w=sum(f.width for f in fr)+14*len(fr)+sum(f.width for f in sc)+40
    w=max(w,360); t=Image.new('RGBA',(w,h+56),bg); d=ImageDraw.Draw(t); x=10
    for f in sc: t.paste(f,(x,h-40-f.height),f); x+=f.width+6
    x+=14
    for f in fr: t.paste(f,(x,h-40-f.height),f); x+=f.width+14
    d.text((10,h-30),name,font=F(20),fill=(240,240,250))
    d.rectangle((10,h+2,10+len(tag)*12+14,h+22),fill=col); d.text((16,h+4),tag,font=F(14),fill=(20,20,30))
    d.text((10,h+28),note,font=F2(14),fill=(200,200,215)); return t
D2BG=(27,30,58,255); D3BG=(22,40,30,255)
D2=[('skulker',[v2('d2-skulker',f) for f in ('idle0','idle1','tell')],'WORK','cardboard cut-out ("South Park"): needs n20 shape',WORK),
 ('lurker',[v2('d2-lurker',f) for f in ('idle0','idle1','tell')],'WORK','cardboard cut-out: needs n20 shape',WORK),
 ('swarm',[v2('d2-swarm',f) for f in ('idle0','idle1','tell')],'WORK','cardboard cut-out: needs n20 shape',WORK),
 ('brute',[v2('d2-brute',f) for f in ('idle0','idle1','tell')],'WORK','cardboard cut-out: needs n20 shape',WORK),
 ('shadow grunt',[r3(f) for f in ('idle0','idle1','tell')],'NEW','your r2 design ("looks great"), now truly black',NEW),
 ('spindly shadow',[r1(f) for f in ('idle0','idle1','tell')],'NEW','r1 silhouette ("kinda cool"), now truly black',NEW),
 ('great shadow (boss)',[v2('d2-great-shadow',f) for f in ('idle0','idle1','tell')],'WORK','cardboard cut-out: needs n20 shape',WORK),
 ('lure',[v2('d2-lure',f) for f in ('idle0','idle1','tell')],'KEEP','skull "pretty decent"',KEEP),
 ('pairs',[v2('d2-pairs',f) for f in ('idle0','idle1','tell')],'KEEP','skull "pretty decent"',KEEP),
 ('flare-burst',[v2('d2-flare-burst',f) for f in ('idle0','idle1','tell')],'KEEP','tell: "like the animation look"',KEEP),
 ('great skull-flame (mini-boss)',[v2('d2-great-skull-flame',f) for f in ('idle0','idle1','tell')],'KEEP','skull "pretty decent"',KEEP)]
D3=[('helmeted',[v2('d3-helmeted',f) for f in ('idle0','idle1','tell')],'KEEP','keep as is (8-9)',KEEP),
 ('grinning',[v2('d3-grinning',f) for f in ('idle0','idle1','tell')],'KEEP','idle1 "i fw it"',KEEP),
 ('cup',[v2('d3-cup',f) for f in ('idle0','idle1','tell')],'KEEP','keep as is (8-9)',KEEP),
 ('floating-eye',[v2('d3-floating-eye',f) for f in ('idle0','idle1','tell')],'KEEP','"i fw it"',KEEP),
 ('half-reverted',[v2('d3-half-reverted',f) for f in ('half','clean')],'KEEP','clean ghost "i fw it"',KEEP),
 ('smell spirit',[L(A+f'style-test-r2/smell-spirit-{f}.png') for f in ('idle0','idle1','tell')],'MAYBE','"like an 8 ... not sure for the game" (grotesque)',MAYBE),
 ('skeleton king (boss)',[v2('d3-skeleton-king',f) for f in ('idle0','idle1','tell','fade')],'KEEP','ribcage "pretty good"',KEEP)]
def section(title,items,bg,W=2600):
    tiles=[tile(n,fr,tag,col,note,bg) for n,fr,tag,note,col in items]
    rows=[];row=[];x=0
    for t in tiles:
        if row and x+t.width>W: rows.append(row);row=[];x=0
        row.append(t);x+=t.width+12
    rows.append(row); H=60+sum(max(t.height for t in r)+12 for r in rows)
    im=Image.new('RGBA',(W+24,H),(16,16,26,255)); d=ImageDraw.Draw(im); d.text((12,14),title,font=F(30),fill=(240,240,250)); y=60
    for r in rows:
        x=12
        for t in r: im.paste(t,(x,y)); x+=t.width+12
        y+=max(t.height for t in r)+12
    return im
a=section('D2  HEARING  shadows (truly black) + skull-flames',D2,D2BG)
b=section('D3  SMELL  mutated spirits + skeleton king',D3,D3BG)
head=Image.new('RGBA',(a.width,96),(16,16,26,255)); d=ImageDraw.Draw(head)
d.text((12,10),'SCAPE  MONSTER MASTER SHEET  v0.3   (continues board v0.2; one living sheet: keep, fix, remove, add)',font=F(28),fill=(253,233,184))
d.text((12,52),'All at 4x beside the boy + Ranger (full colour).   KEEP = you approved   WORK = your note to fix   NEW = awaiting your verdict   MAYBE = you were unsure.   Removed: style-test skull-flames (worse than v0.2), violet r2/r3 shadow colours, walls.',font=F2(16),fill=(200,200,215))
out=Image.new('RGBA',(a.width,head.height+a.height+b.height),(16,16,26,255))
out.paste(head,(0,0)); out.paste(a,(0,head.height)); out.paste(b,(0,head.height+a.height))
out.save(OUT+'monster-master-v0.3.png'); RANGER.save(OUT+'ranger-full-colour-native.png'); BOY.save(OUT+'boy-native.png')
for n,fr in (('shadow-grunt',('idle0','idle1','tell')),): [r3(f).save(OUT+f'd2-{n}-{f}.png') for f in fr]
for f in ('idle0','idle1','tell'): r1(f).save(OUT+f'd2-spindly-shadow-{f}.png')
print(out.size, RANGER.size, BOY.size)
