#!/usr/bin/env python3
"""round-4.png: every new piece at 6x (play zoom) in the mine, lit by the skull-flame lantern, beside his picks. python3 sheet.py [name]"""
import sys, json, os
from PIL import Image, ImageDraw
import shadows as SHD
R3 = SHD.R3; HERE = SHD.HERE; EN = HERE + '../'
FRS = ('idle0', 'idle1', 'tell'); L = lambda p: Image.open(EN + p + '.png').convert('RGBA')
crop = lambda i: i.crop(i.getbbox())
LAN = crop(L('hearing-r2/skull-flame-lantern-idle0'))


def scene(spr, self_lit):
    """boy + Ranger, then the piece; a great flame lights the floor itself, a shadow is caught by the small lantern flame"""
    sp = crop(spr); x0 = 4 + 16 + 2 + 23 + 8; W = x0 + sp.width + (6 if self_lit else 8 + LAN.width); H = max(sp.height, 34) + 14; gy = H - 5
    im = R3.mine_floor(W, H, 5)
    if self_lit: R3.light(im, x0 + sp.width / 2, gy - 6, sp.width * .95, max(22, sp.height * .75))
    else: R3.light(im, W - 14, gy - sp.height * .4, sp.width * .95 + 12, max(18, sp.height * .85))
    im.alpha_composite(sp, (x0, gy - sp.height)); im.alpha_composite(R3.BOY, (4, gy - R3.BOY.height)); im.alpha_composite(R3.RANGER, (22, gy - R3.RANGER.height))
    if not self_lit: im.alpha_composite(LAN, (W - LAN.width - 3, gy - LAN.height - 2))
    return im.resize((W * 6, H * 6), 0)


def dark(spr):
    sp = crop(spr); W, H = 57 + sp.width, max(sp.height, 34) + 14; im = R3.mine_floor(W, H, 5)
    im.alpha_composite(sp, (52, H - 5 - sp.height)); im.alpha_composite(R3.BOY, (4, H - 5 - R3.BOY.height)); im.alpha_composite(R3.RANGER, (22, H - 5 - R3.RANGER.height))
    return im.resize((W * 6, H * 6), 0)


SC = json.load(open(HERE + 'scores.json')) if os.path.exists(HERE + 'scores.json') else {}
GP = [L('d2-d3-v0.2/d2-great-skull-flame-' + f) for f in ('idle0', 'tell')]
PIECES = [
    ('great-bell', 'THE BELL', 'great skull-flame, idea 1. it sways without a sound. when the skull swings out, it rings: be out of the ring.', GP, 1),
    ('great-choir', 'THE CHOIR', 'great skull-flame, idea 2. they sing in turns. when the great eyes open, every mouth opens at once.', GP, 1),
    ('great-buried', 'THE BURIED ONE', 'great skull-flame, idea 3. too big for the room. it heaves up to its teeth and its eyes erupt.', GP, 1),
    ('hollow', 'HOLLOW, new tell', 'idles unchanged. grin kept; star eye and waving arms gone.', [L('hearing-r3/hollow-idle0'), L('hearing-r3/hollow-tell')], 0),
    ('gathering-wave', 'GATHERING A, the wave', 'arms with elbows and real hands, all leaning toward a sound. then they come over.', [L('hearing-r3/gathering-idle0'), L('hearing-r3/gathering-tell')], 0),
    ('gathering-throat', 'GATHERING B, the throat', 'one arm, too long, out of a hole. when the hand comes down, the hole has teeth all the way round.', [L('hearing-r3/gathering-idle0'), L('hearing-r3/gathering-tell')], 0)]


def block(n, title, line, was, lit):
    fr = [L(f'hearing-r4/{n}-{f}') for f in FRS]
    a = R3.frames_box(was, bg=(24, 44, 40, 255)); b = R3.frames_box(fr)
    r1 = R3.row([a, b]); d = ImageDraw.Draw(r1)
    r2 = R3.row(([] if lit else [dark(fr[2])]) + [scene(fr[0], lit), scene(fr[2], lit)])
    s = SC.get(n); return R3.stack([R3.text_card(title + (f'    reviewer {s} / 10' if s else ''), line + '   (green box = your pick / last round)', max(r1.width, 1500)), r1, r2])


if __name__ == '__main__':
    if len(sys.argv) > 1:
        for p in PIECES:
            if p[0] in sys.argv[1:]: block(*p).save(f'/tmp/b-{p[0]}.png')
    else:
        bl = [block(*p) for p in PIECES]; col = [R3.stack(bl[:3]), R3.stack(bl[3:])]
        o = Image.new('RGBA', (sum(c.width for c in col), max(c.height for c in col) + 64), R3.BG)
        ImageDraw.Draw(o).text((14, 14), 'SCAPE  D2 HEARING  round 4: three great skull-flames, a devilish hollow, two gatherings   (new, not approved yet. scores were given just before the last small fixes)', font=R3.FB(30), fill=(253, 233, 184))
        x = 0
        for c in col: o.alpha_composite(c, (x, 64)); x += c.width
        o.convert('RGB').save(HERE + 'round-4.png'); print(o.size)
