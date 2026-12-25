"""The four tracks. One key (F sharp minor), one chord loop and one tune run through all of them.

THE TUNE: F#, C#, A ... and then a fourth note that changes with the chord under it.
The first three notes stay put while the chords move, so it's the same hook in every place."""
import numpy as np
from synth import *

CH = {  # the trailer's four chords, plus two for the second lap
    'F#m': ('F#1', ['F#3', 'A3', 'C#4', 'G#4']), 'D': ('D1', ['D3', 'A3', 'C#4', 'F#4']),
    'A': ('A1', ['A3', 'C#4', 'E4', 'B4']), 'E': ('E1', ['E3', 'B3', 'D#4', 'F#4']),
    'Bm': ('B1', ['B2', 'F#3', 'A3', 'D4']), 'C#m': ('C#1', ['C#3', 'G#3', 'B3', 'E4']),
    # the hotel: one note inside the chord walks down, F# F E D#
    'F#mM': ('F1', ['F3', 'A3', 'C#4', 'A4']), 'F#m7': ('E1', ['F#3', 'A3', 'C#4', 'E4']),
    'F#m6': ('D#1', ['F#3', 'A3', 'C#4', 'D#4']), 'C#7': ('C#1', ['F3', 'G#3', 'B3', 'C#4'])}
LAP = ['F#m', 'D', 'A', 'E', 'F#m', 'D', 'Bm', 'C#m']  # two bars each, 16 bars
SINK = ['F#m', 'F#mM', 'F#m7', 'F#m6', 'D', 'C#7', 'F#m', 'C#7']

# (beat inside the two bars, note, length)
TUNE = [
    [(0, 'F#4', 1.5), (1.5, 'C#5', 1), (2.5, 'A4', .5), (3, 'G#4', 3)],
    [(0, 'F#4', 1.5), (1.5, 'C#5', 1), (2.5, 'A4', .5), (3, 'B4', 2), (5.5, 'A4', .5), (6, 'F#4', 2)],
    [(0, 'E4', 1.5), (1.5, 'C#5', 1), (2.5, 'A4', .5), (3, 'B4', 3)],
    [(0, 'F#4', 1.5), (1.5, 'B4', 1), (2.5, 'G#4', .5), (3, 'F#4', 2), (5.5, 'G#4', .5), (6, 'B4', 2)],
    [(0, 'F#4', 1.5), (1.5, 'C#5', 1), (2.5, 'A4', .5), (3, 'G#4', 3)],
    [(0, 'F#4', 1.5), (1.5, 'C#5', 1), (2.5, 'A4', .5), (3, 'E5', 2.5), (5.5, 'D5', .5), (6, 'C#5', 2)],
    [(0, 'F#4', 1.5), (1.5, 'D5', 1), (2.5, 'C#5', .5), (3, 'B4', 2), (5.5, 'A4', .5), (6, 'F#4', 2)],
    [(0, 'G#4', 1.5), (1.5, 'C#5', 1), (2.5, 'B4', .5), (3, 'G#4', 4)]]
TUNE_SINK = [
    TUNE[0],
    [(0, 'F#4', 1.5), (1.5, 'C#5', 1), (2.5, 'A4', .5), (3, 'F4', 3)],
    [(0, 'F#4', 1.5), (1.5, 'C#5', 1), (2.5, 'A4', .5), (3, 'E4', 3)],
    [(0, 'F#4', 1.5), (1.5, 'C#5', 1), (2.5, 'A4', .5), (3, 'D#4', 3)],
    TUNE[1],
    [(0, 'F4', 1.5), (1.5, 'B4', 1), (2.5, 'G#4', .5), (3, 'F4', 3)],
    TUNE[0],
    [(0, 'F4', 1.5), (1.5, 'C#5', 1), (2.5, 'B4', .5), (3, 'G#4', 4)]]


def tune(lap=TUNE, skip=(), octave=0):
    for i, ph in enumerate(lap):
        if i in skip:
            continue
        for b, n, l in ph:
            yield i, i * 8 + b, hz(n) * 2 ** octave, l


def fourths(bars):
    return range(bars * 4)


# ---------- shared stems ----------
def pad(beat, g=.4, bright=.35, lap=LAP, bend=None, floor=.28, hi=None, sub=False):
    L = Loop(16, beat)
    for i, c in enumerate(lap):
        d = L.sec(8) + .4
        fr = [hz(n) for n in CH[c][1]]
        L.add(chord(fr, d, bright=bright, bend=bend, t0=L.sec(i * 8)), i * 8, g, wet=.5)
    return L.out(floor=floor, hi=hi)


def arp(beat, g=.10, octave=1, order=(0, 2, 1, 3, 2, 1, 3, 2), floor=.28, voice=pluck, step=.5):
    """The trailer's plucked line."""
    L = Loop(16, beat)
    for b in range(int(64 / step)):
        fr = CH[LAP[int(b * step) // 8]][1]
        L.add(voice(hz(fr[order[b % 8]]) * 2 ** octave), b * step, g * (1 if b % 4 else 1.15), pan=.5 * (-1) ** b, wet=1.1)
    return L.out(floor=floor)


def bassline(beat, hits, voice=bass, g=.42, lap=LAP, glide=None, **kw):
    """hits: (beat in bar, length, level). The last short note of a phrase leans on C#."""
    L = Loop(16, beat)
    for bar in range(16):
        root = CH[lap[bar // 2]][0]
        for q, l, v in hits(bar) if callable(hits) else hits:
            f = hz(root)
            if bar % 2 == 1 and q == 3.75 and lap is LAP:
                f = hz('C#1')
            f = f * 2 if f < 34 else f  # nothing so low that small speakers lose it
            d = L.sec(l)
            L.add(voice(f, d, bend=glide, t0=L.sec(bar * 4 + q), **kw), bar * 4 + q, g * v)
    return L.out(floor=.28)


def kicks(beat, pattern, bars=8, voice=kick, g=.95):
    L = Loop(bars, beat)
    for b in pattern:
        b, v = b if isinstance(b, tuple) else (b, 1)
        L.add(voice(), b, g * v)
    return L.out(wet=0)


def swell(beat):
    """Heard once when a stage changes: a breath in for two beats, then a soft landing on the bar line."""
    L = Loop(3, beat)
    d = L.sec(2)
    t = T(d)
    c = chord([hz(n) for n in ['F#3', 'C#4', 'G#4', 'A4']], d, a=.01, r=.01)
    L.add(c * ((t / d) ** 2.6 * np.clip((d - t) / .012, 0, 1))[:, None], 0, .55, wet=.4)
    L.add(filt(noise(d), 400, 4500) * (t / d) ** 3 * np.clip((d - t) / .012, 0, 1), 0, .07, wet=.5)
    L.add(boom(2.4, 40), 2, .5, wet=.12)
    x = L.out(wet=.4)
    x[-int(.5 * SR):] *= np.linspace(1, 0, int(.5 * SR))[:, None]
    return x


def swung(b):
    """The hotel band's feel: the second half of every beat comes late, and everything in between leans with it."""
    u = b % 1
    return np.floor(b) + (u * 1.32 if u <= .5 else .66 + (u - .5) * .68)


def frenzy(beat, lap=LAP, tn=TUNE, bend=None, g=.085, at=lambda b: b):
    """The opened-up layer: the chord loop running in sixteenths an octave up, air on top, the tune sung over it."""
    L = Loop(16, beat)
    order = (0, 1, 2, 3, 1, 2, 3, 2)
    for b in range(256):
        fr = CH[lap[b // 32]][1]
        acc = 1.25 if b % 16 in (0, 3, 6, 10, 12) else .7
        f = hz(fr[order[b % 8]]) * 2 * (2 if b % 16 in (6, 14) else 1)
        L.add(pluck(f, .3, bend=bend, t0=L.sec(at(b / 4))), at(b / 4), g * acc, pan=.65 * np.sin(b * .39), wet=.9)
    for i, c in enumerate(lap):
        fr = [hz(n) * 2 for n in CH[c][1]]
        L.add(chord(fr, L.sec(8) + .3, det=.007, bright=.5, bend=bend, t0=L.sec(i * 8)), i * 8, .2, wet=.6)
    for i, b, f, l in tune(tn):
        L.add(lead(f, L.sec(l) * .95, bend, L.sec(at(b))), at(b), .17, wet=.6)
    for b in range(64):
        L.add(hat(.16, 22), at(b + .5), .13, pan=.2, wet=.2)
    L.echo(1.0 if at(.5) != .5 else .75, .4, 3, g=.2)
    return L.out(floor=.28, hi=9500) * 1.15


# ---------- 1 · title menu, 112.5 bpm ----------
def menu():
    B = 25600
    s = {}
    s['pad'] = pad(B, .4)
    s['arp'] = arp(B, .10)
    L = Loop(32, B)  # the tune, with room left in it the second time round
    for rep in (0, 1):
        for i, b, f, l in tune(skip=() if rep == 0 else (1, 3, 5)):
            L.add(glass(f, 2.0), rep * 64 + b, .2, pan=-.15 + .1 * (i % 4), wet=.9)
            if rep:
                L.add(glass(f * 2, 1.5), rep * 64 + b, .05, pan=.4, wet=1.2)
    L.echo(.75, .5, 5, g=.42)
    s['tune'] = L.out(floor=.32)
    s['heart'] = kicks(B, [b for bar in range(8) for b in ((bar * 4, .8), (bar * 4 + 1.5, .3))], voice=heart)
    s['kick'] = kicks(B, fourths(8))
    L = Loop(8, B)
    for b in range(32):
        if b % 2:
            L.add(clap(), b, .42, wet=.35)
        L.add(hat(.12, 30), b + .5, .2, .25)
        for q in (.25, .75):
            L.add(hat(.05, 80), b + q * 1.04, .08, -.25)
        if b % 4 == 3:
            L.add(metal(.5, 466), b + .5, .16, .4, wet=.6)
    L.add(clap(), 31.75, .2, wet=.5)
    s['perc'] = L.out()
    s['bass'] = bassline(B, [(q + o, l, v) for q in range(4) for o, l, v in ((.25, .2, .6), (.5, .42, 1), (.75, .22, .85))])
    # loud
    s['bassL'] = bassline(B, lambda bar: [(0, .22, .7), (.5, .42, 1), (.75, .22, .8), (1.5, .42, 1), (2.25, .2, .7), (2.5, .42, 1), (3, .22, .6), (3.5, .2, 1), (3.75, .22, .9)], grit, .36)
    L = Loop(8, B)
    for bar in range(8):
        for q, b0, g, p in ((.75, 196, .2, -.5), (1.5, 311, .14, .35), (2.75, 196, .2, -.3), (3.5, 311, .17, .5)):
            L.add(metal(.45, b0), bar * 4 + q, g, p, wet=.6)
        for q in range(16):
            L.add(hat(.05, 85), bar * 4 + q / 4 + (.012 if q % 2 else 0), .1 if q % 4 != 2 else .02, .3 * (-1) ** q)
    s['steel'] = L.out()
    L = Loop(16, B)
    for i, b, f, l in tune():
        L.add(lead(f, L.sec(l) * .95), b, .27, wet=.55)
    L.echo(.75, .4, 3, g=.25)
    s['lead'] = L.out(floor=.32)
    mix = [dict(pad=1, arp=.55, tune=1, heart=.8),
           dict(pad=1, arp=1, tune=.75, kick=1, perc=1, bass=1),
           dict(pad=.75, arp=.8, kick=1, perc=.9, bassL=1, steel=.9, lead=.85, tune=.35)]
    return B, s, mix


# ---------- 2 · it breaks, 128 bpm: steel, and beats that fall away ----------
def breaks():
    B = 22500
    s = {}
    s['pad'] = pad(B, .3, .3)
    s['kick0'] = kicks(B, fourths(8))
    # cracked: one beat goes missing in each bar, never the first
    gone = [3, 2, 3, 1, 3, 2, 1, 2]
    s['kick1'] = kicks(B, [bar * 4 + q for bar in range(8) for q in range(4) if q != gone[bar]] + [(bar * 4 + gone[bar] + .5, .75) for bar in (1, 3, 5, 7)])
    # giving way: whole bars with one kick in them, the steel carries the beat
    k2 = [0, 1, 4, 8, 9, (11.5, .7), 12, 14, 16, 17, 20, 24, 25, (27.5, .7), 28]
    s['kick2'] = kicks(B, k2)

    def steel(level):
        L = Loop(8, B)
        for bar in range(8):
            o = bar * 4
            if level == 0:  # someone working, a few floors up
                L.add(metal(.6, 277.2), o + 3.5, .16, .4, wet=.7)
                if bar % 2:
                    L.add(metal(.45, 185), o + 1.75, .15, -.45, wet=.6)
            else:
                pat = [(1.5, 185, .14), (3.5, 277.2, .13)] + ([(.75, 220, .12), (2.75, 185, .12)] if level == 2 else [])
                for q, f, g in pat:
                    L.add(metal(.42, f), o + q, g, .55 * (-1) ** int(q * 4), wet=.55)
                m = gone[bar]  # steel answers in the hole the missing beat leaves
                L.add(metal(.8, 138.6, 3600), o + m, .25, wet=.6)
            if level == 2 and bar == 7:  # one climb back up the frame, in key, every eight bars
                for q, n in enumerate(('F#3', 'A3', 'C#4', 'F#4')):
                    L.add(metal(.3, hz(n), 4000), o + 3 + q / 4, .10, -.5 + .33 * q, wet=.5)
        return L.out()
    for i in (0, 1, 2):
        s[f'steel{i}'] = steel(i)

    def perc(level):
        L = Loop(8, B)
        for b in range(32):
            if b % 2 and not (level == 1 and b % 4 == gone[b // 4]):
                L.add(clap(), b, .4, wet=.35)
            L.add(hat(.12, 30), b + .5, .18, .25)
            for q in (.25, .75):
                L.add(hat(.05, 80), b + q * 1.04, .08, -.25)
        return L.out()
    s['perc'] = perc(0)
    s['perc1'] = perc(1)
    L = Loop(8, B)
    for bar in range(8):
        L.add(clap(.5), bar * 4 + 2, .5, wet=.7)
    s['back2'] = L.out()
    s['bass0'] = bassline(B, [(q + o, l, v) for q in range(4) for o, l, v in ((.5, .42, 1), (.75, .22, .7))])
    s['bass1'] = bassline(B, [(q + o, l, v) for q in range(4) for o, l, v in ((.25, .2, .6), (.5, .42, 1), (.75, .22, .85))], grit, .34, hi=900)
    s['bass2'] = bassline(B, lambda bar: [(0, .7, 1), (.75, .4, .8), (1.5, .8, 1), (2.5, .22, .9), (2.75, .22, .7), (3, .4, 1), (3.5, .22, .8), (3.75, .22, .9)], grit, .37, hi=1500)
    L = Loop(32, B)
    for rep in (0, 1):
        for i, b, f, l in tune(skip=() if rep else (1, 3)):
            L.add(girder(f, 1.7), rep * 64 + b, .2, .12 * (-1) ** i, wet=.8)
    L.echo(.75, .45, 4, g=.35)
    s['tune'] = L.out(floor=.32)
    L = Loop(16, B)
    for b, f0, f1 in ((12, 92.5, 73.4), (28, 110, 82.4), (44, 92.5, 69.3), (60, 123.5, 92.5)):
        L.add(groan(f0, f1, L.sec(5)), b, .16, .5 * (1 if b % 32 == 12 else -1), wet=.8)
    s['groan'] = L.out(floor=.32)
    s['frz'] = frenzy(B)
    mix = [dict(pad=1, kick0=1, steel0=1, perc=.8, bass0=1, tune=.8),
           dict(pad=.9, kick1=1, steel1=.95, perc1=.9, bass1=1, tune=1.2, groan=.5),
           dict(pad=.8, kick2=1.05, steel2=1, back2=.9, bass2=1, tune=1.45, groan=1)]
    return B, s, mix


# ---------- 3 · it sinks, 106.7 bpm: the lounge band still playing, going down ----------
def sinks():
    B = 27000
    s = {}
    bar_s = 4 * B / SR

    def drift(t):  # a tape that isn't quite steady
        return 2 ** ((.16 * np.sin(2 * np.pi * t / (bar_s * 2)) + .07 * np.sin(2 * np.pi * t / (bar_s / 4))) / 12)

    def sag(t):  # over every four bars the whole band slides slowly down, then finds its feet
        u = (t / (4 * bar_s)) % 1
        deep = np.where((t // (4 * bar_s)) % 2 > .5, 1.7, .8)  # a small slip, then a big one
        return drift(t) * 2 ** (-deep * np.clip((u - .45) / .55, 0, 1) ** 1.7 / 12)

    def lounge(lap, tn, bend, g=1.0, hi=2300, stabs=True):
        L = Loop(16, B)
        sw = .66  # swung
        for i, c in enumerate(lap):
            fr = [hz(n) for n in CH[c][1]]
            for b, l, v in ((0, 1.2, .9), (1 + sw, .5, .55), (3 + sw, 1.6, .8), (5 + sw, .4, .45), (6 + sw, .9, .6)):
                for k, f in enumerate(fr):
                    at = i * 8 + b + k * .018
                    L.add(keys(f, L.sec(l), bend, L.sec(at), v), at, .085 * v * g, -.35 + .2 * k, wet=.5)
        for i, b, f, l in tune(tn):
            b = swung(b)
            L.add(keys(f, L.sec(l), bend, L.sec(b), 1), b, .2 * g, .1, wet=.75)
        L.echo(1.0, .4, 3, g=.22, hi=2000)
        return L.out(wet=.6, floor=.34, hi=hi, lo=140)
    s['lounge0'] = lounge(LAP, TUNE, None)
    s['lounge1'] = lounge(LAP, TUNE, drift)
    s['lounge2'] = lounge(SINK, TUNE_SINK, sag, hi=2000)
    s['pad0'] = pad(B, .3, .25)
    s['pad2'] = pad(B, .42, .35, SINK, sag)
    L = Loop(8, B)  # an old record under it all
    for _ in range(260):
        d = .004
        L.add(filt(noise(d) * np.hanning(int(round(d * SR))), 900, 5000), rg.random() * 32, .38 * rg.random() ** 2, rg.random() * 1.2 - .6, wet=.3)
    s['dust'] = L.out()
    s['kick0'] = kicks(B, [(b, .85) for b in fourths(8)], voice=lambda: kick(.34, 46.25, 1.7, .08))
    s['kick2'] = kicks(B, list(fourths(8)) + [(bar * 4 + 3.66, .6) for bar in (1, 3, 5, 7)])

    def brushes(level):
        L = Loop(8, B)
        for b in range(32):
            L.add(brush(), b + .66, .3, .3, wet=.3)
            if b % 2:
                L.add(clap(), b, (.2, .36, .44)[level], wet=.45)
            if level:
                L.add(hat(.1, 34), b + .5, .13, .2)
                L.add(hat(.05, 80), b + .83, .09, -.3)
            if level == 2 and b % 4 == 3:
                L.add(metal(.5, 233, 3800), b + .66, .15, -.4, wet=.8)
        return L.out()
    for i in (0, 1, 2):
        s[f'brush{i}'] = brushes(i)
    s['bass0'] = bassline(B, [(0, .3, .5), (.66, .5, 1), (1.66, .5, .9), (2.5, .3, .6), (2.66, .5, 1), (3.66, .3, .9)], bass, .42, hi=380, drive=1.2)
    s['bass1'] = bassline(B, [(q + o, l, v) for q in range(4) for o, l, v in ((.33, .2, .6), (.5, .4, 1), (.83, .16, .7))], bass, .42, hi=620)
    s['bass2'] = bassline(B, [(0, .3, .8), (.5, .42, 1), (1.33, .2, .7), (1.5, .42, 1), (2.33, .2, .7), (2.5, .42, 1), (3.33, .2, .8), (3.5, .45, 1)], grit, .37, lap=SINK, glide=sag, hi=1000)
    L = Loop(16, B)  # the pressure of deep water: a slow falling tone every four bars
    for b in (8, 24, 40, 56):
        d = L.sec(7.5)
        t = T(d)
        f = 185 * 2 ** (-t / d)
        L.add(np.sin(2 * np.pi * np.cumsum(f) / SR + .8 * np.sin(2 * np.pi * 3 * t)) * np.sin(np.pi * t / d) ** 2, b, .13, .5 * np.sin(2 * np.pi * t / d), wet=1)
    s['deep'] = L.out(floor=.32)
    s['frz'] = frenzy(B, at=swung)
    s['frz2'] = frenzy(B, SINK, TUNE_SINK, sag, at=swung)  # slides with the band in the last stage
    mix = [dict(lounge0=1.15, dust=1, pad0=.7, kick0=.95, brush0=1, bass0=1),
           dict(lounge1=1, dust=.8, pad0=1, kick0=1.1, brush1=1, bass1=1, deep=.6),
           dict(lounge2=1, dust=.5, pad2=1, kick2=1, brush2=1, bass2=1, deep=1)]
    return B, s, mix


# ---------- 4 · it splits, 120 bpm: one street, then two ----------
def splits():
    B = 24000
    s = {}
    s['pad'] = pad(B, .34, .4)
    slam = (12, 28)  # where, in every 32 beats, the halves come back together (a beat of air first)

    def width(b):  # 0 together .. 1 apart: drifts open over three and a half bars, shut by the slam
        u = (b % 16) / 16
        return np.clip(u / .5, 0, 1) if u < 15 / 16 else 0

    def street(level):
        """Two stall-holders tapping out one beat between them."""
        out = {}
        L = Loop(8, B)
        for bar in range(8):
            o = bar * 4
            a = [(0, 520, 1), (.75, 520, .7), (1.5, 660, .9), (2.25, 520, .6), (3, 660, .8)]
            z = [(.5, 830, .8), (1.25, 990, .6), (2, 830, .9), (2.75, 990, .7), (3.5, 830, 1)]
            for side, pat in ((-1, a), (1, z)):
                for q, f, v in pat:
                    if level == 2 and bar % 4 == 3 and q >= 3:
                        continue
                    w = (.25, .75, .9 * width(o + q))[level]
                    L.add(wood(f), o + q, .16 * v, side * w, wet=.35)
                if level and bar % 2:
                    L.add(bottle(1480 if side < 0 else 1760), o + (1.75 if side < 0 else 3.25) - (0 if level < 2 or bar % 4 != 3 else 1), .06, side * w, wet=.9)
        return L.out()
    for i in (0, 1, 2):
        s[f'street{i}'] = street(i)

    def strings(level, bars=32):
        L = Loop(bars, B)
        for rep in range(bars // 16):
            for i, b, f, l in tune(skip=(1, 3) if (rep == 0 and level == 0) else ()):
                k = round(b * 2)
                side = -1 if (k % 8) < 3 else 1  # call in one ear, answer in the other
                w = (.12, .7, .92 * width(b))[level]
                if level == 2 and b % 16 >= 15:
                    continue
                L.add(string(f, 1.6, seed=i), rep * 64 + b, .3, side * w, wet=.6)
                L.add(string(f * 2, 1.0, 5, seed=i + 3), rep * 64 + b + (.25 if level else 0), .1, -side * w, wet=.8)
        L.echo(.75, .45, 4, cross=level > 0, g=.33)
        return L.out(floor=.32)
    for i in (0, 1, 2):
        s[f'tune{i}'] = strings(i)
    s['arp'] = arp(B, .075, 1, (0, 3, 2, 1, 3, 0, 2, 3), voice=lambda f: string(f, .5, 9), step=.5)
    s['kick'] = kicks(B, fourths(8))
    s['kick2'] = kicks(B, [b for b in fourths(8) if b % 16 != 15] + [(b + 14.75, .7) for b in (0, 16)] + [(5.5, .6), (21.5, .6)])

    def perc(level):
        L = Loop(8, B)
        for b in range(32):
            if level == 2 and b % 16 == 15:
                continue
            if b % 2:
                L.add(clap(), b, .4, wet=.4)
            L.add(hat(.12, 30), b + .5, .17, .25 if level < 2 else .7 * width(b))
            for q in (.25, .75):
                L.add(hat(.05, 80), b + q * 1.04, .09, -.25 if level < 2 else -.7 * width(b))
        return L.out()
    s['perc'] = perc(0)
    s['perc2'] = perc(2)
    s['bass0'] = bassline(B, [(q + o, l, v) for q in range(4) for o, l, v in ((.5, .42, 1), (.75, .22, .7))])
    s['bass1'] = bassline(B, [(.5, .42, 1), (.75, .22, .8), (1.25, .2, .6), (1.5, .42, 1), (2.5, .42, 1), (2.75, .2, .7), (3.25, .2, .7), (3.5, .2, 1), (3.75, .22, .9)], bass, .43, hi=700)
    s['bass2'] = bassline(B, lambda bar: [(0, .3, 1), (.5, .42, 1), (.75, .22, .8), (1.5, .42, 1), (1.75, .22, .7), (2.5, .42, 1)] + ([(2.75, .22, .9)] if bar % 4 == 3 else [(3, .2, .7), (3.5, .2, 1), (3.75, .22, .9)]), grit, .37, hi=1300)
    L = Loop(16, B)  # two halves of one chord, drifting to the walls, meeting on the slam
    for bar in range(0, 16, 4):
        for half in (0, 1):
            fr = [hz(n) for n in CH[LAP[(bar + 2 * half) // 2]][1]]
            for side in (-1, 1):
                notes = fr[::2] if side < 0 else fr[1::2]
                d = L.sec(8 if half == 0 else 7)
                c = chord([n * 2 for n in notes], d, bright=.6, a=.05, r=.06).mean(1)
                b = bar * 4 + half * 8
                u = b + T(d) * SR / B - bar * 4
                chop = .25 + .75 * (((u * 2 + (.0 if side < 0 else 1)) % 2) < 1)  # the halves take turns
                chop = np.convolve(np.pad(chop, 480, mode='edge'), np.ones(960) / 960, 'same')[480:-480]
                L.add(c * chop, b, .27, side * .92 * np.clip(u / 8, 0, 1), wet=.35)
        L.add(boom(1.8, 40), bar * 4, .55, wet=.15)
        L.add(clap(.5), bar * 4, .5, wet=.8)
        L.add(chord([hz(n) for n in CH[LAP[bar // 2]][1]], L.sec(1.5), a=.004, r=.3, bright=.7), bar * 4, .62, wet=.6)
    s['halves'] = L.out(floor=.32)
    s['frz'] = frenzy(B)
    mix = [dict(pad=1, street0=1, tune0=1, kick=1, perc=.75, bass0=1),
           dict(pad=1, street1=1.1, tune1=1, arp=.8, kick=1, perc=1, bass1=1),
           dict(pad=.55, street2=1.15, tune2=1, halves=1, kick2=1, perc2=1, bass2=1)]
    return B, s, mix


ALL = dict(menu=menu, breaks=breaks, sinks=sinks, splits=splits)
