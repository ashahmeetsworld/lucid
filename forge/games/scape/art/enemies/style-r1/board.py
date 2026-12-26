"""Fifteen monsters Ashah already loves, one page. python3 board.py <out dir> <version> [refs]   refs = shows the five style pictures: other artists' work, project files ONLY, never this repo."""
import sys
import hearing_smell as A1, taste_ego_memory as A2
from kit34 import *
from PIL import ImageFont
OD, VER = sys.argv[1:3]; REF = len(sys.argv) > 3; FD = '/mnt/skills/examples/canvas-design/canvas-fonts/'; F = lambda n, f='JetBrainsMono-Regular': ImageFont.truetype(FD+f+'.ttf', n); B = 'JetBrainsMono-Bold'; Z = 5; NW, NH = 540, 178; W = NW*Z
boy = Image.open('../master/ranger-full-colour-native.png').convert('RGBA'); boy = boy.crop(boy.getbbox())
ROOM = dict(Hearing=('0a0e18', '10182a', '0d1322', '4fb89a', '2d7f74'), Smell=('0e1712', '18261c', '132019', '8fbf5a', '557f3e'), Taste=('140a22', '221238', '1b0e2d', 'e0608f', '8f3670'), Ego=('0f0f24', '1b1b3d', '151531', 'e0b45c', '96702f'), Memory=('24101f', '3a1a30', '2f1528', 'f08a4b', 'b0523a'))       # gap, floor, wall, light, light's edge
HOW = dict(shadow='edge only, one break', cut='folds cut out in black', glow='the lit line swells', block='flat blocks, pale line', flame='fire in square columns'); PIC = dict(shadow=('005', (60, 0, 640, 640), 'black shadow'), cut=('022', (50, 40, 230, 220), 'blue figure'), glow=('036', (30, 40, 420, 430), 'glowing book'), block=('030', (90, 70, 550, 530), 'pyramid'), flame=('006', (0, 50, 130, 180), 'flame skulls'))
def room(name, L):
    gap, fl, wl, lt, le = map(hx, ROOM[name]); i = Image.new('RGBA', (NW, NH), fl); p = i.load(); hz = 70
    for y in range(NH):
        for x in range(NW):
            if y < hz: r = y//12; p[x, y] = gap if y % 12 == 0 or (x+r % 2*14) % 28 == 0 else wl
            else: r = (y-hz)//18; p[x, y] = gap if y < hz+3 or (y-hz) % 18 == 0 or (x+r % 2*20) % 40 == 0 else fl
    ims = [f().img() for _, f, _ in L]; ims = [m.crop(m.getbbox()) for m in ims]; sp = (NW-60-boy.width-sum(m.width for m in ims))//4; x = sp+4; pos = []
    for m, (n, f, t) in zip(ims, L):
        by = NH-12; cx = x+m.width//2
        if t == 'shadow':                                    # a shadow needs light behind it: hard steps, no fade
            w = m.width//2                                   # an open doorway behind it, and the light it throws across the floor
            for g, k in ((5, le), (0, lt)):
                for q in flat((cx-w-g, hz), (cx-w-g, 18-g), (cx-w+10-g, 8-g), (cx+w-10+g, 8-g), (cx+w+g, 18-g), (cx+w+g, hz), (cx+w+14+g*2, NH), (cx-w-14-g*2, NH)): 0 <= q[1] < NH and 0 <= q[0] < NW and p.__setitem__(q, k)
            for x_ in range(cx-w, cx+w+1): p[x_, hz] = p[x_, hz+1] = le
        else: [p.__setitem__(q, gap) for q in oval(cx, by-4, m.width*.46, 9) if 0 <= q[1] < NH and 0 <= q[0] < NW]
        i.alpha_composite(m, (x, by-m.height)); pos.append(cx); x += m.width+sp
    bx = NW-boy.width-22; [p.__setitem__(q, gap) for q in oval(bx+boy.width//2, NH-13, 12, 4)]; i.alpha_composite(boy, (bx, NH-12-boy.height)); return i, pos, bx+boy.width//2
S = A1.SET+A2.SET; CAP = 190 if REF else 130; HH = 230; o = Image.new('RGB', (W, HH+5*(NH*Z+CAP+30)), (12, 11, 20)); d = ImageDraw.Draw(o)
d.text((60, 44), 'FIFTEEN MONSTERS, FIVE WAYS TO DRAW', font=F(88, 'PixelifySans-Medium'), fill=(255, 246, 228), features=['-liga']); d.text((60, 158), 'The ones you already love, redrawn in 3/4. Same pixel size as the boy.', font=F(32), fill=(200, 194, 214)); d.text((W-60, 90), f'Style test v{VER}', font=F(32), fill=(200, 194, 214), anchor='ra'); y = HH
for name, L in S:
    i, pos, bx = room(name, L); o.paste(i.convert('RGB').resize((W, NH*Z), 0), (0, y)); d.rectangle((0, y, 60+d.textlength(name, font=F(54, B)), y+104), fill=(12, 11, 20)); d.text((30, y+16), name, font=F(54, B), fill=(255, 246, 228))
    for cx, (n, f, t) in zip(pos, L):
        X = cx*Z; Y = y+NH*Z+18
        if REF: pn, bb, pt = PIC[t]; r = Image.open(f'/tmp/ref/img/d-{pn}.png').convert('RGB').crop(bb).resize((150, 150), Image.LANCZOS); o.paste(r, (X-300, Y)); d.text((X-130, Y+14), n, font=F(36, B), fill=(255, 246, 228)); d.text((X-130, Y+66), 'from the '+pt, font=F(28), fill=(230, 210, 150)); d.text((X-130, Y+104), HOW[t], font=F(28), fill=(180, 174, 196))
        else: d.text((X, Y+8), n, font=F(36, B), fill=(255, 246, 228), anchor='ma'); d.text((X, Y+58), HOW[t], font=F(28), fill=(180, 174, 196), anchor='ma')
    d.text((bx*Z, y+NH*Z+32), 'the boy', font=F(30), fill=(200, 194, 214), anchor='ma'); y += NH*Z+CAP+30
o.save(f'{OD}/style-test{"-with-refs" if REF else ""}-v{VER}.png'); print(o.size)
