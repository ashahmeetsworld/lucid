"""One page: the light, the shadow, how they play, and every one as a solid shape. python3 board.py <out dir> <version> [refs]   refs = adds the five style pictures: other artists' work, project files ONLY, never this repo."""
import sys
from hearing import *
from PIL import ImageDraw, ImageFont
OD, VER = sys.argv[1:3]; REF = len(sys.argv) > 3; FD = '/mnt/skills/examples/canvas-design/canvas-fonts/'; F = lambda n, f='JetBrainsMono-Regular': ImageFont.truetype(FD+f+'.ttf', n); B = 'JetBrainsMono-Bold'
W = 3900; NIGHT, GLOW, INK = (7, 9, 17), (200, 244, 214), (12, 22, 26); trim = lambda i: i.crop(i.getbbox()); up = lambda i, z: i.resize((i.width*z, i.height*z), 0)
fr = {f.__name__: [trim(f(0)), trim(f(1))] for _, f in LIGHT+DARK}
def row(o, d, L, base, z, col, sub):
    gs = [[up(i, z) for i in fr[f.__name__]] for _, f in L]; w = [max(sum(i.width for i in g)+36, 420) for g in gs]; g = (W-120-sum(w))/(len(L)-1); x = 60; assert g > 10, g
    for (n, f), q, ww in zip(L, gs, w):
        a = x+(ww-sum(i.width for i in q)-36)/2
        for i in q: o.paste(i, (int(a), base-i.height), i); a += i.width+36
        d.text((x+ww/2, base+22), n, font=F(34, B), fill=col, anchor='ma'); d.text((x+ww/2, base+66), sub[f.__name__], font=F(26), fill=tuple(int(c*.72+b*.28) for c, b in zip(col, NIGHT if col[0] > 100 else GLOW)), anchor='ma'); x += ww+g
SUB = dict(flame='One small ring at a time.', wheel='Seven voices, going round.', drummer='The chest is the drum. Hit it on the beat.', bell='When it rings, the whole room shows.', grunt='Waits low, then goes long.', juggler='Watch which head looks at you.', hollow='Its face opens. Someone is in there.', hanging='Its eyes were never its eyes.')
def scene(k):                                               # the same room, three moments
    w, h = 230, 172; s = Image.new('RGBA', (w, h), NIGHT+(255,)); p = s.load(); lx, ly = 122, 112
    if k == 1:
        for x in range(w):
            for y in range(h):
                q = math.hypot((x-lx)/1.25, y-ly); a = int(math.atan2(y-ly, x-lx)*9); q += (a*37 % 7)*.9
                if q < 112: p[x, y] = hx('0f5560' if q > 94 else '14a592' if q > 66 else '4ff0b0' if q > 30 else '0f5560' if q > 26 else '14a592')
        for i, (n, x, y, m) in enumerate((('juggler', 8, 100, 1), ('grunt', 20, 168, 0), ('hollow', 148, 146, 1))):
            im = fr[n][0]; im = im.transpose(Image.FLIP_LEFT_RIGHT) if m == 0 else im; s.alpha_composite(im, (x, max(0, y-im.height)))
        im = fr['flame'][1]; s.alpha_composite(im, (lx-im.width//2, ly+14-im.height))
    else:
        e = lambda x, y, a, b: [p.__setitem__((x+i+g, y+j), WH) for i in range(a) for j in range(b) for g in (0, a+3)]
        def pairs(jx, jy, gx, gy, hx_, hy, wide):             # the same eyes each one really has: five pairs, one pair, one alone
            [e(jx+a, jy+c, 3 if wide else 4, 4 if wide else 1) for a, c in ((0, 36), (17, 11), (41, 0), (65, 11), (82, 36))]; e(gx, gy, 5, 2); [p.__setitem__((hx_+i, hy+q), WH) for i in range(3) for q in range(3)]
        if k == 0: pairs(12, 9, 56, 137, 165, 89, 0); im = fr['flame'][0]; s.alpha_composite(im, (lx-im.width//2, ly+14-im.height)); q = Pic(w, h); [sound(q, lx, ly+6, r, 0, 6.28, c, .3) for r, c in ((13, 'T'), (20, 'D'))]; s.alpha_composite(q.i)
        else: pairs(76, 24, 30, 148, 196, 120, 1)
    return s
Hh = 200+1040+960+1130+430+(560 if REF else 0); o = Image.new('RGB', (W, Hh), (14, 12, 24)); d = ImageDraw.Draw(o); d.text((60, 44), 'HEARING, LIGHT AND DARK', font=F(92, 'PixelifySans-Medium'), fill=(255, 246, 228), features=['-liga']); d.text((W-60, 90), f'Draft v{VER}. Waiting, then attacking.', font=F(32), fill=(200, 194, 214), anchor='ra'); y = 200
d.rectangle((0, y, W, y+1040), fill=NIGHT); d.text((60, y+34), 'The light', font=F(56, B), fill=(185, 251, 208)); d.text((60, y+104), 'Fire skulls. Dark until they ring, and that is when you can hit them.', font=F(32), fill=(157, 179, 166)); row(o, d, LIGHT, y+910, 5, (223, 233, 214), SUB); y += 1040
d.rectangle((0, y, W, y+960), fill=GLOW); d.text((60, y+34), 'The dark', font=F(56, B), fill=INK); d.text((60, y+104), 'Shadows. All you get is eyes, until something else lights up.', font=F(32), fill=(60, 90, 84)); row(o, d, DARK, y+850, 4, INK, SUB); y += 960
d.text((60, y+30), 'How they play together', font=F(56, B), fill=(255, 246, 228)); z = 5; O = (W-3*230*z)//4
for k, t in enumerate(('You hear it first.', 'It rings. Now you can hit it, and see who else is here.', 'Dark again. They have moved.')): x = O+k*(230*z+O); o.paste(up(scene(k), z), (x, y+120)); d.text((x+4, y+120+172*z+22), t, font=F(27), fill=(226, 220, 238))
y += 1130; d.rectangle((0, y, W, y+430), fill=(226, 224, 232)); d.text((60, y+26), 'Every one as a solid shape', font=F(40, B), fill=INK); its = [trim(fr[f.__name__][1]) for _, f in LIGHT+DARK]; z = 2; g = (W-160-sum(i.width*z for i in its))/7; x = 80
for i in its: m = up(i, z); o.paste((8, 8, 14), (int(x), y+400-m.height), m.split()[3].point(lambda v: 255 if v else 0)); x += m.width+g
y += 430
if REF:
    d.text((60, y+30), 'The five you picked for how it\'s drawn', font=F(40, B), fill=(255, 246, 228)); d.text((W-60, y+44), "other artists' work, private to this project", font=F(28), fill=(200, 194, 214), anchor='ra'); P = [Image.open(f'/tmp/ref/img/d-{n}.png').convert('RGB') for n in ('005', '022', '036', '030', '006')]; hh = 420; x = (W-sum(i.width/i.height*hh for i in P)-4*40)/2
    for i in P: w = int(i.width/i.height*hh); o.paste(i.resize((w, hh), Image.LANCZOS), (int(x), y+110)); x += w+40
o.save(f'{OD}/hearing-light-and-dark{"-with-refs" if REF else ""}-v{VER}.png'); print(o.size)
