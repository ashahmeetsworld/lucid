"""Voices and loop machinery for the soundtrack. Everything is made here in code: no samples.
Every loop is drawn on a circle: note tails, echoes and the room wrap round from the end to the start,
so a loop has no seam by construction."""
import numpy as np
from scipy.signal import butter, sosfilt

SR = 48000
rg = np.random.default_rng(11)
NOTE = {n: i for i, n in enumerate(['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'])}


def hz(name):
    return 440 * 2 ** ((NOTE[name[:-1]] + 12 * (int(name[-1]) + 1) - 69) / 12)


def T(d):
    return np.arange(int(round(d * SR))) / SR


def filt(x, lo=None, hi=None, o=2):
    if lo:
        x = sosfilt(butter(o, lo, 'hp', fs=SR, output='sos'), x, axis=0)
    if hi:
        x = sosfilt(butter(o, hi, 'lp', fs=SR, output='sos'), x, axis=0)
    return x


def ring(x, lo=None, hi=None, o=2):
    """Filter a loop with no seam: run it twice, keep the second lap."""
    n = len(x)
    return filt(np.concatenate([x, x]), lo, hi, o)[n:]


def noise(d):
    return rg.standard_normal(int(round(d * SR)))


def phase(f, t, bend=None, t0=0.0):
    return 2 * np.pi * f * (t if bend is None else np.cumsum(bend(t0 + t)) / SR)


def edges(t, d, a=.004, r=.03):
    return np.minimum(1, t / a) * np.clip((d - t) / r, 0, 1)


# ---------- drums (kick, clap, hat and metal are the trailer's own) ----------
def kick(d=.34, p=46.25, drive=2.1, click=.18):
    t = T(d)
    ph = 2 * np.pi * np.cumsum(p + 130 * np.exp(-t * 42)) / SR
    x = np.tanh(drive * np.sin(ph) * np.exp(-t * 9)) * .9 + filt(noise(d), 2500, 9000) * np.exp(-t * 260) * click
    return x * np.clip((d - t) / .04, 0, 1)


def heart(d=.45):
    return filt(kick(d, 46.25, 1.3, 0), None, 300)


def clap(d=.3):
    t = T(d)
    e = sum(np.exp(-np.clip(t - q, 0, None) * k) * (t >= q) for q, k in ((0, 220), (.011, 220), (.023, 24)))
    return filt(noise(d) * e, 900, 7000) * .6


def hat(d=.07, k=70):
    t = T(d)
    return filt(noise(d) * np.exp(-t * k), 7000, 12000)


def brush(d=.16):
    t = T(d)
    return filt(noise(d) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 2, 2500, 8000) * .5


def metal(d=.5, base=311, soft=5200):
    t = T(d)
    x = sum(np.sin(2 * np.pi * base * r * t + 2.2 * np.exp(-t * 6) * np.sin(2 * np.pi * base * r * 1.41 * t)) * np.exp(-t * (9 + 3 * i))
            for i, r in enumerate((1, 1.503, 2.27, 3.61)))
    return filt(np.tanh(x * .5), 250, soft) * edges(t, d, .001)


def wood(f=620, d=.16):
    t = T(d)
    x = np.sin(2 * np.pi * f * t) * np.exp(-t * 38) + .5 * np.sin(2 * np.pi * f * 2.71 * t) * np.exp(-t * 70)
    return x * edges(t, d, .001)


def bottle(f=1480, d=.4):
    t = T(d)
    return (np.sin(2 * np.pi * f * t) * np.exp(-t * 16) + .3 * np.sin(2 * np.pi * f * 2.32 * t) * np.exp(-t * 30)) * edges(t, d, .001) * .7


def boom(d=2.2, p=36, k=2.3):
    t = T(d)
    return np.tanh(1.7 * np.sin(2 * np.pi * np.cumsum(p + 90 * np.exp(-t * 11)) / SR) * np.exp(-t * k)) * np.clip((d - t) / .2, 0, 1)


# ---------- tuned voices ----------
def bass(f, d, hi=520, drive=1.6, bend=None, t0=0):
    """The trailer's bass: seven stacked partials pushed into a soft clip, then closed down."""
    t = T(d)
    ph = phase(f, t, bend, t0)
    x = sum(np.sin((k + 1) * ph + k) / (k + 1) ** .8 for k in range(7))
    return filt(np.tanh(x * drive), 30, hi) * np.minimum(1, t * 220) * np.clip((d - t) * 90, 0, 1)


def grit(f, d, hi=1500, bend=None, t0=0):
    """The same bass with a rougher, wider top for the late stages. Sub stays clean underneath."""
    t = T(d)
    ph = phase(f, t, bend, t0)
    x = sum(np.sin((k + 1) * ph + k + .6 * np.sin(ph * .5)) / (k + 1) ** .62 for k in range(9))
    top = filt(np.tanh(x * 3.2), 110, hi) * (.55 + .45 * np.exp(-t * 7))
    return (np.sin(ph) * .75 + top * .55) * np.minimum(1, t * 220) * np.clip((d - t) * 90, 0, 1)


def chord(fr, d, det=.004, bend=None, t0=0, bright=.35, a=.4, r=.33):
    """The trailer's wide, slowly wobbling pad."""
    t = T(d)
    L = np.zeros(len(t))
    R = np.zeros(len(t))
    for i, p in enumerate(fr):
        base = phase(p, t, bend, t0)
        for s in (-1, 0, 1):
            v = base * (1 + s * det) + .5 * np.sin(2 * np.pi * (.7 + .2 * i) * t + i) + rg.random() * 6
            w = np.sin(v) + bright * np.sin(2 * v) + bright * .43 * np.sin(3 * v)
            L += w * (1 - .35 * s)
            R += w * (1 + .35 * s)
    e = np.minimum(1, t / a) * np.clip((d - t) / r, 0, 1)
    return np.stack([L, R], 1) * e[:, None] / len(fr) / 3


def pluck(f, d=.5, k=9, bend=None, t0=0):
    """The trailer's bright plucked line."""
    t = T(d)
    ph = phase(f, t, bend, t0)
    return (np.sin(ph) + .4 * np.sin(2 * ph)) * np.exp(-t * k) * edges(t, d, .002)


def glass(f, d=1.8):
    """The melody voice on the menu: a soft bell with a slow shimmer."""
    t = T(d)
    x = np.sin(2 * np.pi * f * t + .9 * np.exp(-t * 5) * np.sin(2 * np.pi * f * 2 * t)) * np.exp(-t * 2.4)
    x += .28 * np.sin(2 * np.pi * f * 2.003 * t + .4 * np.sin(2 * np.pi * 4.5 * t)) * np.exp(-t * 3.4)
    x += .5 * np.sin(2 * np.pi * f * .5 * t) * np.exp(-t * 3)
    return x * edges(t, d, .005, .3) * .7


def girder(f, d=1.6):
    """The melody voice up the skyscraper: a tuned beam, struck."""
    t = T(d)
    x = np.sin(2 * np.pi * f * t + 1.5 * np.exp(-t * 9) * np.sin(2 * np.pi * f * 1.41 * t)) * np.exp(-t * 3.2)
    x += .42 * np.sin(2 * np.pi * f * 2.756 * t) * np.exp(-t * 8) + .16 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 16)
    x += .55 * np.sin(2 * np.pi * f * .5 * t) * np.exp(-t * 4)
    return filt(np.tanh(x * .9), 120, 6000) * edges(t, d, .002, .3) * .75


def keys(f, d, bend=None, t0=0, v=1.0):
    """The melody voice in the hotel: an old electric piano heard through a wall."""
    t = T(d + .35)
    ph = phase(f, t, bend, t0)
    x = np.sin(ph + (1.1 * v) * np.exp(-t * 4) * np.sin(ph)) * np.exp(-t * 1.5)
    x += .14 * v * np.sin(ph * 7 + .3) * np.exp(-t * 22)
    x *= 1 + .16 * np.sin(2 * np.pi * 4.6 * (t0 + t))
    return x * edges(t, d + .35, .004, .35) * .8


def string(f, d=1.3, k=3.0, seed=0):
    """The melody voice at the market: a bright plucked string."""
    t = T(d)
    x = np.zeros(len(t))
    for n in range(1, 13):
        fn = f * n * np.sqrt(1 + .00018 * n * n)
        if fn > 9000:
            break
        x += np.sin(2 * np.pi * fn * t + seed + n) * np.sin(np.pi * n * .19) / n ** .85 * np.exp(-t * (k + .95 * n))
    return x * edges(t, d, .0015, .2) * .8


def lead(f, d, bend=None, t0=0):
    """The loud version of the melody: a warm, wide, singing line."""
    t = T(d + .12)
    vib = .12 * np.clip((t - .25) * 3, 0, 1) * np.sin(2 * np.pi * 5.1 * t)
    out = []
    for s in (-1, 1):
        ph = phase(f * (1 + s * .003), t, bend, t0) + vib
        x = sum(np.sin(n * ph + n) / n ** 1.15 for n in range(1, 8)) + .5 * np.sin(ph * .5)
        out.append(filt(np.tanh(x * .9), 150, 2600))
    return np.stack(out, 1) * edges(t, d + .12, .02, .12)[:, None] * .55


def groan(f0, f1, d):
    """A girder bending, far off: low, slow, never sharp."""
    t = T(d)
    f = f0 * (f1 / f0) ** (t / d)
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph + 2.4 * np.sin(ph * 1.41) * (.4 + .6 * np.sin(np.pi * t / d))) + .4 * np.sin(2.27 * ph)
    return filt(x, 80, 900) * np.sin(np.pi * t / d) ** 1.5


# ---------- the loop ----------
_IR = {}


def room(n, decay=2.6):
    """The trailer's room, wrapped to the loop length."""
    if (n, decay) not in _IR:
        r = np.random.default_rng(5)
        t = T(2.6)
        ir = np.stack([filt(r.standard_normal(len(t)), 350, 6500) * np.exp(-t * decay) * np.minimum(1, t * 60) for _ in (0, 1)], 1)
        ir /= np.sqrt((ir ** 2).sum(0))
        buf = np.zeros((n, 2))
        for i in range(0, len(ir), n):
            s = ir[i:i + n]
            buf[:len(s)] += s
        _IR[(n, decay)] = np.fft.rfft(buf, axis=0)
    return _IR[(n, decay)]


class Loop:
    """One stem: `bars` bars long, `beat` samples per beat."""

    def __init__(self, bars, beat):
        self.beat, self.n = beat, bars * 4 * beat
        self.bars = bars
        self.x = np.zeros((self.n, 2))
        self.send = np.zeros((self.n, 2))

    def sec(self, b):
        return b * self.beat / SR

    def add(self, x, b, g=1.0, pan=0.0, wet=0.0):
        """Place x at beat b (wraps). pan -1..1, or an array the length of x for a moving pan."""
        if x.ndim == 1:
            p = (np.asarray(pan) + 1) * np.pi / 4
            x = np.stack([x * np.cos(p), x * np.sin(p)], 1) * 1.414
        i = int(round(b * self.beat)) % self.n
        idx = (i + np.arange(len(x))) % self.n
        y = x * g
        np.add.at(self.x, idx, y)
        if wet:
            np.add.at(self.send, idx, y * wet)

    def echo(self, beats, fb=.45, n=5, cross=True, hi=4200, g=.5):
        """Dotted echoes that bounce side to side."""
        y = ring(self.x, 250, hi)
        out = np.zeros_like(y)
        for k in range(1, n + 1):
            z = np.roll(y, int(round(k * beats * self.beat)), axis=0) * fb ** (k - 1)
            out += z[:, ::-1] * .85 + z * .15 if cross and k % 2 else z
        self.x = self.x + out * g
        self.send = self.send + out * g * .5

    def duck(self, floor=.28, len_s=.26, on=None):
        """The breathing under the kick. It keeps going when beats drop out, so the groove never gets lost."""
        env = np.ones(self.n)
        m = int(len_s * SR)
        shape = floor + (1 - floor) * np.linspace(0, 1, m) ** 1.4
        shape[:96] = np.minimum(shape[:96], 1)
        for b in (range(self.bars * 4) if on is None else on):
            i = int(round(b * self.beat))
            j = (i + np.arange(m)) % self.n
            env[j] = np.minimum(env[j], shape)
        k = 240  # 5 ms rounding so the duck never clicks
        env = np.convolve(np.concatenate([env[-k:], env, env[:k]]), np.ones(k) / k, 'same')[k:-k]
        return env[:, None]

    def out(self, wet=.55, floor=None, gate=None, hi=None, lo=None):
        w = np.fft.irfft(np.fft.rfft(self.send, axis=0) * room(self.n), self.n, axis=0)
        x = self.x
        if floor is not None:
            e = self.duck(floor)
            x, w = x * e, w * (.6 + .4 * e)
        if gate is not None:
            x, w = x * gate, w * (.35 + .65 * gate)
        x = x + w * wet
        return ring(x, lo, hi) if lo or hi else x
