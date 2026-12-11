# Scape big-picture board v1.1 (12 Dec 2026). Run from this folder.
from PIL import Image, ImageDraw, ImageFont
F='/usr/share/fonts/truetype/dejavu/DejaVuSans'
fH=ImageFont.truetype(F+'-Bold.ttf',30); fS=ImageFont.truetype(F+'.ttf',19); fN=ImageFont.truetype(F+'-Bold.ttf',15); fT=ImageFont.truetype(F+'-Bold.ttf',44); fT2=ImageFont.truetype(F+'.ttf',20)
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
("1 · THE WHOLE WORLD","Patchwork land, one landmark per region. NEW: places that float or sit on their own little island (a tree you step into, a hut on a floating rock).",[1,4,7,2,8,6],[62,82]),
("2 · THE RANCH + HOME COUNTRY","Gold and green. NEW: fishing off a jetty with critters about, ivy-swallowed cottages by a creek, an autumn caravan by the water.",[10,14,59,5,47,54,30,12],[60,74,73,77,24]),
("3 · THE OUTLANDS","NEW: water is now everywhere: waterfalls in cliff bowls, a stone bridge over falls, overgrown ruins and temples, a toad shrine in a red swamp, rune stones and ritual circles in the woods.",[13,31,29,11,18,57,38,39],[1,3,4,71,64,61,33,34,70,63,47,58,48]),
("4 · NEW · THE COAST + PORT TOWN","Fills the v1.0 gap. Canals and docks, a tall ship at a stone quay, a stilt house over shallow sea. This is the season-end port town.",[],[2,44,55,75]),
("5 · HAVENS · village scale","NEW: a lion gate into a market lane, a night street with one lit stall, a dark village crowd under lamps, a packed tavern, a grand hall, a moonlit garden fountain, a shrine house by a pond.",[9,21,45,46,43,41,22,19],[12,37,69,50,59,56,5,36,79]),
("6 · THE BIG CITY · scale jump","NEW: stacked cartoon market streets with pipes and awnings, corner shops glowing at night, a train crossing, a tower in the clouds, a carnival mouth, flying over rooftops.",[16,20,53,50,49,60],[6,10,11,13,42,38,81,83,17,8,53]),
("7 · ROOMS INSIDE","NEW: cutaway homes and towers, a whole house floor plan, a cosy warm cabin, a lab and an aquarium room glowing in the dark.",[23,24,26],[7,25,26,76,67,68,72]),
("8 · GOING DOWN · shallow to deep","NEW: a red boss hall, crypt doors and graveyards with skeletons, a blue throne room, an autumn cathedral circle, sewer grates, dark caves lit only by glow. Dark rooms with small pools of light = dungeon 2 candidates.",[36,44,48,32,35,34,17,55,56,58,37,51,27,28],[0,49,46,15,57,54,87,52,43,9,16,31,51]),
("9 · NEW · THE OTHER SIDE","Spirits, rituals and choices. Hooded figures in circles, a summoning in blue fire, a star-figure with scales, a framed Yes/No to enter a hidden realm or call the spirits.",[],[18,23,22,19,29,45,41,66,27]),
("10 · WHO LIVES HERE + WHAT YOU CARRY","NEW: a big spirit pool (ghosts, flame skulls, shadow folk with too many hands and eyes), two full creature sheets, a hero walk/run sheet, a forest tile kit.",[3,40,42,52,15,25,33],[14,20,21,28,30,32,35,39,40,84,85,88,86,65,78,80]),
]
allnew=sorted(n for s in S for n in s[3]); assert allnew==list(range(89)), set(range(89))-set(allnew)
W=2400; TH=170; PAD=12; M=40
rows=[]
for t,c,o,nw in S:
    items=[('p%d'%n,old(n),0) for n in o]+[('n%d'%n,new(n),1) for n in nw]
    lines=[]; cur=[]; cw=0
    for lab,im,isnew in items:
        tw=int(im.width*TH/im.height)
        if cur and cw+tw+PAD>W-2*M: lines.append(cur); cur=[]; cw=0
        cur.append((lab,im.resize((tw,TH),Image.LANCZOS),isnew)); cw+=tw+PAD
    lines.append(cur); rows.append((t,c,lines))
H=200+sum(95+len(l)*(TH+PAD)+30 for _,_,l in rows)+60
B=Image.new('RGB',(W,H),(17,16,22)); d=ImageDraw.Draw(B)
d.text((M,40),"SCAPE · the whole Pinterest board, read as one world",font=fT,fill=(245,232,200))
d.text((M,100),"pinterest-read v1.1 · 12 Dec 2026 · 150 pins (61 from v1.0 + 89 new) · grouped by where they live in the game",font=fT2,fill=(160,155,170))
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
    d.rectangle((M,y,M+8,y+42+26*len(cl)),fill=(232,170,70))
    d.text((M+22,y),t,font=fH,fill=(245,232,200))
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
B=B.crop((0,0,W,y+30)); B.save('big-picture-board-v1.1.png'); print(B.size)
