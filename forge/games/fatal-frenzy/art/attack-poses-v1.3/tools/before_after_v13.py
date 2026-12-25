# before_after_v13.py moves.json out.jpg : E and Q on every direction, E in the air and the dash, old drawing above new, the same tick of the same fight. The json comes from film_moves.js e13,q13,a13,d13.
import sys, io, json, base64
from PIL import Image, ImageDraw, ImageFont
D = json.load(open(sys.argv[1])); N = dict(echo='Echo', rush='Rushdown', ass='Assassin', grap='Grappler', ward='Warden', anch='Anchor', boun='Bouncer', hex='Hexer')
F = lambda n: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', n)
cols = [('E down', 'E + down'), ('E fwd', 'E + forward'), ('E up', 'E + up'), ('air E', 'air E'), ('air E up', 'air E + up'), ('air E down', 'air E + down'), ('Q', 'Q'), ('Q fwd', 'Q + forward'), ('Q up', 'Q + up'), ('Q down', 'Q + down'), ('dash', 'dash')]
CW, CH, L, TOP = 236, 196, 190, 84; o = Image.new('RGB', (L + 11 * CW + 16, TOP + 8 * (2 * CH + 50)), '#0b0b12'); d = ImageDraw.Draw(o); y = TOP
d.text((16, 22), 'E AND Q ON EVERY DIRECTION, E IN THE AIR, THE DASH', font=F(34), fill='#fff'); d.text((L + 940, 30), 'the moment each hit lands, in the game. Draft, switched off', font=F(22), fill='#8d92b8')
cut = lambda u: Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).crop((32, 30, 268, 226))
for k, nm in N.items():
    fr = {}
    for s, new, old in D[k]:
        tag, last = s.split(' ')[-1], ' '.join(s.split(' ')[:-2]).strip()
        if tag == 'D0' or tag[-1] in 'sud': fr.setdefault(last, (new, old))
    d.text((16, y + 38), nm, font=F(27), fill='#fff'); d.text((16, y + 24 + CH // 2 + 20), 'before', font=F(22), fill='#8d92b8'); d.text((16, y + 24 + CH + CH // 2), 'after', font=F(22), fill='#ff3b58')
    for i, (n, t) in enumerate(cols):
        f = fr.get(n); x = L + i * CW
        d.text((x + 6, y + 2), t, font=F(15), fill='#b9bdd8'); o.paste(cut(f[1]), (x, y + 24)); o.paste(cut(f[0]), (x, y + 24 + CH))
    y += 2 * CH + 50
o.save(sys.argv[2], quality=87); print(o.size)
