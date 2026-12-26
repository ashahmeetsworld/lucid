"""Fifteen new monsters by one hand. python3 board.py <out dir> <version> [refs]    refs = shows the four pictures the style is read from: other artists' work, project files ONLY, never this repo."""
import sys
import hearing_smell as A1, taste_ego_memory as A2
from hand import *
from PIL import ImageFont
OD, VER = sys.argv[1:3]; REF = len(sys.argv) > 3; FD = '/mnt/skills/examples/canvas-design/canvas-fonts/'; F = lambda n, f='JetBrainsMono-Regular': ImageFont.truetype(FD+f+'.ttf', n); B = 'JetBrainsMono-Bold'; Z = 4; CW, CH, CAP, G = 240, 212, 118, 24; HH = 470 if REF else 330; INK = (255, 246, 228); DIM = (190, 184, 206)
boy = Image.open('../master/ranger-full-colour-native.png').convert('RGBA'); boy = boy.crop(boy.getbbox())
ROOM = dict(Hearing=('04050c', '0c1220', '080c17'), Smell=('060908', '101913', '0b120e'), Taste=('06040e', '130f26', '0d0a1b'), Ego=('07060d', '181523', '110f1a'), Memory=('0b0510', '21121f', '170c18'))   # gap, floor, wall
LINE = {'the long procession': 'Its skulls light one by one, so the sound walks.', 'the ear': 'It lies down to hear where you are.', 'the caller': 'Something far back in there knows your name.', 'the last guard': 'What grew in it looks after it now.', 'the well toad': 'It drank the bad water. The water had young.', 'the shade': 'It grew a roof and fell asleep under it.', 'the still one': 'It holds out a light and waits.', 'the spill': 'A reflection climbing out.', 'the slow light': 'It wears every sign that burned out here.', 'the many moons': 'It opens, and you are in all of them.', 'the slant bishop': 'It has already decided about you.', 'the carved king': 'The king died. Nobody told it to stop.', 'the long day': 'It has gone round this one day for ages.', 'the dream keeper': 'Awake for every dream out here.', 'the walking city': 'Everyone on its back is still asleep.'}
def cell(room, f):
    gap, fl, wl = map(hx, ROOM[room]); i = Image.new('RGBA', (CW, CH), fl); p = i.load(); hz = 96
    for y in range(CH):
        for x in range(CW):
            if y < hz: r = y//16; p[x, y] = gap if y % 16 == 0 or (x+r % 2*18) % 36 == 0 else wl
            else: r = (y-hz)//18; p[x, y] = gap if y < hz+3 or (y-hz) % 18 == 0 or (x+r % 2*20) % 40 == 0 else fl
    m = f().img(); m = m.crop(m.getbbox()); x = max(1, (CW-26-m.width)//2); [p.__setitem__(q, gap) for q in oval(x+m.width/2, CH-12, m.width*.47, 8) if 0 <= q[0] < CW and 0 <= q[1] < CH]
    i.alpha_composite(m, (x, CH-7-m.height)); bx = CW-boy.width-3; [p.__setitem__(q, gap) for q in oval(bx+boy.width//2, CH-7, 12, 4) if 0 <= q[0] < CW and q[1] < CH]; i.alpha_composite(boy, (bx, CH-6-boy.height)); return i
o = Image.new('RGB', (5*CW*Z+6*G, HH+3*(CH*Z+CAP)+20), (10, 9, 17)); d = ImageDraw.Draw(o)
d.text((G+16, 44), 'FIFTEEN NEW MONSTERS, ONE HAND', font=F(108, 'PixelifySans-Medium'), fill=INK, features=['-liga']); d.text((G+16, 184), 'One artist, one style, three for each dungeon. Same pixel size as the boy.', font=F(38), fill=DIM); d.text((G+16, 238), f'One hand v{VER}', font=F(38), fill=DIM)
if REF:
    X = o.width-G
    for n, bb in (('030', (90, 70, 550, 530)), ('022', (50, 0, 250, 256)), ('005', (40, 0, 640, 640)), ('036', (15, 25, 705, 885))): r = Image.open(f'/tmp/ref/img/d-{n}.png').convert('RGB').crop(bb); r = r.resize((round(r.width*400/r.height), 400), Image.LANCZOS); X -= r.width; o.paste(r, (X, 30)); X -= 20
    d.text((X-10, 200), 'the artist', font=F(38), fill=DIM, anchor='ra')
for c, (nm, L) in enumerate(A1.SET+A2.SET):
    for r, (n, f) in enumerate(L):
        x = G+c*(CW*Z+G); y = HH+r*(CH*Z+CAP); o.paste(cell(nm, f).convert('RGB').resize((CW*Z, CH*Z), 0), (x, y)); d.text((x+8, y+CH*Z+8), n, font=F(40, B), fill=INK); d.text((x+8, y+CH*Z+58), LINE[n], font=F(29), fill=DIM)
        if r == 0: w = d.textlength(nm, font=F(48, B)); d.rectangle((x, y, x+w+34, y+78), fill=(10, 9, 17)); d.text((x+10, y+6), nm, font=F(48, B), fill=INK)
o.save(f'{OD}/one-hand{"-with-refs" if REF else ""}-v{VER}.png'); print(o.size)
