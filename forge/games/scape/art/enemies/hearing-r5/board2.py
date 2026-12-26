"""The Hearing sheet as it grows: ten new beings, then the eight already there. python3 board2.py <out dir> <version> [refs]   refs = adds the style pictures: other artists' work, project files ONLY, never this repo."""
import sys
from more import *
from PIL import ImageDraw, ImageFont
OD, VER = sys.argv[1:3]; REF = len(sys.argv) > 3; FD = '/mnt/skills/examples/canvas-design/canvas-fonts/'; F = lambda n, f='JetBrainsMono-Regular': ImageFont.truetype(FD+f+'.ttf', n); B = 'JetBrainsMono-Bold'
W = 4000; NIGHT, GLOW, INK, PALE = (7, 9, 17), (200, 244, 214), (12, 22, 26), (223, 233, 214); trim = lambda i: i.crop(i.getbbox()); up = lambda i, z: i.resize((round(i.width*z), round(i.height*z)), 0); fr = {f.__name__: [trim(f(0)), trim(f(1))] for _, f in NEWL+NEWD+LIGHT+DARK}
SUB = dict(ferry='It walks ahead of you. It isn\'t showing you the way.', wave='A spine that is a sound wave.', gather='When they all ring at once, they\'re one.', moth='Its wings are the sound it makes.', heron='One leg in black water, listening.', strider='You took its legs for pillars.', tide='The floor was someone.', pair='They come apart, and the strings sound.', ray='It passes over you. Everything goes quiet.', bow='You walked past a hill. It was bowing.')
def row(o, d, L, y, h, z, col):                             # waiting above, attacking below: every being gets one column
    cw = (W-120)/len(L)
    for k, (n, f) in enumerate(L):
        cx = 60+cw*(k+.5); a, b = [up(i, z) for i in fr[f.__name__]]; assert max(a.width, b.width) < cw-10, (n, a.width, b.width, cw)
        o.paste(a, (int(cx-a.width/2), y+h-a.height), a); o.paste(b, (int(cx-b.width/2), y+2*h+40-b.height), b); d.text((cx, y+2*h+66), n, font=F(36, B), fill=col, anchor='ma'); d.text((cx, y+2*h+114), SUB[f.__name__], font=F(25), fill=tuple(int(c*.72+q*.28) for c, q in zip(col, NIGHT if col[0] > 100 else GLOW)), anchor='ma')
hs = [max(i.height for _, f in L for i in fr[f.__name__])*4 for L in (NEWL, NEWD)]; Hh = 200+sum(2*h+350 for h in hs)+470+660+(560 if REF else 0); o = Image.new('RGB', (W, Hh), (14, 12, 24)); d = ImageDraw.Draw(o)
d.text((60, 44), 'HEARING, TEN NEW ONES', font=F(92, 'PixelifySans-Medium'), fill=(255, 246, 228), features=['-liga']); d.text((W-60, 90), f'Draft v{VER}. Waiting on top, attacking underneath.', font=F(32), fill=(200, 194, 214), anchor='ra'); y = 200
for L, h, bg, col, t, s_ in ((NEWL, hs[0], NIGHT, PALE, 'New in the light', 'Dark until they ring, and that is when you can hit them.'), (NEWD, hs[1], GLOW, INK, 'New in the dark', 'All you get is eyes, until something else lights up.')):
    d.rectangle((0, y, W, y+2*h+350), fill=bg); d.text((60, y+30), t, font=F(56, B), fill=col); d.text((60, y+100), s_, font=F(32), fill=(157, 179, 166) if bg == NIGHT else (60, 90, 84)); row(o, d, L, y+170, h, 4, col); y += 2*h+350
def strip(L, y, h, z, f):
    its = [up(fr[g.__name__][1], z) for _, g in L]; g = (W-160-sum(i.width for i in its))/(len(its)-1); x = 80; assert g > 0, g
    for i in its: m = f(i); o.paste(m, (int(x), y+h-m.height), i.split()[3].point(lambda v: 255 if v else 0)); x += i.width+g
d.rectangle((0, y, W, y+470), fill=(226, 224, 232)); d.text((60, y+26), 'The new ones as solid shapes', font=F(40, B), fill=INK); strip(NEWL+NEWD, y, 440, 2, lambda i: Image.new('RGB', i.size, (8, 8, 14))); y += 470
d.rectangle((0, y, W, y+660), fill=(20, 60, 66)); d.text((60, y+26), 'Already on the sheet', font=F(40, B), fill=(255, 246, 228)); strip(LIGHT+DARK, y, 620, 3, lambda i: i.convert('RGB')); y += 660
if REF:
    d.text((60, y+30), 'The five you picked for how it\'s drawn', font=F(40, B), fill=(255, 246, 228)); d.text((W-60, y+44), "other artists' work, private to this project", font=F(28), fill=(200, 194, 214), anchor='ra'); P = [Image.open(f'/tmp/ref/img/d-{n}.png').convert('RGB') for n in ('005', '022', '036', '030', '006')]; hh = 420; x = (W-sum(i.width/i.height*hh for i in P)-4*40)/2
    for i in P: w = int(i.width/i.height*hh); o.paste(i.resize((w, hh), Image.LANCZOS), (int(x), y+110)); x += w+40
o.save(f'{OD}/hearing-ten-new{"-with-refs" if REF else ""}-v{VER}.png'); print(o.size)
