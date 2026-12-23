#!/usr/bin/env python3
"""thunderhead-lift.png: his pick, before and after, then in the shrine at play size"""
from PIL import Image, ImageDraw
import board as B
M = B.M; up = B.up


def scene(f, wd=202, ht=104):
    fl = M.floor(wd, ht, 'clean' if 'clean' in f else 'stench', 9); s = B.L('thunderhead-' + f)
    fl.alpha_composite(s, (68, 0)); fl.alpha_composite(M.BOY, (8, 64)); fl.alpha_composite(M.RANGER, (30, 62)); return up(fl, 5)


if __name__ == '__main__':
    a, b, c = scene('tell1'), scene('rain0'), scene('empty0'); w = a.width * 3 + 40
    o = Image.new('RGBA', (w, 1130), B.INK); d = ImageDraw.Draw(o)
    d.text((12, 10), 'THE THUNDERHEAD, lifted     your pick for the first Smell mini-boss, for now', font=B.F(34), fill=(253, 233, 184))
    d.rectangle((0, 62, w, 520), fill=M.D3BG); d.rectangle((w - 480, 62, w, 520), fill=M.CLBG); x = 16
    for n, cap in (('reek-thunderhead-idle0', 'before'), ('thunderhead-idle0', 'now: drifting'), ('thunderhead-tell0', 'filling up'), ('thunderhead-tell1', 'full: get off the ring'), ('thunderhead-rain0', 'it lets go'), ('thunderhead-empty0', 'empty: hit it now'), ('thunderhead-clean0', 'healed')):
        i = B.L(n); i = up(i.crop(i.getbbox()), 4)
        if i.width > 440: i = up(B.L(n).crop((9, 2, 115, 98)), 4)
        if n.endswith('clean0'): x = w - 460
        o.alpha_composite(i, (x, 480 - i.height)); d.text((x, 488), cap, font=B.F2(18), fill=(200, 215, 205)); x += 428
    for k, i in enumerate((a, b, c)): o.paste(i, (k * (a.width + 20), 540))
    d.text((12, 1078), 'It drifts over you, fills, and the floor lights up where it will rain. Step off the ring, wait it out, hit it while it is empty.', font=B.F2(22), fill=(215, 215, 228))
    o.convert('RGB').save(B.HERE + 'thunderhead-lift.png'); print(o.size)
