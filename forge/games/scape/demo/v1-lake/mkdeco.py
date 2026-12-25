"""where the trees and stones stand (box coordinates). Feet at y."""
import numpy as np, json
r = np.random.default_rng(12); D = []
def P(n, x, y): D.append([n, int(x), int(y)])
# the wood on top of the mine's hill, thinning at the edge
for row, y0 in enumerate(range(8, 60, 15)):
    for x in range(-10, 690, 34):
        X = x + r.integers(-10, 10) + row * 9; lim = np.interp(X, [0,120,240,330,470,600,690], [150, 110, 40, 34, 28, 44, 44])
        if y0 < lim: P('pine%d' % r.integers(1, 4), X, y0 + r.integers(-4, 5))
for x, y in [(20,120),(52,140),(84,150),(16,160),(60,168),(110,120),(128,96),(30,184)]: P('pine%d' % r.integers(1, 4), x, y)
# the west end of the shelf, and the shore's west end
for x, y in [(24,344),(62,352),(98,350),(140,344),(168,334),(150,318),(196,346),(214,326)]: P('pine%d' % r.integers(0, 4), x, y)
for x, y in [(200,482),(236,498),(268,474),(300,500),(340,480),(372,502),(410,486),(446,500),(476,478),(506,502),(160,498),(120,480)]: P('pine%d' % r.integers(0, 4), x, y)
# loose trees along the walk, never in it: near side is where the camera looks past
for n, x, y in [('pine2',540,506),('pine1',760,500),('pine3',792,508),('pine0',738,506),('oak1',930,482),('pine1',968,488),('pine0',1080,474),('pine2',1180,480),('pine3',1212,492),('pine0',1240,478),('pine1',1330,500),('oak0',820,372),('pine2',412,234),('pine0',520,226),('pine1',566,226),('pine0',636,222)]: P(n, x, y)
# the wood on the town side
for row, y in enumerate(range(196, 524, 19)):
    for x in range(1462 + (row % 2) * 14 + [0, 34, 12, 48, 6, 26, 40, 2, 30, 14, 44, 8, 20, 36, 10, 24, 0, 18][row % 18], 1800, 30):
        if r.random() < .86: P('pine%d' % r.integers(1, 4) if r.random() < .9 else 'oak1', x + r.integers(-8, 9), max(y + r.integers(-5, 6), 214 if x > 1600 else 196))
# under the drop: tops of trees far below
for row, y in enumerate((676, 700, 724, 752)):
    for x in range(-6, 1800, 38): P('pine%d' % r.integers(1, 4), x + r.integers(-12, 13) + row * 11, y + r.integers(-6, 7))
for n, x, y in [('pine1',696,62),('pine3',706,84),('pine2',692,106),('pine1',707,128),('pine3',695,150),('pine2',708,172),('pine1',693,194),('pine1',716,214),('pine0',738,212),('rock1',710,398),('rock0',690,412),('rock2',1330,412),('rock0',1310,424),('rock1',1430,250),('rock0',1428,266),('rock1',560,470),('rock0',1130,372),('red1',1002,478),('red0',1024,486),('red2',1262,452),('red0',1420,330),('red1',250,298),('red0',700,300),('cart',566,268),('crate',398,220),('crate',412,226),('log',476,250),('lpost',384,238),
                ('tuft0',780,400),('tuft1',860,366),('tuft2',900,360),('tuft0',1040,352),('tuft1',1100,366),('tuft2',1230,378),('tuft0',1352,330),('tuft1',1356,250),('tuft2',1350,200),('tuft0',640,300),('tuft1',700,240),('tuft2',300,300),('tuft0',1000,430),('tuft1',1150,440),('tuft2',660,470)]: P(n, x, y)
# drifts of tall grass, along the outside of the trail and down to the water
R2 = np.random.default_rng(31)
for cx, cy, n in [(690,400,9),(760,366,8),(660,486,6),(860,470,10),(1010,462,11),(1120,440,9),(960,356,7),(1080,330,6),(1210,440,8),(1300,470,9),(1400,420,9),(1424,330,8),(1340,300,7),(1366,176,5),(1432,206,6),(470,238,6),(250,320,5),(400,300,4),(626,246,5)]:
    for _ in range(n): P('tuft%d' % R2.integers(0, 3), cx + R2.normal(0, 17), cy + R2.normal(0, 7))
for n, x, y in [('red0',1436,352),('oak0',1450,420),('red2',1446,470),('rock1',1444,300),('pine1',690,498),('pine0',668,506)]: P(n, x, y)
D = [q for q in D if not (q[0].startswith(('pine', 'oak', 'red', 'rock')) and 1424 < q[1] < 1600 and 196 < q[2] < 372)]
D = [q for q in D if not (390 < q[1] < 712 and 120 < q[2] < 242) and not (q[0].startswith(('pine', 'oak')) and 690 < q[1] < 1400 and q[2] > 330 and (int(q[1]) * 7) % 10 < 7) and not (q[0].startswith(('pine', 'oak', 'red', 'rock')) and 1400 < q[1] < 1622 and 196 < q[2] < 478)]
for n, x, y in [('red1',948,236),('tuft1',936,238),('tuft2',962,235),('oak1',1112,234),('red0',1086,238),('tuft0',1140,236),('tuft2',1160,234),('tuft1',1290,236),('red2',1312,236),('tuft0',820,226),('red1',1606,322)]: P(n, x, y)
D.sort(key=lambda d: d[2]); json.dump(D, open('deco.json', 'w'), separators=(',', ':')); print(len(D))
