"""One indexed palette for everything in the cliff country (land + props), four light states per colour."""
import numpy as np
h = lambda s: tuple(int(s[i:i+2], 16) for i in (1, 3, 5))
RAMPS = {
 'none': ['#000000'],
 'rock': ['#1d1018', '#38202a', '#583439', '#7a4c49', '#9b685b', '#bb8871', '#dcb08e'],
 'slate':['#1c1a26', '#34323f', '#50505c', '#72727a', '#97968f', '#bdb8a2', '#dcd6b8'],
 'grass':['#3a4420', '#566022', '#777a26', '#969028', '#b2a62e', '#cbbd3e', '#e0d566'],
 'dirt': ['#5a3a28', '#7a5234', '#9a6c42', '#b88853', '#d0a468', '#e2bf84'],
 'pine': ['#10180f', '#1c2a18', '#2b3d1f', '#3e5327', '#566b30', '#75863c'],
 'red':  ['#4a1418', '#8a2a22', '#c4452c', '#ec7044'],
 'water':['#0f4a50', '#176a68', '#1f8c80', '#2fae98', '#5fd4b4', '#b4f4d8', '#f2fff2'],
 'wood': ['#2a1812', '#4a2c1c', '#6e452a', '#946540', '#bc8c5a', '#dcb47c'],
 'cloth':['#5c2430', '#9a3a3c', '#cc6a50', '#2c3a5a', '#47628c', '#7c9cb8', '#8a7c64', '#c4b490', '#ece0c0'],
 'vine': ['#1e3018', '#34501f', '#54762a', '#7ea03a', '#b0c458'],
 'pink': ['#a04a68', '#dc7a94', '#f8bcc0'],
 'goat': ['#241c1c', '#5c5048', '#9c8c78', '#cfc0a4', '#f0e6cc', '#fffaf0'],
 'salt': ['#b8bcc0', '#e4e6e2', '#ffffff'],
 'iron': ['#17161c', '#2e2c34', '#4c4a52', '#76727a'],
 'void': ['#070710', '#100e1a', '#1b1826'],
}
# lit things keep their colour at night: [day, night]
LIT = {'eye': [('#fff6e0', '#fffbe8')],
       'fire': [('#a83018', '#c83818'), ('#ec6a20', '#ff7a24'), ('#ffb43c', '#ffbe48'), ('#fff0b0', '#fff6c4')],
       'win':  [('#3a2620', '#b8541c'), ('#54382a', '#f09434'), ('#6c4c38', '#ffd880')],
       'mush': [('#4c4658', '#2c5a78'), ('#7c7484', '#4a9cb0'), ('#b8aeb0', '#8ce4dc'), ('#e8dcd0', '#dcfff0')]}
IDX, day, ngt, lit = {}, [], [], []
for k, r in RAMPS.items():
    IDX[k] = len(day)
    for c in r: day.append(h(c)); ngt.append(None); lit.append(0)
for k, r in LIT.items():
    IDX[k] = len(day)
    for a, b in r: day.append(h(a)); ngt.append(h(b)); lit.append(1)
N = len(day); D = np.array(day, float)
lum = (D * [.3, .59, .11]).sum(1) / 255
def tint(mul, add=(0, 0, 0), sat=1.0):
    g = (lum * 255)[:, None]; return np.clip((g + (D - g) * sat) * mul + add, 0, 255)
GOLD = tint((1.03, .88, .70), (8, 0, 2)); DUSK = tint((.62, .52, .72), (14, 8, 26), .85)
# night: rock almost black, the ledges catch a pale cold light (the bowl picture), water keeps its teal
g = lum[:, None]; NIGHT = np.clip((D * .34 + g * 255 * .12) * (.62, .86, 1.12) * (.42 + g * .95) + (5, 7, 15), 0, 255)
w = IDX['water']; NIGHT[w:w+7] = np.array([h(c) for c in ['#06222e', '#08323e', '#0c4a54', '#14707a', '#2ca4a4', '#86e4d8', '#e0fff4']])
PAL = {'day': D, 'gold': GOLD, 'dusk': DUSK, 'night': NIGHT}
for i in range(N):
    if lit[i]:
        n = np.array(ngt[i], float); PAL['night'][i] = n; PAL['dusk'][i] = n * .9 + D[i] * .1; PAL['gold'][i] = D[i] * .5 + n * .5
PAL = {k: np.round(v).astype(np.uint8) for k, v in PAL.items()}
def show(idx, m='day', bg=(90, 90, 90)):
    p = PAL[m].copy(); p[0] = bg; return p[idx]
def js(): return {k: ['%02x%02x%02x' % tuple(c) for c in v] for k, v in PAL.items()}
