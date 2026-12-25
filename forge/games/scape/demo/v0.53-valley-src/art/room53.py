#!/usr/bin/env python3
"""room53.py: indoor rooms painted the way the ranch house is: real things, then light with a reason laid over them in soft steps.
A room is an albedo picture (what things are) and a light sum (where it comes from, and its colour) for day, dusk and night. Game space, y may be < 0."""
import math
import numpy as np
from PIL import Image
from px import rgb, mix, H, vn
INK = '#1c1220'
class Room:
    def __init__(s, w, h, oy=0):
        s.w, s.h, s.oy = w, h, oy; s.a = np.zeros((h, w, 3), np.float32); s.wall = np.zeros((h, w), np.float32); s.em = np.zeros((h, w, 3), np.float32); s.out = np.zeros((h, w), bool)
    def px(s, x, y, c):
        x, y = math.floor(x), math.floor(y) + s.oy
        if c is not None and 0 <= x < s.w and 0 <= y < s.h: s.a[y, x] = rgb(c); s.em[y, x] = 0
    def get(s, x, y): return '#%02x%02x%02x' % tuple(int(v) for v in s.a[int(y) + s.oy, int(x)])
    def mul(s, x, y, k):
        x, y = math.floor(x), math.floor(y) + s.oy
        if 0 <= x < s.w and 0 <= y < s.h: s.a[y, x] *= k
    def r(s, x, y, w, h, c):
        for j in range(int(h)):
            for i in range(int(w)): s.px(x + i, y + j, c(i, j) if callable(c) else c)
    def glow(s, x, y, w, h, c):                       # lit from inside, whatever the hour
        for j in range(int(h)):
            for i in range(int(w)):
                q = c(i, j) if callable(c) else c
                if q: s.px(x + i, y + j, q); s.em[math.floor(y) + j + s.oy, math.floor(x) + i] = rgb(q)
    def ell(s, cx, cy, rx, ry, c):
        for y in range(int(cy - ry) - 1, int(cy + ry) + 2):
            for x in range(int(cx - rx) - 1, int(cx + rx) + 2):
                d = ((x + .5 - cx) / rx) ** 2 + ((y + .5 - cy) / ry) ** 2
                if d <= 1: s.px(x, y, c(x - cx, y - cy) if callable(c) else c)
    def frame(s, x, y, w, h, c=INK): s.r(x, y, w, 1, c); s.r(x, y + h - 1, w, 1, c); s.r(x, y, 1, h, c); s.r(x + w - 1, y, 1, h, c)
    def shade(s, x, y, w, h, k):                       # a contact shadow
        for j in range(h):
            for i in range(w): s.mul(x + i, y + j, k)
    def soft(s, cx, cy, rx, ry, k=.55):
        for y in range(int(cy - ry), int(cy + ry) + 1):
            for x in range(int(cx - rx), int(cx + rx) + 1):
                d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2
                if d <= 1: s.mul(x, y, k if d < .55 else (1 + k) / 2)
    def sprite(s, x, y, rows, pal):
        for j, row in enumerate(rows):
            for i, ch in enumerate(row):
                if ch in pal: s.px(x + i, y + j, pal[ch])
    # ---- light
    def grid(s): return np.meshgrid(np.arange(s.w) + .5, np.arange(s.h) - s.oy + .5)
    def point(s, x, y, r, col, k, sq=1.25, steps=6):
        X, Y = s.grid(); d = np.hypot(X - x, (Y - y) * sq) / r; v = np.clip(1 - d, 0, 1); v = np.ceil(v * steps) / steps; return (v ** 1.35 * k)[..., None] * np.array(rgb(col), np.float32) / 255
    def bake(s, amb, lights, name):
        L = np.ones((s.h, s.w, 3), np.float32) * np.array(amb, np.float32)
        for l in lights: L = L + l
        Y = L.max(2, keepdims=True); L = L * np.where(Y > 1, (1 + .62 * (1 - np.exp(-(Y - 1) / .62))) / np.maximum(Y, 1e-6), 1); o = s.a * L; hot = np.clip(o - 255, 0, None).sum(2, keepdims=True) * .3; o = np.where(s.em.sum(2, keepdims=True) > 0, np.maximum(o, s.em), o + hot); o[s.out] = (8, 6, 12); im = Image.fromarray(np.clip(o, 0, 255).astype(np.uint8)); im.save(name); return im
# ---- shared furniture
W = ['#2a1820', '#472a28', '#6b4030', '#8f5a3a', '#b67c4c', '#d8a468']
def planks(R, x0, x1, y0, y1, P=W, bh=7, seed=0):
    for n, y in enumerate(range(y0, y1, bh)):
        cut = x0 - int(H(n, seed, 1) * 40)
        while cut < x1:
            L = 34 + int(H(n, cut, 2) * 30); t = H(n, cut, 3); base = mix(P[2], P[3], .15 + t * .7)
            for x in range(max(x0, cut), min(x1, cut + L)):
                for j in range(min(bh, y1 - y)):
                    c = base
                    if j == 0: c = mix(base, P[4], .45)
                    elif j == bh - 1: c = P[1]
                    elif vn(x, (y + j) * 9 + n * 50, 9, 4) > .64: c = mix(base, P[1], .3)
                    if x == cut or x == cut + L - 1: c = P[1] if x == cut else mix(base, P[1], .4)
                    R.px(x, y + j, c)
            for q in (cut + 3, cut + L - 4):
                if x0 <= q < x1 and y + bh // 2 < y1: R.px(q, y + bh // 2, P[0])
            cut += L
def box(R, x, y, w, d, h, P=W, inset=True):           # x left, y the front foot; lit top d deep, front h high
    R.soft(x + w / 2 + 2, y + 1, w / 2 + 5, 4, .6); t = y - h - d
    R.r(x - 1, t - 1, w + 2, d + h + 2, INK); R.r(x, t, w, d, P[4]); R.r(x, t, w, 1, P[5]); R.r(x, y - h, w, h, P[3]); R.r(x, y - h, w, 1, P[2]); R.r(x, y - 2, w, 2, P[2])
    for i in range(0, w, 3):
        if H(x + i, y, 5) < .5: R.px(x + i, t + 1 + int(H(i, y) * max(1, d - 1)), P[3])
    if inset and h > 6: R.frame(x + 2, y - h + 2, w - 4, h - 4, P[2]); R.r(x + 3, y - 3, w - 6, 1, P[4])
def pot(R, x, y, kind='fern', C=('#7a3a2a', '#a8543a', '#cc7a50')):
    R.soft(x + 2, y, 9, 3.5, .55); R.r(x - 5, y - 9, 11, 9, INK); R.r(x - 4, y - 8, 9, 8, C[1]); R.r(x - 4, y - 8, 2, 8, C[2]); R.r(x + 3, y - 8, 2, 8, C[0]); R.r(x - 6, y - 11, 13, 4, INK); R.r(x - 5, y - 10, 11, 2, C[2]); R.r(x + 3, y - 10, 3, 2, C[1])
    if kind == 'fern':
        G = ['#16302a', '#2a5a3c', '#458a4c', '#7cba5c']
        for k in range(11):
            a = math.pi * (.06 + k * .088); L = 11 + int(H(x, k) * 6)
            for i in range(L): xx, yy = x + math.cos(a) * i * 1.05, y - 11 - math.sin(a) * i * 1.15 + (i / L) ** 2 * 7; R.r(xx, yy, 2, 2, G[0]); R.px(xx, yy, G[3] if i % 3 == 0 else G[2 if k % 2 else 1]); R.px(xx, yy + 1, G[1])
    else:                                              # a cut branch in flower
        for k, (dx, dy) in enumerate([(-9, -22), (-3, -28), (5, -25), (10, -17), (-12, -14)]):
            for i in range(24): R.px(x + dx * i / 24, y - 10 + dy * i / 24, '#4a2a2c')
            for q in range(26):
                a = H(k, q, 7) * 6.28; r = 5.5 * math.sqrt(H(k, q, 8)); X, Y = x + dx + math.cos(a) * r, y - 10 + dy + math.sin(a) * r * .8; R.r(X, Y, 2, 2, ['#a8486e', '#d8709a', '#f4a0bc', '#ffd4e0'][min(3, int((r * .4 - math.sin(a) * 1.6) + 1.2 + H(q, k) * 1.2))] if True else 0)
def candle(R, x, y, h=5):
    R.r(x - 1, y - h - 1, 4, h + 2, INK); R.r(x, y - h, 2, h, '#f4e6c0'); R.px(x + 1, y - h + 2, '#d8b888'); R.glow(x, y - h - 3, 2, 3, lambda i, j: ['#fff4c0', '#ffd060', '#ff9a40'][j])
def book(R, x, y, w, h, c): R.r(x, y - h, w, h, c); R.r(x, y - h, 1, h, mix(c, '#ffffff', .3)); R.r(x, y - h + 1, w, 1, mix(c, '#ffe0a0', .5)); R.r(x + w - 1, y - h, 1, h, mix(c, INK, .4))
