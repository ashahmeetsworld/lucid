"""measure.py <wavdir> <refdir>: puts every stage of every ride beside the two trailer beats he loved."""
import sys, glob, json, re, subprocess, numpy as np, soundfile as sf
BANDS = [(20, 60), (60, 120), (120, 300), (300, 800), (800, 2000), (2000, 5000), (5000, 12000)]
bars = {'menu': 25600 * 4, 'breaks': 22500 * 4, 'sinks': 27000 * 4, 'splits': 24000 * 4}


def lufs(x):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-f', 'f32le', '-ar', '48000', '-ac', '2', '-i', '-', '-af', 'ebur128=peak=true', '-f', 'null', '-'], input=x.astype('<f4').tobytes(), capture_output=True).stderr.decode()
    return float(re.findall(r'I:\s+(-?[\d.]+)', r)[-1]), float(re.findall(r'Peak:\s+(-?[\d.]+)', r)[-1])


def row(n, x):
    S = (np.abs(np.fft.rfft(x, axis=0)) ** 2).sum(1); f = np.fft.rfftfreq(len(x), 1 / 48000); tot = S.sum()
    b = [10 * np.log10(S[(f >= a) & (f < z)].sum() / tot) for a, z in BANDS]
    l, p = lufs(x); L, R = x.T
    side = 10 * np.log10(((L - R) ** 2).mean() / ((L + R) ** 2).mean() + 1e-9)
    mono = 10 * np.log10((((L + R) / 2) ** 2).mean() / ((L ** 2 + R ** 2).mean() / 2))
    print(f'{n:16}{l:7.1f}{p:6.1f} |' + ''.join(f'{v:7.1f}' for v in b) + f' | side {side:6.1f} mono {mono:5.1f}')


print(' ' * 16 + '   LUFS  peak |' + ''.join(f'{a:>4}-{str(z)[:2]}' for a, z in BANDS))
for r in sorted(glob.glob(sys.argv[2] + '/*.wav')):
    x, _ = sf.read(r); row('REF ' + r.split('/')[-1][:9], x[48000 * 13:48000 * 21])
for t, n in bars.items():
    for w in glob.glob(f'{sys.argv[1]}/{t}.wav'):
        x, _ = sf.read(w); o = 4800
        for i, nm in enumerate(['calm', 'middle', 'chaos'] + ([] if t == 'menu' else ['frenzy'])):
            row(f'{t} {nm}', x[o + (16 * i + 1) * n: o + (16 * i + (15 if i < 3 else 8)) * n])
