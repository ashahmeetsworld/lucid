"""dome.py: ep 17's gold dome, drawn from the game's own angle (looking down on it), on the hill picture. Writes hill51.png."""
import numpy as np
from PIL import Image
A = np.array(Image.open('../v0.53-kw/art/im51_hill51.png').convert('RGBA')); S = A.copy()
CX, CY, R, HT, T = 452.5, 160, 35.5, 30, np.radians(27); s, c = np.sin(T), np.cos(T); ry = R * s   # CY = the middle of the ring it stands on
CR, GO, SH, RB, DK = (248, 246, 192), (247, 192, 22), (138, 132, 90), (120, 120, 146), (92, 62, 40)
S[126:172, 417:490, :3] = 0; A[129:172, 416:491, :3] = A[108:151, 470:545, :3][:, :1] * 0 + np.array([44, 66, 36], 'uint8')              # the old one goes: the hill's own dark green behind it
rng = np.random.default_rng(3)
for y in range(129, 171):
    for x in range(416, 491):
        if rng.random() < .05: A[y, x, :3] = (38, 56, 32) if rng.random() < .6 else (52, 76, 40)
O = np.array(Image.open('../v0.53-kw/art/im51_hill51.png').convert('RGBA')); A[144:171, 485:499] = O[144:171, 485:499]; A[144:171, 403:419] = O[144:171, 403:419]     # the two tall pillars stay as they are
for y in range(118, 186):
    for x in range(414, 492):
        u, v = x + .5 - CX, y + .5 - CY; a = c * c / R**2 + s * s / HT**2; b = 2 * v * s * c * (1 / R**2 - 1 / HT**2); k = (u * u + v * v * s * s) / R**2 + v * v * c * c / HT**2 - 1; D = b * b - 4 * a * k
        if D >= 0:
            z = (-b + np.sqrt(D)) / (2 * a); f = v * s + z * c; h = -v * c + z * s
            if h >= 0:
                nx, nf, nh = u / R, f / R, h / HT * 1.1; l = -.62 * nx + .3 * nf + .5 * nh; lon = np.degrees(np.arctan2(u, f)); rr = np.hypot(u, f); q = (lon + 15) % 30; ck = (x + y) % 2
                col = CR if l > .72 else (CR if ck else GO) if l > .52 else GO if l > .12 else (GO if ck else SH) if l > -.14 else SH
                if min(q, 30 - q) * rr / 57.3 < .55 and rr > 5 or abs(h - HT * .42) < .55 or abs(h - HT * .78) < .5: col = RB if l > -.05 else DK
                if D * 1e6 < 3.2: col = RB
                A[y, x, :3] = col; continue
        if v > 0:                                                             # the ring it stands on, curving towards us
            t = 1 - (u / (R + 1)) ** 2
            if t > 0:
                e = v - ry * np.sqrt(t)
                if -1.5 <= e < 5: A[y, x, :3] = CR if e < 1 else RB if e < 2.4 else (170, 164, 176) if e < 4 else (60, 48, 44)
ay = int(round(CY - HT * c)); X = int(CX)                                      # the finial stands on the crown; from here that's below the top edge
for j in range(-12, 2): w = 2 if -6 <= j <= -1 else 0 if j < -9 else 1; A[ay + j, X - w:X + w + 1, :3] = GO; A[ay + j, X + w, :3] = (176, 146, 50); A[ay + j, X - w, :3] = CR if j < -6 else GO
for i in range(-31, 32):                                                      # the ivy has got up on the ring here and there
    if rng.random() < .42: y = int(CY + ry * np.sqrt(1 - (i / (R + 1)) ** 2) + rng.integers(-1, 6)); A[y:y+2, X+i:X+i+2, :3] = [(42, 112, 72), (100, 124, 50), (196, 188, 92)][rng.integers(3)]
Image.fromarray(A).save('hill51.png', optimize=True); Image.fromarray(A).convert('RGB').crop((382, 60, 522, 230)).resize((840, 1020), 0).save('/tmp/kw/z.png')
