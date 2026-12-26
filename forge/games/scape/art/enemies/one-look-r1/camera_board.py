"""The judge before and after, in the big dungeon room, party in front. python3 -B camera_board.py [out]"""
import sys
from PIL import Image, ImageDraw, ImageFont
import judge_iso
G = '../../../'; F = '/mnt/skills/examples/canvas-design/canvas-fonts/'
room = Image.open(G + 'dungeon/v0.3.1-src/room2.png').convert('RGBA')
cell = lambda f, w, h, c, r: Image.open(f).convert('RGBA').crop((c * w, r * h, c * w + w, r * h + h))
boy = cell(G + 'demo/the-boy/art/out10/walk10.png', 26, 31, 0, 1); rng = cell(G + 'dungeon/v0.3.1-src/ranger.png', 28, 34, 0, 1)
X, Y = 400, 300


def shadow(r, cx, cy, a, b, k):
    p = r.load()
    for y in range(int(cy - b), int(cy + b) + 1):
        for x in range(int(cx - a), int(cx + a) + 1):
            if ((x - cx) / a) ** 2 + ((y - cy) / b) ** 2 <= 1: p[x, y] = tuple(int(v * k) for v in p[x, y][:3]) + (255,)


def scene(m, ox, oy, sh):
    r = room.copy(); shadow(r, X, Y, *sh, .5); r.alpha_composite(m, (X - ox, Y - oy))
    for s, x, y in ((boy, 372, 372), (rng, 428, 380)): b = s.getbbox(); shadow(r, x, y, 9, 4, .5); r.alpha_composite(s.crop(b), (x - (b[2] - b[0]) // 2, y - (b[3] - b[1]) + 2))
    return r.crop((X - 90, 126, X + 90, 396))


o = Image.open('../sheet-r1/ego/judge-idle0.png').convert('RGBA'); b = o.getbbox(); o = o.crop(b)
P = [('BEFORE', 'drawn front-on', scene(o, 75, o.height - 4, (42, 6))), ('AFTER', 'same judge, seen from above', scene(judge_iso.judge(), 110, 220, (38, 22))), ('ATTACK', 'blindfold off, sword up', scene(judge_iso.judge(True), 110, 220, (38, 22)))]
K = 4; W = 180 * K; H = 270 * K; g = 40; im = Image.new('RGB', (g + 3 * (W + g), H + 190), (17, 14, 31)); d = ImageDraw.Draw(im)
f1, f2 = ImageFont.truetype(F + 'PixelifySans-Medium.ttf', 58), ImageFont.truetype(F + 'JetBrainsMono-Regular.ttf', 30)
if __name__ == '__main__':
  for i, (a, t, p) in enumerate(P):
    x = g + i * (W + g); d.text((x, 26), a, font=f1, fill=(240, 236, 250)); d.text((x, 98), t, font=f2, fill=(170, 164, 200)); im.paste(p.convert('RGB').resize((W, H), 0), (x, 150))
  im.save(sys.argv[1] if len(sys.argv) > 1 else 'judge-camera-v0.2.png')
