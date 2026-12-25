# Scape monster MASTER sheet. One living document: keep, fix, remove, add. Never replace.
import sys
from PIL import Image, ImageDraw, ImageFont
A='/mnt/project-files/scape/art/'; V=A+'enemies/d2-d3-v0.2/'; OUT=A+'enemies/master/'
LUCID=sys.argv[1] if len(sys.argv)>1 else '/home/claude/lucid'; E=LUCID+'/forge/games/scape/art/enemies/'; T2=LUCID+'/forge/games/scape/dungeon/act2/art/'; R1=E+'deities-r1/'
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
D2BG=(27,30,58,255); D3BG=(22,40,30,255); D1BG=(26,40,44,255)
H2=A+'enemies/hearing-r2/'; S2=A+'enemies/smell-r2/'; S3=A+'enemies/smell-r3/'
H3=A+'enemies/hearing-r3/'; H4=A+'enemies/hearing-r4/'; B5=A+'enemies/bosses-r5/'; NEWC=(255,160,90)
def r(d,n,*frs): return [L(d+f'{n}-{f}.png') for f in (frs or ('idle0','idle1','tell'))]
def h2(n,fr): return L(H2+f'{n}-{fr}.png')
D1=[('pip',[L(OUT+'d1-pip.png')],'IN GAME','spirit wood (built): lunges',KEEP),
 ('moss',[L(OUT+'d1-moss.png')],'IN GAME','spirit wood (built): throws orbs',KEEP),
 ('elder',[L(OUT+'d1-elder.png')],'IN GAME','spirit wood (built): fans',KEEP)]
# v0.4: ONLY what he commented on at 7.5+ (or corrected per his note). Uncommented = rejected (<7.5), listed in REJECTED.
D2=[('shadow grunt',[r3(f) for f in ('idle0','idle1','tell')],'CORRECTED','r2 design "looks great", recoloured truly black per your note',NEW),
 ('spindly shadow',[r1(f) for f in ('idle0','idle1','tell')],'CORRECTED','r1 silhouette "kinda cool", truly black',NEW),
 ('great skull-flame (mini-boss)',[v2('d2-great-skull-flame',f) for f in ('idle0','idle1','tell')],'7.5+','"pretty decent"',KEEP),
 ('flare-burst (standard)',[v2('d2-flare-burst',f) for f in ('idle0','idle1','tell')],'7.5+','"like the animation"; r1 size kept, under the boy',KEEP),
 ('skull-flame: wisp',[h2('skull-flame-wisp',f) for f in ('idle0','idle1','tell')],'7.5+','"ur variations are really good and im happy"',KEEP),
 ('skull-flame: lantern',[h2('skull-flame-lantern',f) for f in ('idle0','idle1','tell')],'7.5+','"these ones are coming through really well"',KEEP),
 ('skull-flame: trio',[h2('skull-flame-trio',f) for f in ('idle0','idle1','tell')],'7.5+','"they all look great"',KEEP),
 ('watcher (lit by the lantern)',[h2('watcher',f) for f in ('idle0','tell')],'CLOSEST','"closest to that creepiness in the actual dungeon"',NEW),
 # v0.6: masks he liked in round 3; round 4 tags = his words of 24 Dec 2:19am and 3:49am
 ('masks',r(H3,'masks'),'YOU LIKED','round 3, kept as is',KEEP),
 ('great skull-flame: the bell',r(H4,'great-bell'),'MINI-BOSS, LOCKED','round 4: "THIS"',KEEP),
 ('great skull-flame: the choir',r(H4,'great-choir'),'MINI-BOSS, LOCKED','round 4: "AND THIS ARE SO PEAK"',KEEP),
 ('great skull-flame: the buried one',r(H4,'great-buried'),'NOT PICKED','round 4: the bell and the choir were chosen',MAYBE),
 ('hollow (new tell)',r(H4,'hollow'),'YOU LIKED','round 4: "pretty huge improvement"',KEEP),
 ('gathering A: the wave',r(H4,'gathering-wave'),'NEEDS WORK','round 4: "with work could be really good"',WORK),
 ('gathering B: the throat',r(H4,'gathering-throat'),'NEEDS WORK','round 4: "this too"',WORK),
 # v0.7: round 5, the boss. drawn as the shape it takes in its hall; never seen whole in the game
 ('THE HANGING ONE (boss), lifted',[L(B5+f'hanging-{f}.png') for f in ('hang0','heard','bite')],'YOUR PICK','the Hearing boss: hanging, it heard you, the bite. only ever seen in pieces',KEEP),
 ('the hanging one, phase 2',[L(B5+f'hanging-{f}.png') for f in ('in1','end')],'YOUR PICK','the room idea as its second phase: inside its mouth, then the eye',KEEP),
 ('great shadow (boss) A: the seam',[L(B5+'great-shadow-seam.png')],'KEPT, MAY SWAP','round 5, boss idea 1 of 4. never seen whole in the game',MAYBE),
 ('great shadow (boss) B: the room',[L(B5+'great-shadow-room.png')],'KEPT, MAY SWAP','round 5, boss idea 2 of 4. never seen whole in the game',MAYBE),
 ('great shadow (boss) C: the hanging one',[L(B5+'great-shadow-hanging.png')],'KEPT, MAY SWAP','round 5, boss idea 3 of 4. never seen whole in the game',MAYBE),
 ('great shadow (boss) D: the crowd',[L(B5+'great-shadow-crowd.png')],'KEPT, MAY SWAP','round 5, boss idea 4 of 4. never seen whole in the game',MAYBE)]
D3=[('grinning',[v2('d3-grinning',f) for f in ('idle0','idle1','tell')],'7.5+','idle1 "i actually fw it"',KEEP),
 ('floating-eye',[v2('d3-floating-eye',f) for f in ('idle0','idle1','tell')],'7.5+','"i fw it"',KEEP),
 ('half-reverted',[v2('d3-half-reverted',f) for f in ('half','clean')],'7.5+','clean ghost "i fw it"',KEEP),
 ('smell spirit',[L(A+f'style-test-r2/smell-spirit-{f}.png') for f in ('idle0','idle1','tell')],'~8, UNSURE','"kinda grotesque ... idk if i like it for the game"',MAYBE),
 ('mourner',[L(S2+f'mourner-{f}.png') for f in ('idle0','idle1','tell')]+[L(S3+f'mourner-{f}.png') for f in ('clean0',)],'7.5+','"dope af" (+ clean state)',KEEP),
 ('bloom',[L(S2+f'bloom-{f}.png') for f in ('idle0','idle1','tell')]+[L(S3+f'bloom-{f}.png') for f in ('clean0',)],'7.5+','"i love this" (+ clean state)',KEEP),
 ('pufflings',[L(S2+f'pufflings-{f}.png') for f in ('idle0','idle1','tell')]+[L(S3+f'pufflings-{f}.png') for f in ('clean0',)],'7.5+','"yeh i like it too" (+ clean state)',KEEP),
 ('reek',r(S3,'reek','idle0','idle1','tell','clean0'),'YOU LIKED','round 3 (+ clean state)',KEEP),
 ('trail',r(S3,'trail','idle0','idle1','tell','clean0'),'YOU LIKED','round 3 (+ clean state)',KEEP),
 # v0.7: round 5, the two mini-bosses
 ('THE THUNDERHEAD (first mini-boss), lifted',[i.crop((13,0,111,98)) for i in r(B5,'thunderhead','idle0','tell1','rain0','empty0','clean0')],'YOUR PICK, FOR NOW','drifting, full, raining, empty, healed',KEEP),
 ('mini-boss 1 A: the gulp',r(B5,'reek-gulp','idle0','tell','clean0'),'KEPT, MAY SWAP','round 5, idea 1 of 3',MAYBE),
 ('mini-boss 1 B: the thunderhead',r(B5,'reek-thunderhead','idle0','tell','clean0'),'KEPT, MAY SWAP','round 5, idea 2 of 3',MAYBE),
 ('mini-boss 1 C: the ring',r(B5,'reek-ring','idle0','tell','clean0'),'KEPT, MAY SWAP','round 5, idea 3 of 3',MAYBE),
 ('mini-boss 2 A: the keeper',r(B5,'keeper','idle0','tell','clean0'),'KEPT, MAY SWAP','round 5, idea 1 of 3',MAYBE),
 ('mini-boss 2 B: the censer',r(B5,'censer','idle0','tell','clean0'),'KEPT, MAY SWAP','round 5, idea 2 of 3',MAYBE),
 ('mini-boss 2 C: the font',r(B5,'font','idle0','tell','clean0'),'KEPT, MAY SWAP','round 5, idea 3 of 3',MAYBE),
 ('skeleton king (boss)',[v2('d3-skeleton-king',f) for f in ('idle0','idle1','tell','fade')],'7.5+','"pretty good"',KEEP)]
# v0.9 (25 Dec): dungeons 4 to 8 join the sheet. 4 to 6 = the drafts already in the private Act 2 page; 7 and 8 = three new directions each, nothing approved
def a2(d,n): return [L(T2+f'{d}/{n}-{f}.png') for f in ('idle0','idle1','tell')]
def d1(k,n): return [L(R1+f'{k}/{n}-{f}.png') for f in ('idle0','idle1','tell')]
D4BG=(44,31,70,255); D5BG=(50,49,64,255); D6BG=(29,32,50,255); D7BG=(34,28,58,255); D8BG=(62,28,52,255)
LOVE='25 Dec: "i love the monster designs"'
D4=[('lurk',a2('taste','lurk'),'YOU LOVED',LOVE,KEEP),('long lurk',a2('taste','longlurk'),'YOU LOVED',LOVE,KEEP),('flicker',a2('taste','flicker'),'YOU LOVED',LOVE,KEEP),('barker',a2('taste','barker'),'YOU LOVED',LOVE,KEEP),('barker, roller door',a2('taste','barkerdoor'),'OTHER OPTION','mouth or roller door: your call',MAYBE),('lantern',a2('taste','lantern'),'YOU LOVED',LOVE,KEEP),('the dealer (not an enemy)',a2('taste','dealer'),'YOU LOVED',LOVE,KEEP)]
D5=[(n,a2('touch',f),'DRAFT','not judged by you yet',NEWC) for n,f in (('pall','pall'),('effigy','effigy'),('half, left','halfL'),('half, right','halfR'),('hand moth','handmoth'))]
D6=[(n,a2('thinking',f),'DRAFT','not judged by you yet',NEWC) for n,f in (('murmur','murmur'),('tangle','tangle'))]
def dd(k,rows): return [(f'{x[0].upper()}: {n}',d1(k,x),'NEW, NOT APPROVED',note,NEWC) for x,n,note in rows]
D7=dd('ego',[('a-pair','the pair','drawn in stars'),('a-archer','the archer','drawn in stars'),('a-judge','the judge','drawn in stars'),('b-halfface','half a face','statues'),('b-champion','the champion','statues'),('b-judge','the judge','statues'),('c-handglass','the hand glass','mirrors'),('c-leaner','the leaner','mirrors'),('c-judge','the judge','mirrors')])
D8=dd('memory',[('a-sunsit','the sitting sun','sleepers'),('a-stack','the jars','sleepers'),('a-dreamer','the dreamer','sleepers'),('b-moss','a small one','the heat'),('b-mourner','a mourner','the heat'),('b-column','all of them','the heat'),('c-step','the little door','doorways'),('c-washing','the washing line','doorways'),('c-wayhome','the way home','doorways')])
REJECTED=[
 'skulker, lurker, swarm, brute, great shadow (v0.2): blob + dot eyes = "South Park" cardboard cut-outs. Need n20 gesture: ragged limbs, stretched pose.',
 'lure, pairs (v0.2 D2), helmeted, cup (v0.2 D3): not commented = below 7.5.',
 'style-test skull-flames r1/r2: "considerably worse" than v0.2. Redrew from scratch instead of lifting the pick.',
 'r2 shadow colours (violet body, lilac sheen, cyan seams) and r3 (cyan + pink eyes on a red pool): D2 shadows must be BLACK, "so u cant see shit".',
 'Haven 1 walls test: "way too flat and nothing like the locations we have". Not asked for.',
 'Darkened in-game Ranger on sheets: always the full-colour sprite.']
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
c=section('D1  SIGHT  spirit wood (already in the game)',D1,D1BG)
a=section('D2  HEARING  shadows (truly black) + skull-flames',D2,D2BG)
b=section('D3  SMELL  mutated spirits + skeleton king',D3,D3BG)
act23=[section('D4  TASTE  the city\'s underside',D4,D4BG),section('D5  TOUCH  the crypt',D5,D5BG),section('D6  THINKING  simple first idea',D6,D6BG),section('D7  EGO  three directions, A B C',D7,D7BG),section('D8  MEMORY  three directions, A B C',D8,D8BG)]
REJ=[(v2('d2-skulker','idle0'),'cut-out'),(v2('d2-lurker','idle0'),'cut-out'),(v2('d2-swarm','idle0'),'cut-out'),(v2('d2-brute','idle0'),'cut-out'),(v2('d2-great-shadow','idle0'),'cut-out'),
 (v2('d2-lure','idle0'),'<7.5'),(v2('d2-pairs','idle0'),'<7.5'),(v3:=v2('d3-helmeted','idle0'),'<7.5'),(v2('d3-cup','idle0'),'<7.5'),
 (L(A+'style-test-r1/skull-flame-idle0.png'),'worse'),(L(A+'style-test-r2/skull-flame-idle0.png'),'worse'),(L(A+'style-test-r2/shadow-idle0.png'),'not black'),(L(A+'style-test-r3/shadow-idle0.png'),'not black'),
 (h2('dropper','idle0'),'spider'),(h2('skitter','idle0'),'spider'),(h2('seam','idle0'),'wtf'),(h2('swarm','idle0'),'nothing'),(h2('echo','idle0'),'goofy'),
 (L(S2+'gasbag-idle0.png'),'<7.5'),(L(S2+'sniffer-idle0.png'),'<7.5'),(L(S2+'mossback-idle0.png'),'<7.5')]
th=[up(i,2) for i,_ in REJ]; rh=max(i.height for i in th)+70
rows=[[]];x=12
for im,(_,tg) in zip(th,REJ):
    if x+im.width>a.width-12: rows.append([]);x=12
    rows[-1].append((im,tg,x)); x+=im.width+18
rej=Image.new('RGBA',(a.width,44+len(rows)*rh+10),(30,16,20,255)); dr=ImageDraw.Draw(rej); dr.text((12,10),'NOT THIS (rejected), shown as pictures',font=F(22),fill=(255,150,150))
for ri,r in enumerate(rows):
    y0=44+ri*rh
    for im,tg,x in r:
        rej.paste(im,(x,y0+rh-60-im.height),im); dr.line((x,y0,x+im.width,y0+rh-60),fill=(220,60,60),width=2); dr.text((x,y0+rh-50),tg,font=F(14),fill=(235,200,200))
head=Image.new('RGBA',(a.width,96),(16,16,26,255)); d=ImageDraw.Draw(head)
d.text((12,10),'SCAPE  MONSTER MASTER SHEET  v0.9   all three acts so far (dungeon 9 not drawn yet)',font=F(28),fill=(253,233,184))
d.text((12,52),'All at 4x beside the boy + Ranger (full colour). Green = you commented 7.5+. Blue = your pick, corrected to your note. Yellow = needs work. Pink = unsure, not picked, or kept as an option. Orange = new, not approved by you yet. D1 = the real in-game sprites.',font=F2(16),fill=(200,200,215))
out=Image.new('RGBA',(a.width,head.height+c.height+a.height+b.height+sum(q.height for q in act23)+rej.height),(16,16,26,255)); y=0
for part in (head,c,a,b,*act23,rej): out.paste(part,(0,y)); y+=part.height
out.save(OUT+'monster-master-v0.9.png'); RANGER.save(OUT+'ranger-full-colour-native.png'); BOY.save(OUT+'boy-native.png')
for n,fr in (('shadow-grunt',('idle0','idle1','tell')),): [r3(f).save(OUT+f'd2-{n}-{f}.png') for f in fr]
for f in ('idle0','idle1','tell'): r1(f).save(OUT+f'd2-spindly-shadow-{f}.png')
print(out.size, RANGER.size, BOY.size)
