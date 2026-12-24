#!/usr/bin/env python3
"""gap.py: one lamp is missing from the lamp maker's shelf (ep 19), and the wood behind it is paler. Run after under.py; safe to run twice."""
import pathlib
from PIL import Image
p = pathlib.Path(__file__).parent / 'art' / 'im7_hollow7.png'; a = Image.open(p).convert('RGB'); P = a.load(); H = lambda s: tuple(int(s[i:i + 2], 16) for i in (1, 3, 5))
for y in range(68, 82):
    for x in range(369, 379):
        c = '#5c3c2d'
        if y == 71: c = '#7f5538'
        if y == 79: c = '#160f12'
        if y == 81: c = '#4a2f24'
        if 370 <= x <= 377 and 71 <= y <= 80 and y != 79: c = '#7b5a45' if x in (370, 377) or y == 71 else '#6b4836'      # where it stood: the dust never settled there
        if 372 <= x <= 375 and y == 69: c = '#6b4836'
        P[x, y] = H(c)
a.save(p)
