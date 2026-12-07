"""Scape music renderer v0.2: real recorded instruments (Meta Open Sound CC0 upright piano + nylon guitar),
played from written notes, then a warm mix: felt-lid low-pass, gentle tape warmth + wobble, roomy reverb.
No synthesised tones, no hiss, no crackle."""
import numpy as np, soundfile as sf, os, glob, re, subprocess, json
from scipy.signal import butter, sosfilt, fftconvolve
SR = 48000
NAMES = ['C', 'Cs', 'D', 'Ds', 'E', 'F', 'Fs', 'G', 'Gs', 'A', 'As', 'B']
rng = np.random.default_rng(7)
_cache = {}

def nm(m): return f"{NAMES[m % 12]}{m // 12 - 1}"

def load(path):
    if path not in _cache:
        y, sr = sf.read(path, dtype='float32')
        if y.ndim > 1: y = y.mean(1)
        if sr != SR:
            import librosa; y = librosa.resample(y, orig_sr=sr, target_sr=SR)
        _cache[path] = y
    return _cache[path]

def piano(m, vel=1):
    return load(f"/tmp/snd/pno/INSPiano_Vel0{vel}_{nm(m)}_01.ogg")

GSTR = [('StringLowE', 40, 59), ('StringA', 45, 63), ('StringD', 50, 68), ('StringG', 55, 73), ('StringB', 59, 78), ('StringHighE', 64, 83)]
def guitar(m, layer='Vel01Finger', string=None):
    for s, lo, hi in GSTR:
        if (string is None or s == string) and lo <= m <= hi:
            p = glob.glob(f"/tmp/snd/gtr/INSGuitarNylon_{s}_{layer}_{nm(m)}_01.ogg")
            if p: return load(p[0])
    raise KeyError(m)

class Track:
    def __init__(self, seconds):
        self.n = int(seconds * SR); self.L = np.zeros(self.n); self.R = np.zeros(self.n)
    def add(self, sig, t, g=1., pan=0., dur=None, rel=.35):
        s = sig.copy()
        if dur is not None:                       # let go of the note, with a soft damper release
            k = int(dur * SR)
            if k < len(s):
                r = int(rel * SR); end = min(len(s), k + r)
                s[k:end] *= np.linspace(1, 0, end - k) ** 2; s[end:] = 0
        i = int(t * SR); j = min(self.n, i + len(s)); s = s[:j - i] * g
        self.L[i:j] += s * np.sqrt(.5 - pan / 2) * 1.414; self.R[i:j] += s * np.sqrt(.5 + pan / 2) * 1.414

def lp(x, hz, order=2): return sosfilt(butter(order, hz, 'low', fs=SR, output='sos'), x)
def hp(x, hz, order=2): return sosfilt(butter(order, hz, 'high', fs=SR, output='sos'), x)
def shelf_low(x, hz, gain_db):
    return x + (10 ** (gain_db / 20) - 1) * lp(x, hz)

def room_ir(sec=2.4, predelay=.025, damp=3200, seed=1):
    r = np.random.default_rng(seed); n = int(sec * SR); t = np.arange(n) / SR
    out = []
    for ch in range(2):
        noise = r.standard_normal(n) * np.exp(-t * 6.9 / sec)
        noise = lp(noise, damp, 1); noise = hp(noise, 120, 1)
        noise = np.concatenate([np.zeros(int(predelay * SR)), noise]); out.append(noise / np.sqrt((noise ** 2).sum()))
    return out

def reverb(L, R, mix=.22, **kw):
    a, b = room_ir(**kw)
    wl = fftconvolve(L, a)[:len(L)]; wr = fftconvolve(R, b)[:len(R)]
    return L * (1 - mix) + wl * mix * 1.0, R * (1 - mix) + wr * mix * 1.0

def wobble(x, depth_ms=1.6, rate=.33):
    n = len(x); t = np.arange(n) / SR
    d = depth_ms / 1000 * SR * (0.5 + 0.5 * np.sin(2 * np.pi * rate * t) * 0.7 + 0.3 * np.sin(2 * np.pi * rate * 2.71 * t + 1))
    idx = np.clip(np.arange(n) - d, 0, n - 1); i0 = idx.astype(int); fr = idx - i0
    i1 = np.minimum(i0 + 1, n - 1); return x[i0] * (1 - fr) + x[i1] * fr

def tape(x, drive=1.25): return np.tanh(x * drive) / np.tanh(drive)

def master(L, R, felt=3800, warm_db=2.5, lowcut=45):
    out = []
    for x in (L, R):
        x = hp(x, lowcut); x = lp(x, felt, 2); x = shelf_low(x, 220, warm_db)
        x = wobble(x); out.append(x)
    pk = max(np.abs(out[0]).max(), np.abs(out[1]).max()) + 1e-9
    return [tape(x / pk * .8) for x in out]

def write(L, R, path, target=-24, fade=4):
    n = len(L); f = int(fade * SR); env = np.ones(n); env[-f:] = np.linspace(1, 0, f) ** 1.5; env[:int(.05 * SR)] = np.linspace(0, 1, int(.05 * SR))
    st = np.stack([L * env, R * env], 1)
    rms = np.sqrt((st ** 2).mean()); st *= 10 ** (target / 20) / (rms + 1e-9)
    st = np.clip(st, -.97, .97)
    sf.write(path + '.wav', st, SR)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', path + '.wav', '-c:a', 'libvorbis', '-q:a', '5', path + '.ogg'], check=True)
    os.remove(path + '.wav'); return path + '.ogg'

# ---- v0.3 haze tools ----
def wash(L, R, amount=.35, cutoff=1400, sec=5.0):
    """A blurred, dark, long-reverb copy underneath: the 'fuzzy hug' layer."""
    a, b = room_ir(sec=sec, predelay=.06, damp=cutoff, seed=3)
    wl = lp(fftconvolve(L, a)[:len(L)], cutoff, 2); wr = lp(fftconvolve(R, b)[:len(R)], cutoff, 2)
    return L + wl * amount * 3, R + wr * amount * 3

def sweep(x, lo=900, hi=3600, period=14., phase=0.):
    """Slow low-pass that opens and closes: crossfade between a dark and an open version."""
    t = np.arange(len(x)) / SR; w = .5 - .5 * np.cos(2 * np.pi * t / period + phase)
    return lp(x, lo, 2) * (1 - w) + lp(x, hi, 2) * w

def phaser(x, rate=.11, depth_ms=2.5, base_ms=1.2, mix=.45):
    """Gentle phasing: blend with a slowly moving very short delay (comb sweep)."""
    n = len(x); t = np.arange(n) / SR
    d = (base_ms + depth_ms * (.5 + .5 * np.sin(2 * np.pi * rate * t))) / 1000 * SR
    idx = np.clip(np.arange(n) - d, 0, n - 1); i0 = idx.astype(int); fr = idx - i0
    y = x[i0] * (1 - fr) + x[np.minimum(i0 + 1, n - 1)] * fr
    return x * (1 - mix) + y * mix

def master2(L, R, felt=3000, warm_db=3, lowcut=40, wob=1.6, wob_rate=.33, drive=1.25):
    out = []
    for x in (L, R):
        x = hp(x, lowcut); x = lp(x, felt, 2); x = shelf_low(x, 220, warm_db); x = wobble(x, wob, wob_rate); out.append(x)
    pk = max(np.abs(out[0]).max(), np.abs(out[1]).max()) + 1e-9
    return [tape(x / pk * .8, drive) for x in out]
