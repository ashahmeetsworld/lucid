"""under_hits.py <ridedir> <fight.wav> <marks.json>: how well do hits read over each stage of each track?
Real hits are cut from the sound v5.0 fight and thrown at the music about five a second, four fighters' worth.
For every hit: its energy in the first 80 ms against the music under it, band by band. 0 dB = equally loud; +3 or better reads clearly.
Dip is the player's own dip(db, sec), one for every hit of the kinds listed."""
import sys, json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR = 48000; BANDS = [(60, 150), (150, 900), (900, 2500), (2500, 6000)]
BAR = {'menu': 102400, 'breaks': 90000, 'sinks': 108000, 'splits': 96000}
fight, _ = sf.read(sys.argv[2]); marks = [m for m in json.load(open(sys.argv[3]))['marks'] if 'hit' in m[1]]
clips = {k: [] for k in ('light', 'solid', 'heavy')}
N = int(.35 * SR)
for fr, k in marks:
    i = int((fr - .5) / 60 * SR); c = fight[i:i + N].copy(); c *= np.minimum(1, np.arange(N) / 200)[:, None] * np.clip((N - np.arange(N)) / 4800, 0, 1)[:, None]
    clips[k.split()[0]].append(c)
band = lambda x: [sosfilt(butter(3, b, 'bp', fs=SR, output='sos'), x, axis=0) for b in BANDS]
CB = {k: [band(c) for c in v] for k, v in clips.items()}
print({k: len(v) for k, v in clips.items()}, 'hit energy by band, dB:', {k: [round(float(10 * np.log10(np.mean([(b[i][:3840] ** 2).mean() for b in v])))) for i in range(4)] for k, v in CB.items()})


def dips(n, times, db, sec):
    """what dip() does to a gain: down fast, back slowly, retriggered by every hit"""
    g = np.ones(n); v = 1.0; lo = 10 ** (-db / 20); t = 0; blk = 48; ev = sorted(times); j = 0; last = -10 ** 9
    for i in range(0, n, blk):
        while j < len(ev) and ev[j] <= i: last = ev[j]; j += 1
        goal, tc = (lo, .008) if i - last < .05 * SR else (1, sec / 3)
        v += (goal - v) * (1 - np.exp(-blk / SR / tc)); g[i:i + blk] = v
    return g


rng = np.random.default_rng(3)
print(f'{"":16}{"music":>6}{"dip":>5} | ' + ''.join(f'{f"{a}-{b}":>14}' for a, b in BANDS) + '   | light heavy (150-900) | music lost')
for t, bar in BAR.items():
    if t == 'menu': continue
    x, _ = sf.read(f'{sys.argv[1]}/{t}.wav')
    for s, nm in enumerate(('calm', 'middle', 'chaos', 'frenzy')):
        m = x[4800 + (16 * s + 1) * bar: 4800 + (16 * s + 7) * bar]; mb = band(m); n = len(m)
        ts = np.cumsum(rng.exponential(.2, 200) * SR).astype(int); ts = ts[ts < n - N]; kinds = rng.choice(['light', 'solid', 'heavy'], len(ts), p=[.6, .25, .15])
        pick = [rng.integers(len(CB[k])) for k in kinds]
        for vol, db, which in ((1, 0, ''), (.63, 0, ''), (.63, 3, 'all'), (.63, 4, 'solid heavy'), (.5, 0, ''), (.5, 3, 'solid heavy')):
            hit_t = [a for a, k in zip(ts, kinds) if which == 'all' or k in which.split()]
            g = dips(n, hit_t, db, .35) if db else np.ones(n)
            r = np.array([[10 * np.log10((CB[k][p][b][:3840] ** 2).mean() / (((mb[b][a:a + 3840] * (vol * g[a:a + 3840])[:, None]) ** 2).mean() + 1e-12)) for b in range(4)] for a, k, p in zip(ts, kinds, pick)])
            print(f'{t+" "+nm:16}{20*np.log10(vol):6.0f}{db:5} | ' + ''.join(f'{np.median(r[:, b]):+7.1f}{np.percentile(r[:, b], 10):+7.1f}' for b in range(4)) + f'   | {np.median(r[kinds == "light", 1]):+5.1f} {np.median(r[kinds == "heavy", 1]):+5.1f}           | {20*np.log10(np.sqrt((g**2).mean())):.1f}  {which}')
