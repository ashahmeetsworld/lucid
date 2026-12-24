"""calm53.py: one angle for the ground. The low outcrops had a wedge of lit grass leaning back behind them and the flats had wavy ridges
across them, so the same ground tipped two ways at once. Both go: rock in front, level grass behind, nothing leaning. Works on sheet55.png in place
(run after far53.py)."""
import numpy as np, os, sys
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../v0.39-src/art'))
from pal39 import IDX
P = os.path.join(HERE, 'sheet55.png'); im = Image.open(P); S = np.array(im); G0 = IDX['grass']; r = np.random.default_rng(53)
grass = lambda a: (a >= G0) & (a <= G0 + 7)
rock = lambda a: (a >= IDX['rock']) & (a <= IDX['rock'] + 6)
# x0, y0, x1, y1 in the sheet: outcrops (keep the rock and the lit cap along it) and ridges (all of it goes)
OUT = [(447, 550, 588, 606), (682, 522, 808, 580), (285, 668, 378, 728), (522, 672, 624, 732), (450, 1196, 562, 1256), (748, 1178, 866, 1234), (1150, 1060, 1268, 1118), (478, 1576, 586, 1630), (952, 1598, 1080, 1654), (364, 1668, 476, 1726), (702, 1684, 826, 1746), (1104, 1694, 1216, 1754), (326, 1388, 382, 1432), (326, 1462, 368, 1514), (1210, 1160, 1316, 1222), (2706, 546, 2860, 606), (498, 200, 610, 262)]
RID = [(742, 616, 874, 654), (656, 698, 790, 742), (832, 712, 962, 752), (2488, 568, 2608, 606), (2216, 498, 2356, 540), (900, 222, 1050, 272), (300, 258, 440, 300), (876, 364, 1036, 404)]
CLEAN = [(596, 552, 676, 586), (596, 586, 676, 612)]
def lay(x0, y0, x1, y1, keep):
    A = S[y0:y1, x0:x1]; h, w = A.shape; rk = rock(A); m = grass(A)
    if keep:
        for k in range(1, 4): m[:-k] &= ~rk[k:]                              # the cap stays on the rock
    u = np.minimum(np.arange(w), np.arange(w)[::-1])[None, :]; v = np.minimum(np.arange(h), np.arange(h)[::-1])[:, None]
    nz = np.kron(r.random((h // 4 + 1, w // 4 + 1)), np.ones((4, 4)))[:h, :w]; m &= np.minimum(u, v) > nz * 14
    X0, Y0, X1, Y1 = CLEAN[0]; T = S[Y0:Y1, X0:X1]; T = np.block([[T, T[:, ::-1]], [T[::-1], T[::-1, ::-1]]]); T = np.tile(T, (h // T.shape[0] + 1, w // T.shape[1] + 1))[:h, :w]
    A[m] = T[m]
clean = S.copy()
for b in RID: lay(*b, False)
for b in OUT: lay(*b, True)
q = Image.fromarray(S); 
if im.getpalette(): q.putpalette(im.getpalette())
q.save(P); print('calm', int((S != clean).sum()))
