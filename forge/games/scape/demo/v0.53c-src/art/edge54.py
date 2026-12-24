#!/usr/bin/env python3
"""edge54.py <sheet in> <sheet out>: where a shelf ends against the next one the ground sheet was cut with a ruler: a dead straight upright line with
turf on one side and rock on the other. This breaks every one of them: the rock gets a stepped, bitten corner, the turf laps over it, a crack of dark between.
Only a few pixels either side of the line move, so what's walkable doesn't change."""
import sys, os, numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../v0.39-src/art')); from pal39 import IDX
A = np.array(Image.open(sys.argv[1])); H, W = A.shape; rng = np.random.default_rng(54); B = A.copy()
gr = ((A >= IDX['grass']) & (A < IDX['pine'])); rk = ((A >= IDX['rock']) & (A < IDX['grass'])); n = 0; found = []
for x in range(3, W - 12):
    for side in (1, -1):                                                     # 1: turf on the left, rock on the right
        a, b = (gr[:, x], rk[:, x + 1]) if side == 1 else (rk[:, x], gr[:, x + 1])
        e = np.concatenate([[0], (a & b).astype(np.int8), [0]]); d = np.diff(e); s, t = np.nonzero(d == 1)[0], np.nonzero(d == -1)[0]
        for y0, y1 in zip(s, t):
            if y1 - y0 < 6: continue
            found.append((x, int(y0), int(y1), side)); n += 1; y = y0; prev = 0
            while y < y1:                                                    # blocks of rock, each reaching a different way out over the turf
                k = int(rng.integers(5, 12)); w = int(rng.integers(1, min(12, 3 + (y1 - y0) // 2))); w = w if abs(w - prev) > 1 else (w + 5) % min(12, 3 + (y1 - y0) // 2); prev = w
                for yy in range(y, min(y + k, y1)):
                    q = w - (yy == y) * 1 - (yy == min(y + k, y1) - 1) * 2
                    for i in range(max(q, 0) + 2):
                        X = x - i if side == 1 else x + 1 + i
                        if not 0 <= X < W: continue
                        if i >= q: 
                            if i == q: B[yy, X] = IDX['rock']                # the dark edge
                            else: B[yy, X] = IDX['grass'] + (1 if side == 1 else 2)
                        else: u = i / max(q, 1); B[yy, X] = IDX['rock'] + int(np.clip((4 if side == -1 else 3) - (yy - y) * 3 // k + (yy == y) + (u > .6) * (side == 1), 1, 6))
                y += k
Image.fromarray(B, 'L').save(sys.argv[2], optimize=True); print(n, 'straight cuts broken', found[:12])
