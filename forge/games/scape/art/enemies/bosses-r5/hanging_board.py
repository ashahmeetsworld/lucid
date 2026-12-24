#!/usr/bin/env python3
"""hanging-one-lift.png: the Hearing boss, beat by beat as the player sees it, then lit for the designer"""
from PIL import Image, ImageDraw
import board as B
up, F, F2, INK = B.up, B.F, B.F2, B.INK
BEATS = [('great-shadow-seam-flare', '1. ARRIVAL', 'a flare catches a split in the wall, and one eye. next flare, it is gone'),
         ('hanging-swingR-flare', '2. IT HANGS (phase 1)', 'it swings through the dark. you follow it by sound, and get it in pieces'),
         ('hanging-heard-flare', '3. IT HEARD YOU', 'it stops dead and opens its eyes. now you see the whole face. move'),
         ('hanging-bite-flare', '4. IT COMES DOWN', 'the bite. it lands where the last sound was'),
         ('hanging-in1-flare', '5. INSIDE (phase 2)', 'it let go of the roof. you are in its mouth; the false sounds make no ripple'),
         ('hanging-end-flare', '6. THE EYE', 'it looks. this is where the first swing lands')]
LIT = [('great-shadow-hanging-lit', 'the option you picked'), ('hanging-hang0-lit', 'lifted: hanging'), ('hanging-swingL-lit', 'swinging'), ('hanging-bite-lit', 'biting')]

if __name__ == '__main__':
    w, h = 1000, 640; o = Image.new('RGBA', (w * 3 + 40, 70 + 2 * (h + 80) + 60 + 512 + 50), INK); d = ImageDraw.Draw(o)
    d.text((12, 12), 'THE HANGING ONE, lifted     your pick for the Hearing boss, with B as its second phase', font=F(34), fill=(253, 233, 184))
    for k, (n, t, l) in enumerate(BEATS):
        x, y = k % 3 * (w + 20), 70 + k // 3 * (h + 80)
        d.text((x + 8, y), t, font=F(24), fill=(120, 245, 215)); d.text((x + 8, y + 32), l, font=F2(20), fill=(215, 215, 228)); o.paste(up(B.L(n), 5), (x, y + 62)); d.rectangle((x, y + 62, x + w, y + 62 + h), outline=(60, 66, 80))
    y = 70 + 2 * (h + 80); d.text((8, y), 'NEVER SEEN IN GAME LIKE THIS (lit, for you only)', font=F(24), fill=(255, 150, 130))
    for k, (n, l) in enumerate(LIT): o.paste(up(B.L(n), 4).crop((25, 0, 770, 512)), (k * 758, y + 38)); d.text((k * 758 + 8, y + 556), l, font=F2(20), fill=(215, 215, 228))
    o.convert('RGB').save(B.HERE + 'hanging-one-lift.png'); print(o.size)
