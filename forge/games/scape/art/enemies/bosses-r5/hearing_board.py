#!/usr/bin/env python3
"""the Hearing boss half of the board: each idea in the dark, in one flare, and fully lit for the designer"""
from PIL import Image, ImageDraw
import board as B
F, F2, INK = B.F, B.F2, B.INK
IDEAS = [
    ('seam', 'A. THE SEAM', 'They took the light out of the wall, and this was behind it. The whole wall is its face; the empty seam is its mouth.'),
    ('room', 'B. THE ROOM', 'You are not in the room with it. You are in it. A flare shows you its teeth, and how close they are.'),
    ('hanging', 'C. THE HANGING ONE', 'It hangs from the seams in the roof, head down, hair on the floor. It swings where the sound is.'),
    ('crowd', 'D. THE CROWD', 'Every small shadow in the mine, stood together as one thing. They have all just heard you.')]
VIEWS = [('dark', 'what you see: nothing, only where a sound came from', (150, 160, 180)), ('flare', 'what you see when one skull-flame flares', (120, 245, 215)),
         ('lit', 'NEVER SEEN IN GAME LIKE THIS (for you only)', (255, 150, 130))]


def board():
    rows = []
    for n, t, line in IDEAS:
        w = 200 * 5; r = Image.new('RGBA', (w * 3 + 20, 128 * 5 + 104), INK); d = ImageDraw.Draw(r); s = B.SC.get('great-shadow-' + n)
        d.text((12, 4), t + (f'     reviewer {s} / 10' if s else ''), font=F(28), fill=(253, 233, 184)); d.text((12, 40), line, font=F2(20), fill=(215, 215, 228))
        for i, (v, cap, c) in enumerate(VIEWS):
            r.paste(B.up(B.L(f'great-shadow-{n}-{v}'), 5), (i * (w + 10), 98)); d.text((i * (w + 10) + 6, 72), cap, font=F(18), fill=c)
            d.rectangle((i * (w + 10), 97, i * (w + 10) + w, 98 + 640), outline=(60, 66, 80))
        rows.append(r)
    return B.stack(rows, 'SCAPE  round 5   HEARING BOSS: the great shadow, four ideas')
