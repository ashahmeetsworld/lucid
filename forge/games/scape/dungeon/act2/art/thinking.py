"""THINKING monster drafts v0.1. Nothing is settled for this dungeon, so two plain ideas only: a thought, and too many of them."""
import math, os, sys, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from px import *
OUT = os.path.dirname(os.path.abspath(__file__)) + '/thinking/'; os.makedirs(OUT, exist_ok=True)
INK, P1, P2, P3, ACC = '#1a1c30', '#e9e4d2', '#b9b4b0', '#7d7a92', '#f0c95c'
def scrib(s, cx, cy, r, seed, turns, cols, q=.85, b=0):                  # one line that keeps going round
    rn = random.Random(seed); ph = rn.random() * 6; last = None; N = int(turns * 40)
    for i in range(N):
        a = i / 40 * 6.283 + ph; rr = r * (.62 + .38 * math.sin(i * .137 * 2 + seed + b * .5)); p = (cx + math.cos(a) * rr, cy + math.sin(a * 1.03) * rr * q)
        if last: s.line(*last, *p, cols[(i // 9) % len(cols)])
        last = p
def murmur(f):                                                           # one small thought: a scribble with two eyes, going round and round
    s = S(24, 26); b = f == 'idle1'; t = f == 'tell'; y = 13 + b; s.ell(12, y, 7.5, 7, [hx('#2a2c48')], 0, False); s.outline(INK); scrib(s, 12, y, 9 + t * 1.5, 3, 2.2, [P1, P1, P2], .95, b)
    s.rect(7, y - 4, 4, 4, INK); s.rect(13, y - 4, 4, 4, INK); s.rect(8, y - 3, 2, 2, P1); s.rect(14, y - 3, 2, 2, P1)
    if t: s.rect(8, y - 4, 2, 4, ACC); s.rect(14, y - 4, 2, 4, ACC)
    s.curve([(12, y - 8), (14, y - 11), (11, y - 12)], P2); return s
def tangle(f):                                                           # what they turn into if you keep at them
    s = S(54, 50); b = f == 'idle1'; t = f == 'tell'; y = 25 + b; s.ell(27, y, 19, 17, [hx('#23253f'), hx('#2a2c48')], 1); s.outline(INK)
    scrib(s, 27, y, 22, 5, 2.1, [P1, P1, P2], .85, b); scrib(s, 17, y + 2, 11 + t, 8, 1.6, [P3], .95, b); scrib(s, 38, y - 2, 11 + t, 9, 1.6, [P3], .95, b)
    for i, (x, q) in enumerate(((12, -8), (32, -12), (37, 3), (15, 7), (28, 11))):      # other pairs of eyes, all looking somewhere else
        o = t or (i + b) % 2; s.rect(x - 1, y + q - 1, 8, 4, INK); [s.rect(x + z, y + q, 2, 2 if o else 1, ACC if t else P3) for z in (0, 4)]
    s.rect(20, y - 6, 6, 6, INK); s.rect(29, y - 5, 6, 6, INK); s.rect(22, y - 4, 2, 3, P1); s.rect(31, y - 3, 2, 3, P1)
    return s
if __name__ == '__main__':
    for n, fn in {'murmur': murmur, 'tangle': tangle}.items():
        for f in ('idle0', 'idle1', 'tell'): fn(f).im.save(f'{OUT}{n}-{f}.png')
