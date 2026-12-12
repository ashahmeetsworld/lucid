# Scape big-picture board v1.3 (12 Dec 2026). Run from this folder.
from PIL import Image, ImageDraw, ImageFont
F='/usr/share/fonts/truetype/dejavu/DejaVuSans'
fH=ImageFont.truetype(F+'-Bold.ttf',30); fS=ImageFont.truetype(F+'.ttf',19); fN=ImageFont.truetype(F+'-Bold.ttf',15); fT=ImageFont.truetype(F+'-Bold.ttf',44); fT2=ImageFont.truetype(F+'.ttf',20); fN2=ImageFont.truetype(F+'-Bold.ttf',24)
OLD='../pinterest-read-v1.0/pins/'
def pix(im,box,k=8):
    r=im.crop(box); s=r.resize((max(1,r.width//k),max(1,r.height//k))).resize(r.size,Image.NEAREST); im.paste(s,box[:2])
def old(n):
    im=Image.open(f'{OLD}p{n:02d}.png').convert('RGB'); w,h=im.size
    if n==1: pix(im,(int(w*.70),int(h*.55),w,h),10)
    if n==2: pix(im,(int(w*.72),0,w,int(h*.2)),10)
    if n==39: pix(im,(0,int(h*.82),w,h),10)
    if n==52: pix(im,(0,int(h*.38),w,int(h*.62)),10)
    return im
def new(n):
    im=Image.open(f'pins/n{n:02d}.png').convert('RGB'); w,h=im.size
    if n==0: pix(im,(int(w*.25),int(h*.86),int(w*.85),h))      # logo
    if n==33: pix(im,(int(w*.6),int(h*.82),w,h))               # logo
    if n==48: pix(im,(0,int(h*.95),int(w*.3),h))               # artist tag
    return im
S=[
("1 · THE WHOLE WORLD","Patchwork land, one landmark per region. (No new pins here.)",[1,4,7,2,8,6],[]),
("2 · THE RANCH + HOME COUNTRY","Gold and green. NEW: a cabin by the pond at night, ivy cottages by a creek, a round stone cottage, an autumn caravan by the water.",[10,14,59,5,47,54,30,12],[36,73,74,77,24]),
("3 · THE OUTLANDS","NEW: waterfalls and pools, a stone bridge, a toad shrine in a red swamp, a shrine gate at a pond, rune stones and a glowing stone circle, wild graveyards, a statue fountain on a hill, a lonely bus stop in the woods.",[13,31,29,11,18,57,38,39],[1,3,4,33,47,63,70,46,15,58,80]),
("4 · NEW · THE COAST + PORT TOWN","Canals and docks, a tall ship at a stone quay, a stilt house over shallow sea, a shop among palms and starfish.",[],[2,44,55,75,53]),
("5 · HAVENS · village scale","NEW: a dark village square under lamps, a grand manor, a red-brick hall, a moonlit courtyard fountain, a snowy night street, a cat on a shop sign, a floating workshop.",[9,21,45,46,43,41,22,19],[69,59,56,5,37,79,82]),
("6 · THE BIG CITY · scale jump","NEW: stacked cartoon market streets, a neon gate street, corner shops and a hotel glowing at night, a train crossing, a tower in the clouds, a carnival mouth, flying over rooftops.",[16,20,53,50,49,60],[10,11,12,6,42,38,81,17,8,83]),
("7 · ROOMS INSIDE","NEW: a corner shop, a neon bar, a packed tavern, a bathhouse, cutaway homes and towers, a cosy cabin, a lab and an aquarium room glowing in the dark.",[23,24,26],[7,13,50,78,25,26,76,67,68,72]),
("8 · DUNGEONS","Everything below the land in one place, in the order you meet it: the way in, the rooms from shallow to deep, the other side at the bottom, and who you fight down there.",[],[]),
("  a · The way in","From earthly to strange: a sea-cliff cave, a door behind the fishing pond, a sewer outflow, a crypt door, a pyramid ruin, an overgrown temple stair, a temple wrapped in thorns, a glitching door, a cathedral circle, a tree you step into, the door to the hidden realm.",[],[48,60,87,49,61,64,34,'p34',57,62,18]),
("  b · Inside, shallow to deep","Firelit temple and torch halls > candle hall, red boss hall, blue throne room > caves lit only by glow, grottos, a flooded crypt > spirit vortex, haunted rooms > roots, neon lines, a machine tree, a castle of light > pure pattern. Dark rooms with small pools of light = dungeon 2 candidates.",[36,44,48],[9,0,54,'p32',71,52,43,'p35',16,'p17',31,51,'p55','p56','p58','p37','p51','p27','p28']),
("  c · The other side","At the very bottom: calling the spirits, a summoning in blue fire, antlered kneelers, a star-figure with scales, a cosmic book, jellyfish in a carton of stars.",[],[23,29,45,19,41,66]),
("  d · Who you fight","Small and odd first, then spirits, shadow folk and casters, then the full creature sheets.",[40],[28,30,22,32,35,39,20,21,40,14,'p3',84,85]),
("9 · HEROES + WHAT YOU CARRY","Chunky heroes and a mixed cast, a hero walk/run sheet, ores, gems, menus, tokens, a forest tile kit, a music player.",[42,52,15,25,33],[88,65,86,27]),
]
allnew=sorted(n for s in S for n in s[3] if isinstance(n,int)); assert allnew==list(range(89)), set(range(89))-set(allnew)
W=2400; TH=170; PAD=12; M=40
rows=[]
for t,c,o,nw in S:
    items=[('p%d'%n,old(n),0) for n in o]+[(('p%s'%n[1:],old(int(n[1:])),0) if isinstance(n,str) else ('n%d'%n,new(n),1)) for n in nw]
    lines=[]; cur=[]; cw=0
    for lab,im,isnew in items:
        tw=int(im.width*TH/im.height)
        if cur and cw+tw+PAD>W-2*M: lines.append(cur); cur=[]; cw=0
        cur.append((lab,im.resize((tw,TH),Image.LANCZOS),isnew)); cw+=tw+PAD
    if cur: lines.append(cur)
    rows.append((t,c,lines))
H=200+sum(95+len(l)*(TH+PAD)+30 for _,_,l in rows)+60
B=Image.new('RGB',(W,H),(17,16,22)); d=ImageDraw.Draw(B)
d.text((M,40),"SCAPE · the whole Pinterest board, read as one world",font=fT,fill=(245,232,200))
d.text((M,100),"pinterest-read v1.3 · 12 Dec 2026 · 150 pins (61 from v1.0 + 89 new) · grouped by where they live in the game",font=fT2,fill=(160,155,170))
d.text((M,130),"p = in v1.0 (old number) · n = new since 7 Dec (gold frame)",font=fT2,fill=(232,170,70))
y=200
def wrap(t,n=150):
    out=[];cur=''
    for w in t.split():
        if len(cur)+len(w)+1>n: out.append(cur); cur=w
        else: cur=(cur+' '+w).strip()
    return out+[cur]
for t,c,lines in rows:
    cl=wrap(c)
    sub=t.startswith('  ')
    if sub:
        d.text((M+22,y),t.strip(),font=fN2,fill=(232,170,70))
    else:
        d.rectangle((M,y,M+8,y+42+26*len(cl)),fill=(232,170,70)); d.text((M+22,y),t,font=fH,fill=(245,232,200))
    for i,l in enumerate(cl): d.text((M+22,y+42+26*i),l,font=fS,fill=(185,180,195))
    y+=60+26*len(cl)
    for ln in lines:
        x=M
        for lab,im,isnew in ln:
            B.paste(im,(x,y))
            if isnew: d.rectangle((x-3,y-3,x+im.width+2,y+TH+2),outline=(232,170,70),width=3)
            d.rectangle((x,y,x+44,y+22),fill=(17,16,22)); d.text((x+4,y+2),lab,font=fN,fill=(232,170,70) if isnew else (170,165,180)); x+=im.width+PAD
        y+=TH+PAD
    y+=30
B=B.crop((0,0,W,y+30)); B.save('big-picture-board-v1.3.png'); print(B.size)
