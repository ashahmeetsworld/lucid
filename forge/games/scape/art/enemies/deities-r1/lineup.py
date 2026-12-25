"""Every act's monsters side by side, one size, pulled straight from the master sheet's own lists (../master/draw_master.py). python3 lineup.py <lucid root> <out png>"""
import sys, os
from PIL import Image, ImageDraw
OUTP = sys.argv[2]; H = os.path.dirname(os.path.abspath(__file__)); sys.argv = [sys.argv[0], sys.argv[1]]
src = open(H + '/../master/draw_master.py').read().split("c=section('D1")[0]; exec(src)
FD = '/mnt/skills/examples/canvas-design/canvas-fonts/'; FT = lambda n, b=0: ImageFont.truetype(FD + ('PixelifySans-Medium.ttf' if b else 'JetBrainsMono-Regular.ttf'), n)
def pick(lst, names): 
    d = {n: f for n, f, *_ in lst}; return [d[n][k] for n, k in names]
G = [('ACT 1', 'spirits', [
  ('1 Sight', D1BG, pick(D1, [('pip', 0), ('moss', 0), ('elder', 0)]), 'the cute, friendly start'),
  ('2 Hearing', D2BG, pick(D2, [('shadow grunt', 0), ('masks', 0), ('hollow (new tell)', 2), ('skull-flame: lantern', 0), ('great skull-flame: the bell', 0), ('great skull-flame: the choir', 0), ('THE HANGING ONE (boss), lifted', 0)]), 'part of the dark'),
  ('3 Smell', D3BG, pick(D3, [('grinning', 0), ('mourner', 0), ('bloom', 0), ('pufflings', 0), ('reek', 0), ('THE THUNDERHEAD (first mini-boss), lifted', 0), ('skeleton king (boss)', 0)]), 'the one you want to rethink')]),
 ('ACT 2', 'dream beasts', [
  ('4 Taste', D4BG, pick(D4, [('lurk', 0), ('long lurk', 0), ('flicker', 1), ('barker', 1), ('lantern', 0), ('the dealer (not an enemy)', 2)]), 'dark with the signs still on'),
  ('5 Touch', D5BG, pick(D5, [('pall', 0), ('effigy', 1), ('half, left', 0), ('half, right', 0), ('hand moth', 0)]), 'first draft'),
  ('6 Thinking', D6BG, pick(D6, [('murmur', 0), ('tangle', 0)]), 'first draft, thin')]),
 ('ACT 3', 'deities', [
  ('7 Ego, A', D7BG, [f[k] for n, f, *_ in D7[0:3] for k in (0,)], 'drawn in stars'), ('7 Ego, B', D7BG, [f[0] for n, f, *_ in D7[3:6]], 'statues'), ('7 Ego, C', D7BG, [f[0] for n, f, *_ in D7[6:9]], 'mirrors'),
  ('8 Memory, A', D8BG, [f[0] for n, f, *_ in D8[0:3]], 'the sleepers'), ('8 Memory, B', D8BG, [f[0] for n, f, *_ in D8[3:6]], 'the heat'), ('8 Memory, C', D8BG, [f[0] for n, f, *_ in D8[6:9]], 'the doorways')])]
NB = ImageFont.truetype(FD + 'JetBrainsMono-Bold.ttf', 42); NA = ImageFont.truetype(FD + 'JetBrainsMono-Bold.ttf', 64); Zl = 4; W = 3400
def panel(name, bg, ims, note):
    ims = [i.crop(i.getbbox()) for i in ims]; u = [up(i, Zl) for i in ims]; h = max(max(i.height for i in u), up(BOY, Zl).height); w = max(sum(i.width + 34 for i in u) + 70 + BOY.width * Zl, len(name) * 34 + len(note) * 17 + 80)
    t = Image.new('RGBA', (w, h + 130), bg); d = ImageDraw.Draw(t); d.text((22, 12), name, font=NB, fill=(255, 246, 228)); d.text((44 + d.textlength(name, font=NB), 30), note, font=FT(26), fill=(200, 194, 214)); x = 26
    for i in [up(BOY, Zl)] + u: t.alpha_composite(i, (x, h + 100 - i.height)); x += i.width + 34
    return t
acts = []
for act, line, ps in G:
    P = [panel(*p) for p in ps]; rows = [[]]; x = 0
    for p in P:
        if rows[-1] and x + p.width > W - 80: rows.append([]); x = 0
        rows[-1].append(p); x += p.width + 20
    hh = 110 + sum(max(p.height for p in r) + 20 for r in rows); im = Image.new('RGBA', (W, hh), (14, 12, 24, 255)); d = ImageDraw.Draw(im); d.text((40, 14), act, font=NA, fill=(255, 214, 120)); d.text((290, 44), line, font=FT(34), fill=(214, 206, 226)); y = 110
    for r in rows:
        x = 40; mh = max(p.height for p in r)
        for p in r: bgc = Image.new('RGBA', (p.width, mh), p.getpixel((1, p.height - 1))); bgc.alpha_composite(p.crop((0, 0, p.width, 90)), (0, 0)); bgc.alpha_composite(p.crop((0, 90, p.width, p.height)), (0, mh - p.height + 90)); im.alpha_composite(bgc, (x, y)); x += p.width + 20
        y += mh + 20
    acts.append(im)
head = Image.new('RGBA', (W, 150), (14, 12, 24, 255)); d = ImageDraw.Draw(head); d.text((40, 20), 'THE WHOLE FAMILY', font=FT(84, 1), fill=(255, 246, 228), features=['-liga']); d.text((42, 112), 'The main monsters from all three acts, at one size beside the boy. Dungeon 9 is not drawn yet. v0.2', font=FT(28), fill=(200, 194, 214))
o = Image.new('RGBA', (W, 150 + sum(i.height + 20 for i in acts)), (14, 12, 24, 255)); o.alpha_composite(head); y = 150
for i in acts: o.alpha_composite(i, (0, y)); y += i.height + 20
o.convert('RGB').save(OUTP); print('lineup', o.size)
