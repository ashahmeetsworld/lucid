from PIL import Image, ImageDraw, ImageFont, ImageFilter
F='/usr/share/fonts/truetype/dejavu/DejaVuSans'
fH=ImageFont.truetype(F+'-Bold.ttf',30); fS=ImageFont.truetype(F+'.ttf',19); fN=ImageFont.truetype(F+'-Bold.ttf',15); fT=ImageFont.truetype(F+'-Bold.ttf',44); fT2=ImageFont.truetype(F+'.ttf',20)
def pix(im,box,k=10):
    r=im.crop(box); s=r.resize((max(1,r.width//k),max(1,r.height//k))).resize(r.size,Image.NEAREST); im.paste(s,box[:2])
def load(n):
    im=Image.open(f'p{n:02d}.png').convert('RGB'); w,h=im.size
    if n==1: pix(im,(int(w*.70),int(h*.55),w,h))
    if n==2: pix(im,(int(w*.72),0,w,int(h*.2)))
    if n==39: pix(im,(0,int(h*.82),w,h))
    if n==52: pix(im,(0,int(h*.38),w,int(h*.62)))
    return im
S=[
("1 · THE WHOLE WORLD","A patchwork land: each region its own colour and landmark. Towns sit inside nature. Some places rise into the sky.",[1,4,7,2,8,6]),
("2 · THE RANCH + HOME COUNTRY","Gold autumn and deep green. Animals, apple trees, ponds, giant mushrooms. Ordinary days that matter.",[10,14,59,5,47,54,30,12]),
("3 · THE OUTLANDS","Each stretch changes: rain wood, stone circle, pink ruins, badlands, swamp, night camp, pale moonland.",[13,31,29,11,18,57,38,39]),
("4 · HAVENS · ACT 1 (village scale)","Stone and timber, lamps, shop signs, blossom stairs, a tavern glowing at night.",[9,21,45,46,43,41,22,19]),
("5 · THE BIG CITY · ACT 2 (scale jump)","Colour shopfronts, neon, rain, a subway mouth, live music, buildings stacked up.",[16,20,53,50,49,60]),
("6 · ROOMS INSIDE","Small pools of lamp light in dark rooms. Clutter that tells you who lives there.",[23,24,26]),
("7 · GOING DOWN · shallow to deep","Firelit temple > torch halls > crystal caves > glowing pools > glitching doors > the dream turns to line and pattern.",[36,44,48,32,35,34,17,55,56,58,37,51,27,28]),
("8 · WHO LIVES HERE + WHAT YOU CARRY","Odd, funny, uneasy creatures. Tiny foes with shadow blobs. Chunky heroes. A big mixed cast. Ores, gems, tokens, menus.",[3,40,42,52,15,25,33]),
]
W=2400; TH=190; PAD=14; M=40
rows=[]
for t,c,ns in S:
    ims=[load(n) for n in ns]
    lines=[]; cur=[]; cw=0
    for n,im in zip(ns,ims):
        tw=int(im.width*TH/im.height)
        if cur and cw+tw+PAD>W-2*M: lines.append(cur); cur=[]; cw=0
        cur.append((n,im.resize((tw,TH),Image.LANCZOS))); cw+=tw+PAD
    lines.append(cur); rows.append((t,c,lines))
H=170+sum(95+len(l)*(TH+PAD)+30 for _,_,l in rows)+60
B=Image.new('RGB',(W,H),(17,16,22)); d=ImageDraw.Draw(B)
d.text((M,40),"SCAPE · the whole Pinterest board, read as one world",font=fT,fill=(245,232,200))
d.text((M,100),"pinterest-read v1.0 · 7 Dec 2026 · 61 pins (60 different images) · grouped by where they live in the game · numbers = board order",font=fT2,fill=(160,155,170))
y=170
for t,c,lines in rows:
    d.rectangle((M,y,M+8,y+70),fill=(232,170,70))
    d.text((M+22,y),t,font=fH,fill=(245,232,200)); d.text((M+22,y+42),c,font=fS,fill=(185,180,195)); y+=95
    for ln in lines:
        x=M
        for n,im in ln:
            B.paste(im,(x,y)); d.rectangle((x,y,x+30,y+22),fill=(17,16,22)); d.text((x+4,y+2),str(n),font=fN,fill=(232,170,70)); x+=im.width+PAD
        y+=TH+PAD
    y+=30
B=B.crop((0,0,W,y+30)); B.save('board.png'); print(B.size)
