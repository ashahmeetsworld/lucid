# before_after_moves.py moves.json out.jpg : the moment each hit lands, old drawing above new, the same tick of the same fight. The json comes from film_moves.js.
import sys, io, json, base64
from PIL import Image, ImageDraw, ImageFont
D = json.load(open(sys.argv[1])); N = dict(echo='Echo', rush='Rushdown', ass='Assassin', grap='Grappler', ward='Warden', anch='Anchor', boun='Bouncer', hex='Hexer')
SIG = dict(echo=[('xs', 'Q, leaves a copy')], rush=[('xs', 'Q, spin'), ('xt', 'Q, spin')], ass=[('xs', 'E after a cut')], grap=[('xs', 'throw'), ('ys', 'Q, magnet')], ward=[('xs', 'E at his wall')], anch=[('xs', 'they ran, he came'), ('ys', 'E, rides in'), ('zs', 'Q, drags you')], boun=[('xs', 'Q, rope')], hex=[('xs', 'curses herself'), ('xk', 'carries it')])
F = lambda n: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', n)
cols = [('ls', 'Space + down'), ('fs', 'Space + forward'), (('us', 'ds'), 'Space + up'), ('as', 'air'), ('af', 'air + forward'), ('au', 'air + up'), ('ad', 'air + down')]
CW, CH, L, TOP = 236, 196, 190, 84; o = Image.new('RGB', (L + 10 * CW + 16, TOP + 8 * (2 * CH + 50)), '#0b0b12'); d = ImageDraw.Draw(o); y = TOP
d.text((16, 22), 'SIGNATURES, EVERY DIRECTION, AND THE AIR', font=F(34), fill='#fff'); d.text((L + 830, 30), 'the moment each hit lands, in the game. Draft, switched off', font=F(22), fill='#8d92b8')
cut = lambda u: Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).crop((32, 30, 268, 226))
for k, nm in N.items():
    fr = {}
    for s, new, old in D[k]: fr.setdefault(s.split(' ')[-1], (new, old))
    d.text((16, y + 38), nm, font=F(27), fill='#fff'); d.text((16, y + 24 + CH // 2 + 20), 'before', font=F(22), fill='#8d92b8'); d.text((16, y + 24 + CH + CH // 2), 'after', font=F(22), fill='#ff3b58')
    for i, (n, t) in enumerate(SIG[k] + cols):
        f = next(fr[a] for a in ((n,) if isinstance(n, str) else n) if a in fr); x = L + i * CW
        d.text((x + 6, y + 2), t, font=F(15), fill='#ffd36a' if i < len(SIG[k]) else '#b9bdd8'); o.paste(cut(f[1]), (x, y + 24)); o.paste(cut(f[0]), (x, y + 24 + CH))
    y += 2 * CH + 50
o.save(sys.argv[2], quality=87); print(o.size)
