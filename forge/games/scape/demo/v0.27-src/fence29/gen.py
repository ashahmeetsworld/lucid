# ranch boundary fence (his 12 Dec ask): posts + rails in the ranch gate's own palette, one RGBA layer per look
from PIL import Image; import json, base64, io
from collections import Counter, defaultdict
LOOKS = ['day', 'gold', 'dusk', 'night']; bg = {L: Image.open(f'/tmp/fence/bg_{L}.png').convert('RGB') for L in LOOKS}
O, B, H, M, S = (65, 51, 29), (126, 81, 44), (203, 146, 76), (165, 111, 59), (36, 58, 28)
# day -> look colour map from the existing gate (same pixels in every look)
cmap = {L: {} for L in LOOKS}
box = (26, 212, 64, 240)
for L in LOOKS:
  corr = defaultdict(Counter); d, o = bg['day'].crop(box), bg[L].crop(box)
  for y in range(d.height):
    for x in range(d.width): corr[d.getpixel((x, y))][o.getpixel((x, y))] += 1
  for c in (O, B, H, M, S):
    near = min(corr, key=lambda k: sum((a - b) ** 2 for a, b in zip(k, c)))
    cmap[L][c] = corr[near].most_common(1)[0][0]
W, Hh = 480, 300
lay = {}; items = []
def canvas(): return {L: Image.new('RGBA', (W, Hh), (0, 0, 0, 0)) for L in LOOKS}
lay = canvas()
def px(x, y, c, a=255):
  if 0 <= x < W and 0 <= y < Hh:
    for L in LOOKS: lay[L].putpixel((x, y), cmap[L][c] + (a,))
def post(cx, foot, h=11):
  top = foot - h
  for y in range(top, foot + 1):
    for dx, c in ((-2, O), (-1, H), (0, M), (1, B), (2, O)): px(cx + dx, y, c)
  for dx in (-1, 0, 1): px(cx + dx, top - 1, O)
  px(cx - 1, top, H); px(cx, top, H)
  for dx in range(-3, 4): px(cx + dx, foot + 1, S, 150)
  return (cx - 4, top - 2, 9, h + 5, foot)
def hrail(x0, x1, y):
  for x in range(x0, x1 + 1): px(x, y - 1, O); px(x, y, H if x % 5 else M); px(x, y + 1, B); px(x, y + 2, O)
def hfence(x0, x1, foot, step=13, skip=()):
  xs = list(range(x0, x1 + 1, step)); out = []
  for a, b in zip(xs, xs[1:]):
    if any(s0 <= a <= s1 or s0 <= b <= s1 for s0, s1 in skip): continue
    hrail(a + 2, b - 2, foot - 8); hrail(a + 2, b - 2, foot - 4)
    for x in range(a + 2, b - 1): px(x, foot + 1, S, 110)
  for x in xs:
    if any(s0 <= x <= s1 for s0, s1 in skip): continue
    out.append(post(x, foot))
  # one sort item per span, at the fence's foot
  items.append([x0 - 4, foot - 14, x1 - x0 + 9, 17, foot])
def vpost(cx, foot, h=9):
  top = foot - h
  for y in range(top, foot + 1):
    for dx, c in ((-3, O), (-2, H), (-1, M), (0, M), (1, B), (2, O)): px(cx + dx, y, c)
  for dx in range(-2, 2): px(cx + dx, top - 1, O)
  for dx in (-2, -1, 0): px(cx + dx, top, H)
  for dx in range(-3, 3): px(cx + dx, foot + 1, O)
  for dy in range(-2, 3): px(cx + 3, foot - dy, S, 130); px(cx + 4, foot - dy + 1, S, 90)
  return (cx - 5, top - 2, 11, h + 5, foot)
def vfence(x, y0, y1, step=18, skip=()):
  ys = list(range(y0, y1 + 1, step))
  for a, b in zip(ys, ys[1:]):
    if any(s0 <= a <= s1 or s0 <= b <= s1 for s0, s1 in skip): continue
    for ry in (7, 3):
      for y in range(a - ry, b - ry + 1): px(x - 1, y, O); px(x, y, H if ry == 7 else M); px(x + 1, y, O)
    for y in range(a + 2, b - 1): px(x + 2, y, S, 90)
  for y in ys:
    if any(s0 <= y <= s1 for s0, s1 in skip): continue
    r = vpost(x, y); items.append([r[0], r[1], r[2], r[3], y])
hfence(115, 323, 14, skip=[(247, 274)])              # behind the house, past the chimney
vfence(6, 66, 186, step=15)
vfence(6, 234, 246, step=12)               # west side, down to the side gate (the paddock wall + bush close the middle)
vfence(473, 34, 88)                                 # east side, from the north gate down into the trees
hfence(226, 382, 296)                                # under the vegetable patch
out = {'items': items, 'img': {}}
for L in LOOKS:
  b = io.BytesIO(); lay[L].save(b, 'PNG'); out['img'][L] = 'data:image/png;base64,' + base64.b64encode(b.getvalue()).decode()
  comp = bg[L].convert('RGBA'); comp.alpha_composite(lay[L]); comp.convert('RGB').save(f'/tmp/fence/prev_{L}.png')
json.dump(out, open('/tmp/fence/fence.json', 'w')); print(len(items), {L: len(out['img'][L]) for L in LOOKS}, cmap['night'])
