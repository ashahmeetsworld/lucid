"""check.py <outdir> <track>: is every loop seamless after mp3, and in time with its neighbours?"""
import sys, json, subprocess, numpy as np
d = f'{sys.argv[1]}/{sys.argv[2]}'; sc = json.load(open(d + '/score.json'))[sys.argv[2]]; bad = 0
import soundfile as sf
for k, st in sc['stems'].items():
    f = f'{d}/{sys.argv[2]}-{k}'
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f + '.mp3', '-ac', '1', '-f', 'f32le', '-'], capture_output=True).stdout
    x = np.frombuffer(raw, '<f4'); w = sf.read(f'{d}/wav/{sys.argv[2]}-{k}.wav')[0]; w = w.mean(1) if w.ndim > 1 else w
    p = 4800; n = round(st['bars'] * 4 * sc['beat'] * 48000); assert len(w) == n + 2 * p
    # play the join as the game will (end of the loop straight into its start) and look for a click:
    # the sharpest corner within 2 ms of the join, against the sharpest corner anywhere else in the loop
    lap = np.concatenate([x[p + n // 2:p + n], x[p:p + n // 2]]); corner = np.abs(np.diff(lap, 2)); j = n - n // 2
    click = corner[j - 100:j + 100].max() / (max(corner[:j - 200].max(), corner[j + 200:].max()) + 1e-9)
    # and the mp3 must be the same shape on both sides of the join
    a, b = x[p:p + 4800], x[p + n:p + n + 4800]
    err = 20 * np.log10((np.abs(a - b).max() + 1e-6) / np.abs(x).max())
    i = int(np.argmax(np.abs(w[p:p + n]))) + p; seg = w[i - 1000:i + 1000]
    lag = np.argmax(np.correlate(x[max(i - 1200, 0):i + 1200], seg, 'valid')) - min(200, i)
    # a join is fine if it's no sharper than an ordinary drum hit (the market's slam lands right on the join); 5 samples is a tenth of a millisecond
    ok = click < 1.2 and err < -12 and abs(lag) <= 5; bad += not ok
    if not ok: print(sys.argv[2], k, f'click {click:.2f} err {err:.0f} dB lag {lag}')
print(sys.argv[2], len(sc['stems']), 'stems,', bad, 'bad')
