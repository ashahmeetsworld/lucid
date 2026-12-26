"""python3 board.py <out dir> <version> [refs]    refs = the style pictures at the SAME square size: other artists' work, project files ONLY."""
import sys
from five import SET
from PIL import Image, ImageDraw, ImageFont
OD, VER = sys.argv[1:3]; REF = len(sys.argv) > 3; FD = '/mnt/skills/examples/canvas-design/canvas-fonts/'; F = lambda n, f='JetBrainsMono-Regular': ImageFont.truetype(FD+f+'.ttf', n); B = 'JetBrainsMono-Bold'; Z = 6; CW, CH = 116, 92; W = 5*CW*Z+6*20
boy = Image.open('../master/ranger-full-colour-native.png').convert('RGBA'); boy = boy.crop(boy.getbbox()); FL = dict(Hearing='0b1020', Smell='0a1412', Taste='0c0820', Ego='0d0c1c', Memory='170b22')
T = 200; RH = 135*Z+80 if REF else 0; o = Image.new('RGB', (W, T+RH+CH*Z+90), (10, 9, 17)); d = ImageDraw.Draw(o); d.text((24, 26), 'FIVE NEW ONES', font=F(88, 'PixelifySans-Medium'), fill=(255, 246, 228), features=['-liga']); d.text((24, 134), f'v{VER}', font=F(30), fill=(190, 184, 206))
if REF:
    k = [('036', 108, 135), ('005', 64, 64), ('022', 128, 128), ('030', 96, 96)]; g = (W-40-sum(q[1] for q in k)*Z)//3; x = 20
    d.text((24, T-14), 'His work, with its squares the same size as ours', font=F(28), fill=(190, 184, 206))
    for n, w, h in k: q = Image.open(f'/tmp/ref/nat{n}.png').resize((w*Z, h*Z), 0); o.paste(q, (x, T+30+135*Z-h*Z)); x += w*Z+g
for c, (rm, n, f) in enumerate(SET):
    x, y = 20+c*(CW*Z+20), T+RH; i = Image.new('RGBA', (CW, CH), '#'+FL[rm]); m = f().i; m = m.crop(m.getbbox()); by = CH-7; i.alpha_composite(m, ((CW-30-m.width)//2+3, by-m.height-(8 if n == 'the angler' else 0))); i.alpha_composite(boy, (CW-27, by-boy.height)); o.paste(i.convert('RGB').resize((CW*Z, CH*Z), 0), (x, y)); d.text((x+10, y+CH*Z+14), f'{rm}: {n[4:]}', font=F(34, B), fill=(255, 246, 228)); print(n, m.size)
o.save(f'{OD}/five-new{"-with-refs" if REF else ""}-v{VER}.png'); print(o.size)
