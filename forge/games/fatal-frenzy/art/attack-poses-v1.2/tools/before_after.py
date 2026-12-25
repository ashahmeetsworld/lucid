# before_after.py old.json new.json out.jpg : every strike of each fighter's Space string, old frames above new. The json comes from film.js.
import sys, io, json, base64
from PIL import Image, ImageDraw, ImageFont
a, b, out = sys.argv[1:4]; A, B = (json.load(open(p)) for p in (a, b))
N = dict(echo='Echo', rush='Rushdown', ass='Assassin', grap='Grappler', ward='Warden', anch='Anchor', boun='Bouncer', hex='Hexer')
F = lambda n: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', n)
X0, X1, Y0, L, TOP = 20, 330, 30, 190, 84; CW, CH = X1 - X0, 250 - Y0; n = max(len(v) for d in (A, B) for v in d.values())
o = Image.new('RGB', (L + n * CW + 16, TOP + len(N) * (2 * CH + 26)), '#0b0b12'); d = ImageDraw.Draw(o); y = TOP
d.text((16, 22), 'SPACE, SPACE, SPACE', font=F(34), fill='#fff'); d.text((L + 330, 30), 'the moment each hit lands, in the game', font=F(22), fill='#8d92b8')
for k, nm in N.items():
    for r, (D, t, c) in enumerate(((A, 'before', '#8d92b8'), (B, 'after', '#ff3b58'))):
        d.text((16, y + CH // 2 - 6), t, font=F(22), fill=c)
        if r == 0: d.text((16, y + 16), nm, font=F(27), fill='#fff')
        for i, (_, u) in enumerate(D[k]): o.paste(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).crop((X0, Y0, X1, 250)), (L + i * CW, y))
        y += CH
    y += 26
o.save(out, quality=88); print(o.size)
