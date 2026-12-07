# Scape sound v0.2 · offline renderer: instruments with body + a warm mix chain, rendered to files (no live synthesis).
import numpy as np, scipy.signal as ss, sys, json, subprocess
SR = 44100
rng = np.random.default_rng(7)
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
def env_adsr(n, a, d, s, r, sr=SR):
    e = np.ones(n) * s; A = int(a * sr); D = int(d * sr); R = int(r * sr)
    e[:A] = np.linspace(0, 1, A, endpoint=False) if A else 1
    e[A:A + D] = np.linspace(1, s, max(1, min(D, n - A)))[:max(0, min(D, n - A))]
    if R: e[-R:] *= np.linspace(1, 0, R)
    return e
def lp(x, fc, order=2): b, a = ss.butter(order, fc / (SR / 2)); return ss.lfilter(b, a, x)
def hp(x, fc, order=1): b, a = ss.butter(order, fc / (SR / 2), 'high'); return ss.lfilter(b, a, x)
# ---- felt piano: inharmonic partials, high ones die fast, soft hammer, felt = low-passed
def felt_piano(m, dur, vel=.6):
    n = int((dur + 2.5) * SR); t = np.arange(n) / SR; f0 = mtof(m); B = .00015; y = np.zeros(n)
    for k in range(1, 12):
        fk = f0 * k * np.sqrt(1 + B * k * k)
        if fk > 5000: break
        amp = (1 / k ** 1.6) * (1 if k > 1 else 1.1); dec = 2.8 / (1 + .45 * (k - 1)) * (220 / max(f0, 110)) ** .3
        ph = rng.uniform(0, 6.28); y += amp * np.exp(-t / dec) * np.sin(2 * np.pi * fk * t + ph) * (1 + .002 * np.sin(2 * np.pi * .7 * t))
    ham = lp(rng.normal(0, 1, n) * np.exp(-t / .012), 1200) * .05
    y = (y + ham) * env_adsr(n, .006, .1, 1, .35)
    rel = int(dur * SR); y[rel:] *= np.exp(-np.arange(n - rel) / SR / .25)
    return lp(y * vel, 2800 + 2000 * vel)
# ---- nylon-ish pluck: Karplus-Strong with a soft, low-passed loop
def pluck(m, dur, vel=.5):
    f0 = mtof(m); N = int(SR / f0); n = int((dur + 2) * SR)
    buf = lp(rng.uniform(-1, 1, N + 64), 2500)[:N]; out = np.zeros(n); d = .4985
    i = 0
    for j in range(n):
        out[j] = buf[i]; nx = (i + 1) % N; buf[i] = d * (buf[i] + buf[nx]); i = nx
    return lp(out * vel, 3000)
# ---- warm electric piano: gentle FM, index falls with time
def epiano(m, dur, vel=.5):
    n = int((dur + 2) * SR); t = np.arange(n) / SR; f = mtof(m)
    idx = 1.2 * vel * np.exp(-t / .6) + .15
    y = np.sin(2 * np.pi * f * t + idx * np.sin(2 * np.pi * f * t)) * np.exp(-t / 2.2)
    y += .08 * np.sin(2 * np.pi * f * 7 * t) * np.exp(-t / .05)
    rel = int(dur * SR); y[rel:] *= np.exp(-np.arange(n - rel) / SR / .3)
    return lp(y * vel * env_adsr(n, .004, .05, 1, .2), 2800)
# ---- pad: detuned saws through a low filter, slow swell
def pad(ms, dur, vel=.3):
    n = int((dur + 3) * SR); t = np.arange(n) / SR; y = np.zeros(n)
    for m in ms:
        for det in (-.07, .0, .06):
            f = mtof(m + det); y += ss.sawtooth(2 * np.pi * f * t + rng.uniform(0, 6.28)) / 3
    y = lp(y, 650, 2) * env_adsr(n, 2.2, .5, .85, 2.4) * vel / max(1, len(ms))
    return y
def sub(m, dur, vel=.35):
    n = int((dur + 1) * SR); t = np.arange(n) / SR
    return np.sin(2 * np.pi * mtof(m) * t) * env_adsr(n, .25, .3, .8, .8) * vel
# ---- the warm chain
def wow(x, depth=.0018, rate=.35, flutter=.0003):
    n = len(x); t = np.arange(n) / SR
    off = depth * SR * np.sin(2 * np.pi * rate * t) + flutter * SR * np.sin(2 * np.pi * 6.1 * t)
    idx = np.clip(np.arange(n) - off - depth * SR - 2, 0, n - 1)
    return np.interp(idx, np.arange(n), x)
def tape(x, drive=1.6): return np.tanh(drive * x) / np.tanh(drive)
def impulse(sec=3.2, decay=1.6, bright=2200):
    n = int(sec * SR); t = np.arange(n) / SR; ir = []
    for c in range(2):
        r = rng.normal(0, 1, n) * np.exp(-t / decay * 2.3); r = lp(r, bright); r[:int(.012 * SR)] = 0; ir.append(r / np.sqrt(np.sum(r ** 2)))
    return ir
def reverb(L, R, mix=.3, **kw):
    ir = impulse(**kw); wl = ss.fftconvolve(L, ir[0])[:len(L)]; wr = ss.fftconvolve(R, ir[1])[:len(R)]
    return L * (1 - mix) + wl * mix * 2.2, R * (1 - mix) + wr * mix * 2.2
def bed(n, level=.004):
    pink = ss.lfilter([0.049922035, -0.095993537, 0.050612699, -0.004408786], [1, -2.494956002, 2.017265875, -0.522189400], rng.normal(0, 1, n))
    hiss = lp(hp(pink, 200), 4000) * level
    crack = np.zeros(n); k = rng.integers(0, n, int(n / SR * 3))
    crack[k] = rng.uniform(-.06, .06, len(k)); crack = lp(crack, 2500) * .5
    return hiss + crack
def master(L, R, lowcut=60, highcut=5500, drive=1.4, target=-23.0, name='out'):
    L = wow(L); R = wow(R)
    L, R = tape(L * .9, drive), tape(R * .9, drive)
    L, R = lp(hp(L, lowcut), highcut), lp(hp(R, lowcut), highcut)
    n = len(L); b = bed(n); L += b; R += bed(n)
    fade = int(3 * SR); L[-fade:] *= np.linspace(1, 0, fade); R[-fade:] *= np.linspace(1, 0, fade)
    fi = int(1.5 * SR); L[:fi] *= np.linspace(0, 1, fi); R[:fi] *= np.linspace(0, 1, fi)
    pk = max(np.abs(L).max(), np.abs(R).max()); L /= pk / .8; R /= pk / .8
    return L, R
def write(L, R, path, target=-23.0):
    import wave
    wav = path + '.wav'; d = (np.stack([L, R], 1) * 32767).astype('<i2')
    with wave.open(wav, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(d.tobytes())
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-af', f'loudnorm=I={target}:TP=-3:LRA=11', '-ar', '44100', '-c:a', 'libvorbis', '-q:a', '3', path + '.ogg'], check=True)
def measure(path):
    import wave
    x, sr = None, SR
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', path, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    I = [l for l in r.splitlines() if l.strip().startswith('I:')][-1].split()[1]
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', path, '-ac', '1', '-f', 's16le', '-ar', '22050', '-'], capture_output=True).stdout
    y = np.frombuffer(raw, '<i2').astype(float) / 32768; f, P = ss.welch(y, 22050, nperseg=4096)
    cen = float((f * P).sum() / P.sum()); cum = np.cumsum(P) / P.sum(); roll = float(f[np.searchsorted(cum, .85)])
    hi = float(P[f > 4000].sum() / P.sum()); low = float(P[f < 250].sum() / P.sum())
    return {'LUFS': float(I), 'centroid_hz': round(cen), 'rolloff85_hz': round(roll), 'energy_above_4k': round(hi, 4), 'energy_below_250': round(low, 3)}
