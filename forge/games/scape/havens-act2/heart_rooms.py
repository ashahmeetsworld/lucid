"""heart_rooms.py · the hall inside the great house: dark red, lines of light in the floor, fire in bowls, a green chequered carpet nobody walks on"""
from heartkit import *; from city_rooms import shell
def brazier(big=0):
    s = Spr(34, 44); s.r(15, 24, 4, 16, '#4a3440'); s.poly([(8, 42), (17, 30), (26, 42), (23, 42), (17, 34), (11, 42)], '#5a4450'); s.poly([(2, 18), (32, 18), (26, 31), (8, 31)], '#5a3a48'); s.poly([(2, 18), (8, 18), (12, 31), (8, 31)], '#9a6a68'); s.ell(17, 18, 15, 5.5, '#b07a68'); s.ell(17, 18, 12.5, 4, '#ff7a34', 245); s.ell(17, 18, 7, 2.4, '#ffd880', 250); return s.outline('#150a18')
def column(h=116):
    """a stone post with a red light shut inside it"""
    s = Spr(40, h); s.r(4, 14, 32, h - 32, '#4a3a50'); s.r(4, 14, 5, h - 32, '#7a647c'); s.r(30, 14, 6, h - 32, '#2e2236'); s.r(13, 24, 14, h - 54, '#2a1020'); s.r(14, 25, 12, h - 56, '#c82c48', 235)
    for y in range(27, h - 34, 7): s.r(14 + (y // 7 % 3), y, 9, 3, '#ff6a6a', 250); s.r(15, y + 4, 10, 1, '#7a1830', 235)
    s.r(1, 1, 38, 11, '#a88ea6'); s.r(1, 1, 38, 1, '#dcc4d4'); s.r(4, 3, 32, 7, '#8e748e'); s.r(1, 12, 38, 7, '#5a4660'); s.r(1, 18, 38, 3, '#2e2236'); s.r(1, h - 20, 38, 19, '#5a4660'); s.r(1, h - 20, 38, 7, '#a88ea6'); s.r(4, h - 20, 32, 3, '#4a3850'); s.r(1, h - 6, 38, 5, '#2e2236'); return s.outline('#120a18')
def hall():
    W, H = 420, 500; P = Place(W, H, (.50, .37, .46), 88); P.steps = 16; R = P.rng; G = P.g; x0, y0, x1, y1 = 30, 122, 390, 470; w = shell(P, x0, y0, x1, y1, 96, '#6a2c3c', '#54344a', 'tile', 'slab'); cx = 210
    # the wall: carved panels, two long hangings, the shut doors in the middle
    for x in range(8, 352, 38):
        if 118 < x + 10 < 236: continue
        w.r(x, 12, 26, 72, '#4a1c30'); w.r(x + 2, 14, 22, 68, '#7a3444'); [w.r(x + 4 + k, 20 + j * 21 + k, 18 - 2 * k, 1, '#c05a5a') or w.r(x + 4 + k, 20 + j * 21 + 17 - k, 18 - 2 * k, 1, '#c05a5a') or w.r(x + 4 + k, 20 + j * 21 + k, 1, 18 - 2 * k, '#c05a5a') or w.r(x + 21 - k, 20 + j * 21 + k, 1, 18 - 2 * k, '#c05a5a') for j in range(3) for k in (0, 4)]
    w.r(124, 0, 112, 96, '#3a1828'); w.r(128, 4, 104, 92, '#a87a68'); w.r(128, 4, 104, 2, '#e8b898'); w.r(136, 14, 88, 82, '#1c1424'); w.r(138, 16, 84, 80, '#5a2436'); w.r(179, 16, 2, 80, '#1c1424')
    for a, m in ((146, 1), (213, -1)): w.line(a, 26, a + 14 * m, 42, '#e8785c', 200, 2); w.line(a + 14 * m, 42, a + 14 * m, 84, '#e8785c', 200, 2); w.ell(a + 4 * m, 62, 4, 7, '#e8785c', 200); w.ell(a + 4 * m, 62, 2, 5, '#3a1828')
    w.ell(180, 48, 9, 9, '#f0b070'); w.ell(180, 48, 6, 6, '#a8323c'); P.add(w, x0, y0, mirror=0)
    for x in (112, 284): s = Spr(26, 84); s.r(1, 1, 24, 74, '#a82c40'); s.r(1, 1, 24, 3, '#f0b070'); s.r(3, 6, 1, 68, '#f0b070'); s.r(22, 6, 1, 68, '#f0b070'); [s.ell(13, 18 + i * 20, 6 - i, 6 - i, '#f0b070') or 1 for i in ()]; s.ell(13, 22, 6, 6, '#f0b070'); s.ell(13, 22, 3.6, 3.6, '#a82c40'); s.poly([(1, 75), (25, 75), (13, 82)], '#a82c40'); P.add(s.outline('#150a18'), x, y0 - 6, key=y0 + .2, mirror=0)
    for i in range(9): G.r(x0, y0 + i, x1 - x0, 1, mix('#160c1c', '#54344a', i / 9))
    # lines of light: diamonds inside diamonds
    Y, X = np.mgrid[:H, :W]; fl = (X > x0) & (X < x1) & (Y > y0 + 9) & (Y < y1); G.c[fl] = (G.c[fl] * .92).astype(np.uint8)
    for a, b in ((cx, 206), (cx, 330), (cx, 444), (92, 268), (328, 268), (92, 392), (328, 392)):
        d = np.abs(X - a) / 1.55 + np.abs(Y - b); 
        for k, c, e in ((58, '#e84a50', 215), (44, '#a82c40', 150), (20, '#ff7a68', 235)): m = fl & (np.abs(d - k) < .85); G.c[m] = C(c); G.e[m] = e
        P.light(a, b, 6, 74, '#ff4a50', .28)
    # the carpet
    car = np.zeros((H, W), bool); 
    for q in ((cx - 24, 150, cx + 24, 440), (cx - 44, 236, cx + 44, 300), (cx - 78, 356, cx + 78, 408)): car[q[1]:q[3], q[0]:q[2]] = True
    c2 = car.copy(); 
    for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)): c2 |= np.roll(car, (a * 4, b * 4), (0, 1))
    G.c[c2] = C('#c89858'); G.e[c2] = 0; k = ((X // 8 + Y // 8) % 2 == 0); G.c[car & k] = C('#2f7a52'); G.c[car & ~k] = C('#1f5a46'); G.e[car] = 0; e = car & ~np.roll(car, 2, 0); G.c[e] = C('#6ab07a'); e = c2 & ~np.roll(c2, -2, 0); G.c[e] = C('#5a3438')
    for x, y in ((100, 208), (280, 208), (70, 336), (310, 336), (70, 464), (310, 464)): G.ell(x + 24, y - 1, 25, 8, '#1c1020'); P.add(column(), x, y, solid=(1, -15, 39, 2)); P.light(x + 20, y + 8, 40, 96, '#ff3a50', .62)
    for x, y in ((48, 158), (338, 158), (142, 170), (244, 170), (38, 270), (348, 270), (38, 398), (348, 398)): G.ell(x + 19, y, 15, 5, '#1c1020'); P.add(brazier(), x, y, solid=(4, -8, 30, 1)); P.light(x + 17, y + 2, 26, 128, '#ff9a48', .82)
    for x, y in ((62, 220), (332, 220)): s = Spr(26, 40); s.ell(13, 9, 9, 8, '#9a8a90'); s.r(6, 16, 14, 8, '#8a7a84'); s.r(3, 24, 20, 15, '#5a4660'); s.r(3, 24, 20, 3, '#a48ca4'); s.r(9, 8, 3, 1, '#3a2a3a'); s.r(14, 8, 3, 1, '#3a2a3a'); s.r(6, 0, 14, 4, '#c0a070'); P.add(s.outline('#150a18'), x, y, solid=(1, -10, 25, 1))
    for m, x in ((0, 122), (1, 252)):
        s = Spr(46, 40); s.r(1, 10, 44, 6, '#b87a50'); s.r(1, 10, 44, 1, '#f0b880'); s.r(3, 16, 40, 22, '#7a4438'); s.r(3, 16, 40, 2, '#4a2430'); [s.r(8 + i * 9, 4, 5, 7, c) for i, c in enumerate(('#f4e8d0', '#f4e8d0', '#f4e8d0', '#f4e8d0'))]; [s.r(9 + i * 9, 8, 3, 1, '#a8323c') for i in range(4)]; P.add(s.outline('#150a18'), x, 464, solid=(1, -14, 45, 1))      # the cups, all the same way round
    P.block(cx - 200, y0, cx + 200, y0 + 6); G.r(cx - 26, 458, 52, 14, '#a87a68'); G.r(cx - 26, 470, 52, 9, '#e8b898'); P.open(cx - 22, 452, cx + 22, 476)
    P.wet = np.where(fl & ~c2, .16, 0).astype(np.float32); P.light(cx, 478, 20, 90, '#ffe0a8', .7)
    P.meta.update(name='hall', cast='heart', tag='Draft 0.1  ·  the hall', start=[cx, 462, 1], doors=[dict(x=cx, y=464, to='back', label='to go out', r=20)], folk=[dict(r=3, x=0, y=0, d='left', path=[[132, 318], [286, 318]], sp=18, rest=3), dict(r=0, x=182, y=142, d='front'), dict(r=1, x=238, y=142, d='front'), dict(r=4, x=144, y=444, d='front'), dict(r=10, x=300, y=226, d='left')], floor=.1, mirror=.08, fires=[[x + 17, y - 26] for x, y in ((48, 158), (338, 158), (142, 170), (244, 170), (38, 270), (348, 270), (38, 398), (348, 398))])
    P.bake(); P.write('out/hall'); return P
if __name__ == '__main__': p = hall().picture(); p.resize((p.width * 3, p.height * 3), 0).save('/tmp/h/hall.png')
