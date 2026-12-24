# The dungeons' recorded sounds: python3 make_snd.py <folder of freesound previews, named by id>. Every source is CC0 (public domain); ids are in CUES
# and in snd/SOURCES.md. Trims each to its onset, shapes it, levels it, writes snd/<name>.mp3 (mono, small).
import sys, subprocess, numpy as np, os
from scipy.signal import butter, sosfilt, resample
RAW, OUT, SR = sys.argv[1], os.path.dirname(os.path.abspath(__file__)) + '/snd/', 24000
def load(i): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{RAW}/{i}.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).copy()
def flt(x, lo, hi):
    if lo: x = sosfilt(butter(2, lo, 'hp', fs=SR, output='sos'), x)
    return sosfilt(butter(2, hi, 'lp', fs=SR, output='sos'), x) if hi else x
def onset(x, th=.06): e = np.abs(x); e = e / (e.max() + 1e-9); return max(0, int(np.argmax(e > th)) - 60)
def shape(x, start, dur, rate, lo, hi, fin, fout):
    x = x[onset(x):] if start is None else x[int(start * SR):]; x = x[:int(dur * rate * SR)]; x = resample(x, int(len(x) / rate)) if rate != 1 else x; x = flt(x, lo, hi); n = len(x)
    a, b = int(fin * SR), min(n, int(fout * SR)); x[:a] *= np.linspace(0, 1, a) ** 1.5 if a else 1; x[n - b:] *= np.linspace(1, 0, b) ** 1.6; return x
def write(name, x, peak=.8, br='40k'):
    x = x / (np.abs(x).max() + 1e-9) * peak; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-b:a', br, OUT + name + '.mp3'], input=x.astype(np.float32).tobytes(), check=True)
# name: (id, start (None = its onset), seconds kept, speed (below 1 = lower and longer), low cut, high cut, fade in, fade out)
CUES = {
 'drag': (558254, None, 1.0, .72, 40, 5200, .03, .3), 'stone': (530354, None, .5, .85, 60, 7000, 0, .25), 'stone2': (567858, None, .45, .6, 60, 6000, 0, .3),
 'inhale2': (240365, None, 1.6, .7, 80, 4600, .2, .4), 'bow': (384918, None, .5, 1, 70, 9000, 0, .25), 'drip1': (395258, None, 2.4, 1, 120, 9000, 0, 1.2), 'drip2': (395259, None, 2.4, .9, 120, 9000, 0, 1.2),
 'creak1': (618085, None, 1.1, .7, 60, 5000, .03, .35), 'creak2': (456814, None, 1.0, .62, 60, 4600, .03, .4), 'groan': (547466, None, 1.7, .5, 40, 3200, .1, .8),
 'bell': (378799, None, 3.8, .5, 40, 6500, 0, 3.0), 'bellhi': (120833, None, 2.2, .75, 90, 7000, 0, 1.9), 'tink1': (452379, None, 1.0, .5, 200, 5200, 0, 1.0), 'tink2': (337873, None, .9, .8, 200, 0, 0, .6),
 'slam': (850040, None, 2.0, .55, 30, 4200, 0, 1.4), 'crash': (703248, None, 2.4, .75, 35, 6000, 0, 1.4), 'thud': (693582, None, .8, .6, 30, 2600, 0, .5),
 'ignite': (386385, None, .7, .8, 60, 8000, .01, .35), 'whoomp': (739487, None, 1.2, .8, 40, 6500, .01, .6), 'sweep': (475135, None, 1.05, .6, 30, 3800, .15, .6), 'clang': (841804, None, 2.6, .75, 90, 9000, 0, 2.0),
 'gulp': (368711, None, .9, .5, 30, 2600, .02, .5), 'heart': (22440, None, .62, .9, 25, 900, 0, .15), 
 'rumble': (486558, None, 2.4, .8, 25, 900, .3, 1.2), 'thunder': (188767, None, 2.8, .9, 30, 7000, 0, 1.8), 'crack': (545748, None, .35, .8, 60, 9000, 0, .2), 'rain': (382582, 1.0, 4.0, .9, 90, 7000, .4, 1.4), 'pour': (530975, None, 2.0, .85, 60, 6500, .1, .8),
 'puff': (9257, None, .5, .9, 100, 6000, .01, .3), 'snuff': (9257, None, .5, .5, 60, 3800, .02, .6), 'shove': (739487, None, .8, 1.35, 60, 6500, .005, .45), 'jaw': (703248, None, .4, .8, 60, 5200, 0, .3), 'torch': (872959, 2.0, 2.0, 1, 90, 8000, .15, .7), 'bubble': (16738, None, .7, .8, 60, 6000, 0, .3), 'pop': (253956, None, .22, 1, 100, 9000, 0, .1),
 'gurgle': (80932, None, 3.0, .75, 50, 4800, .2, 1.2), 'beast': (169318, None, 2.3, .75, 35, 4200, .2, .9), 'roar': (389617, None, 1.6, .62, 30, 4600, .02, .8), 'fireball': (683179, None, 1.3, .9, 40, 7000, .02, .6),
 'cough': (540362, None, .8, .85, 100, 7000, 0, .3), 'thunder2': (712914, None, 4.0, .9, 25, 1400, .5, 2.0),
}
BEDS = {'bed-mine': (636124, 4, 18, .8, 30, 2400, 96), 'bed-shrine': (411887, .5, 8.6, .55, 40, 1500, 0)}   # room tone, looped with a crossfade; last = extra low cut slope (unused)
def modes(seed, fs, ds, amps, noise, thump, n=.45):   # struck wood or rock: a handful of short ringing modes, a scrape of contact, a body underneath
    r = np.random.default_rng(seed); t = np.arange(int(n * SR)) / SR; x = sum(a * np.exp(-t / d) * np.sin(6.2832 * f * (1 + r.normal() * .012) * t + r.random()) for f, d, a in zip(fs, ds, amps)); x += flt(r.normal(size=len(t)) * np.exp(-t / .006), 700, 6500) * noise + np.sin(6.2832 * thump * t * (1 - t * .5)) * np.exp(-t / .045) * .7; return x
if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for k, (i, st, d, rate, lo, hi, a, b) in CUES.items(): write(k, shape(load(i), st, d, rate, lo, hi, a, b))
    for k, (i, st, d, rate, lo, hi, _) in BEDS.items():
        x = load(i)[int(st * SR):int((st + d) * SR)]; x = flt(resample(x, int(len(x) / rate)), lo, hi); n = int(1.6 * SR); f = np.linspace(0, 1, n); y = x[:-n].copy(); y[:n] = y[:n] * np.sqrt(f) + x[-n:] * np.sqrt(1 - f); write(k, y, .5, '32k')
    for j in range(3): write(f'wood{j}', modes(j, [418 + j * 37, 902 + j * 55, 1640, 2480], [.022, .014, .009, .005], [.8, .6, .45, .3], 1.6, 190, .3))
    for j in range(2): write(f'rock{j}', modes(9 + j, [236 + j * 22, 611, 1290, 3100], [.03, .02, .012, .006], [1, .55, .4, .3], 1.3, 96, .3))
    open(OUT + 'SOURCES.md', 'w').write('# Recorded sounds in the mine and the shrine\nAll CC0 (public domain), from freesound.org, found with its CC0 filter on 25 Dec 2026. Made by ../make_snd.py. wood*.mp3 and rock*.mp3 are made in code.\n\n' + '\n'.join(f'- {k}: https://freesound.org/s/{v[0]}/' for k, v in {**CUES, **BEDS}.items()) + '\n')
