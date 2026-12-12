# Fatal Frenzy big-picture board v1.0 (12 Dec 2026). Run from this folder: python3 board.py
from PIL import Image, ImageDraw, ImageFont
F='/usr/share/fonts/truetype/dejavu/DejaVuSans'
fT=ImageFont.truetype(F+'-Bold.ttf',46); fT2=ImageFont.truetype(F+'.ttf',21)
fH=ImageFont.truetype(F+'-Bold.ttf',30); fS=ImageFont.truetype(F+'.ttf',20); fN=ImageFont.truetype(F+'-Bold.ttf',15)
CLIPS={7,8,9,12,18,20,24}
S=[
("1 · RED AND BLACK CUT-INS","Torn strips, slashed portraits, eyes ripped through red. The frenzy and finisher moment.",[42,43,44,45]),
("2 · PSYCHIC POWER","A lone figure at the eye of a storm: rocks lift, aura boils, lines crackle. What the frenzy looks like.",[29,30,31,40,41,19]),
("3 · NEON COMIC ACTION","Pink, purple and lime on black and white ink. Halftone, speed lines, graffiti letters, a boot sole smashing at the camera.",[37,38,47,48,49,51,46,13,33]),
("4 · FIGHTERS IN MOTION","Side-on sprite sheets and clips: idle, run, attack, charge, hit, death. Combos roughed out on a grey grid first.",[7,8,9,10,12,18,2,3]),
("5 · HITS AND EFFECTS","Slash arcs, beams, sigils and ink smoke. Big readable shapes in two or three colours.",[4,5,6,11]),
("6 · LIVING ARENAS","Side-scroller places that glow and breathe: spirit forests, ruins in the rain, a cathedral, a one-colour boss room, a starry sky.",[1,17,24,25,32,52,26,27,28,22,34,35]),
("7 · THE CITY THAT WATCHES","Neon towers, trains, billboards. A news screen asks: hero or menace? A street brawl in the rain.",[20,21,23,36,50]),
("8 · MENUS, TYPE AND STICKERS","Comic-panel menus, athletes in slanted panels, bold type posters, sticker art, an ink-splat festival poster.",[14,15,16,39,53]),
]
used=sorted(n for s in S for n in s[2]); assert used==list(range(1,54)), set(range(1,54))-set(used)
W=2400; TH=280; PAD=12; M=44
def wrap(t,n=140):
    out=[];cur=''
    for w in t.split():
        if len(cur)+len(w)+1>n: out.append(cur); cur=w
        else: cur=(cur+' '+w).strip()
    return out+[cur]
rows=[]
for t,c,ns in S:
    lines=[];cur=[];cw=0
    for n in ns:
        im=Image.open(f'pins/p{n:02d}.png').convert('RGB'); tw=int(im.width*TH/im.height)
        if cur and cw+tw+PAD>W-2*M: lines.append(cur); cur=[]; cw=0
        cur.append((n,im.resize((tw,TH),Image.LANCZOS))); cw+=tw+PAD
    if cur: lines.append(cur)
    rows.append((t,wrap(c),lines))
H=210+sum(70+26*len(c)+len(l)*(TH+PAD)+34 for _,c,l in rows)+30
B=Image.new('RGB',(W,H),(12,10,12)); d=ImageDraw.Draw(B)
RED=(232,36,60); CREAM=(240,232,214); GREY=(165,158,160)
d.text((M,40),"FATAL FRENZY · the whole Pinterest board, read as one game",font=fT,fill=CREAM)
d.text((M,104),"pinterest-read v1.0 · 12 Dec 2026 · 53 pins · grouped by what each one does for the game",font=fT2,fill=GREY)
d.text((M,136),"pNN = board order · red frame = a moving clip",font=fT2,fill=RED)
y=210
for t,cl,lines in rows:
    d.rectangle((M,y,M+8,y+40+26*len(cl)),fill=RED); d.text((M+22,y),t,font=fH,fill=CREAM)
    for i,l in enumerate(cl): d.text((M+22,y+42+26*i),l,font=fS,fill=GREY)
    y+=70+26*len(cl)
    for ln in lines:
        x=M
        for n,im in ln:
            B.paste(im,(x,y))
            if n in CLIPS: d.rectangle((x-3,y-3,x+im.width+2,y+TH+2),outline=RED,width=3)
            d.rectangle((x,y,x+46,y+22),fill=(12,10,12)); d.text((x+4,y+2),f'p{n:02d}',font=fN,fill=RED if n in CLIPS else GREY)
            x+=im.width+PAD
        y+=TH+PAD
    y+=34
B.save('big-picture-board-v1.0.png'); print(B.size)
