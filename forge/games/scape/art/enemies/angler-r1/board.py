"""python3 board.py <out dir> <version> [refs]    refs = other artists' work at the same square size, project files ONLY."""
import sys
from angler import *; import shapes
from PIL import ImageFont
OD, VER = sys.argv[1:3]; REF = len(sys.argv) > 3; FD = '/mnt/skills/examples/canvas-design/canvas-fonts/'; f = lambda n, w='JetBrainsMono-Regular': ImageFont.truetype(FD+w+'.ttf', n); INK, DIM = (255, 246, 228), (190, 184, 206); Z = 9; W = 2560
boy = Image.open('../master/ranger-full-colour-native.png').convert('RGBA'); boy = boy.crop(boy.getbbox()); o = Image.new('RGB', (W, 2290 if REF else 1420), (10, 9, 17)); d = ImageDraw.Draw(o)
d.text((40, 30), 'THE ANGLER', font=f(92, 'PixelifySans-Medium'), fill=INK, features=['-liga']); d.text((40, 140), f'v{VER}', font=f(30), fill=DIM)
up = lambda i, z: i.resize((i.width*z, i.height*z), 0)
x = 40; y = 200
d.text((x, y), 'Four black shapes. The third became this one', font=f(28), fill=DIM); d.rectangle((40, y+44, 1240, y+384), fill=(226, 222, 214)); x = 60
for g in (shapes.side, shapes.sulker, shapes.curtain, shapes.moon): i = up(g(), 3); o.paste(i, (x, y+374-i.height), i); x += i.width+14
y2 = y+420; black = angler(); m = Image.new('RGBA', black.size); m.paste((0, 0, 0, 255), (0, 0), black.getchannel('A')); d.text((40, y2), 'Its shape', font=f(28), fill=DIM); d.text((650, y2), 'Greys only', font=f(28), fill=DIM); d.rectangle((40, y2+44, 620, y2+644), fill=(226, 222, 214)); i = up(m, 6); o.paste(i, (56, y2+72), i); d.rectangle((650, y2+44, 1240, y2+644), fill=(8, 8, 8)); i = up(angler(GREY), 6); o.paste(i, (664, y2+72), i)
# beside the boy, on the wet road
w, h = 142, 124; r = Image.new('RGBA', (w, h), '#0b0620'); q = ImageDraw.Draw(r); q.rectangle((0, 92, w, h), fill='#07040f'); q.line((0, 92, w, 92), fill='#1d1248')
a = angler(); by = 112
sh_ = up(a, 1).transpose(1); px = sh_.load(); R = r.load()
for yy in range(2, 13):
    for xx in range(a.width):
        c = px[xx, yy]
        if c[3] and yy % 3: R[8+xx, by+yy-2] = tuple(v//3+4 for v in c[:3])+(255,)
r.alpha_composite(a, (8, by-90)); r.alpha_composite(boy, (113, by-boy.height)); r = up(r, Z).convert('RGB'); o.paste(r, (1270, 200))
if REF:
    y = 1420; d.text((40, y), 'His work, with its squares the same size', font=f(28), fill=DIM); x = 40; z = 6
    for n, ww, hh in (('036', 108, 135), ('005', 64, 64), ('022', 128, 128), ('030', 96, 96)): i = up(Image.open(f'/tmp/ref/nat{n}.png'), z); o.paste(i, (x, y+44+135*z-i.height)); x += i.width+34
o.save(f'{OD}/angler{"-with-refs" if REF else ""}-v{VER}.png'); print(o.size, r.size, a.getbbox())
