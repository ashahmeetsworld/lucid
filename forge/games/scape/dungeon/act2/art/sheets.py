"""One labelled sheet per dungeon with every monster on it. python3 sheets.py <font.ttf> <hero.png> <out dir>
hero.png = the boy's walk sheet, for scale. Everything is drawn at 6x with hard pixels."""
import os, sys
from PIL import Image, ImageDraw, ImageFont
D = os.path.dirname(os.path.abspath(__file__)) + '/'; FONT, HERO, OUT = sys.argv[1:4]; Z = 6
F = lambda n: ImageFont.truetype(FONT, n)
V = {'taste': 'v0.3', 'touch': 'v0.2', 'thinking': 'v0.3'}
SETS = {
 'taste': ('TASTE', 'Dungeon 4', (30, 22, 48), (255, 92, 168), [
   ('lurk', 'Lurk', 'Comes up through the floor where you stop.', 'Rising'),
   ('longlurk', 'Long lurk', 'A long shadow nobody threw.', 'Leaning over you'),
   ('flicker', 'Flicker', 'A shop sign that got up. Only hurt while lit.', 'Lit, about to rush'),
   ('barker', 'Barker', 'A whole shopfront, as in your picture. Snaps shut.', 'Mouth open, lit'),
   ('barkerdoor', 'Barker, other option', 'The same shop with a roller door, no mouth.', 'Door up, lit'),
   ('lantern', 'Lantern', 'Floats over gaps. For room 2.', 'Looking at you'),
   ('dealer', 'The dealer', 'Not an enemy. Makes offers. For room 3.', 'Offer on the table')]),
 'touch': ('TOUCH', 'Dungeon 5', (34, 34, 46), (255, 176, 104), [
   ('pall', 'Pall', 'A burial cloth with nobody under it.', 'About to wrap'),
   ('effigy', 'Effigy', 'A tomb figure that stood up. Slow and heavy.', 'About to fall on you'),
   ('halfL', 'Half, left', 'One body on both sides of the wall. For room 2.', 'Open to a hit'),
   ('halfR', 'Half, right', 'Strike one and the other opens.', 'Open to a hit'),
   ('handmoth', 'Hand moth', 'Eats warm handprints off the wall.', 'Feeding')]),
 'thinking': ('THINKING', 'Dungeon 6 · simple first idea', (20, 22, 34), (168, 196, 232), [
   ('murmur', 'Murmur', 'A passing thought. Splits if you strike it.', 'Splitting'),
   ('tangle', 'Tangle', 'Many thoughts knotted together.', 'Tightening')])}
boy = Image.open(HERO).convert('RGBA').crop((0, 0, 16, 28))
def lum(c, k): return tuple(min(255, int(v * k)) for v in c)
for key, (name, sub, bg, ac, mons) in SETS.items():
    cards = []
    for n, title, line, tell in mons:
        ims = [Image.open(f'{D}{key}/{n}-{f}.png').convert('RGBA') for f in ('idle0', 'idle1', 'tell')]
        w = max(760, (boy.width + sum(i.width for i in ims) + 5 * 8) * Z); h = max(i.height for i in ims + [boy]) * Z
        cards.append((title, line, tell, ims, w, h))
    cols = 2; cw = max(c[4] for c in cards); rows = [cards[i:i + cols] for i in range(0, len(cards), cols)]
    H = 190 + sum(max(c[5] for c in r) + 230 for r in rows) + 30; W = cols * (cw + 40) + 40
    im = Image.new('RGBA', (W, H), bg + (255,)); d = ImageDraw.Draw(im)
    d.text((44, 34), name, font=F(84), fill=ac); d.text((48, 126), sub + ' · every monster so far · first draft ' + V[key] + ' · the boy is there for size', font=F(30), fill=(220, 216, 232))
    y = 190
    for r in rows:
        rh = max(c[5] for c in r)
        for i, (title, line, tell, ims, w, h) in enumerate(r):
            x = 40 + i * (cw + 40); d.rectangle((x, y, x + cw, y + rh + 200), fill=lum(bg, 1.45)); d.rectangle((x, y, x + cw, y + 5), fill=ac)
            d.text((x + 22, y + 18), title, font=F(44), fill=(255, 246, 228)); d.text((x + 22, y + 70), line, font=F(28), fill=(204, 200, 220))
            base = y + 120 + rh; px = x + 22
            for k, s in enumerate([boy] + ims):
                b = s.resize((s.width * Z, s.height * Z), 0); im.alpha_composite(b, (px, base - b.height))
                lab = ['', 'Resting', '', tell][k]
                if lab: d.text((px, base + 22), lab, font=F(26), fill=ac if k == 3 else (170, 166, 190))
                px += b.width + 8 * Z
        y += rh + 230
    im.convert('RGB').save(f'{OUT}/monsters-{key}-{V[key]}.png'); print(key, im.size)
